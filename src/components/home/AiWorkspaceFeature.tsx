import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, History, ImagePlus, LayoutDashboard, PenLine, ScanSearch, Send } from "lucide-react";
import { RevealGroup, RevealItem } from "./Reveal";
import { whatsappHref } from "@/data/aiWorkspace";
import { Sparkle, WhatsAppIcon } from "@/components/ai-workspace/ui";

const studios = [
  { name: "Content Studio", text: "Blog posts, landing pages, emails and ad copy in your voice.", Icon: PenLine, gradient: "linear-gradient(135deg,#DA55FC,#8731FA)" },
  { name: "SEO Audit & Fix Pack", text: "A ranked list of problems and ready-to-paste fixes.", Icon: ScanSearch, gradient: "linear-gradient(135deg,#493DF5,#256FFD)" },
  { name: "Image & Ad Creative", text: "Ad images and social visuals, sized for every channel.", Icon: ImagePlus, gradient: "linear-gradient(135deg,#256FFD,#00CEFD)" },
];

const sidebar = [
  { label: "Home", Icon: LayoutDashboard },
  { label: "Content Studio", Icon: PenLine },
  { label: "SEO Audit & Fix Pack", Icon: ScanSearch, active: true },
  { label: "Image & Ad Creative", Icon: ImagePlus },
  { label: "History", Icon: History },
];

const findings = [
  { level: "High", tone: "bg-[#fde8e8] text-[#9b1c1c]", title: "No canonical tag", fix: "Add one line to the page head." },
  { level: "Medium", tone: "bg-[#fff1d6] text-[#8a4b00]", title: "Title is too long", fix: "Shorten it to fit search results." },
  { level: "Low", tone: "bg-[#e8edf5] text-[#38465f]", title: "Images have no text", fix: "Add a short description to each." },
];

/**
 * Homepage feature band for the AI Workspace. Dark section so it reads as a product, not another service card.
 * The window on the right is a drawn illustration (decorative, hidden from assistive technology) with sample
 * content, and it is labelled as a preview. Uses the homepage font (Manrope).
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
        <RevealGroup>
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
            Write content, audit your SEO and create ad images in one workspace. When the AI isn&rsquo;t helping, a person from
            Code&nbsp;&amp;&nbsp;Motions joins you on WhatsApp. First reply target: 5 minutes.
          </RevealItem>

          <RevealItem as="ul" className="mt-8 space-y-4">
            {studios.map(({ name, text, Icon, gradient }) => (
              <li key={name} className="flex items-start gap-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.7)]"
                  style={{ background: gradient }}
                >
                  <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[16.5px] font-bold">{name}</p>
                  <p className="mt-0.5 text-[14.5px] leading-relaxed text-white/65">{text}</p>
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

        <RevealGroup>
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

              <div
                aria-hidden="true"
                className="relative overflow-hidden rounded-[26px] border border-white/60 bg-white text-(--color-ink) shadow-[0_50px_100px_-40px_rgba(0,0,0,0.85)]"
              >
                <div className="flex items-center gap-2 border-b border-(--color-line) bg-[#f7f8fc] px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffc94d]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3ed17f]" />
                  <span className="ml-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-(--color-ink-soft)">AI Workspace</span>
                  <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-aw-green px-3 py-1 text-[11px] font-semibold text-white">
                    <WhatsAppIcon className="h-3 w-3" />
                    Need a human?
                  </span>
                </div>

                <div className="grid sm:grid-cols-[190px_1fr]">
                  <aside className="hidden flex-col gap-1 border-r border-(--color-line) bg-[#fbfbfe] p-3 sm:flex">
                    <div className="mb-2 flex items-center gap-2 px-1.5 py-1">
                      <Image src="/images/ai-workspace/cm-mark.png" alt="" width={24} height={24} className="h-6 w-6" />
                      <span className="text-[13px] font-bold">Workspace</span>
                    </div>
                    {sidebar.map(({ label, Icon, active }) => (
                      <div
                        key={label}
                        className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-[12px] font-medium ${
                          active ? "bg-white text-(--color-ink) shadow-[0_6px_16px_-10px_rgba(73,61,245,0.6)] ring-1 ring-(--color-line)" : "text-(--color-ink-soft)"
                        }`}
                      >
                        <Icon size={15} strokeWidth={1.9} />
                        <span className="truncate">{label}</span>
                      </div>
                    ))}
                  </aside>

                  <div className="flex flex-col gap-4 p-4 sm:p-5">
                    <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-(--color-ink) px-4 py-3 text-[13px] leading-snug text-white">
                      Audit my pricing page and give me the fixes.
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4f1ff]">
                        <Sparkle size={18} id="aw-home-sparkle" />
                      </span>
                      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md border border-(--color-line) bg-white p-4 shadow-[0_14px_30px_-22px_rgba(73,61,245,0.5)]">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[13px] font-bold">SEO Audit &amp; Fix Pack</p>
                          <span className="rounded-full bg-[#f4f1ff] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#493DF5]">
                            Sample
                          </span>
                        </div>
                        <ul className="mt-3 space-y-2.5">
                          {findings.map((f) => (
                            <li key={f.title} className="flex items-start gap-2.5">
                              <span className={`mt-0.5 shrink-0 rounded-md px-2 py-[3px] text-[10px] font-bold uppercase leading-none tracking-[0.04em] ${f.tone}`}>
                                {f.level}
                              </span>
                              <span className="min-w-0 text-[12.5px] leading-snug">
                                <span className="font-semibold">{f.title}.</span> <span className="text-(--color-ink-soft)">{f.fix}</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] px-4 py-2 text-[12px] font-semibold text-white">
                          Open the Fix Pack
                          <ArrowRight size={13} />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-aw-green/25 bg-aw-green/[0.08] px-4 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#06210f]">
                        <WhatsAppIcon className="h-4 w-4" />
                      </span>
                      <p className="flex-1 text-[12.5px] leading-snug">
                        <span className="font-bold text-aw-green">Not what you needed?</span>{" "}
                        <span className="text-(--color-ink-soft)">Chat with a real person.</span>
                      </p>
                      <ArrowRight size={15} className="shrink-0 text-aw-green" />
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-(--color-line) bg-white py-1.5 pl-4 pr-1.5 shadow-[0_10px_24px_-18px_rgba(73,61,245,0.5)]">
                      <span className="flex-1 truncate text-[12px] text-aw-muted">
                        Describe what you need
                        <span className="aw-caret ml-0.5 inline-block h-[1em] w-px translate-y-[2px] bg-aw-indigo align-baseline" />
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-(--color-ink) text-white">
                        <Send size={13} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute -left-5 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-white/20 bg-[#0f1530]/95 px-4 py-2.5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.8)] backdrop-blur sm:flex lg:-left-9"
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
