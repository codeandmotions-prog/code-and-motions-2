import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { whatsappHref } from "@/data/aiWorkspace";
import { stackServices } from "@/data/aiWorkspaceStack";
import { SectionHead, Status, WhatsAppIcon, cardClass, humanButton, primaryButton } from "./ui";

const flow = [
  { title: "Ask", text: "Tell the workspace, or message us on WhatsApp, what you need." },
  { title: "AI starts right away", text: "Where a studio covers the job, the AI starts on it straight away." },
  { title: "Our team takes the rest", text: "For coding, stores, research and video, a real person from Code & Motions picks it up." },
];

/** "The full service stack": all six service areas the workspace brings together, with an honest status on each part. */
export default function FullStack() {
  return (
    <section id="full-stack" aria-labelledby="full-stack-heading" className="scroll-mt-24 bg-aw-wash py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead
          id="full-stack-heading"
          eyebrow="The full service stack"
          title="One AI workspace for coding, Shopify, SEO, video and marketing"
          lead="Most businesses end up with a different freelancer for every job: a developer, a Shopify expert, an SEO specialist, a video animator and a designer. The Code & Motions AI Workspace puts all of these service areas behind one private login. AI studios handle content, SEO audits and ad creative, and our real agency team takes on the coding, store building, product research and video work, with a human on WhatsApp whenever you want one."
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stackServices.map(({ id, title, Icon, gradient, summary, includes, workspace, href, linkLabel }, i) => (
            <li key={id} className={`${cardClass} flex flex-col`}>
              <div className="flex items-center justify-between gap-4">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                  style={{ background: gradient }}
                >
                  <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="font-label text-[13px] font-medium tracking-[0.12em] text-aw-indigo">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-5 text-balance font-display text-[22px] font-semibold leading-snug tracking-[-0.02em] text-(--color-ink)">
                {title}
              </h3>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-aw-ink-soft">{summary}</p>

              <ul className="mt-5 space-y-2">
                {includes.map((t) => (
                  <li key={t} className="flex gap-2.5 text-[15px] leading-[1.55] text-aw-ink-soft">
                    <Check size={16} strokeWidth={2.2} aria-hidden="true" className="mt-[0.28em] shrink-0 text-aw-indigo" />
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex-1 space-y-3 border-t border-(--color-line) pt-5">
                <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-muted">
                  In the workspace
                </p>
                {workspace.map((line) => (
                  <p key={line.text} className="text-[15px] leading-[1.6] text-aw-ink-soft">
                    <Status kind={line.status} /> <span className="ml-1">{line.text}</span>
                  </p>
                ))}
              </div>

              <Link
                href={href}
                className="mt-6 inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 transition-colors hover:decoration-aw-indigo"
              >
                {linkLabel}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-3xl border border-aw-indigo/20 bg-white p-7 shadow-[0_18px_40px_-28px_rgba(73,61,245,0.35)] sm:p-9">
          <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-(--color-ink)">
            How a request moves through the workspace
          </h3>
          <ol className="mt-5 grid gap-5 md:grid-cols-3">
            {flow.map((f, i) => (
              <li key={f.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-aw-indigo/10 font-label text-[13px] font-medium text-aw-indigo">
                  {i + 1}
                </span>
                <div>
                  <p className="font-display text-[17px] font-semibold tracking-[-0.01em] text-(--color-ink)">{f.title}</p>
                  <p className="mt-1 text-[15.5px] leading-[1.6] text-aw-ink-soft">{f.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href="/ai-workspace/signup" className={`${primaryButton} w-full sm:w-auto`}>
              Join early access
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={`${humanButton} w-full sm:w-auto`}>
              <WhatsAppIcon className="h-5 w-5" />
              Not sure which one? Ask a human
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <p className="mt-8 max-w-4xl text-[14px] leading-relaxed text-aw-muted">
          <strong className="font-semibold text-aw-ink-soft">How to read the tags.</strong> &ldquo;At early access&rdquo; means
          an AI studio in the workspace does that part. &ldquo;On request&rdquo; means our team does the work when you ask for
          it. What each plan includes is on the plans above; the work our team does for bigger builds is quoted when you ask.
        </p>
      </div>
    </section>
  );
}
