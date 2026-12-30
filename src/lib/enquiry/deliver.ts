import { createHmac } from "node:crypto";
import type { EnquiryInput } from "./validate";

/**
 * Delivers an enquiry. Three optional channels, each switched on by an
 * environment variable, so nothing is hard-coded and nothing needs a new
 * dependency:
 *
 *   DASHBOARD_INBOX_URL  The AI Workspace's Messages inbox (admin panel). The
 *   DASHBOARD_INBOX_SECRET  enquiry is sent from this server, signed with the
 *                        shared secret, and the team answers it from the admin.
 *                        URL looks like https://app.codeandmotions.com/api/inbox/website
 *                        and the secret must equal WEBSITE_INBOX_SECRET there.
 *   ENQUIRY_WEBHOOK_URL  POST the enquiry as JSON to this URL (Make, n8n,
 *                        Zapier, a Slack or Google Apps Script webhook, a CRM).
 *   RESEND_API_KEY       Send an email through Resend. Optional companions:
 *                        ENQUIRY_TO_EMAIL (default codeandmotions@gmail.com) and
 *                        ENQUIRY_FROM_EMAIL (default Resend's test sender, which
 *                        can only deliver to the Resend account owner; verify a
 *                        domain in Resend and set this for anyone else).
 *
 * The result says honestly whether anything was delivered. If neither channel
 * is configured it reports "not_configured" instead of pretending to succeed.
 */
export type DeliveryResult =
  | { ok: true; channels: string[] }
  | { ok: false; reason: "not_configured" | "failed" };

const TIMEOUT_MS = 10_000;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

/** Single-line version for headers and subjects (blocks header injection). */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function rows(input: EnquiryInput): Array<[string, string]> {
  return [
    ["Name", input.name],
    ["Email", input.email],
    ["Needs", input.need],
    ["Phone", input.phone || "-"],
    ["Country", input.country || "-"],
    ["Message", input.message || "-"],
    ["Sent from", `${input.source || "-"} (${input.form || "unknown form"})`],
  ];
}

/**
 * Sends the enquiry to the dashboard's inbox. The request is signed: "v1=" + HMAC-SHA256 of "<unix seconds>.<raw body>" with the shared
 * secret, so only this server can add to the inbox. The enquiry id makes a retry harmless (the inbox ignores an id it already has).
 */
async function sendInbox(url: string, secret: string, input: EnquiryInput): Promise<boolean> {
  const body = JSON.stringify({
    id: input.id,
    name: input.name,
    email: input.email,
    need: input.need,
    phone: input.phone ?? "",
    country: input.country ?? "",
    message: input.message ?? "",
    source: input.source ?? "",
    form: input.form ?? "",
  });
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = `v1=${createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex")}`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "x-inbox-timestamp": timestamp, "x-inbox-signature": signature },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) console.error(`Dashboard inbox responded ${res.status}.`);
    return res.ok;
  } catch (err) {
    console.error("Dashboard inbox request failed.", err instanceof Error ? err.message : err);
    return false;
  }
}

async function sendWebhook(url: string, input: EnquiryInput): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "enquiry", receivedAt: new Date().toISOString(), ...input }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) console.error(`Enquiry webhook responded ${res.status}.`);
    return res.ok;
  } catch (err) {
    console.error("Enquiry webhook failed.", err instanceof Error ? err.message : err);
    return false;
  }
}

async function sendResend(apiKey: string, input: EnquiryInput): Promise<boolean> {
  const to = process.env.ENQUIRY_TO_EMAIL?.trim() || "codeandmotions@gmail.com";
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim() || "Code & Motions <onboarding@resend.dev>";
  const table = rows(input);
  const text = table.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">` +
    table
      .map(
        ([k, v]) =>
          `<tr><td style="font-weight:bold;vertical-align:top">${escapeHtml(k)}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("") +
    `</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: oneLine(`New enquiry: ${input.need} - ${input.name}`).slice(0, 200),
        text,
        html,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) console.error(`Resend responded ${res.status}.`);
    return res.ok;
  } catch (err) {
    console.error("Resend request failed.", err instanceof Error ? err.message : err);
    return false;
  }
}

export async function deliverEnquiry(input: EnquiryInput): Promise<DeliveryResult> {
  const inboxUrl = process.env.DASHBOARD_INBOX_URL?.trim();
  const inboxSecret = process.env.DASHBOARD_INBOX_SECRET?.trim();
  const inbox = inboxUrl && inboxSecret && inboxSecret.length >= 24 && input.id ? { url: inboxUrl, secret: inboxSecret } : null;
  const webhook = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!inbox && !webhook && !resendKey) return { ok: false, reason: "not_configured" };

  const attempts: Array<Promise<[string, boolean]>> = [];
  if (inbox) attempts.push(sendInbox(inbox.url, inbox.secret, input).then((ok) => ["inbox", ok]));
  if (webhook) attempts.push(sendWebhook(webhook, input).then((ok) => ["webhook", ok]));
  if (resendKey) attempts.push(sendResend(resendKey, input).then((ok) => ["email", ok]));

  const results = await Promise.all(attempts);
  const delivered = results.filter(([, ok]) => ok).map(([name]) => name);
  return delivered.length > 0 ? { ok: true, channels: delivered } : { ok: false, reason: "failed" };
}
