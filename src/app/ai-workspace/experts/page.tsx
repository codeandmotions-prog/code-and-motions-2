import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Sparkles, UserRound } from "lucide-react";
import PageShell from "@/components/ai-workspace/pages/PageShell";
import { CtaBand, ExploreMore, PageHero, QuickAnswers, Section, linkClass, plain } from "@/components/ai-workspace/pages/blocks";
import { WhatsAppIcon, humanButton } from "@/components/ai-workspace/ui";
import { whatsappHref } from "@/data/aiWorkspace";
import { getAwPage } from "@/data/aiWorkspacePages";
import { experts, type Expert } from "@/data/aiWorkspaceExperts";
import { pageGraph, pageMetadata } from "@/lib/aiWorkspacePageSeo";

export const metadata: Metadata = pageMetadata("experts");

const lead =
  "Every Code & Motions expert is an AI specialist backed by human professionals. The AI expert plans, drafts and checks the work inside your workspace. Our human experts take on the hands-on work that needs a person.";

const together: { title: string; text: string }[] = [
  {
    title: "Ask the AI expert",
    text: "Pick an expert in the workspace and describe the job. The AI expert answers right there: a plan, a draft, an audit, a script or a piece of code.",
  },
  {
    title: "Bring in a person",
    text: "When the work needs hands, ask the Code & Motions team from the same chat, or message a person on WhatsApp. Our first-reply target on WhatsApp is 5 minutes.",
  },
  {
    title: "A human expert takes over",
    text: "A human expert at Code & Motions picks up the job, using what the AI expert already prepared, so you do not explain it twice.",
  },
];

const quick = [
  {
    q: "Are the C&M Experts real people?",
    a: "The named experts in the workspace (Alex Morgan, Daniel Carter, Ryan Parker, Ethan Brooks, Khan and Ryan Mitchell) are AI assistants, and every screen says so. The human experts are the Code & Motions team behind them, and they do the hands-on work.",
  },
  {
    q: "What is the difference between an AI expert and a human expert?",
    a: "An AI expert works inside the workspace as soon as you ask: it plans, writes, checks and explains. A human expert is a person on the Code & Motions team who builds, runs, edits and delivers work that needs a person. Each expert page section lists both.",
  },
  {
    q: "How do I reach a human expert?",
    a: "Use the WhatsApp button on any workspace screen, or ask the team from inside a chat. The person sees what the AI expert prepared. Prices and turnaround times for team work are announced at launch.",
  },
  {
    q: "Which expert handles Shopify stores and websites?",
    a: "Khan covers Shopify and website development: Shopify stores, dropshipping stores, custom, WordPress, WooCommerce and Elementor websites. For finding products to sell, ask Ryan Mitchell, who covers product research.",
  },
  {
    q: "Can the experts promise rankings, sales or results?",
    a: "No. Nobody can promise a search ranking, a sale or an ad result, and this page does not. The experts plan the work, do it and report what changed.",
  },
];

