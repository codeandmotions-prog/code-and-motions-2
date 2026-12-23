"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Info, Loader2 } from "lucide-react";
import { accountsLive, blockedCountries, whatsappHref } from "@/data/aiWorkspace";
import { findCountry } from "@/data/countries";
import { signIn, signInWithGoogle, signUp, requestPasswordReset } from "@/lib/aiWorkspaceAuth";
import { submitEnquiry } from "@/lib/enquiry/client";
import { validateEnquiry } from "@/lib/enquiry/validate";
import CountryPicker from "./CountryPicker";
import { Field, GoogleG, PasswordInput, StrengthMeter, inputClass, passwordScore } from "./fields";
import { humanButton, WhatsAppIcon } from "../ui";

export type AuthView = "signup" | "signin" | "forgot";

const viewPath: Record<AuthView, string> = {
  signup: "/ai-workspace/signup",
  signin: "/ai-workspace/signin",
  forgot: "/ai-workspace/forgot-password",
};

type Values = {
  first: string;
  last: string;
  country: string;
  dialIso: string;
  phone: string;
  email: string;
  password: string;
};
type Errors = Partial<Record<keyof Values | "form", string>>;

const emptyValues: Values = { first: "", last: "", country: "", dialIso: "", phone: "", email: "", password: "" };

/** Returns an error message, or the phone number in international format (+ and digits only). */
function checkPhone(raw: string, dial: string): { error?: string; value?: string } {
  const text = raw.trim();
  if (!text) return { error: "Please enter your WhatsApp number." };
  if (/[^\d\s().+-]/.test(text)) return { error: "Use digits only, for example 494 113 866." };
  let digits = text.replace(/\D/g, "");
  if (text.startsWith("+")) {
    if (!digits.startsWith(dial)) return { error: "That number does not match the country code on the left." };
    digits = digits.slice(dial.length);
  }
  digits = digits.replace(/^0+/, "");
  if (digits.length < 6) return { error: "That number looks too short." };
  if (dial.length + digits.length > 15) return { error: "That number looks too long." };
  return { value: `+${dial}${digits}` };
}

const primaryGradient =
  "bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] shadow-[0_14px_30px_-14px_rgba(73,61,245,0.7)] transition-[filter,box-shadow,transform] hover:brightness-110 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:hover:brightness-100";

function SubmitButton({ busy, disabled, children }: { busy?: boolean; disabled?: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy || disabled}
      className={`group inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-[16px] font-semibold text-white ${primaryGradient}`}
    >
      {busy ? (
        <>
          <Loader2 size={18} aria-hidden="true" className="motion-safe:animate-spin" />
          Please wait...
        </>
      ) : (
        <>
          {children}
          {!disabled && (
            <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          )}
        </>
      )}
    </button>
  );
}

function Notice({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "error" }) {
  const styles =
    tone === "error"
      ? "border-[#d33a3a]/40 bg-[#d33a3a]/10 text-[#8a1f1f]"
      : "border-aw-indigo/20 bg-aw-indigo/[0.06] text-aw-ink-soft";
  return (
    <div role={tone === "error" ? "alert" : "note"} className={`flex gap-3 rounded-2xl border px-4 py-3 text-[14px] leading-relaxed ${styles}`}>
      <Info size={18} aria-hidden="true" className={`mt-0.5 shrink-0 ${tone === "error" ? "text-[#b42323]" : "text-aw-indigo"}`} />
      <div>{children}</div>
    </div>
  );
}

const linkClass =
  "font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 transition-colors hover:decoration-aw-indigo";

