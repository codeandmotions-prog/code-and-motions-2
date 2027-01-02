import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, ExternalLink, Minus } from "lucide-react";
import { whatsappHref } from "@/data/aiWorkspace";
import { aiWorkspacePages, displayDate, getAwPage, type AwPageKey } from "@/data/aiWorkspacePages";
import { Eyebrow, SectionHead, WhatsAppIcon, cardClass, humanButton, nb, primaryButton } from "../ui";

/* -------------------------------------------------------------------------------------------------
 * Building blocks shared by the AI Workspace section pages. Server components only, no scripts.
 * They reuse the look of the main /ai-workspace page (colors, type, cards, tables).
 * ------------------------------------------------------------------------------------------------- */

export const linkClass =
  "font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 transition-colors hover:decoration-aw-indigo";

/* ---- Text with links: "[label](/path)" becomes a link; plain() gives the same text without the links (for structured data). ---- */

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** The text without the link markup, for structured data. */
export function plain(text: string): string {
  return text.replace(LINK, "$1");
}

/** Renders a string that may hold "[label](/path)" links. Internal links use the router; http links open in a new tab. */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(LINK)) {
    const start = m.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    const [, label, href] = m;
    if (href.startsWith("/")) {
      parts.push(
        <Link key={n++} href={href} className={linkClass}>
          {label}
        </Link>,
      );
    } else {
      parts.push(
        <a key={n++} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>,
      );
    }
    last = start + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** A body paragraph. */
export function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-4 max-w-3xl text-[16.5px] leading-[1.75] text-aw-ink-soft ${className}`}>{children}</p>;
}

/* ---- Hero ---- */

export type Fact = { label: string; value: ReactNode };
export type TocItem = { id: string; label: string };

export function Toc({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="On this page" className="mt-10 border-t border-(--color-line) pt-5">
      <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-muted">On this page</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              className="inline-flex rounded-full border border-(--color-line) bg-white px-3.5 py-1.5 text-[14px] font-medium text-aw-ink-soft transition-colors hover:border-aw-indigo/40 hover:text-aw-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aw-indigo"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * The top of every section page: breadcrumb, label, one H1, a one-paragraph answer (the text search and answer engines should
 * quote), two buttons, the "last updated" date, an "At a glance" card and a jump list.
 */
export function PageHero({
  pageKey,
  eyebrow,
  title,
  lead,
  facts,
  toc,
}: {
  pageKey: AwPageKey;
  eyebrow: string;
  title: ReactNode;
  lead: string;
  facts: Fact[];
  toc: TocItem[];
}) {
  const p = getAwPage(pageKey);
  return (
    <section aria-labelledby="page-heading" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 50% at 8% 0%, rgba(218,85,252,0.18), transparent 62%), radial-gradient(50% 45% at 96% 8%, rgba(0,206,253,0.20), transparent 62%), radial-gradient(60% 50% at 62% 100%, rgba(73,61,245,0.10), transparent 62%), linear-gradient(#fbfaff, #ffffff)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 pb-12 pt-5 lg:px-10 lg:pb-16 lg:pt-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-aw-muted">
          <Link href="/" className="transition-colors hover:text-(--color-ink)">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link href="/ai-workspace" className="transition-colors hover:text-(--color-ink)">
            AI Workspace
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-(--color-ink)" aria-current="page">
            {p.navLabel}
          </span>
        </nav>

        <div className="mt-7 grid items-start gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:gap-14">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-aw-indigo/20 bg-white/80 px-4 py-1.5 font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-indigo backdrop-blur">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-aw-indigo" />
              {eyebrow}
            </p>
            <h1
              id="page-heading"
              className="mt-6 text-balance font-display text-[clamp(2.05rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-(--color-ink)"
            >
              {title}
            </h1>
            <p data-answer className="mt-6 max-w-2xl text-[18px] leading-[1.7] text-aw-ink-soft">
              {nb(lead)}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/ai-workspace/signup" className={`${primaryButton} w-full sm:w-auto`}>
                Join early access
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={`${humanButton} w-full sm:w-auto`}>
                <WhatsAppIcon className="h-5 w-5" />
                Ask a human on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <p className="mt-6 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-aw-muted">
              Last updated <time dateTime={p.updated}>{displayDate(p.updated)}</time>
            </p>
          </div>

          <aside aria-label="At a glance" className={`${cardClass} min-w-0`}>
            <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-indigo">At a glance</p>
            <dl className="mt-3 divide-y divide-(--color-line)">
              {facts.map((f) => (
                <div key={f.label} className="py-3.5 first:pt-2 last:pb-1">
                  <dt className="font-label text-[11px] font-medium uppercase tracking-[0.1em] text-aw-muted">{f.label}</dt>
                  <dd className="mt-1 text-[15.5px] leading-[1.55] text-(--color-ink)">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <Toc items={toc} />
      </div>
    </section>
  );
}

/* ---- Sections ---- */

/** A page section with a heading and a one-or-two sentence answer under it. `id` is the jump-link address. */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  tone = "white",
  children,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "white" | "wash";
  children?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-24 py-14 lg:py-20 ${tone === "wash" ? "bg-aw-wash" : ""}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead id={`${id}-heading`} eyebrow={eyebrow} title={title} lead={lead} />
        {children}
      </div>
    </section>
  );
}

export function CheckList({ items, tone = "indigo" }: { items: ReactNode[]; tone?: "indigo" | "muted" }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 text-[16px] leading-[1.65] text-aw-ink-soft">
          {tone === "indigo" ? (
            <Check size={18} strokeWidth={2.2} aria-hidden="true" className="mt-[0.25em] shrink-0 text-aw-indigo" />
          ) : (
            <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-aw-muted" />
          )}
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** A plain statement box for honest notes ("what we do not promise"). */
export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-aw-indigo/20 bg-white p-7 shadow-[0_18px_40px_-28px_rgba(73,61,245,0.35)] sm:p-9">
      <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-(--color-ink)">{title}</h3>
      <div className="mt-3 text-[16.5px] leading-[1.75] text-aw-ink-soft">{children}</div>
    </div>
  );
}

/* ---- Tables (stack on phones, table from 768px; same pattern as the main page) ---- */

export function Yes({ note }: { note?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Check size={17} strokeWidth={2.4} aria-hidden="true" className="text-aw-indigo" />
      <span className="sr-only">Included</span>
      {note && <span>{note}</span>}
    </span>
  );
}

export function No() {
  return (
    <span className="inline-flex items-center text-aw-muted">
      <Minus size={17} aria-hidden="true" />
      <span className="sr-only">Not included</span>
    </span>
  );
}

export type Column = { label: string; highlight?: boolean };
export type Row = { label: ReactNode; cells: ReactNode[] };

export function DataTable({ caption, corner, columns, rows }: { caption: string; corner?: string; columns: Column[]; rows: Row[] }) {
  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-(--color-line) bg-white shadow-[0_18px_40px_-28px_rgba(73,61,245,0.28)]">
      <table className="block w-full border-collapse text-left md:table">
        <caption className="sr-only">{caption}</caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-(--color-line) bg-white">
            <th scope="col" className="p-5 font-label text-[12px] font-medium uppercase tracking-[0.1em] text-aw-muted">
              {corner ?? <span className="sr-only">Item</span>}
            </th>
            {columns.map((c) => (
              <th
                key={c.label}
                scope="col"
                className={`p-5 font-display text-[16.5px] font-semibold ${c.highlight ? "bg-aw-indigo/[0.06] text-aw-indigo" : "text-(--color-ink)"}`}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {rows.map((r, ri) => (
            <tr key={ri} className="block border-b border-(--color-line) last:border-b-0 md:table-row">
              <th
                scope="row"
                className="block px-5 pb-1 pt-5 text-left font-display text-[16px] font-semibold text-(--color-ink) md:table-cell md:w-[22%] md:p-5 md:align-top"
              >
                {r.label}
              </th>
              {r.cells.map((cell, ci) => (
                <td
                  key={ci}
                  className={`block px-5 py-2 text-[15.5px] leading-relaxed md:table-cell md:p-5 md:align-top ${
                    columns[ci]?.highlight ? "bg-aw-indigo/[0.06] font-medium text-(--color-ink)" : "text-aw-ink-soft"
                  }`}
                >
                  <span
                    className={`mb-0.5 block font-label text-[11px] uppercase tracking-[0.1em] md:hidden ${columns[ci]?.highlight ? "text-aw-indigo" : "text-aw-muted"}`}
                  >
                    {columns[ci]?.label}
                  </span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---- Quick answers ---- */

/** A short list of questions and direct answers. Questions are H3s; the answer is the first sentence. */
export function QuickAnswers({ id = "quick-answers", items, title = "Quick answers" }: { id?: string; items: { q: string; a: string }[]; title?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 bg-aw-wash py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.7fr_1.6fr] lg:gap-16 lg:px-10">
        <div>
          <Eyebrow>Questions</Eyebrow>
          <h2 id={`${id}-heading`} className="mt-3 text-balance font-display text-[clamp(1.6rem,2.8vw,2.3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-(--color-ink)">
            {title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-aw-ink-soft">
            More answers are on the <Link href="/ai-workspace/faq" className={linkClass}>AI Workspace FAQ page</Link>.
          </p>
        </div>
        <div className="divide-y divide-(--color-line) border-y border-(--color-line)">
          {items.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-(--color-ink)">{f.q}</h3>
              <p className="mt-2.5 text-[16.5px] leading-[1.7] text-aw-ink-soft">
                <Rich text={f.a} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Bottom of every page ---- */

/** Links to the other five pages, each with its own descriptive link text. */
export function ExploreMore({ current }: { current: AwPageKey }) {
  const others = aiWorkspacePages.filter((p) => p.key !== current);
  return (
    <section aria-labelledby="explore-heading" className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Eyebrow>Keep reading</Eyebrow>
        <h2 id="explore-heading" className="mt-3 text-balance font-display text-[clamp(1.6rem,2.8vw,2.3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-(--color-ink)">
          Explore the rest of the AI Workspace
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <li key={p.key}>
              <Link
                href={p.path}
                className={`${cardClass} group flex h-full flex-col transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(73,61,245,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo`}
              >
                <span className="font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-(--color-ink)">{nb(p.socialTitle)}</span>
                <span className="mt-2 flex-1 text-[15.5px] leading-[1.65] text-aw-ink-soft">{p.blurb}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-aw-indigo">
                  {p.navLabel}
                  <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[15.5px] leading-relaxed text-aw-ink-soft">
          Want the short version first? Read the <Link href="/ai-workspace" className={linkClass}>AI Workspace overview</Link>.
        </p>
      </div>
    </section>
  );
}

/** The closing call to action: join the list, or talk to a person. */
/** The band at the bottom of every AI Workspace page. The same words on every page, so the pages end the same way. */
export function CtaBand({ title = "Try the Code & Motions AI Workspace free", text }: { title?: string; text?: string }) {
  return (
    <section aria-labelledby="cta-heading" className="pb-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-(--color-ink) p-8 text-white sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(50% 60% at 0% 0%, rgba(135,49,250,0.38), transparent 65%), radial-gradient(45% 55% at 100% 100%, rgba(0,206,253,0.22), transparent 65%)",
            }}
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="cta-heading" className="text-balance font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.025em]">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-[17px] leading-[1.7] text-white/80">
                {text ?? "Join the early-access list and work with every AI expert in one private workspace, with human professionals a tap away on WhatsApp. Joining is free and needs no credit card."}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/ai-workspace/signup"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-center font-display text-[15px] font-semibold text-(--color-ink) transition-colors hover:bg-aw-wash focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Join early access
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={humanButton}>
                <WhatsAppIcon className="h-5 w-5" />
                Ask a human on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A small "source" line with an outside link. */
export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-1.5 text-[14.5px]`}>
      {children}
      <ExternalLink size={14} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
