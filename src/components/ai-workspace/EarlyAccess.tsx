"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { contactInfo } from "@/data/contactInfo";
import { whatsappHref } from "@/data/aiWorkspace";
import { submitEnquiry } from "@/lib/enquiry/client";
import { ENQUIRY_LIMITS, validateEnquiry, type EnquiryErrors } from "@/lib/enquiry/validate";
import { PlanButton } from "./EarlyAccessPlan";
import { humanButton, SectionHead, WhatsAppIcon } from "./ui";

const jobs = [
  "Write content",
  "Audit my SEO",
  "Create ad images",
  "Build a website or Shopify store",
  "Make a video or animation",
  "Get software built",
  "Research products to sell",
  "Not sure yet",
] as const;

const inputClass =
  "w-full rounded-2xl border bg-white px-4 py-3.5 text-[15px] text-(--color-ink) outline-none transition placeholder:text-aw-muted focus:border-aw-indigo focus:ring-4 focus:ring-aw-indigo/15";

type Status = "idle" | "sending" | "sent";
type FieldErrors = EnquiryErrors & { job?: string };

/**
 * Early-access sign-up. It uses the site's existing enquiry endpoint (/api/enquiry), so
 * nothing new has to be set up: the sign-up arrives wherever the other forms arrive.
 * Nothing is reported as sent unless the endpoint confirms delivery.
 */
