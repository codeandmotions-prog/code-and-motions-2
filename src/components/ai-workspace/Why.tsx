import { ExternalLink } from "lucide-react";
import { Confirm, SectionHead, cardClass } from "./ui";

const reasons = [
  {
    title: "A blank chat box is not a workflow",
    text: "Good results from a general chatbot depend on writing a good request every time. Most owners do not have the time or the training. In the workspace you pick a job, fill in a short form (topic, audience, goal, tone), and the tool builds the detailed request for you.",
  },
  {
    title: "Separate tools cost time and money",
    text: "A writing tool, an SEO tool, an image tool and a general chatbot mean four logins, four bills and four places to lose your files. One workspace keeps your drafts, audits and images together, with one history you can search.",
  },
  {
    title: "AI output needs a second look",
    text: "AI can state wrong facts or miss your tone. Every result in the workspace is an editable draft with the request that produced it, so you can check it, change it and export it only when you are happy.",
  },
  {
    title: "Your brand voice should not reset every chat",
    text: "Save your business details once: what you sell, who you sell to, your tone, words you never use. Every tool starts from that profile, so the blog post, the ad copy and the product description sound like the same company.",
  },
  {
    title: "When the AI cannot fix it, you need a person",
    text: "The usual answer to a stuck AI task is a help article or a ticket. Here it is a real person on WhatsApp who joins within 5 minutes and helps you finish the job. That is the difference between a tool you try and a tool you rely on.",
  },
  {
    title: "You stay in control of your data",
    text: "You choose what the workspace stores and can delete your history.",
    confirm: true,
  },
];

export default function Why() {
  return (
    <section id="why" aria-labelledby="why-heading" className="scroll-mt-24 bg-aw-wash py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead
          id="why-heading"
          eyebrow="Why a workspace"
          title="Why businesses need an AI workspace, not just another chatbot"
          lead="Most small businesses already use AI, but few have made it part of daily work. An AI workspace closes that gap. It gives each job, such as a blog post, an SEO audit or a set of ad images, its own ready workflow, keeps one saved brand profile, and puts a real person on WhatsApp when the AI falls short."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr_1.3fr]">
          <div className={cardClass}>
            <p className="font-display text-[56px] font-bold leading-none tracking-[-0.03em] text-(--color-ink)">66%</p>
            <p className="mt-3 text-[16px] leading-relaxed text-aw-ink-soft">
              of U.S. small businesses now use AI, nearly three times the share in 2023.
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-aw-muted">
              U.S. Chamber of Commerce, Empowering Small Business 2026, as quoted by HubSpot.
            </p>
          </div>
          <div className={cardClass}>
            <p className="font-display text-[56px] font-bold leading-none tracking-[-0.03em] text-(--color-ink)">14%</p>
            <p className="mt-3 text-[16px] leading-relaxed text-aw-ink-soft">
              of owners say AI is fully embedded in their core operations.
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-aw-muted">Goldman Sachs survey, as quoted by HubSpot.</p>
          </div>
          <div className={`${cardClass} flex flex-col justify-between`}>
            <div>
              <p className="font-display text-[22px] font-semibold leading-snug tracking-[-0.01em] text-(--color-ink)">
                Using AI is easy now. Relying on it is the hard part. That is the job of this workspace.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-aw-ink-soft">
                The obstacles owners named were limited technical expertise, difficulty choosing tools and data privacy
                concerns. These figures are for U.S. small businesses.
              </p>
            </div>
            <a
              href="https://blog.hubspot.com/sales/small-business-ai-tools"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-[14px] font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 transition-colors hover:decoration-aw-indigo"
            >
              Source: HubSpot, updated 21 October 2026
              <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <ol className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title} className={cardClass}>
              <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-aw-indigo">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-[21px] font-semibold leading-snug tracking-[-0.015em] text-(--color-ink)">
                {r.title}
              </h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-aw-ink-soft">
                {r.text} {r.confirm && <Confirm id="privacyDeleteData" />}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-12 max-w-4xl text-balance font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-(--color-ink)">
          AI gives you speed. A workspace gives you consistency. A human gives you confidence. The Code &amp; Motions AI
          Workspace gives you all three.
        </p>
      </div>
    </section>
  );
}
