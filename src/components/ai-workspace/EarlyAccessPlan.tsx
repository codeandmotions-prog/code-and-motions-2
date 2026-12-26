import Link from "next/link";
import { ArrowRight, Check, Clock, Hourglass, UserRound } from "lucide-react";
import { whatsappHref } from "@/data/aiWorkspace";
import { earlyAccessPlan as plan } from "@/data/earlyAccessPlan";
import { humanButton, WhatsAppIcon } from "./ui";

const tick = <Check size={18} strokeWidth={2.4} aria-hidden="true" className="mt-[3px] shrink-0 text-aw-green" />;

/** Small "Opens soon" tag for the one allowance that is not connected yet. */
function SoonTag() {
  return (
    <span className="ml-2 inline-flex items-center rounded-full border border-aw-violet/30 px-2 py-0.5 align-middle font-label text-[11px] font-medium uppercase tracking-[0.1em] text-aw-violet">
      Opens soon
    </span>
  );
}

/** The two lists of the Early Access plan: what resets every 24 hours and what resets every 10 days. */
export function PlanLists({ headingLevel = 3 }: { headingLevel?: 3 | 4 }) {
  const H = `h${headingLevel}` as "h3" | "h4";
  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-10">
      <div>
        <H className="flex items-center gap-2 font-display text-[20px] font-semibold tracking-[-0.01em] text-(--color-ink)">
          <Clock size={19} aria-hidden="true" className="text-aw-indigo" />
          Every 24 hours
        </H>
        <p className="mt-1 text-[14.5px] text-aw-muted">Resets 24 hours after you first use it.</p>
        <ul className="mt-4 space-y-4">
          {plan.daily.map((d) => (
            <li key={d.id} className="flex gap-3">
              {tick}
              <div>
                <p className="text-[16.5px] font-semibold leading-snug text-(--color-ink)">
                  {d.label}
                  {d.soon && <SoonTag />}
                </p>
                <p className="mt-0.5 text-[15px] leading-relaxed text-aw-ink-soft">{d.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <H className="flex items-center gap-2 font-display text-[20px] font-semibold tracking-[-0.01em] text-(--color-ink)">
          <Hourglass size={19} aria-hidden="true" className="text-aw-indigo" />
          Every 10 days
        </H>
        <p className="mt-1 text-[14.5px] text-aw-muted">A rolling reset: each one comes back 10 days after you use it.</p>
        <ul className="mt-4 space-y-4">
          {plan.tenDay.map((d) => (
            <li key={d.id} className="flex gap-3">
              {tick}
              <div>
                <p className="text-[16.5px] font-semibold leading-snug text-(--color-ink)">{d.label}</p>
                <p className="mt-0.5 text-[15px] leading-relaxed text-aw-ink-soft">{d.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** What comes with the plan on top of the limits: a real human, and a status on video work. */
export function PlanIncluded() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {plan.included.map((i) => (
        <li key={i.id} className="flex gap-3 rounded-2xl border border-(--color-line) bg-white/70 p-4">
          <UserRound size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-aw-indigo" />
          <div>
            <p className="text-[16px] font-semibold leading-snug text-(--color-ink)">{i.label}</p>
            <p className="mt-0.5 text-[14.5px] leading-relaxed text-aw-ink-soft">{i.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The featured Early Access plan card (used on /pricing). */
export function PlanCard({ headingId }: { headingId: string }) {
  return (
    <div
      className="relative overflow-hidden rounded-[32px] border border-white p-7 shadow-[0_30px_80px_-40px_rgba(73,61,245,0.4)] sm:p-10 lg:p-12"
      style={{
        background:
          "radial-gradient(60% 70% at 0% 0%, rgba(218,85,252,0.18), transparent 65%), radial-gradient(60% 70% at 100% 100%, rgba(0,206,253,0.2), transparent 65%), #f7f5ff",
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
        <div className="max-w-2xl">
          <p className="inline-flex rounded-full bg-aw-indigo px-3 py-1 font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-white">Featured plan</p>
          <h2 id={headingId} className="mt-4 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-(--color-ink)">
            {plan.name}
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-aw-ink-soft">
            For founding users of the AI Workspace. Joining the list is free and needs no credit card. Prices for paid plans are announced at launch.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link
            href="/ai-workspace#early-access"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-(--color-ink) px-7 py-4 font-display text-[16px] font-semibold text-white transition-colors hover:bg-aw-indigo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo"
          >
            Join Early Access
            <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="mt-9 rounded-3xl border border-(--color-line) bg-white p-6 sm:p-8">
        <PlanLists />
      </div>

      <div className="mt-6">
        <p className="mb-3 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-aw-indigo">Included with the plan</p>
        <PlanIncluded />
      </div>
    </div>
  );
}

/** A compact version for the Early Access sign-up section on /ai-workspace. */
export function PlanSummary() {
  return (
    <div className="mt-8 rounded-3xl border border-(--color-line) bg-white/80 p-6" data-testid="plan-summary">
      <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-aw-indigo">What the Early Access plan includes</p>
      <p className="mt-3 text-[15.5px] font-semibold text-(--color-ink)">Every 24 hours</p>
      <ul className="mt-1.5 space-y-1 text-[15px] leading-relaxed text-aw-ink-soft">
        {plan.daily.map((d) => (
          <li key={d.id}>
            {d.label}
            {d.soon && <SoonTag />}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[15.5px] font-semibold text-(--color-ink)">Every 10 days</p>
      <ul className="mt-1.5 space-y-1 text-[15px] leading-relaxed text-aw-ink-soft">
        {plan.tenDay.map((d) => (
          <li key={d.id}>{d.label}</li>
        ))}
      </ul>
      <p className="mt-4 text-[14.5px] leading-relaxed text-aw-ink-soft">Plus a direct line to a real human expert on WhatsApp.</p>
      <Link href="/pricing" className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo">
        See the full plan and how the resets work
        <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </div>
  );
}

/** Green WhatsApp button used at the end of /pricing. */
export function HumanLink({ children }: { children: React.ReactNode }) {
  return (
    <a href={whatsappHref("Hi, I have a question about the Early Access plan of the Code & Motions AI Workspace.")} target="_blank" rel="noopener noreferrer" className={humanButton}>
      <WhatsAppIcon className="h-5 w-5" />
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
