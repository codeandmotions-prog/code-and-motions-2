import { createHmac } from "node:crypto";

/**
 * Passes a visitor report to the AI Workspace admin (Visitors). It reuses the contact form's two settings, so nothing new is needed on the host:
 *
 *   DASHBOARD_INBOX_URL     e.g. https://app.codeandmotions.com/api/inbox/website  (the visitor address is worked out from it)
 *   DASHBOARD_INBOX_SECRET  the same value as WEBSITE_INBOX_SECRET on the dashboard
 *   VISITOR_TRACKING=off    optional: switch the counter off completely
 *
 * The request is signed like an enquiry: "v1=" + HMAC-SHA256 of "<unix seconds>.<raw body>". It is sent from this server, never from the visitor's browser.
 */

export function trackingTarget(): { url: string; secret: string } | null {
  if (/^(off|0|false)$/i.test((process.env.VISITOR_TRACKING ?? "").trim())) return null;
  const base = (process.env.DASHBOARD_INBOX_URL ?? "").trim();
  const secret = (process.env.DASHBOARD_INBOX_SECRET ?? "").trim();
  if (!base || !secret) return null;
  try {
    const u = new URL(base);
    u.pathname = u.pathname.endsWith("/api/inbox/website") ? u.pathname.replace(/\/api\/inbox\/website$/, "/api/inbox/visit") : "/api/inbox/visit";
    u.search = "";
    return { url: u.toString(), secret };
  } catch {
    return null;
  }
}

let lastWarn = 0;

export async function forwardVisit(report: Record<string, string>): Promise<void> {
  const target = trackingTarget();
  if (!target) return;
  const body = JSON.stringify(report);
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = `v1=${createHmac("sha256", target.secret).update(`${timestamp}.${body}`).digest("hex")}`;
  try {
    const res = await fetch(target.url, {
      method: "POST",
      headers: { "content-type": "application/json", "x-inbox-timestamp": timestamp, "x-inbox-signature": signature },
      body,
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok && Date.now() - lastWarn > 60_000) {
      lastWarn = Date.now();
      console.error(`Visitor report was refused by the dashboard (${res.status}). Check DASHBOARD_INBOX_URL and that DASHBOARD_INBOX_SECRET matches WEBSITE_INBOX_SECRET.`);
    }
  } catch (err) {
    if (Date.now() - lastWarn > 60_000) {
      lastWarn = Date.now();
      console.error("Visitor report could not reach the dashboard.", err instanceof Error ? err.message : err);
    }
  }
}
