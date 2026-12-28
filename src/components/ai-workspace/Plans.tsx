import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { whatsappHref } from "@/data/aiWorkspace";
import { Eyebrow, WhatsAppIcon } from "./ui";
import PricingGrid from "./PricingGrid";

const link = "font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo";

/**
 * The Pricing section, laid out like the reference page the owner chose: a short line, the billing toggle, four plan cards side by side
 * (badges, struck-through price, button, allowances, turnaround, checklist), then "Not sure which plan fits?" and "Need more?".
 * Early Access is the only final plan. The other three use PLACEHOLDER prices from src/data/pricing.ts and say so under the cards.
 */
export default function Plans() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-16 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className="rounded-[36px] border border-white px-5 py-9 sm:px-8 lg:px-8 lg:py-8"
          style={{
            background:
              "radial-gradient(55% 40% at 0% 0%, rgba(218,85,252,0.16), transparent 62%), radial-gradient(55% 40% at 100% 0%, rgba(0,206,253,0.18), transparent 62%), #f7f5ff",
          }}
        >
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center">
              <Eyebrow>Pricing</Eyebrow>
            </div>
            <h2 id="pricing-heading" className="mt-2 text-balance font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-(--color-ink)">
              Start free. Grow when you are ready.
            </h2>
            <p className="mt-2.5 text-[16px] leading-[1.6] text-aw-ink-soft">
              Early Access is free while we open the workspace, with{" "}
              <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text font-semibold text-transparent">a real human on WhatsApp</span>{" "}
              whenever the AI is not enough.
            </p>
          </div>

          <PricingGrid />

          <div className="mx-auto mt-8 max-w-2xl space-y-2 text-center text-[15.5px] leading-relaxed text-aw-ink-soft">
            <p>
              <strong className="font-semibold text-(--color-ink)">Not sure which plan fits?</strong>{" "}
              <a href={whatsappHref("Hi, I'm not sure which Code & Motions AI Workspace plan fits me.")} target="_blank" rel="noopener noreferrer" className={link}>
                Ask a real person on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
            <p>
              <strong className="font-semibold text-(--color-ink)">Need more than Team?</strong> Tell us what you need and a person will reply.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3.5">
            <Link
              href="/ai-workspace/signup"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] px-8 py-4 font-display text-[17px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(73,61,245,0.7)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo"
            >
              Join Early Access, it&apos;s free
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappHref("Hi, I have a question about the Code & Motions AI Workspace plans.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-aw-green"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Questions? Message us on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="max-w-2xl text-center text-[13.5px] leading-relaxed text-aw-muted" data-testid="pricing-note">
              Early Access is free to join and needs no credit card. The prices for Starter, Pro and Team are provisional and can change: paid plans open at launch, and nothing can be bought yet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