export default function AuthCard({ initialView }: { initialView: AuthView }) {
  const uid = useId();
  const pathname = usePathname();
  const [view, setView] = useState<AuthView>(initialView);
  const [values, setValues] = useState<Values>(emptyValues);
  const [dialTouched, setDialTouched] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | { kind: "waitlist" | "verify" | "reset"; first: string; email: string }>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const id = (k: string) => `${uid}-${k}`;

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const setField = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key] || errors.form) setErrors((e) => ({ ...e, [key]: undefined, form: undefined }));
  };

  const onCountry = (iso: string) => {
    setValues((v) => ({ ...v, country: iso, dialIso: dialTouched ? v.dialIso : iso }));
    setErrors((e) => ({ ...e, country: undefined, form: undefined }));
  };

  const goTo = (next: AuthView) => {
    setView(next);
    setErrors({});
    setDone(null);
    try {
      window.history.replaceState(null, "", viewPath[next]);
    } catch {
      // The address bar is a convenience only.
    }
  };

  const tabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next: AuthView = view === "signup" ? "signin" : "signup";
      goTo(next);
      requestAnimationFrame(() => document.getElementById(id(`tab-${next}`))?.focus());
    }
  };

  const focusFirst = (found: Errors, order: (keyof Values)[]) => {
    const first = order.find((k) => found[k]);
    if (!first) return false;
    const target = first === "country" ? id("country") : first === "phone" ? id("phone") : id(first);
    document.getElementById(target)?.focus();
    return true;
  };

  /* ------------------------------------------------------------------ sign up */
  const onSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const found: Errors = {};
    const first = values.first.trim();
    const last = values.last.trim();
    if (!first) found.first = "Please enter your first name.";
    if (!last) found.last = "Please enter your last name.";
    if (!values.country) found.country = "Please choose your country.";
    else if (blockedCountries.includes(values.country)) found.country = "Sign-up is not available in this country yet.";
    const dial = findCountry(values.dialIso || values.country)?.dial ?? "";
    const phone = dial
      ? checkPhone(values.phone, dial)
      : { error: values.phone.trim() ? "Choose the country code first." : "Please enter your WhatsApp number." };
    if (phone.error) found.phone = phone.error;
    const email = values.email.trim();
    const emailCheck = validateEnquiry({ name: "x", email, need: "x" });
    if (emailCheck.email) found.email = emailCheck.email;
    if (accountsLive) {
      if (values.password.length < 8) found.password = "Use at least 8 characters.";
      else if (passwordScore(values.password) < 2) found.password = "Make it a little stronger: add a capital letter or a number.";
    }
    setErrors(found);
    if (focusFirst(found, ["first", "last", "country", "phone", "email", "password"])) return;

    const country = findCountry(values.country)!;
    setBusy(true);

    if (accountsLive) {
      const result = await signUp({
        firstName: first,
        lastName: last,
        country: country.iso,
        whatsapp: phone.value!,
        email,
        password: values.password,
      });
      setBusy(false);
      if (result.ok) setDone({ kind: "verify", first, email });
      else setErrors({ form: result.message });
      return;
    }

    // Early-access mode: only name, country, WhatsApp number and email are sent. The password is never read.
    const result = await submitEnquiry({
      name: `${first} ${last}`.slice(0, 100),
      email,
      phone: phone.value,
      country: country.name,
      need: "AI Workspace early access: account sign-up",
      message: [
        `First name: ${first}`,
        `Last name: ${last}`,
        `Country: ${country.name}`,
        `WhatsApp: ${phone.value}`,
        "Joined the AI Workspace early-access list from the sign-up page. No password was collected.",
      ].join("\n"),
      source: pathname || viewPath.signup,
      form: "ai-workspace-signup",
      website: honeypot,
    });
    setBusy(false);
    if (result.ok) setDone({ kind: "waitlist", first, email });
    else setErrors({ form: result.message });
  };

  /* ------------------------------------------------------------------ sign in */
  const onSignIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy || !accountsLive) return;
    const found: Errors = {};
    const emailCheck = validateEnquiry({ name: "x", email: values.email.trim(), need: "x" });
    if (emailCheck.email) found.email = emailCheck.email;
    if (!values.password) found.password = "Please enter your password.";
    setErrors(found);
    if (focusFirst(found, ["email", "password"])) return;
    setBusy(true);
    const result = await signIn({ email: values.email.trim(), password: values.password });
    setBusy(false);
    if (!result.ok) setErrors({ form: result.message });
  };

  /* ---------------------------------------------------------- forgot password */
  const onForgot = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy || !accountsLive) return;
    const email = values.email.trim();
    const emailCheck = validateEnquiry({ name: "x", email, need: "x" });
    if (emailCheck.email) {
      setErrors({ email: emailCheck.email });
      document.getElementById(id("email"))?.focus();
      return;
    }
    setBusy(true);
    const result = await requestPasswordReset({ email });
    setBusy(false);
    if (result.ok) setDone({ kind: "reset", first: "", email });
    else setErrors({ form: result.message });
  };

  const onGoogle = async () => {
    if (!accountsLive || busy) return;
    setBusy(true);
    const result = await signInWithGoogle();
    setBusy(false);
    if (!result.ok) setErrors({ form: result.message });
  };

  const err = (k: keyof Values) => errors[k];
  const border = (k: keyof Values) => (errors[k] ? "border-[#d33a3a]" : "border-(--color-line)");
  const describe = (k: keyof Values, hint = false) => (errors[k] ? `${id(k)}-error` : hint ? `${id(k)}-hint` : undefined);

  const forgotLink = (
    <button type="button" onClick={() => goTo("forgot")} className="text-[13px] font-semibold text-aw-indigo hover:underline">
      Forgot password?
    </button>
  );

  const honeypotField = (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </label>
    </div>
  );

  const earlyNote = (text: ReactNode) => (accountsLive ? null : <Notice>{text}</Notice>);

  /* ---------------------------------------------------------------- done views */
  if (done) {
    const name = done.first ? `, ${done.first}` : "";
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="aw-rise outline-none">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#DA55FC] via-[#493DF5] to-[#00CEFD] text-white shadow-[0_16px_34px_-14px_rgba(73,61,245,0.8)]">
          <Check size={28} strokeWidth={2.6} aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-(--color-ink)">
          {done.kind === "waitlist" && <>You&rsquo;re on the list{name}.</>}
          {done.kind === "verify" && <>Check your email{name}.</>}
          {done.kind === "reset" && <>Reset link sent.</>}
        </h2>
        <p className="mt-3 text-[16px] leading-[1.7] text-aw-ink-soft">
          {done.kind === "waitlist" && (
            <>
              We have your details. We will email you at <strong className="font-semibold text-(--color-ink)">{done.email}</strong> as
              soon as your spot opens, and you will choose your password then. We will email you about early access only.
            </>
          )}
          {done.kind === "verify" && (
            <>
              We sent a link to <strong className="font-semibold text-(--color-ink)">{done.email}</strong>. Open it to confirm your
              email and finish creating your account.
            </>
          )}
          {done.kind === "reset" && (
            <>
              If an account exists for <strong className="font-semibold text-(--color-ink)">{done.email}</strong>, a link to choose a new
              password is on its way.
            </>
          )}
        </p>
        <div className="mt-7 rounded-2xl border border-(--color-line) bg-aw-wash p-5">
          <p className="font-display text-[16.5px] font-semibold text-(--color-ink)">Want to talk to a person first?</p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-aw-ink-soft">
            A real person from Code &amp; Motions is on WhatsApp. First reply target: 5 minutes.
          </p>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={`${humanButton} mt-4 w-full sm:w-auto`}>
            <WhatsAppIcon className="h-5 w-5" />
            Chat with a human
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
        </div>
        <p className="mt-6 text-[14.5px]">
          <Link href="/ai-workspace" className={linkClass}>
            Back to the AI Workspace page
          </Link>
        </p>
      </div>
    );
  }

  /* ------------------------------------------------------------------- forms */
  const tabs = (
    <div role="tablist" aria-label="Account" className="grid grid-cols-2 rounded-2xl bg-aw-wash p-1.5">
      {(["signup", "signin"] as const).map((t) => (
        <button
          key={t}
          id={id(`tab-${t}`)}
          type="button"
          role="tab"
          aria-selected={view === t}
          tabIndex={view === t ? 0 : -1}
          onClick={() => goTo(t)}
          onKeyDown={tabKey}
          className={`rounded-xl px-4 py-2.5 font-display text-[14.5px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-aw-indigo ${
            view === t ? "bg-white text-(--color-ink) shadow-[0_1px_2px_rgba(20,24,60,0.12),0_6px_14px_-8px_rgba(73,61,245,0.35)]" : "text-aw-muted hover:text-(--color-ink)"
          }`}
        >
          {t === "signup" ? "Create account" : "Sign in"}
        </button>
      ))}
    </div>
  );

  const googleButton = (
    <button
      type="button"
      onClick={onGoogle}
      disabled={!accountsLive || busy}
      className="flex w-full items-center justify-center gap-3 whitespace-nowrap rounded-2xl border border-(--color-line) bg-white px-5 py-3.5 text-[15.5px] font-semibold text-(--color-ink) transition-colors hover:bg-aw-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aw-indigo disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:bg-white"
    >
      <GoogleG />
      Continue with Google
      {!accountsLive && (
        <span className="rounded-full bg-aw-wash px-2.5 py-0.5 font-label text-[10.5px] font-medium uppercase tracking-[0.1em] text-aw-muted">
          Soon
        </span>
      )}
    </button>
  );

  const divider = (
    <div className="flex items-center gap-4 text-[12.5px] text-aw-muted" aria-hidden="true">
      <span className="h-px flex-1 bg-(--color-line)" />
      or use your email
      <span className="h-px flex-1 bg-(--color-line)" />
    </div>
  );

  const legal = (
    <p className="text-center text-[12.5px] leading-relaxed text-aw-muted">
      By continuing you agree to our{" "}
      <Link href="/terms-and-conditions" className="font-semibold text-aw-ink-soft underline decoration-(--color-line) underline-offset-4 hover:decoration-aw-indigo">
        Terms
      </Link>{" "}
      and{" "}
      <Link href="/privacy-policy" className="font-semibold text-aw-ink-soft underline decoration-(--color-line) underline-offset-4 hover:decoration-aw-indigo">
        Privacy Policy
      </Link>
      .
    </p>
  );

  const formError = errors.form ? <Notice tone="error">{errors.form}</Notice> : null;

  const dialCountry = findCountry(values.dialIso || values.country);

  return (
    <div>
      {view !== "forgot" && tabs}

      <div key={view} className="aw-rise">
        {/* ------------------------------------------------------------ sign up */}
        {view === "signup" && (
          <form method="post" onSubmit={onSignUp} noValidate aria-busy={busy} className="mt-7 space-y-5">
            <div>
              <h2 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-(--color-ink)">Create your account</h2>
              <p className="mt-1.5 text-[15.5px] text-aw-ink-soft">Free to join. No credit card needed.</p>
            </div>

            {earlyNote(
              <>
                <strong className="font-semibold text-(--color-ink)">Accounts open soon.</strong> Join now and we will email you the
                moment your spot is ready.
              </>,
            )}

            {googleButton}
            {divider}

            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              <Field id={id("first")} label="First name" required error={err("first")}>
                <input
                  id={id("first")}
                  name="given-name"
                  type="text"
                  autoComplete="given-name"
                  maxLength={50}
                  value={values.first}
                  onChange={(e) => setField("first", e.target.value)}
                  aria-invalid={Boolean(err("first"))}
                  aria-describedby={describe("first")}
                  className={`${inputClass} ${border("first")}`}
                />
              </Field>
              <Field id={id("last")} label="Last name" required error={err("last")}>
                <input
                  id={id("last")}
                  name="family-name"
                  type="text"
                  autoComplete="family-name"
                  maxLength={50}
                  value={values.last}
                  onChange={(e) => setField("last", e.target.value)}
                  aria-invalid={Boolean(err("last"))}
                  aria-describedby={describe("last")}
                  className={`${inputClass} ${border("last")}`}
                />
              </Field>
            </div>

            <Field id={id("country")} label="Country" required error={err("country")}>
              <CountryPicker
                id={id("country")}
                variant="country"
                value={values.country}
                onChange={onCountry}
                blocked={blockedCountries}
                invalid={Boolean(err("country"))}
                describedBy={describe("country")}
                placeholder="Select your country"
              />
            </Field>

            <Field
              id={id("phone")}
              label="WhatsApp number"
              required
              error={err("phone")}
              hint="So a real person can reach you on WhatsApp when you need help."
            >
              <div className="flex gap-2.5">
                <div className="w-[7.6rem] shrink-0">
                  <CountryPicker
                    id={id("dial")}
                    variant="dial"
                    value={dialCountry?.iso ?? ""}
                    onChange={(iso) => {
                      setDialTouched(true);
                      setValues((v) => ({ ...v, dialIso: iso }));
                      setErrors((e) => ({ ...e, phone: undefined }));
                    }}
                    ariaLabel="Country code for your WhatsApp number"
                    placeholder="Code"
                  />
                </div>
                <input
                  id={id("phone")}
                  name="tel-national"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  maxLength={24}
                  placeholder="494 113 866"
                  value={values.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  aria-invalid={Boolean(err("phone"))}
                  aria-describedby={describe("phone", true)}
                  className={`${inputClass} min-w-0 flex-1 ${border("phone")}`}
                />
              </div>
            </Field>

            <Field id={id("email")} label="Email" required error={err("email")}>
              <input
                id={id("email")}
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="you@company.com"
                value={values.email}
                onChange={(e) => setField("email", e.target.value)}
                aria-invalid={Boolean(err("email"))}
                aria-describedby={describe("email")}
                className={`${inputClass} ${border("email")}`}
              />
            </Field>

            <Field
              id={id("password")}
              label="Password"
              required={accountsLive}
              error={err("password")}
              hint={accountsLive ? undefined : "Passwords are not collected yet. You will create yours when accounts open."}
            >
              <PasswordInput
                id={id("password")}
                value={values.password}
                onChange={(v) => setField("password", v)}
                locked={!accountsLive}
                invalid={Boolean(err("password"))}
                describedBy={describe("password", !accountsLive)}
                autoComplete="new-password"
              />
              {accountsLive && <StrengthMeter password={values.password} />}
            </Field>

            {honeypotField}
            {formError}

            <SubmitButton busy={busy}>{accountsLive ? "Create account" : "Join early access"}</SubmitButton>
            {legal}

            <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-center text-[14.5px] text-aw-ink-soft">
              <span>
                Already have an account?{" "}
                <button type="button" onClick={() => goTo("signin")} className={linkClass}>
                  Sign in
                </button>
              </span>
              <button type="button" onClick={() => goTo("forgot")} className={linkClass}>
                Forgot password?
              </button>
            </p>
          </form>
        )}

        {/* ------------------------------------------------------------ sign in */}
        {view === "signin" && (
          <form method="post" onSubmit={onSignIn} noValidate aria-busy={busy} className="mt-7 space-y-5">
            <div>
              <h2 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-(--color-ink)">Welcome back</h2>
              <p className="mt-1.5 text-[15.5px] text-aw-ink-soft">Sign in to your AI Workspace.</p>
            </div>

            {earlyNote(
              <>
                <strong className="font-semibold text-(--color-ink)">Sign-in opens with the workspace.</strong> There is nothing to
                sign in to yet. Join the early-access list and we will email you when it opens.
              </>,
            )}

            {googleButton}
            {divider}

            <Field id={id("email")} label="Email" required={accountsLive} error={err("email")}>
              <input
                id={id("email")}
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="you@company.com"
                disabled={!accountsLive}
                value={values.email}
                onChange={(e) => setField("email", e.target.value)}
                aria-invalid={Boolean(err("email"))}
                aria-describedby={describe("email")}
                className={`${inputClass} ${border("email")}`}
              />
            </Field>

            <Field id={id("password")} label="Password" required={accountsLive} error={err("password")} aside={forgotLink}>
              <PasswordInput
                id={id("password")}
                value={values.password}
                onChange={(v) => setField("password", v)}
                locked={!accountsLive}
                invalid={Boolean(err("password"))}
                describedBy={describe("password")}
                autoComplete="current-password"
                placeholder="Your password"
              />
            </Field>

            {formError}
            <SubmitButton busy={busy} disabled={!accountsLive}>
              {accountsLive ? "Sign in" : "Sign in opens soon"}
            </SubmitButton>

            <p className="text-center text-[14.5px] text-aw-ink-soft">
              New here?{" "}
              <button type="button" onClick={() => goTo("signup")} className={linkClass}>
                {accountsLive ? "Create an account" : "Join the early-access list"}
              </button>
            </p>
          </form>
        )}

        {/* ------------------------------------------------------ forgot password */}
        {view === "forgot" && (
          <form method="post" onSubmit={onForgot} noValidate aria-busy={busy} className="space-y-5">
            <button
              type="button"
              onClick={() => goTo("signin")}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-aw-ink-soft transition-colors hover:text-(--color-ink)"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to sign in
            </button>

            <div>
              <h2 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-(--color-ink)">Reset your password</h2>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-aw-ink-soft">
                Enter the email you signed up with and we will send you a link to choose a new password.
              </p>
            </div>

            {earlyNote(
              <>
                <strong className="font-semibold text-(--color-ink)">Accounts are not open yet,</strong> so there is no password to
                reset. When they open, this is where you will get your reset link.
              </>,
            )}

            <Field id={id("email")} label="Email" required={accountsLive} error={err("email")}>
              <input
                id={id("email")}
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="you@company.com"
                disabled={!accountsLive}
                value={values.email}
                onChange={(e) => setField("email", e.target.value)}
                aria-invalid={Boolean(err("email"))}
                aria-describedby={describe("email")}
                className={`${inputClass} ${border("email")}`}
              />
            </Field>

            {formError}
            <SubmitButton busy={busy} disabled={!accountsLive}>
              {accountsLive ? "Send reset link" : "Reset opens with accounts"}
            </SubmitButton>

            {!accountsLive && (
              <p className="text-center text-[14.5px] text-aw-ink-soft">
                <button type="button" onClick={() => goTo("signup")} className={linkClass}>
                  Join the early-access list
                </button>
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
