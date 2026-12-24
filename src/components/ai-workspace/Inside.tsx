import type { ReactNode } from "react";
import { ImagePlus, PenLine, ScanSearch, type LucideIcon } from "lucide-react";
import { SectionHead, Status, cardClass } from "./ui";

type Item = { label: string; text: ReactNode; status?: "now" | "next" | "request" };
type Studio = { name: string; Icon: LucideIcon; gradient: string; items: Item[]; goodFor: string };

const studios: Studio[] = [
  {
    name: "Content Studio",
    Icon: PenLine,
    gradient: "linear-gradient(135deg,#DA55FC,#8731FA)",
    items: [
      {
        label: "What it does",
        status: "now",
        text: "Turns a short brief into a finished draft in your voice: blog posts, landing-page copy, product descriptions, social posts, emails and ad copy. You choose the goal, audience and tone; the studio builds the detailed request and writes the draft.",
      },
      {
        label: "What you get",
        status: "now",
        text: "An editable draft, a suggested title and meta description for web content, and export as a document.",
      },
      { label: "What you get next", status: "next", text: "A content calendar, and repurposing one post into several formats." },
    ],
    goodFor: "Owners who write their own content, marketing teams that need first drafts fast, agencies producing for several clients.",
  },
  {
    name: "SEO Audit & Fix Pack",
    Icon: ScanSearch,
    gradient: "linear-gradient(135deg,#493DF5,#256FFD)",
    items: [
      {
        label: "What it does",
        status: "now",
        text: "You enter a page address. The workspace reads the page and checks titles, descriptions, headings, canonical tags, indexability, structured data, internal links, image text and how clearly the page answers a question, which is what AI answers pick up on.",
      },
      {
        label: "What you get",
        status: "now",
        text: "A ranked list of problems (high, medium, low) and a Fix Pack: new titles and descriptions, ready-to-paste structured data, a rewritten opening paragraph and FAQ drafts, each marked with where to paste it.",
      },
      {
        label: "What it does not do",
        text: "It reads your pages. It does not have private ranking data and it cannot promise rankings.",
      },
      { label: "Keyword volume data", status: "next", text: "Only if a data source is connected." },
    ],
    goodFor: "Small-business websites, online stores and agencies that need an audit they can act on the same day.",
  },
  {
    name: "Image & Ad Creative",
    Icon: ImagePlus,
    gradient: "linear-gradient(135deg,#256FFD,#00CEFD)",
    items: [
      {
        label: "What it does",
        status: "now",
        text: "Creates ad images, social visuals and product scenes from a short description, then resizes them for the formats you need (square, story, banner). Uses your brand colors and logo from the brand profile.",
      },
      {
        label: "What you get",
        status: "now",
        text: "A set of image options with matching headline and ad copy variants, ready to download.",
      },
      { label: "What you get next", status: "next", text: "Background removal and bulk variations." },
    ],
    goodFor: "Shops, local services and agencies that need many ad variations without a design queue.",
  },
];

const shared: Item[] = [
  { label: "Brand profile", status: "now", text: "Your business, audience, tone and banned words, saved once and used by every studio." },
  {
    label: "Model choice",
    status: "now",
    text: "Leave it on Auto or pick a model for the job. The workspace runs on several leading AI models.",
  },
  { label: "History and files", status: "now", text: "Every draft, audit and image in one searchable place." },
  { label: "Human help on WhatsApp", status: "now", text: "One button on every screen." },
  { label: "Team seats and shared brand profiles", status: "next", text: "For agencies and teams." },
  {
    label: "Custom workflows built by our team",
    status: "request",
    text: "Through Code & Motions\u2019 AI services.",
  },
];

export default function Inside() {
  return (
    <section id="inside" aria-labelledby="inside-heading" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead
          id="inside-heading"
          eyebrow="What is inside"
          title="What is inside the Code & Motions AI Workspace"
          lead="The workspace opens with three AI studios, one shared brand profile and one human-help button. Content Studio writes, SEO Audit & Fix Pack finds and fixes search problems, and Image & Ad Creative makes the visuals. Coding, store building, product research and video are handled by our team through the same workspace, and every screen has a WhatsApp button that reaches a real person."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {studios.map(({ name, Icon, gradient, items, goodFor }) => (
            <article key={name} className={`${cardClass} flex flex-col`}>
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                style={{ background: gradient }}
              >
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-[24px] font-semibold tracking-[-0.02em] text-(--color-ink)">{name}</h3>

              <dl className="mt-5 flex flex-1 flex-col gap-5">
                {items.map((it) => (
                  <div key={it.label}>
                    <dt className="flex flex-wrap items-center gap-2">
                      <span className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-muted">
                        {it.label}
                      </span>
                      {it.status && <Status kind={it.status} />}
                    </dt>
                    <dd className="mt-1.5 text-[15.5px] leading-[1.65] text-aw-ink-soft">{it.text}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-6 border-t border-(--color-line) pt-5 text-[15px] leading-relaxed text-aw-ink-soft">
                <span className="font-semibold text-(--color-ink)">Good for. </span>
                {goodFor}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-(--color-ink)">
            Shared across the workspace
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shared.map((s) => (
              <li key={s.label} className="rounded-2xl border border-(--color-line) bg-aw-wash p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-[17px] font-semibold tracking-[-0.01em] text-(--color-ink)">{s.label}</p>
                  {s.status && <Status kind={s.status} />}
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-aw-ink-soft">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
