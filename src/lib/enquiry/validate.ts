/**
 * Shared enquiry shape and validation. The same function runs in the browser
 * (to show field errors before sending) and on the server (the only check that
 * counts), so the two can never disagree about what a valid enquiry is.
 */
export type EnquiryInput = {
  /** One id per enquiry, made by the server. It lets the admin inbox ignore the same enquiry sent twice (a retry). Not typed by visitors. */
  id?: string;
  name: string;
  email: string;
  /** What the person needs, as shown in the form (one choice, or several joined by commas). */
  need: string;
  phone?: string;
  country?: string;
  message?: string;
  /** Page the form was sent from, e.g. "/" or "/contact". */
  source?: string;
  /** Which form on the site sent it, e.g. "home-closing" or "contact-page". */
  form?: string;
};

export type EnquiryField = "name" | "email" | "need" | "phone" | "country" | "message";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const ENQUIRY_LIMITS = {
  name: 100,
  email: 254,
  need: 200,
  phone: 30,
  country: 80,
  message: 3000,
  source: 200,
  form: 40,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s().-]{6,30}$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Trims and bounds every field; never trusts the caller's types. */
export function normaliseEnquiry(raw: unknown): EnquiryInput {
  const o = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  return {
    name: clean(o.name, ENQUIRY_LIMITS.name),
    email: clean(o.email, ENQUIRY_LIMITS.email),
    need: clean(o.need, ENQUIRY_LIMITS.need),
    phone: clean(o.phone, ENQUIRY_LIMITS.phone),
    country: clean(o.country, ENQUIRY_LIMITS.country),
    message: clean(o.message, ENQUIRY_LIMITS.message),
    source: clean(o.source, ENQUIRY_LIMITS.source),
    form: clean(o.form, ENQUIRY_LIMITS.form),
  };
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!input.name) errors.name = "Please enter your name.";
  if (!input.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(input.email)) errors.email = "That email address does not look right.";
  if (!input.need) errors.need = "Please choose what you need.";
  if (input.phone && !PHONE_PATTERN.test(input.phone)) errors.phone = "That phone number does not look right.";
  return errors;
}
