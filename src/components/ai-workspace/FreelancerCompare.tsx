import type { ReactNode } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { aiWorkspace } from "@/data/aiWorkspace";
import { stackServices } from "@/data/aiWorkspaceStack";
import { SectionHead, Status, primaryButton } from "./ui";

type Row = { label: string; theirs: ReactNode; ours: ReactNode };

/** The five questions a buyer asks. The marketplace column describes the typical experience, not any one freelancer. */
const factors: Row[] = [
  {
    label: "Cost",
    theirs:
      "Often $500\u2013$3,000+ in total when you hire a separate freelancer for video, SEO, Shopify and coding. Prices vary widely by freelancer and scope.",
    ours: "Monthly plans from $18 (provisional until launch), plus a free Early Access plan. One plan instead of a new quote for every job.",
  },
  {
    label: "Speed",
    theirs: "Days or weeks: post the job, wait for replies, compare proposals, then wait for delivery.",
    ours: "The AI starts right away on what the studios cover. For everything else a real person from our team replies on WhatsApp, with a first-reply target of 5 minutes.",
  },
  {
    label: "Workflow",
    theirs: "Juggling separate chats and briefs for explainer videos, local, on-page and off-page SEO, Shopify, coding and marketing.",
    ours: "One private dashboard for all of it, with one brand profile and one history.",
  },
  {
    label: "Consistency and trust",
    theirs: "Hit-or-miss quality. Every freelancer works differently, and you vet someone new for each job.",
    ours: "Leading AI models, set up and tested by our team, with the real Code & Motions agency team behind them.",
  },
  {
    label: "Privacy",
    theirs: "Files and briefs scattered across third-party chats and inboxes.",
    ours: "A private account. Your drafts, audits and images stay private to you, and you can delete your history and your account.",
  },
];

const chooseMarketplace = [
  "You need one very specific creative style, or a named specialist you have already vetted.",
  "You have a single one-off job with a clear brief and nothing else around it.",
  "You like to compare many portfolios and prices before you hire.",
];

const chooseUs = [
  "You need several of these jobs, not just one.",
  "You want one account, one brand profile and one history instead of many chats.",
  "You want a real team to message when the AI or the result is not right.",
  "You would rather pay a plan than a new quote for every job. Plans start at $18 a month at launch.",
];

const linkClass =
  "font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 transition-colors hover:decoration-aw-indigo";

const cellBase = "block px-5 py-2 text-[15.5px] leading-relaxed md:table-cell md:p-5 md:align-top";

function TableHead({ first, a, b }: { first: string; a: string; b: string }) {
  return (
    <thead className="hidden md:table-header-group">
      <tr className="border-b border-(--color-line) bg-white">
        {first ? (
          <th scope="col" className="w-[20%] p-5 text-left font-label text-[12px] font-medium uppercase tracking-[0.1em] text-aw-muted">
            {first}
          </th>
        ) : (
          <td className="w-[20%] p-5" />
        )}
        <th scope="col" className="w-[36%] p-5 text-left font-display text-[17px] font-semibold text-(--color-ink)">
          {a}
        </th>
        <th scope="col" className="w-[44%] bg-aw-indigo/[0.06] p-5 text-left font-display text-[17px] font-semibold text-aw-indigo">
          {b}
        </th>
      </tr>
    </thead>
  );
}

function RowHeader({ children }: { children: ReactNode }) {
  return (
    <th
      scope="row"
      className="block px-5 pb-1 pt-5 text-left font-label text-[12px] font-medium uppercase tracking-[0.1em] text-aw-muted md:table-cell md:p-5 md:align-top md:text-[12.5px]"
    >
      {children}
    </th>
  );
}

function TheirsCell({ children }: { children: ReactNode }) {
  return (
    <td className={`${cellBase} text-aw-ink-soft`}>
      <span className="mb-0.5 block font-label text-[11px] uppercase tracking-[0.1em] text-aw-muted md:hidden">Fiverr / Upwork</span>
      {children}
    </td>
  );
}

function OursCell({ children }: { children: ReactNode }) {
  return (
    <td className={`${cellBase} bg-aw-indigo/[0.06] py-3 font-medium text-(--color-ink)`}>
      <span className="mb-0.5 block font-label text-[11px] uppercase tracking-[0.1em] text-aw-indigo md:hidden">AI Workspace</span>
      {children}
    </td>
  );
}

const tableWrap =
  "mt-6 overflow-hidden rounded-3xl border border-(--color-line) bg-white shadow-[0_18px_40px_-28px_rgba(73,61,245,0.28)]";
const tableClass = "block w-full border-collapse text-left md:table";
const rowClass = "block border-b border-(--color-line) last:border-b-0 md:table-row";

