"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { contactInfo } from "@/data/contactInfo";
import { enquiryNeeds } from "@/data/enquiryNeeds";
import { submitEnquiry } from "@/lib/enquiry/client";
import { ENQUIRY_LIMITS, validateEnquiry, type EnquiryErrors, type EnquiryField } from "@/lib/enquiry/validate";

const easeOut = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

const inputClasses =
  "w-full rounded-2xl border bg-white/[0.08] px-4 py-3.5 text-[14.5px] text-white placeholder:text-white/45 outline-none transition-colors focus:border-white/50 focus:bg-white/[0.12]";

type Status = "idle" | "sending" | "sent";

/**
 * Closing block of the homepage and the target of every "book a consultation"
 * button (id "start-a-project"). One form, one real endpoint: nothing is
 * reported as sent unless /api/enquiry confirms delivery.
 */
export default function ClosingEnquiry() {
  const pathname = usePathname();
  const [values, setValues] = useState({ name: "", email: "", need: "", phone: "", country: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const sentRef = useRef<HTMLDivElement>(null);

  const ids = {
    name: useId(),
    email: useId(),
    need: useId(),
    phone: useId(),
    country: useId(),
    message: useId(),
  };

  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const set =
    (field: EnquiryField) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const borderFor = (field: EnquiryField) => (errors[field] ? "border-[#FF9C9C]" : "border-white/15");

  const focusFirstInvalid = (found: EnquiryErrors) => {
    const order: EnquiryField[] = ["name", "email", "need", "phone"];
    const first = order.find((f) => found[f]);
    if (first) document.getElementById(ids[first])?.focus();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setFormError(null);

    const payload = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      source: pathname || "/",
      form: "home-closing",
    };

    const found = validateEnquiry(payload);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(found);
      return;
    }

    setStatus("sending");
    const result = await submitEnquiry({ ...payload, website: honeypot });
    if (result.ok) {
      setStatus("sent");
      return;
    }

    setStatus("idle");
    if (result.fieldErrors && Object.keys(result.fieldErrors).length > 0) {
      setErrors(result.fieldErrors);
      focusFirstInvalid(result.fieldErrors);
    }
    setFormError(result.message);
  };

  const firstName = values.name.trim().split(/\s+/)[0];

  return (
    <MotionConfig reducedMotion="user">
      <section id="start-a-project" aria-labelledby="start-a-project-heading" className="scroll-mt-24 bg-(--color-surface-raised) py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="relative overflow-hidden rounded-[28px] p-8 sm:p-12 lg:p-14"
            style={{ background: "linear-gradient(155deg, #0B1C4D 0%, #142B6B 55%, #1547E0 100%)" }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 700 400"
              className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 opacity-[0.12] lg:h-96 lg:w-96"
            >
              <rect x="0" y="200" width="420" height="24" rx="12" transform="rotate(-28 0 200)" fill="#fff" />
              <rect x="40" y="150" width="340" height="24" rx="12" transform="rotate(-28 40 150)" fill="#fff" />
              <rect x="80" y="100" width="220" height="20" rx="10" transform="rotate(-28 80 100)" fill="#fff" />
            </svg>

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
              <div className="max-w-md">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/80">
                  Book a free consultation
                </span>
                <h2
                  id="start-a-project-heading"
                  className="mt-5 text-balance text-[28px] font-extrabold leading-tight tracking-[-0.01em] text-white sm:text-[34px]"
                >
                  From One Idea to a Complete Digital Solution.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                  Tell us what you need. Free consultation. We reply to project enquiries within 24 hours, Monday to Saturday.
                </p>
                <p className="mt-6 text-[14px] text-white/65">
                  Prefer to write directly?{" "}
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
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
                    className="flex h-full flex-col items-start justify-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-7 outline-none"
                  >
                    <CheckCircle2 size={28} className="text-(--color-cyan)" aria-hidden="true" />
                    <p className="text-[18px] font-bold text-white">
                      Thanks{firstName ? `, ${firstName}` : ""}. We have your enquiry.
                    </p>
                    <p className="text-[14.5px] leading-relaxed text-white/75">
                      We reply to project enquiries within 24 hours, Monday to Saturday.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate aria-busy={status === "sending"} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field id={ids.name} label="Name" required error={errors.name}>
                        <input
                          id={ids.name}
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={ENQUIRY_LIMITS.name}
                          value={values.name}
                          onChange={set("name")}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? `${ids.name}-error` : undefined}
                          className={`${inputClasses} ${borderFor("name")}`}
                        />
                      </Field>
                      <Field id={ids.email} label="Email" required error={errors.email}>
                        <input
                          id={ids.email}
                          name="email"
                          type="email"
                          autoComplete="email"
                          maxLength={ENQUIRY_LIMITS.email}
                          value={values.email}
                          onChange={set("email")}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                          className={`${inputClasses} ${borderFor("email")}`}
                        />
                      </Field>
                    </div>

                    <Field id={ids.need} label="What do you need?" required error={errors.need}>
                      <div className="relative">
                        <select
                          id={ids.need}
                          name="need"
                          value={values.need}
                          onChange={set("need")}
                          aria-invalid={Boolean(errors.need)}
                          aria-describedby={errors.need ? `${ids.need}-error` : undefined}
                          className={`${inputClasses} ${borderFor("need")} appearance-none pr-11 [&>option]:bg-white [&>option]:text-(--color-ink) ${
                            values.need ? "" : "text-white/65"
                          }`}
                        >
                          <option value="" disabled>
                            Choose one
                          </option>
                          {enquiryNeeds.map((need) => (
                            <option key={need} value={need}>
                              {need}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/60"
                        />
                      </div>
                    </Field>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field id={ids.phone} label="Phone (optional)" error={errors.phone}>
                        <input
                          id={ids.phone}
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          maxLength={ENQUIRY_LIMITS.phone}
                          value={values.phone}
                          onChange={set("phone")}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? `${ids.phone}-error` : undefined}
                          className={`${inputClasses} ${borderFor("phone")}`}
                        />
                      </Field>
                      <Field id={ids.country} label="Country (optional)">
                        <input
                          id={ids.country}
                          name="country"
                          type="text"
                          autoComplete="country-name"
                          maxLength={ENQUIRY_LIMITS.country}
                          value={values.country}
                          onChange={set("country")}
                          className={`${inputClasses} ${borderFor("country")}`}
                        />
                      </Field>
                    </div>

                    <Field id={ids.message} label="Message (optional)">
                      <textarea
                        id={ids.message}
                        name="message"
                        maxLength={ENQUIRY_LIMITS.message}
                        value={values.message}
                        onChange={set("message")}
                        className={`${inputClasses} ${borderFor("message")} h-24 resize-none`}
                      />
                    </Field>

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
                      <p role="alert" className="rounded-xl border border-[#FF9C9C]/40 bg-[#FF9C9C]/10 px-4 py-3 text-[13.5px] leading-relaxed text-[#FFD0D0]">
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
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14.5px] font-semibold text-(--color-ink) transition-colors hover:bg-(--color-cyan-soft) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait disabled:opacity-70"
                      >
                        {status === "sending" ? "Sending..." : "Book My Free Consultation"}
                        {status !== "sending" && (
                          <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                        )}
                      </button>
                      <p className="text-[13px] text-white/85">
                        <Link
                          href="/privacy-policy"
                          className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                        >
                          Read our Privacy Policy.
                        </Link>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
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
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-white/85">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-(--color-cyan-soft)">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[12.5px] font-medium text-[#FFB0B0]">
          {error}
        </p>
      )}
    </div>
  );
}
