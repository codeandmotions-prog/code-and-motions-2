import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { facts, whatsappHref } from "@/data/aiWorkspace";
import { demoScenarios } from "@/data/aiWorkspaceDemo";
import { WhatsAppIcon } from "../ui";

/**
 * The six service areas, in the same order, names, icons and colors as the sidebar of the animated demo on the
 * AI Workspace page. "AI studio" areas are done by an AI studio in the workspace at early access; "Our team" areas
 * are done by the Code & Motions team, on request (see src/data/aiWorkspaceStack.ts). No prices or times are promised.
 */
const serviceText: Record<string, string> = {
  coding: "Web apps, automations and internal tools, built by our software team.",
  shopify: "Shopify stores, custom websites, WordPress, WooCommerce and Elementor, built by our Shopify and web team.",
  "product-research": "Market angles and store-ready offers from our team.",
  seo: "Technical and on-page audits with a ranked fix list and a Fix Pack.",
  video: "Explainers, 3D, whiteboard, promo and corporate video from our video team.",
  marketing: "Content, ad creatives and social media assets in your brand voice and colors.",
};

const services = demoScenarios.map((s) => ({
  id: s.id,
  name: s.label,
  text: serviceText[s.id],
  who: s.who,
  Icon: s.Icon,
  gradient: s.gradient,
}));

const perks = ["Free to join", "No credit card", "Delete your data any time"];

/**
 * Sign-up shell: a slim top bar, a dark brand panel on the left and the form on the right.
 * On phones the brand panel shrinks to a short intro above the form.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="border-b border-(--color-line) bg-white">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:h-[72px]">
          <Link href="/" aria-label="Code & Motions home" className="flex shrink-0 items-center">
            <Image src="/images/logo-header-v2.png" alt="Code & Motions" width={1262} height={610} priority className="h-8 w-auto lg:h-10" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/ai-workspace"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-medium text-aw-ink-soft transition-colors hover:bg-aw-wash hover:text-(--color-ink)"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span className="sm:hidden">AI Workspace</span>
              <span className="hidden sm:inline">Back to AI Workspace</span>
            </Link>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-aw-green/30 bg-aw-green/[0.07] px-4 py-2 text-[14px] font-semibold text-aw-green transition-colors hover:bg-aw-green/[0.12] sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Need a human?
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          </div>
        </div>
      </header>

      <main className="grid flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <aside
          className="relative overflow-hidden bg-[#0a0e1a] px-6 py-10 text-white sm:px-10 lg:px-12 lg:py-16 xl:px-16"
          style={{
            backgroundImage:
              "radial-gradient(55% 45% at 0% 0%, rgba(218,85,252,0.38), transparent 62%), radial-gradient(55% 45% at 100% 8%, rgba(0,206,253,0.26), transparent 62%), radial-gradient(70% 50% at 50% 108%, rgba(73,61,245,0.5), transparent 62%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(70% 80% at 30% 20%, #000, transparent 75%)",
              WebkitMaskImage: "radial-gradient(70% 80% at 30% 20%, #000, transparent 75%)",
            }}
          />
          <div className="relative mx-auto max-w-xl lg:mx-0 lg:max-w-lg">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.07] px-4 py-1.5 font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-white/90 backdrop-blur">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-aw-cyan/60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-aw-cyan" />
              </span>
              Early access
            </p>

            <h1 className="mt-6 text-balance font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              Your AI workspace, with a{" "}
              <span className="bg-linear-to-r from-[#F08BFF] via-[#A98CFF] to-[#5FD8FF] bg-clip-text text-transparent">real human</span>{" "}
              on WhatsApp
            </h1>
            <p className="mt-5 text-[17px] leading-[1.7] text-white/75">
              Every service in one private workspace: AI studios for SEO, content and ad images, and our team for coding, Shopify,
              product research and video. When the AI isn&rsquo;t helping, a real person from Code&nbsp;&amp;&nbsp;Motions joins
              you on WhatsApp.
            </p>

            {/* Phones and tablets: all six services as compact tags */}
            <ul aria-label="The services" className="mt-7 flex flex-wrap gap-2 lg:hidden">
              {services.map(({ id, name, Icon, gradient }) => (
                <li key={id} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] py-1.5 pl-1.5 pr-3.5 text-[13.5px] font-medium text-white/90">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white" style={{ background: gradient }}>
                    <Icon size={13} strokeWidth={2} aria-hidden="true" />
                  </span>
                  {name}
                </li>
              ))}
            </ul>

            {/* Desktop: all six services with one line each */}
            <ul aria-label="The services" className="mt-8 hidden grid-cols-1 gap-x-6 gap-y-4 lg:grid">
              {services.map(({ id, name, text, who, Icon, gradient }) => (
                <li key={id} className="flex items-start gap-4">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)]"
                    style={{ background: gradient }}
                  >
                    <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-display text-[16.5px] font-semibold">
                      {name}
                      <span
                        className={`rounded-full px-2 py-0.5 font-label text-[10px] font-medium uppercase tracking-[0.1em] ${
                          who === "studio" ? "bg-white/12 text-white/85" : "bg-[#25D366]/15 text-[#7ff0ac]"
                        }`}
                      >
                        {who === "studio" ? "AI studio" : "Our team"}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[14.5px] leading-snug text-white/65">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 hidden rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur lg:block">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#06210f]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-[16.5px] font-semibold">A real person, not a chatbot</p>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-white/65">
                    First reply target: 5 minutes. Support hours: {facts.supportHours}.
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[14.5px] text-white/80">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Check size={17} strokeWidth={2.6} aria-hidden="true" className="text-aw-cyan" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section
          className="flex items-start justify-center px-5 py-10 sm:px-8 lg:py-16"
          style={{ background: "linear-gradient(#fbfaff, #ffffff 60%)" }}
        >
          <div className="w-full max-w-[34rem] rounded-[28px] border border-(--color-line) bg-white p-6 shadow-[0_1px_0_rgba(10,14,26,0.02),0_30px_70px_-34px_rgba(73,61,245,0.38)] sm:p-9">
            {children}
          </div>
        </section>
      </main>

      <footer className="border-t border-(--color-line) bg-white px-5 py-5 text-center text-[13px] text-aw-muted sm:px-8">
        © {new Date().getFullYear()} Code &amp; Motions &middot;{" "}
        <Link href="/privacy-policy" className="hover:text-(--color-ink)">Privacy Policy</Link> &middot;{" "}
        <Link href="/terms-and-conditions" className="hover:text-(--color-ink)">Terms and Conditions</Link>
      </footer>
    </div>
  );
}