/** Code & Motions AI Workspace compared with hiring on Fiverr or Upwork: by decision factor, then service by service. */
export default function FreelancerCompare() {
  return (
    <section id="vs-fiverr-upwork" aria-labelledby="vs-fiverr-upwork-heading" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead
          id="vs-fiverr-upwork-heading"
          eyebrow="Compared with Fiverr and Upwork"
          title="Code & Motions AI Workspace vs Fiverr and Upwork: one workspace instead of a freelancer for every job"
          lead="Fiverr and Upwork are marketplaces where you hire a separate freelancer for each job. The Code & Motions AI Workspace is one private account where AI and a real agency team handle those same jobs. Both have a place. Here is how they differ on cost, speed, workflow, trust and privacy, and then service by service."
        />

        <h3 className="mt-12 font-display text-[24px] font-semibold tracking-[-0.02em] text-(--color-ink)">
          Side by side: cost, speed, workflow, trust and privacy
        </h3>
        <div className={tableWrap}>
          <table className={tableClass}>
            <caption className="sr-only">Hiring on Fiverr or Upwork compared with the Code &amp; Motions AI Workspace, factor by factor</caption>
            <TableHead first="" a="Fiverr / Upwork" b="Code & Motions AI Workspace" />
            <tbody className="block md:table-row-group">
              {factors.map((r) => (
                <tr key={r.label} className={rowClass}>
                  <RowHeader>{r.label}</RowHeader>
                  <TheirsCell>{r.theirs}</TheirsCell>
                  <OursCell>{r.ours}</OursCell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-14 font-display text-[24px] font-semibold tracking-[-0.02em] text-(--color-ink)">
          Service by service: who does what
        </h3>
        <p className="mt-3 max-w-3xl text-[16.5px] leading-[1.7] text-aw-ink-soft">
          The same six service areas, hired on a marketplace and handled in the workspace. The tags show which parts an AI
          studio does at early access and which parts our team does on request.
        </p>
        <div className={tableWrap}>
          <table className={tableClass}>
            <caption className="sr-only">The six service areas: hiring on Fiverr or Upwork compared with the Code &amp; Motions AI Workspace</caption>
            <TableHead first="Service" a="Hiring on Fiverr / Upwork" b="In the Code & Motions AI Workspace" />
            <tbody className="block md:table-row-group">
              {stackServices.map((s) => (
                <tr key={s.id} className={rowClass}>
                  <RowHeader>{s.tableName}</RowHeader>
                  <TheirsCell>{s.marketplace}</TheirsCell>
                  <OursCell>
                    <span className="block space-y-2">
                      {s.workspace.map((line) => (
                        <span key={line.text} className="block">
                          <Status kind={line.status} /> <span className="ml-1">{line.text}</span>
                        </span>
                      ))}
                    </span>
                  </OursCell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-(--color-line) bg-white p-7">
            <h3 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">Choose Fiverr or Upwork if</h3>
            <ul className="mt-4 space-y-3">
              {chooseMarketplace.map((t) => (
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
            <Link href="/ai-workspace/signup" className={`${primaryButton} mt-6 w-full sm:w-auto`}>
              Join early access
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-10 max-w-4xl space-y-3 text-[13.5px] leading-relaxed text-aw-muted">
          <p>
            <strong className="font-semibold text-aw-ink-soft">Where the cost range comes from.</strong> A single small gig can
            cost far less than the figure above, and a custom build can cost far more. Public price guides put{" "}
            <a href="https://cleancommit.io/blog/shopify-experts-costs/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Shopify store setup at about $500 to $2,000
              <ExternalLink size={12} aria-hidden="true" className="ml-1 inline" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            ,{" "}
            <a
              href="https://www.fiverr.com/resources/guides/costs/content-creator"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              animated explainer videos on Fiverr at about $168 to $1,260
              <ExternalLink size={12} aria-hidden="true" className="ml-1 inline" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            and{" "}
            <a
              href="https://www.fiverr.com/resources/guides/digital-marketing/what-does-seo-cost"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEO projects at $1,000 to $10,000
              <ExternalLink size={12} aria-hidden="true" className="ml-1 inline" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            . Hire two or three of those separately and the total adds up.
          </p>
          <p>
            The Fiverr and Upwork column describes the typical experience of hiring several freelancers; individual freelancers
            and results vary. Fiverr and Upwork are trademarks of their owners. Code &amp; Motions is not affiliated with or
            endorsed by either company. Information as of {aiWorkspace.marketplaceCheckedOn}; prices and features change.
          </p>
        </div>
      </div>
    </section>
  );
}
