"use client";

import { useState, type ReactNode } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

export const inputClass =
  "w-full rounded-2xl border bg-white px-4 py-3.5 text-[15.5px] text-(--color-ink) outline-none focus-visible:outline-0! transition placeholder:text-aw-muted/80 focus:border-aw-indigo focus:ring-4 focus:ring-aw-indigo/15 disabled:cursor-not-allowed disabled:bg-aw-wash";

export function Field({
  id,
  label,
  required,
  error,
  hint,
  aside,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: ReactNode;
  /** Small link or text shown on the right of the label, e.g. "Forgot password?". */
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="block text-[13.5px] font-semibold text-(--color-ink)">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-aw-indigo">
              *
            </span>
          )}
        </label>
        {aside}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] font-medium text-[#b42323]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] leading-snug text-aw-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** 0 to 4. Length and variety only; it is a nudge, not a security guarantee. */
export function passwordScore(pw: string): number {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  if (pw.length < 8) return Math.min(score, 1);
  return Math.max(1, Math.min(score, 4));
}

const meterColors = ["#d33a3a", "#e8892b", "#c9a400", "#0B7A3E"];
const meterWords = ["Too short", "Weak", "Okay", "Strong", "Very strong"];

export function StrengthMeter({ password }: { password: string }) {
  const score = passwordScore(password);
  if (!password) return null;
  const color = meterColors[Math.max(0, Math.min(score, 4) - 1)] ?? meterColors[0];
  return (
    <div className="mt-2.5 flex items-center gap-3" aria-live="polite">
      <div className="grid flex-1 grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className="h-1.5 rounded-full transition-colors duration-300" style={{ background: n <= score ? color : "#e4e7f0" }} />
        ))}
      </div>
      <span className="w-24 whitespace-nowrap text-right font-label text-[11.5px] font-medium uppercase tracking-[0.08em] text-aw-muted">
        {password.length < 8 ? meterWords[0] : meterWords[score]}
      </span>
    </div>
  );
}

/**
 * Password input with show/hide. When `locked` is true (accounts are not open yet) the field is
 * visible but disabled, and says why. Nothing typed in a locked field is ever sent anywhere.
 */
export function PasswordInput({
  id,
  value,
  onChange,
  locked,
  invalid,
  describedBy,
  autoComplete,
  placeholder = "At least 8 characters",
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  locked: boolean;
  invalid?: boolean;
  describedBy?: string;
  autoComplete: "new-password" | "current-password";
  placeholder?: string;
}) {
  const [shown, setShown] = useState(false);
  if (locked) {
    return (
      <div className="relative">
        <input
          id={id}
          type="password"
          disabled
          value=""
          readOnly
          placeholder="Set when accounts open"
          aria-describedby={describedBy}
          className={`${inputClass} border-(--color-line) pr-12`}
        />
        <Lock size={17} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-aw-muted" />
      </div>
    );
  }
  return (
    <div className="relative">
      <input
        id={id}
        name="password"
        type={shown ? "text" : "password"}
        autoComplete={autoComplete}
        maxLength={128}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={`${inputClass} pr-12 ${invalid ? "border-[#d33a3a]" : "border-(--color-line)"}`}
      />
      <button
        type="button"
        onClick={() => setShown((v) => !v)}
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-aw-muted transition-colors hover:bg-aw-wash hover:text-(--color-ink) focus-visible:outline-2 focus-visible:outline-aw-indigo"
      >
        {shown ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}

/** Official four-colour Google "G" mark, as Google's sign-in branding asks for. */
export function GoogleG({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
