import { sendGAEvent } from "@next/third-parties/google";
import type { EnquiryErrors, EnquiryInput } from "./validate";

export type SubmitResult =
  | { ok: true }
  | { ok: false; code: string; message: string; fieldErrors?: EnquiryErrors };

/** GA4 events must never carry personal data, so only these safe fields are sent. */
function track(name: string, params: Record<string, string>) {
  try {
    sendGAEvent("event", name, params);
  } catch {
    // Analytics must never break the form.
  }
}

export function trackClick(section: string, href: string) {
  track("home_link_click", { section, href });
}

/** Sends an enquiry to /api/enquiry. Never throws: failures come back as a result. */
export async function submitEnquiry(input: EnquiryInput & { website?: string }): Promise<SubmitResult> {
  let res: Response;
  try {
    res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(input),
    });
  } catch {
    return { ok: false, code: "network", message: "We could not reach the server. Check your connection and try again." };
  }

  let data: { ok?: boolean; code?: string; message?: string; errors?: EnquiryErrors } = {};
  try {
    data = await res.json();
  } catch {
    // Non-JSON error page: fall through to the generic message below.
  }

  if (res.ok && data.ok) {
    track("generate_lead", {
      form: input.form ?? "unknown",
      need: input.need,
      country: input.country || "not given",
      page_path: input.source ?? "",
    });
    return { ok: true };
  }

  return {
    ok: false,
    code: data.code ?? "unknown",
    message: data.message ?? "Something went wrong. Please try again or email us directly.",
    fieldErrors: data.errors,
  };
}
