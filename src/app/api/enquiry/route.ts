import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { deliverEnquiry } from "@/lib/enquiry/deliver";
import { isEnquiryRateLimited } from "@/lib/enquiry/rateLimit";
import { normaliseEnquiry, validateEnquiry } from "@/lib/enquiry/validate";

export const runtime = "nodejs";

function clientKey(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function fail(status: number, code: string, message: string, extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: false, code, message, ...extra }, { status });
}

export async function POST(req: NextRequest) {
  // Refuse oversized bodies before parsing them.
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > 20_000) return fail(413, "too_large", "That message is too long.");

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail(400, "invalid_request", "We could not read that enquiry. Please try again.");
  }

  // Honeypot: a field real visitors never see or fill. Bots that fill it get a
  // normal-looking success, and nothing is sent.
  const honeypot = typeof body === "object" && body !== null ? (body as Record<string, unknown>).website : "";
  if (typeof honeypot === "string" && honeypot.trim() !== "") return NextResponse.json({ ok: true });

  if (isEnquiryRateLimited(clientKey(req))) {
    return fail(429, "rate_limited", "Too many enquiries from this connection. Please wait a few minutes or email us directly.");
  }

  const input = normaliseEnquiry(body);
  const errors = validateEnquiry(input);
  if (Object.keys(errors).length > 0) {
    return fail(422, "invalid_fields", "Please check the highlighted fields.", { errors });
  }

  const result = await deliverEnquiry({ ...input, id: randomUUID() });
  if (result.ok) return NextResponse.json({ ok: true });

  if (result.reason === "not_configured") {
    console.error("Enquiry received but no delivery channel is configured. Set DASHBOARD_INBOX_URL and DASHBOARD_INBOX_SECRET, or ENQUIRY_WEBHOOK_URL, or RESEND_API_KEY.");
    return fail(503, "not_configured", "Our enquiry form is temporarily unavailable. Please email us directly.");
  }
  return fail(502, "delivery_failed", "We could not send your enquiry just now. Please try again or email us directly.");
}
