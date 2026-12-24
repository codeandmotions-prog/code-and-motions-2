import Link from "next/link";
import { ArrowRight, Check, Clapperboard, Code2, Megaphone, PackageSearch, SearchCheck, Store } from "lucide-react";
import { RevealGroup, RevealItem } from "./Reveal";
import { whatsappHref } from "@/data/aiWorkspace";
import { WhatsAppIcon } from "@/components/ai-workspace/ui";
import PromptDemo from "@/components/ai-workspace/PromptDemo";

/** The six service areas. "early" = an AI studio does it at early access; "request" = our team does it on request. */
const services = [
  { name: "Coding & software", text: "Web apps, automations and internal tools.", Icon: Code2, gradient: "linear-gradient(135deg,#0B1C4D,#1547E0)", tags: ["request"] },
  { name: "Website & Shopify", text: "Store setup, layouts and product pages.", Icon: Store, gradient: "linear-gradient(135deg,#1547E0,#00CEFD)", tags: ["request"] },
  { name: "Product research", text: "Market angles and store-ready offers.", Icon: PackageSearch, gradient: "linear-gradient(135deg,#8731FA,#DA55FC)", tags: ["request"] },
  { name: "Full SEO suite", text: "Technical, on-page, off-page and local SEO.", Icon: SearchCheck, gradient: "linear-gradient(135deg,#493DF5,#256FFD)", tags: ["early", "request"] },
  { name: "Video & animation", text: "Explainer, 3D, whiteboard and promo video.", Icon: Clapperboard, gradient: "linear-gradient(135deg,#256FFD,#00CEFD)", tags: ["request"] },
  { name: "Marketing & visuals", text: "Content, ad creatives, social assets and brand graphics.", Icon: Megaphone, gradient: "linear-gradient(135deg,#DA55FC,#493DF5)", tags: ["early", "request"] },
] as const;

const tagText = { early: "Early access", request: "On request" } as const;

/**
 * Homepage feature band for the AI Workspace. Dark section so it reads as a product, not another service card.
 * The window on the right is the shared animated demo (a request is typed and a sample result appears), with
 * sample content, and it is labelled as a preview. Uses the homepage font (Manrope).
 */
export default function AiWorkspaceFeature() {
  return (
    <section
      id="ai-workspace"
      data-track-section="ai_workspace"
      aria-labelledby="ai-workspace-home-heading"
      className="relative overflow-hidden bg-[#0a0e1a] py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 55% at 8% 0%, rgba(218,85,252,0.34), transparent 62%), radial-gradient(48% 50% at 96% 20%, rgba(0,206,253,0.24), transparent 62%), radial-gradient(70% 55% at 55% 112%, rgba(73,61,245,0.5), transparent 62%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(75% 75% at 50% 40%, #000, transparent 78%)",
          WebkitMaskImage: "radial-gradient(75% 75% at 50% 40%, #000, transparent 78%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:px-10 xl:gap-16">
        <RevealGroup className="min-w-0">
          <RevealItem
            as="p"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.07] px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur"
          >
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#00CEFD]/60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00CEFD]" />
            </span>
            New · Early access
          </RevealItem>
          <RevealItem
            as="h2"
            id="ai-workspace-home-heading"
            className="mt-6 text-balance text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[44px] lg:text-[50px]"
          >
            The AI Workspace for business, with a{" "}
            <span className="bg-linear-to-r from-[#F08BFF] via-[#A98CFF] to-[#5FD8FF] bg-clip-text text-transparent">real human</span> on
            WhatsApp
          </RevealItem>
          <RevealItem as="p" className="mt-5 max-w-xl text-[17px] leading-[1.7] text-white/75">
            Coding, Shopify stores, product research, SEO, video and marketing in one private workspace. The AI starts right
            away, our team takes on the bigger jobs, and when the AI isn&rsquo;t helping a person from
            Code&nbsp;&amp;&nbsp;Motions joins you on WhatsApp. First reply target: 5 minutes.
          </RevealItem>

          <RevealItem as="ul" className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {services.map(({ name, text, Icon, gradient, tags }) => (
              <li key={name} className="flex items-start gap-3.5">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.7)]"
                  style={{ background: gradient }}
                >
                  <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[15.5px] font-bold leading-tight">{name}</p>
                  <p className="mt-1.5 flex flex-wrap gap-1.5">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] ${
                          t === "early" ? "bg-[#00CEFD]/15 text-[#7fe6ff]" : "border border-white/25 text-white/70"
                        }`}
                      >
                        {tagText[t]}
                      </span>
                    ))}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-white/65">{text}</p>
                </div>
              </li>
            ))}
          </RevealItem>

          <RevealItem className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/ai-workspace/signup"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-[15px] font-semibold text-(--color-ink) shadow-[0_18px_40px_-18px_rgba(135,49,250,0.8)] transition-colors hover:bg-[#f1efff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Join early access
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/ai-workspace"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              See how it works
            </Link>
          </RevealItem>
          <RevealItem as="p" className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-white/65">
            <span className="inline-flex items-center gap-1.5">
              <Check size={15} strokeWidth={2.6} aria-hidden="true" className="text-[#00CEFD]" />
              Free to join
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check size={15} strokeWidth={2.6} aria-hidden="true" className="text-[#00CEFD]" />
              No credit card
            </span>
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="min-w-0">
          <RevealItem as="div" className="relative mx-auto w-full max-w-[640px]">
            <figure>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 -z-0 rounded-[3rem] opacity-60 blur-3xl"
                style={{
                  background:
                    "radial-gradient(60% 60% at 15% 15%, rgba(218,85,252,0.5), transparent 70%), radial-gradient(60% 60% at 90% 90%, rgba(0,206,253,0.45), transparent 70%)",
                }}
              />

              <PromptDemo />

              <div
                aria-hidden="true"
                className="absolute -left-5 bottom-[4.25rem] hidden items-center gap-2.5 rounded-2xl border border-white/20 bg-[#0f1530]/95 px-4 py-2.5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.8)] backdrop-blur sm:flex lg:-left-9"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-[#06210f]">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white/60">Human reply target</span>
                  <span className="block text-[15px] font-extrabold">5 minutes</span>
                </span>
              </div>

              <figcaption className="relative mt-5 text-center text-[13px] text-white/55">
                Early access preview with sample content. Screens may change.{" "}
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white/85 underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  Ask a person on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </figcaption>
            </figure>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