/** The animated motion lines beside an expert's name. Purely decorative. */
function MotionLines({ e }: { e: Expert }) {
  return (
    <div className="ex-lines" aria-hidden="true" style={{ "--ex-c1": e.c1, "--ex-c2": e.c2 } as CSSProperties}>
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

const chip =
  "inline-flex items-center gap-2 rounded-full border border-(--color-line) bg-white px-4 py-2 text-[14px] font-semibold text-(--color-ink) transition-[border-color,transform] duration-200";

function ExpertCard({ e }: { e: Expert }) {
  const dot: CSSProperties = { background: `linear-gradient(135deg,${e.c1},${e.c2})` };
  return (
    <section id={e.id} aria-labelledby={`${e.id}-name`} className="scroll-mt-24">
      <div className="overflow-hidden rounded-[32px] border border-(--color-line) bg-white shadow-[0_40px_80px_-56px_rgba(73,61,245,0.45)]">
        <div className="px-6 pb-2 pt-9 sm:px-11">
          <p className="flex items-center gap-2.5 font-label text-[12px] font-medium uppercase tracking-[0.14em] text-aw-muted">
            <span aria-hidden="true" className="h-[9px] w-[9px] rounded-full" style={dot} />
            Expert {e.num} · AI expert + human experts
          </p>
          <div className="mt-3.5 flex flex-wrap items-center gap-x-7 gap-y-3">
            <h2
              id={`${e.id}-name`}
              className="shrink-0 font-display text-[clamp(2.6rem,6vw,4.25rem)] font-bold leading-none tracking-[-0.04em] text-(--color-ink)"
            >
              {e.name}
            </h2>
            <MotionLines e={e} />
          </div>
        </div>

        <div className="flex flex-wrap gap-x-9 gap-y-8 px-6 pb-9 pt-5 sm:px-11">
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.025em]" style={{ color: e.ink }}>
              {e.service}
            </h3>
            <p className="text-[17px] leading-[1.65] text-aw-ink-soft">{e.summary}</p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <Link
                href="/ai-workspace/signup"
                className="group inline-flex h-[46px] items-center gap-2.5 rounded-full bg-(--color-ink) px-6 text-[14.5px] font-bold text-white transition-transform duration-200 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo"
              >
                Chat with {e.firstName}
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[46px] items-center rounded-full border-[1.5px] border-aw-green px-6 text-[14.5px] font-bold text-aw-green transition-transform duration-200 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo"
              >
                Ask our team<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1.35_1_460px] flex-col gap-5">
            <h4 className="font-label text-[12px] font-medium uppercase tracking-[0.14em] text-aw-muted">What {e.firstName} can manage</h4>
            {e.groups.map((g) => (
              <div key={g.title} className="flex flex-col gap-2.5">
                <p className="text-[13px] font-bold" style={{ color: e.ink }}>
                  {g.title}
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {g.items.map((s) => (
                    <li key={s.label}>
                      {s.href ? (
                        <Link href={s.href} className={`${chip} hover:-translate-y-px hover:border-aw-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aw-indigo`}>
                          <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full" style={dot} />
                          {s.label}
                        </Link>
                      ) : (
                        <span className={chip}>
                          <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full" style={dot} />
                          {s.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {e.learn.length > 0 && (
              <p className="text-[15px] leading-[1.7] text-aw-ink-soft">
                Read more:{" "}
                {e.learn.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ", "}
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 border-t border-(--color-line) bg-aw-wash px-6 pb-9 pt-8 sm:px-11 md:grid-cols-2">
          <div className="rounded-[22px] border border-(--color-line) bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-xl text-white" style={dot}>
                <Sparkles size={19} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-aw-muted">AI expert</p>
                <h4 className="font-display text-[16.5px] font-bold leading-snug text-(--color-ink)">{e.name} plans, writes and checks</h4>
              </div>
            </div>
            <ul className="mt-4 flex flex-col gap-2.5">
              {e.ai.map((t) => (
                <li key={t} className="flex gap-2.5 text-[15px] leading-[1.5] text-aw-ink-soft">
                  <Check size={16} strokeWidth={2.4} aria-hidden="true" className="mt-[3px] shrink-0" style={{ color: e.ink }} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] border border-(--color-line) bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-(--color-ink) text-white">
                <UserRound size={19} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-aw-muted">Human experts</p>
                <h4 className="font-display text-[16.5px] font-bold leading-snug text-(--color-ink)">Our team does the hands-on work</h4>
              </div>
            </div>
            <ul className="mt-4 flex flex-col gap-2.5">
              {e.human.map((t) => (
                <li key={t} className="flex gap-2.5 text-[15px] leading-[1.5] text-aw-ink-soft">
                  <Check size={16} strokeWidth={2.4} aria-hidden="true" className="mt-[3px] shrink-0 text-(--color-ink)" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ExpertsPage() {
  const p = getAwPage("experts");
  const graph = pageGraph({
    key: "experts",
    faq: quick.map((f) => ({ q: f.q, a: plain(f.a) })),
    extra: [
      {
        "@type": "ItemList",
        "@id": `${p.url}#expert-list`,
        name: "Code & Motions experts and the services each one manages",
        itemListElement: experts.map((e, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            "@id": `${p.url}#${e.id}`,
            name: e.service,
            serviceType: e.service,
            description: `${e.summary} Manages: ${e.groups.flatMap((g) => g.items.map((s) => s.label)).join(", ")}.`,
            provider: { "@id": "https://codeandmotions.com/#organization" },
            url: `${p.url}#${e.id}`,
          },
        })),
      },
    ],
  });

  return (
    <PageShell graph={graph}>
      <PageHero
        pageKey="experts"
        eyebrow="C&M Experts"
        title={
          <>
            Meet the{" "}
            <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text text-transparent">C&amp;M Experts</span>: AI specialists backed by human
            professionals
          </>
        }
        lead={lead}
        facts={[
          { label: "What they are", value: "AI experts in the workspace, each backed by human professionals at Code & Motions" },
          { label: "Marketing", value: "Alex Morgan (Ads & Creative), Daniel Carter (SEO), Ryan Parker (Video & Animations)" },
          { label: "Build and research", value: "Ethan Brooks (Coding), Khan (Shopify & Website Development), Ryan Mitchell (Product Research)" },
          { label: "Human help", value: "A WhatsApp button on every screen" },
        ]}
        toc={[
          { id: "experts", label: "Choose an expert" },
          { id: "together", label: "How they work together" },
          { id: "quick-answers", label: "Quick answers" },
        ]}
      />

      <Section
        id="experts"
        eyebrow="The experts"
        title="Choose the expert for the job"
        lead="Each expert owns one service area. Pick the one that matches the job, and see what the AI expert and the human experts each handle."
      >
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {experts.map((e) => (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                className="group flex items-center gap-4 rounded-[20px] border border-(--color-line) bg-white px-5 py-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_20px_40px_-24px_rgba(73,61,245,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo"
              >
                <span
                  aria-hidden="true"
                  className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px] font-label text-[14px] font-medium text-white"
                  style={{ background: e.ink }}
                >
                  {e.num}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-display text-[20px] font-bold tracking-[-0.02em] text-(--color-ink)">{e.name}</span>
                  <span className="text-[14px] font-semibold" style={{ color: e.ink }}>
                    {e.service}
                  </span>
                </span>
                <ArrowDown size={18} aria-hidden="true" className="shrink-0 text-aw-muted" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <div className="space-y-10 pb-6 lg:space-y-12">
        <div className="mx-auto max-w-7xl space-y-10 px-6 lg:space-y-12 lg:px-10">
          {experts.map((e) => (
            <ExpertCard key={e.id} e={e} />
          ))}
        </div>
      </div>

      <Section
        id="together"
        eyebrow="How they work together"
        title="How the AI expert and the human experts work together"
        lead="The AI expert prepares the work right away inside the workspace. The human experts finish what needs a person."
        tone="wash"
      >
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {together.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-(--color-line) bg-white p-6">
              <span className="font-label text-[12px] font-medium uppercase tracking-[0.14em] text-aw-indigo">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">{s.title}</h3>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-aw-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={humanButton}>
            <WhatsAppIcon className="h-5 w-5" />
            Ask a human on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p className="text-[15.5px] leading-relaxed text-aw-ink-soft">
            See how the workspace runs day to day on the <Link href="/ai-workspace/how-it-works" className={linkClass}>How It Works page</Link>, or read{" "}
            <Link href="/ai-workspace/features#team-work" className={linkClass}>what the team does on request</Link>.
          </p>
        </div>
      </Section>

      <QuickAnswers items={quick} />
      <ExploreMore current="experts" />
      <CtaBand title="Start with the expert you need" />
    </PageShell>
  );
}
