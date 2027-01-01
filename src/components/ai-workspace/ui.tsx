import type { ReactNode } from "react";
import { confirmations, facts, factLabels, type ConfirmationKey, type FactKey } from "@/data/aiWorkspace";

/** Yellow review marker. Shown wherever a fact or statement is still open (see src/data/aiWorkspace.ts). */
const markerClass =
  "whitespace-normal rounded-md border border-dashed border-amber-600 bg-amber-100 px-1.5 py-0.5 align-baseline font-label text-[0.76em] font-medium leading-normal text-amber-950";

/** Prints a fact, or a yellow marker while the fact is still open. */
export function Open({ fact }: { fact: FactKey }) {
  const value = facts[fact];
  if (value) return <>{value}</>;
  return (
    <span data-open-fact={fact} title="Still to be filled in before launch" className={markerClass}>
      [{factLabels[fact]}]
    </span>
  );
}

/** Free-form marker for values that live in a data array (prices, limits). */
export function Marker({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span title="Still to be filled in before launch" className={`${markerClass} ${className}`}>
      [{label}]
    </span>
  );
}

/** Keeps the brand name on one line ("Code & Motions") so a heading never breaks in the middle of it. */
export function nb<T>(value: T): T {
  if (typeof value !== "string") return value;
  return value.replace(/Code & Motions/g, "Code\u00a0&\u00a0Motions") as T;
}

/** Marks a written statement as "still to be confirmed". Disappears once confirmed in the data file. */
export function Confirm({ id }: { id: ConfirmationKey }) {
  if (confirmations[id]) return null;
  return (
    <span data-open-confirm={id} title="Statement still to be confirmed before launch" className={markerClass}>
      [CONFIRM]
    </span>
  );
}

const statusStyles = {
  now: "",
  next: "bg-slate-100 text-aw-muted",
  request: "",
} as const;

/**
 * Small label for a feature that is planned but not built yet ("Coming next"). It is the only tag that prints: no "At early access" or
 * "On request" tag is shown anywhere, because no plan, and not Early Access, has a predefined list of what it includes.
 */
export function Status({ kind }: { kind: keyof typeof statusStyles }) {
  if (kind !== "next") return null;
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 align-middle font-label text-[11px] font-medium uppercase tracking-[0.1em] ${statusStyles.next}`}
    >
      Coming next
    </span>
  );
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`font-label text-[12px] font-medium uppercase tracking-[0.12em] ${onDark ? "text-aw-cyan" : "text-aw-indigo"}`}
    >
      {children}
    </p>
  );
}

type SectionHeadProps = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
  onDark?: boolean;
};

/** Eyebrow + H2 + answer-capsule paragraph used at the top of each section. */
export function SectionHead({ id, eyebrow, title, lead, className = "", onDark = false }: SectionHeadProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`mt-3 text-balance font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] ${
          onDark ? "text-white" : "text-(--color-ink)"
        }`}
      >
        {nb(title)}
      </h2>
      {lead && (
        <p className={`mt-5 text-[18px] leading-[1.7] ${onDark ? "text-white/75" : "text-aw-ink-soft"}`}>{nb(lead)}</p>
      )}
    </div>
  );
}

export const primaryButton =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-(--color-ink) px-6 py-4 text-center font-display text-[15px] font-semibold text-white transition-colors hover:bg-aw-indigo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo sm:px-7 sm:text-[16px]";

export const humanButton =
  "inline-flex items-center justify-center gap-2.5 rounded-full bg-aw-green px-6 py-4 text-center font-display text-[15px] font-semibold text-white transition-colors hover:bg-[#096a35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-green sm:px-7 sm:text-[16px]";

export const cardClass =
  "rounded-3xl border border-(--color-line) bg-white p-7 shadow-[0_1px_0_rgba(10,14,26,0.02),0_18px_40px_-28px_rgba(73,61,245,0.28)]";

/** Official WhatsApp glyph (Simple Icons, CC0), same path as the site's floating button. */
export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={`fill-current ${className}`}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/** Four-point sparkle used in the hero preview. Gradient ids are unique per use. */
export function Sparkle({ size = 56, id }: { size?: number; id: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#DA55FC" />
          <stop offset="0.5" stopColor="#493DF5" />
          <stop offset="1" stopColor="#00CEFD" />
        </linearGradient>
      </defs>
      <path
        d="M12 0C12.6 7.4 16.6 11.4 24 12C16.6 12.6 12.6 16.6 12 24C11.4 16.6 7.4 12.6 0 12C7.4 11.4 11.4 7.4 12 0Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}
