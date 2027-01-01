"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { whatsappHref } from "@/data/aiWorkspace";
import { freeFeatures, freePlan, planNote } from "@/data/earlyAccessPlan";
import { usageFootnote } from "@/data/pricing";
import { WhatsAppIcon } from "./ui";

/** Any button on the page can open the plan: it fires this event and the one dialog below listens. */
const OPEN_PLAN_EVENT = "aw-open-plan";

/** A button that opens the Free plan card. Used by the plans grid, the sign-up section and the FAQ. */
export function PlanButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(OPEN_PLAN_EVENT))}>
      {children}
    </button>
  );
}

/** One line of the Free plan checklist. `lead` is the bold start of the line. */
function Row({ lead, text }: { lead?: string; text: string }) {
  return (
    <li className="flex gap-2.5">
      <Check size={16} strokeWidth={2.6} aria-hidden="true" className="mt-[3px] shrink-0 text-aw-cyan" />
      <p className="min-w-0 text-[14.5px] leading-snug text-white">
        <span className="sr-only">Included: </span>
        {lead && <span className="font-semibold">{lead} </span>}
        <span className={lead ? "text-white/85" : undefined}>{text}</span>
      </p>
    </li>
  );
}

/** The Free plan card: its name, price and checklist (src/data/earlyAccessPlan.ts). Sized to sit inside one screen on a laptop. */
export function PlanCard({ headingId, onClose }: { headingId: string; onClose?: () => void }) {
  return (
    <div className="rounded-[28px] bg-[linear-gradient(135deg,#da55fc,#493df5_45%,#00cefd)] p-px shadow-[0_40px_90px_-30px_rgba(73,61,245,0.65)]">
      <div
        className="relative overflow-hidden rounded-[27px] p-6 text-white sm:p-8"
        style={{
          background:
            "radial-gradient(60% 75% at 0% 0%, rgba(218,85,252,0.30), transparent 62%), radial-gradient(55% 70% at 100% 100%, rgba(0,206,253,0.22), transparent 62%), linear-gradient(160deg,#151b3f,#0a0e1a)",
        }}
      >
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}

        <div className="grid gap-6 md:grid-cols-[0.82fr_1.3fr] md:gap-8">
          <div className="flex flex-col">
            <h2 id={headingId} className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.05] tracking-[-0.02em]">
              {freePlan.name}
            </h2>
            <p className="mt-2 text-[16px] leading-snug text-white/80">{freePlan.tagline}</p>
            <p className="mt-5 font-display text-[38px] font-bold leading-none tracking-[-0.03em] sm:text-[42px]">
              <span className="bg-linear-to-r from-white via-[#e6c7ff] to-aw-cyan bg-clip-text text-transparent">{freePlan.price}</span>
            </p>
            <p className="mt-2 text-[13.5px] leading-snug text-white/65">{freePlan.caption}</p>
            <p className="mt-4 text-[13px] leading-snug text-white/55">{planNote}</p>

            <div className="mt-6 flex flex-col gap-2.5 md:mt-auto md:pt-6">
              <Link
                href="/ai-workspace/signup"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-display text-[15px] font-semibold text-(--color-ink) transition-colors hover:bg-[#efe9ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {freePlan.tagline}
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappHref("Hi, I have a question about the Free plan of the Code & Motions AI Workspace.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-aw-green px-6 py-3 font-display text-[14.5px] font-semibold text-white transition-colors hover:bg-[#096a35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-green-bright"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                Ask a human on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm sm:p-6">
            <ul className="space-y-3.5">
              {freeFeatures.map((f) => (
                <Row key={f.text} {...f} />
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] leading-snug text-white/55">{usageFootnote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * The one dialog on /ai-workspace. It opens from any PlanButton and from the address #plan (so an old /pricing link,
 * which redirects to /ai-workspace#plan, opens it too). Escape, the X and a click outside close it.
 */
export function PlanDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      const d = ref.current;
      if (d && !d.open) d.showModal();
    };
    const fromHash = () => {
      if (window.location.hash === "#plan") open();
    };
    window.addEventListener(OPEN_PLAN_EVENT, open);
    window.addEventListener("hashchange", fromHash);
    fromHash();
    return () => {
      window.removeEventListener(OPEN_PLAN_EVENT, open);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="plan-dialog-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onClose={() => {
        if (window.location.hash === "#plan") window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }}
      className="m-auto w-[min(980px,calc(100vw-1.25rem))] max-w-none overflow-visible border-0 bg-transparent p-0 text-left backdrop:bg-[#0a0e1a]/65 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[calc(100dvh-1.25rem)] overflow-y-auto rounded-[28px]">
        <PlanCard headingId="plan-dialog-heading" onClose={close} />
      </div>
    </dialog>
  );
}
