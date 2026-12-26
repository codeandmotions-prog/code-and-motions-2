import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { whatsappHref } from "@/data/aiWorkspace";
import { Confirm, humanButton, primaryButton, WhatsAppIcon } from "./ui";
import PromptDemo from "./PromptDemo";
import { PlanPill } from "./EarlyAccessPlan";

export default function Hero() {
  return (
    <section aria-labelledby="aw-hero-heading" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 50% at 10% 4%, rgba(218,85,252,0.20), transparent 62%), radial-gradient(50% 45% at 92% 10%, rgba(0,206,253,0.22), transparent 62%), radial-gradient(60% 50% at 62% 100%, rgba(73,61,245,0.13), transparent 62%), linear-gradient(#fbfaff, #ffffff)",
        }}
      />

      <div className="aw-hero-wrap relative mx-auto max-w-7xl px-6 pb-14 pt-5 lg:px-10 lg:pb-12 lg:pt-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-medium text-aw-muted">
          <Link href="/" className="transition-colors hover:text-(--color-ink)">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-(--color-ink)" aria-current="page">
            AI Workspace
          </span>
        </nav>
        <PlanPill />
        </div>

        <div className="aw-hero-grid mt-5 grid items-start gap-12 lg:mt-4 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-aw-indigo/20 bg-white/80 px-4 py-1.5 font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-indigo backdrop-blur">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-aw-indigo/50 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-aw-indigo" />
              </span>
              <span className="sm:hidden">Early access · All-in-one AI Workspace</span>
              <span className="hidden sm:inline">Early access · All-in-one AI Workspace by Code &amp; Motions</span>
            </p>

            <h1
              id="aw-hero-heading"
              className="mt-6 text-balance font-display text-[clamp(2.25rem,3.5vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.03em] text-(--color-ink)"
            >
              The All-in-One AI Workspace for Business, With a{" "}
              <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text text-transparent">
                Real Human
              </span>{" "}
              on WhatsApp When AI Isn&rsquo;t Enough
              <span
                aria-hidden="true"
                className="aw-caret ml-1.5 inline-block h-[0.82em] w-[0.09em] translate-y-[0.08em] rounded-[1px] bg-aw-indigo align-baseline"
              />
            </h1>

            <p className="mt-6 max-w-xl text-[18px] leading-[1.7] text-aw-ink-soft">
              Write content, audit your SEO and create ad images in one private workspace, powered by leading AI models, and
              bring in our real team for coding, Shopify stores, product research and video. When the AI isn&rsquo;t
              helping, tap WhatsApp: a person from Code &amp; Motions connects within 5 minutes and helps you solve it.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/ai-workspace/signup" className={`${primaryButton} w-full sm:w-auto`}>
                Join early access
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={`${humanButton} w-full sm:w-auto`}>
                <WhatsAppIcon className="h-5 w-5" />
                Chat with a human on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            <p className="mt-6 max-w-xl text-[14.5px] leading-relaxed text-aw-muted">
              Built by Code &amp; Motions, an AI agency with a team in Sydney and Sargodha. No credit card needed to join
              the waitlist. <Confirm id="waitlistNoCard" />
            </p>
          </div>

          <figure className="aw-hero-demo relative mx-auto w-full min-w-0 max-w-[620px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(60% 60% at 20% 20%, rgba(218,85,252,0.35), transparent 70%), radial-gradient(60% 60% at 85% 80%, rgba(0,206,253,0.35), transparent 70%)",
              }}
            />
            <PromptDemo fit />
            <figcaption className="mt-3 text-center text-[13px] text-aw-muted lg:mt-2.5">
              Early access preview with sample content. Screens may change.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

