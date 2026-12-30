import type { ReactNode } from "react";
import { aiWorkspace } from "@/data/aiWorkspace";
import { SectionHead } from "./ui";

const rows: { label: string; claude: ReactNode; ours: ReactNode }[] = [
  {
    label: "Made for",
    claude: "General-purpose assistant for writing, analysis, research and coding",
    ours: "Business jobs: marketing content, SEO audits and fixes, ad images, with our team for coding, Shopify and video",
  },
  {
    label: "You start with",
    claude: "A chat, plus Projects and tools you set up yourself",
    ours: "A task: pick a studio, fill a short form, get a finished result",
  },
  {
    label: "Brand voice",
    claude: "Memory, preferences and Projects you configure",
    ours: "One brand profile used by every studio",
  },
  {
    label: "AI models",
    claude: "Anthropic\u2019s Claude models",
    ours: "Several leading models, chosen per task",
  },
  {
    label: "What you walk away with",
    claude: "Answers, documents, code, designs",
    ours: "Drafts, a ranked SEO fix list with a Fix Pack, sets of ad images",
  },
  {
    label: "Help when it goes wrong",
    claude: "Help centre; extra support depends on the plan",
    ours: "A real person on WhatsApp, first reply within 5 minutes (our target)",
  },
  {
    label: "Price",
    claude: "Set by Anthropic\u2019s plans",
    ours: "From $18 a month at launch (provisional). Early Access is free.",
  },
];

const chooseClaude = [
  "You need one assistant for many kinds of work, including coding, long research and analysis.",
  "You are comfortable writing your own requests and setting up Projects.",
  "You want Anthropic\u2019s own tools and apps.",
];

const chooseUs = [
  "Your jobs are repeatable marketing tasks: content, SEO fixes, ad images.",
  "You want a finished result from a short form, not a blank chat.",
  "You want one brand profile across every output.",
  "You want a real person you can message when the AI gets it wrong.",
];

export default function Compare() {
  return (
    <section id="compare" aria-labelledby="compare-heading" className="scroll-mt-24 bg-aw-wash py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead
          id="compare-heading"
          eyebrow="Compared with Claude"
          title="How the Code & Motions AI Workspace is different from Claude"
          lead="Claude is a general-purpose AI assistant made by Anthropic. The Code & Motions AI Workspace is a business workspace with task-first tools for content, SEO and ad creative, our agency team for bigger builds, several AI models behind it, and real human agents on WhatsApp. They solve different problems, and many teams will use both."
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-(--color-line) bg-white shadow-[0_18px_40px_-28px_rgba(73,61,245,0.28)]">
          <table className="block w-full border-collapse text-left md:table">
            <caption className="sr-only">Claude compared with the Code &amp; Motions AI Workspace, row by row</caption>
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-(--color-line) bg-white">
                <td className="w-[19%] p-5" />
                <th scope="col" className="w-[38%] p-5 font-display text-[17px] font-semibold text-(--color-ink)">
                  Claude
                </th>
                <th
                  scope="col"
                  className="w-[43%] bg-aw-indigo/[0.06] p-5 font-display text-[17px] font-semibold text-aw-indigo"
                >
                  Code &amp; Motions AI Workspace
                </th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {rows.map((r) => (
                <tr key={r.label} className="block border-b border-(--color-line) last:border-b-0 md:table-row">
                  <th
                    scope="row"
                    className="block px-5 pb-1 pt-5 font-label text-[12px] font-medium uppercase tracking-[0.1em] text-aw-muted md:table-cell md:p-5 md:align-top md:text-[12.5px]"
                  >
                    {r.label}
                  </th>
                  <td className="block px-5 py-2 text-[15.5px] leading-relaxed text-aw-ink-soft md:table-cell md:p-5 md:align-top">
                    <span className="mb-0.5 block font-label text-[11px] uppercase tracking-[0.1em] text-aw-muted md:hidden">
                      Claude
                    </span>
                    {r.claude}
                  </td>
                  <td className="block bg-aw-indigo/[0.06] px-5 py-3 text-[15.5px] font-medium leading-relaxed text-(--color-ink) md:table-cell md:p-5 md:align-top">
                    <span className="mb-0.5 block font-label text-[11px] uppercase tracking-[0.1em] text-aw-indigo md:hidden">
                      AI Workspace
                    </span>
                    {r.ours}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-(--color-line) bg-white p-7">
            <h3 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">Choose Claude if</h3>
            <ul className="mt-4 space-y-3">
              {chooseClaude.map((t) => (
                <li key={t} className="flex gap-3 text-[16px] leading-[1.65] text-aw-ink-soft">
                  <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-aw-muted" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-aw-indigo/25 bg-white p-7 shadow-[0_18px_40px_-28px_rgba(73,61,245,0.45)]">
            <h3 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">
              Choose the Code &amp; Motions AI Workspace if
            </h3>
            <ul className="mt-4 space-y-3">
              {chooseUs.map((t) => (
                <li key={t} className="flex gap-3 text-[16px] leading-[1.65] text-aw-ink-soft">
                  <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-aw-indigo" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-(--color-ink)">Use both</h3>
            <p className="mt-2 text-[16px] leading-[1.7] text-aw-ink-soft">
              If you already use Claude for research, coding or analysis, keep it. Use the workspace for the repeatable
              jobs where you want a finished result, a saved brand profile and a person to call.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-(--color-ink)">And ChatGPT?</h3>
            <p className="mt-2 text-[16px] leading-[1.7] text-aw-ink-soft">
              The same answer applies. ChatGPT, made by OpenAI, is a general-purpose assistant. The workspace is a set of
              business tools with human help on top.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-(--color-ink)">What we are not</h3>
            <p className="mt-2 text-[16px] leading-[1.7] text-aw-ink-soft">
              We do not replace a general assistant for long research, analysis or building your own agents. We are the
              faster route for everyday business jobs, with a person behind them, and our team can take on the bigger
              builds.
            </p>
          </div>
        </div>

        <p className="mt-10 max-w-4xl text-[13.5px] leading-relaxed text-aw-muted">
          Claude is a trademark of Anthropic. ChatGPT is a trademark of OpenAI. Code &amp; Motions is not affiliated with
          or endorsed by either company. This comparison reflects public information as of {aiWorkspace.comparisonCheckedOn};
          plans and features change.
        </p>
      </div>
    </section>
  );
}