export default function EarlyAccess() {
  const pathname = usePathname();
  const [values, setValues] = useState({ name: "", email: "", business: "", website: "", country: "", job: "" });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const sentRef = useRef<HTMLDivElement>(null);

  const ids = { name: useId(), email: useId(), business: useId(), website: useId(), country: useId(), job: useId() };

  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const set = (field: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    const errKey = field === "job" ? "job" : field;
    if ((errors as Record<string, string | undefined>)[errKey]) setErrors((prev) => ({ ...prev, [errKey]: undefined }));
  };

  const border = (key: keyof FieldErrors) => (errors[key] ? "border-[#d33a3a]" : "border-(--color-line)");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setFormError(null);

    const name = values.name.trim();
    const email = values.email.trim();
    const found = validateEnquiry({ name, email, need: values.job ? "ok" : "" });
    const next: FieldErrors = { name: found.name, email: found.email };
    if (!values.job) next.job = "Please choose what you want to do first.";
    setErrors(next);
    const firstBad = (["name", "email", "job"] as const).find((k) => next[k]);
    if (firstBad) {
      document.getElementById(ids[firstBad])?.focus();
      return;
    }

    const part = (v: string) => v.trim().slice(0, 300);
    const message = [
      `Business: ${part(values.business) || "-"}`,
      `Website: ${part(values.website) || "-"}`,
      `First job: ${values.job}`,
      "Joined the AI Workspace early-access list.",
    ].join("\n");

    setStatus("sending");
    const result = await submitEnquiry({
      name,
      email,
      need: `AI Workspace early access: ${values.job}`,
      country: values.country.trim().slice(0, ENQUIRY_LIMITS.country),
      message,
      source: pathname || "/ai-workspace",
      form: "ai-workspace-early-access",
      website: honeypot,
    });
    if (result.ok) {
      setStatus("sent");
      return;
    }
    setStatus("idle");
    setFormError(result.message);
  };

  const firstName = values.name.trim().split(/\s+/)[0];

  return (
    <section id="early-access" aria-labelledby="early-access-heading" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className="relative overflow-hidden rounded-[32px] border border-white p-8 shadow-[0_30px_80px_-40px_rgba(73,61,245,0.4)] sm:p-12 lg:p-14"
          style={{
            background:
              "radial-gradient(60% 70% at 0% 0%, rgba(218,85,252,0.18), transparent 65%), radial-gradient(60% 70% at 100% 100%, rgba(0,206,253,0.2), transparent 65%), #f7f5ff",
          }}
        >
          <div className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <SectionHead
                id="early-access-heading"
                eyebrow="Early access"
                title="Get early access to the AI workspace with a human behind it"
                lead="Tell us about your business and we will invite you as soon as your spot opens. If you would rather talk to a person first, message us on WhatsApp and we will reply within 5 minutes, any hour of the day."
              />
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={humanButton}>
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat with a human on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <div className="mt-8 rounded-3xl border border-aw-indigo/20 bg-white/80 p-5" data-testid="plan-summary">
                <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-aw-indigo">The Free plan</p>
                <p className="mt-2 text-[15.5px] leading-relaxed text-aw-ink-soft">
                  Limited AI usage every 4 hours and every 10 days, across all six services, with up to 3 minutes of raw footage converted into engaging shorts with professional-level editing.
                </p>
                <PlanButton className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo">
                  See the full plan
                  <ArrowRight size={15} aria-hidden="true" />
                </PlanButton>
              </div>
              <p className="mt-6 text-[14.5px] text-aw-muted">
                Prefer email?{" "}
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo"
                >
                  {contactInfo.email}
                </a>
              </p>
            </div>

            <div>
              {status === "sent" ? (
                <div
                  ref={sentRef}
                  tabIndex={-1}
                  role="status"
                  className="flex h-full flex-col items-start justify-center gap-3 rounded-3xl border border-(--color-line) bg-white p-8 outline-none"
                >
                  <CheckCircle2 size={30} className="text-aw-green" aria-hidden="true" />
                  <p className="font-display text-[22px] font-semibold tracking-[-0.015em] text-(--color-ink)">
                    Thanks{firstName ? `, ${firstName}` : ""}. We have your details.
                  </p>
                  <p className="text-[16px] leading-relaxed text-aw-ink-soft">
                    We will email you when your spot opens. We will email you about early access only.
                  </p>
                </div>
              ) : (
                <form
                  method="post"
                  onSubmit={handleSubmit}
                  noValidate
                  aria-busy={status === "sending"}
                  className="space-y-4 rounded-3xl border border-(--color-line) bg-white p-6 sm:p-8"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id={ids.name} label="Name" required error={errors.name}>
                      <input
                        id={ids.name}
                        type="text"
                        name="name"
                        autoComplete="name"
                        maxLength={ENQUIRY_LIMITS.name}
                        value={values.name}
                        onChange={set("name")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? `${ids.name}-error` : undefined}
                        className={`${inputClass} ${border("name")}`}
                      />
                    </Field>
                    <Field id={ids.email} label="Email" required error={errors.email}>
                      <input
                        id={ids.email}
                        type="email"
                        name="email"
                        autoComplete="email"
                        maxLength={ENQUIRY_LIMITS.email}
                        value={values.email}
                        onChange={set("email")}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                        className={`${inputClass} ${border("email")}`}
                      />
                    </Field>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id={ids.business} label="Business name (optional)">
                      <input
                        id={ids.business}
                        type="text"
                        name="business"
                        autoComplete="organization"
                        maxLength={120}
                        value={values.business}
                        onChange={set("business")}
                        className={`${inputClass} border-(--color-line)`}
                      />
                    </Field>
                    <Field id={ids.website} label="Website address (optional)">
                      <input
                        id={ids.website}
                        type="text"
                        inputMode="url"
                        name="website-address"
                        autoComplete="url"
                        maxLength={200}
                        placeholder="example.com"
                        value={values.website}
                        onChange={set("website")}
                        className={`${inputClass} border-(--color-line)`}
                      />
                    </Field>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id={ids.country} label="Country (optional)">
                      <input
                        id={ids.country}
                        type="text"
                        name="country"
                        autoComplete="country-name"
                        maxLength={ENQUIRY_LIMITS.country}
                        value={values.country}
                        onChange={set("country")}
                        className={`${inputClass} border-(--color-line)`}
                      />
                    </Field>
                    <Field id={ids.job} label="What do you want to do first?" required error={errors.job}>
                      <div className="relative">
                        <select
                          id={ids.job}
                          name="first-job"
                          value={values.job}
                          onChange={set("job")}
                          aria-invalid={Boolean(errors.job)}
                          aria-describedby={errors.job ? `${ids.job}-error` : undefined}
                          className={`${inputClass} ${border("job")} appearance-none pr-11 ${values.job ? "" : "text-aw-muted"}`}
                        >
                          <option value="" disabled>
                            Choose one
                          </option>
                          {jobs.map((j) => (
                            <option key={j} value={j} className="text-(--color-ink)">
                              {j}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-aw-muted"
                        />
                      </div>
                    </Field>
                  </div>

                  {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </label>
                  </div>

                  {formError && (
                    <p role="alert" className="rounded-xl border border-[#d33a3a]/40 bg-[#d33a3a]/10 px-4 py-3 text-[14px] leading-relaxed text-[#8a1f1f]">
                      {formError}{" "}
                      <a href={`mailto:${contactInfo.email}`} className="font-semibold underline underline-offset-2">
                        {contactInfo.email}
                      </a>
                    </p>
                  )}

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-(--color-ink) px-7 py-4 font-display text-[16px] font-semibold text-white transition-colors hover:bg-aw-indigo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo disabled:cursor-wait disabled:opacity-70"
                    >
                      {status === "sending" ? "Sending..." : "Join early access"}
                      {status !== "sending" && (
                        <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                      )}
                    </button>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-aw-muted">
                    By joining you agree to our{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo"
                    >
                      privacy policy
                    </Link>
                    . We will email you about early access only.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13.5px] font-semibold text-(--color-ink)">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-aw-indigo">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] font-medium text-[#b42323]">
          {error}
        </p>
      )}
    </div>
  );
}
