import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/ai-workspace/pages/PageShell";
import { Callout, CtaBand, DataTable, ExploreMore, P, PageHero, QuickAnswers, Section, linkClass, plain } from "@/components/ai-workspace/pages/blocks";
import { cardClass } from "@/components/ai-workspace/ui";
import { aiWorkspace } from "@/data/aiWorkspace";
import { pageGraph, pageMetadata } from "@/lib/aiWorkspacePageSeo";

export const metadata: Metadata = pageMetadata("compare");

const lead =
  "Pick by the job. A general AI assistant such as ChatGPT or Claude suits open-ended chat, research and analysis. A freelance marketplace such as Fiverr or Upwork suits one specific creative style or a specialist you have vetted. The Code & Motions AI Workspace suits repeatable business jobs that need a saved brand profile, with a real team behind the AI.";

const byJob: { job: string; best: string; why: string }[] = [
  {
    job: "A quick question, a brainstorm or long research",
    best: "General AI assistant",
    why: "Open-ended chat is what these tools are made for, and you keep one place for every kind of question.",
  },
  {
    job: "A month of posts or product descriptions in your brand voice",
    best: "AI Workspace",
    why: "A saved brand profile and a short form mean every piece starts from the same voice, with no need to rewrite the request each time.",
  },
  {
    job: "An SEO check of one page, with a fix list",
    best: "AI Workspace",
    why: "The SEO Audit & Fix Pack returns a ranked list with ready-to-paste fixes, and a person can help with the parts it cannot do.",
  },
  {
    job: "A set of ad images with matching copy in several sizes",
    best: "AI Workspace",
    why: "Image & Ad Creative makes the options, headlines and sizes together, using your colors and logo.",
  },
  {
    job: "A Shopify store, a website or an app",
    best: "AI Workspace team, or a vetted freelancer",
    why: "Choose the workspace when this is one of several jobs and you want one account and one brief. Choose a freelancer you have already checked when it is a single job with a clear brief.",
  },
  {
    job: "An explainer video or animation",
    best: "AI Workspace team, or a video freelancer",
    why: "Our video team covers explainers, 3D and product animation, whiteboard, promo and corporate video. A marketplace works if you want to pick one animator's style from a portfolio.",
  },
  {
    job: "A one-of-a-kind illustration or a signature creative style",
    best: "Freelance marketplace",
    why: "You can browse portfolios and choose the exact style. A workspace works from your brand profile and a brief, not from one artist's hand.",
  },
  {
    job: "A quick code snippet or a bug question",
    best: "General AI assistant",
    why: "You get a fast answer in a chat. For a full web app, automation or internal tool, ask the Code & Motions software team.",
  },
  {
    job: "Help when a result goes wrong",
    best: "AI Workspace, or a freelancer",
    why: "Both put a person in reach: on WhatsApp in the workspace, or in the freelancer's chat. A general assistant is a chat with no person behind it, and any extra support depends on the provider's plan.",
  },
];

const assistantRows: { q: string; them: string; us: string }[] = [
  {
    q: "Who writes the request?",
    them: "You do, in a chat. A good result depends on a good request.",
    us: "A short form builds the detailed request for you: topic, goal, audience and tone, or a page address.",
  },
  {
    q: "How does it know your brand?",
    them: "Through memory, preferences and projects that you set up yourself.",
    us: "One brand profile, saved once and used by every studio.",
  },
  {
    q: "What do you walk away with?",
    them: "Answers, documents, code and designs, in whatever shape you ask for.",
    us: "Drafts, a ranked SEO fix list with a Fix Pack, and sets of ad images with copy.",
  },
  {
    q: "Which AI models run it?",
    them: "The provider's own models: Claude is made by Anthropic and ChatGPT by OpenAI.",
    us: "Several leading models, chosen per task, or picked by you.",
  },
  {
    q: "Who helps when it goes wrong?",
    them: "A help centre. Extra support depends on the provider's plan.",
    us: "A real person on WhatsApp, with a first-reply target of 5 minutes.",
  },
];

const marketplaceChecks: { check: string; market: string; us: string }[] = [
  {
    check: "Briefing effort",
    market: "You write a brief for each job and answer questions from each freelancer.",
    us: "One brand profile and short forms, so the same context is used for every job.",
  },
  {
    check: "Time to a first result",
    market: "Posting the job, waiting for replies and comparing proposals come before any work starts, so days or weeks are common.",
    us: "The AI starts straight away on what the studios cover. For the rest, a person replies on WhatsApp, with a first-reply target of 5 minutes.",
  },
  {
    check: "Revisions and continuity",
    market: "Each freelancer has their own process, and a new job can mean a new person who has not seen your earlier work.",
    us: "History and files keep earlier drafts, audits and images in one place, and the same team handles later work.",
  },
  {
    check: "Who is accountable",
    market: "You vet someone new for each job, and quality varies from one freelancer to the next.",
    us: "Leading AI models set up and tested by our team, with the Code & Motions agency team behind them.",
  },
  {
    check: "Where your files go",
    market: "Files and briefs end up spread across third-party chats and inboxes.",
    us: "A private account. Your drafts, audits and images stay private to you, and you can delete your history and your account.",
  },
];

const chooseCards = [
  {
    title: "Choose a general AI assistant if",
    items: [
      "You need one assistant for many kinds of work, including long research, analysis and quick coding.",
      "You are comfortable writing your own requests and setting up your own projects.",
      "You want the provider's own apps and tools.",
    ],
    accent: false,
  },
  {
    title: "Choose a freelance marketplace if",
    items: [
      "You need one very specific creative style, or a named specialist you have already vetted.",
      "You have a single one-off job with a clear brief and nothing else around it.",
      "You like to compare many portfolios and prices before you hire.",
    ],
    accent: false,
  },
  {
    title: "Choose the AI Workspace if",
    items: [
      "You have repeatable jobs: content, SEO fixes and ad images, with a bigger build now and then.",
      "You want one account, one brand profile and one history instead of many chats.",
      "You want a real team to message when the AI or the result is not right.",
      "You would rather pay a monthly plan than ask for a new quote for every job.",
    ],
    accent: true,
  },
];

const quick = [
  {
    q: "Should I cancel ChatGPT or Claude if I use the AI Workspace?",
    a: "Not necessarily. Keep a general assistant if you use it for research, analysis or quick coding questions. The AI Workspace covers repeatable business jobs such as content, SEO audits and ad creative, and the two work side by side.",
  },
  {
    q: "When is a freelancer still the better choice?",
    a: "When you need one specific creative style, a specialist you have already vetted, or a single one-off job with a clear brief. A marketplace lets you compare portfolios and pick the person, which a workspace does not.",
  },
  {
    q: "How does a plan compare with the cost of hiring separate freelancers?",
    a: "A plan is one monthly price: $0 for Free and from $18 for paid plans (provisional). Hiring a separate freelancer for video, SEO, Shopify and coding often adds up to $500 to $3,000+ in total, and every job is a new quote. They are different ways to pay, so compare the jobs you need, not only the price. See the [pricing page](/ai-workspace/pricing).",
  },
  {
    q: "Are these comparisons up to date?",
    a: `The details about Claude were checked on ${aiWorkspace.comparisonCheckedOn}, and the details about Fiverr and Upwork on ${aiWorkspace.marketplaceCheckedOn}. Providers change plans and features often, so confirm the details on each provider's own site before you decide.`,
  },
];

export default function ComparePage() {
  const graph = pageGraph({
    key: "compare",
    faq: quick.map((f) => ({ q: f.q, a: plain(f.a) })),
    extra: [
      {
        "@type": "ItemList",
        "@id": "https://codeandmotions.com/ai-workspace/compare#options",
        name: "Ways to get business content, SEO, ads and builds done",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "General AI assistant (ChatGPT, Claude)" },
          { "@type": "ListItem", position: 2, name: "Freelance marketplace (Fiverr, Upwork)" },
          { "@type": "ListItem", position: 3, name: "Code & Motions AI Workspace" },
        ],
      },
    ],
  });

  return (
    <PageShell graph={graph}>
      <PageHero
        pageKey="compare"
        eyebrow="Compare"
        title={
          <>
            Code &amp; Motions{" "}
            <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text text-transparent">AI Workspace vs</span> ChatGPT, Claude,
            Fiverr and Upwork
          </>
        }
        lead={lead}
        facts={[
          { label: "General AI assistant", value: "ChatGPT, Claude: best for open-ended chat, research, analysis and quick code" },
          { label: "Freelance marketplace", value: "Fiverr, Upwork: best for one specific style or a specialist you have vetted" },
          { label: "AI Workspace", value: "Best for repeatable business jobs with a brand profile, and a team behind the AI" },
          { label: "Details checked", value: `Claude ${aiWorkspace.comparisonCheckedOn}. Fiverr and Upwork ${aiWorkspace.marketplaceCheckedOn}` },
        ]}
        toc={[
          { id: "by-job", label: "Job by job" },
          { id: "cost", label: "How you pay" },
          { id: "vs-assistants", label: "Vs ChatGPT and Claude" },
          { id: "vs-marketplaces", label: "Vs Fiverr and Upwork" },
          { id: "choose", label: "How to choose" },
          { id: "quick-answers", label: "Quick answers" },
        ]}
      />

      <Section
        id="by-job"
        eyebrow="Job by job"
        title="Which one should you use for which job?"
        lead="No single tool is best at everything. This table names the best fit for common jobs and says why."
      >
        <DataTable
          caption="Common business jobs, and which option fits each best"
          corner="The job"
          columns={[{ label: "Best fit", highlight: true }, { label: "Why" }]}
          rows={byJob.map((r) => ({ label: r.job, cells: [r.best, r.why] }))}
        />
      </Section>

      <Section
        id="cost"
        eyebrow="How you pay"
        title="Three different ways to pay"
        lead="A subscription, a quote for each job and a monthly plan behave differently. What matters is what you need done, not only the headline price."
        tone="wash"
      >
        <DataTable
          caption="How you pay with a general AI assistant, a freelance marketplace and the AI Workspace"
          columns={[{ label: "General AI assistant" }, { label: "Freelance marketplace" }, { label: "AI Workspace", highlight: true }]}
          rows={[
            {
              label: "How you pay",
              cells: [
                "A subscription from the provider. Plans and prices are set by the provider, so check their pricing page.",
                "A quote for each job, from each freelancer you hire.",
                "A monthly plan: Free at $0, then Starter $18, Pro $80 and Team $180 a month (provisional). Quarterly costs 15% less and yearly 30% less.",
              ],
            },
            {
              label: "Typical total",
              cells: [
                "One subscription covers many uses, but writing the requests and checking the results is your work.",
                "Often $500 to $3,000+ in total when you hire a separate freelancer for video, SEO, Shopify and coding. Prices vary widely by freelancer and scope.",
                "One plan for the jobs the studios cover. C&M Team tasks are included: 6 on Starter, 12 on Pro and 30 on Team every 10 days.",
              ],
            },
            {
              label: "What to watch",
              cells: [
                "Usage limits depend on the provider's plan.",
                "Vetting, briefing and revisions for every new freelancer.",
                "Usage windows: a 6-hour session and a rolling 10-day allowance.",
              ],
            },
          ]}
        />
        <P>
          These are general descriptions, not quotes. The marketplace range is a typical total for several separate jobs, not the price of any one freelancer.
          The paid AI Workspace prices are provisional until payments open, and nothing can be bought yet. See the{" "}
          <Link href="/ai-workspace/pricing" className={linkClass}>plans and what paying ahead saves</Link>.
        </P>
      </Section>

      <Section
        id="vs-assistants"
        eyebrow="Vs ChatGPT and Claude"
        title="AI Workspace vs ChatGPT and Claude: five questions to ask"
        lead="ChatGPT and Claude are general-purpose AI assistants. The AI Workspace is a set of task-first business tools with human help on top. They solve different problems."
      >
        <DataTable
          caption="ChatGPT and Claude compared with the Code & Motions AI Workspace, question by question"
          corner="Question"
          columns={[{ label: "ChatGPT and Claude" }, { label: "AI Workspace", highlight: true }]}
          rows={assistantRows.map((r) => ({ label: r.q, cells: [r.them, r.us] }))}
        />
        <P>
          Many teams use both: a general assistant for open questions, and the workspace for the jobs they repeat. See every{" "}
          <Link href="/ai-workspace/features" className={linkClass}>feature of the workspace</Link> to judge the fit.
        </P>
      </Section>

      <Section
        id="vs-marketplaces"
        eyebrow="Vs Fiverr and Upwork"
        title="AI Workspace vs Fiverr and Upwork: five things to check before you hire"
        lead="Fiverr and Upwork are marketplaces where you hire a separate freelancer for each job. The AI Workspace puts AI and the Code & Motions team behind one account."
        tone="wash"
      >
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {marketplaceChecks.map((c) => (
            <li key={c.check} className={cardClass}>
              <h3 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-(--color-ink)">{c.check}</h3>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-muted">On a marketplace</dt>
                  <dd className="mt-1 text-[15.5px] leading-[1.65] text-aw-ink-soft">{c.market}</dd>
                </div>
                <div className="rounded-2xl bg-aw-indigo/[0.06] p-4">
                  <dt className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-indigo">In the AI Workspace</dt>
                  <dd className="mt-1 text-[15.5px] font-medium leading-[1.65] text-(--color-ink)">{c.us}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="choose"
        eyebrow="How to choose"
        title="How to choose, and how to use them together"
        lead="Start from the job you need done this month. If you already use a general assistant, keep it and add the workspace for the work you repeat."
      >
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {chooseCards.map((c) => (
            <div
              key={c.title}
              className={`rounded-3xl bg-white p-7 ${
                c.accent ? "border border-aw-indigo/25 shadow-[0_18px_40px_-28px_rgba(73,61,245,0.45)]" : "border border-(--color-line)"
              }`}
            >
              <h3 className="font-display text-[20px] font-semibold leading-snug tracking-[-0.015em] text-(--color-ink)">{c.title}</h3>
              <ul className="mt-4 space-y-3">
                {c.items.map((t) => (
                  <li key={t} className="flex gap-3 text-[15.5px] leading-[1.65] text-aw-ink-soft">
                    <span aria-hidden="true" className={`mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full ${c.accent ? "bg-aw-indigo" : "bg-aw-muted"}`} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 max-w-4xl">
          <Callout title="Where the AI Workspace is not the best choice">
            <p>
              It does not replace a general assistant for long research, analysis or building your own agents, and it does not offer one artist&rsquo;s signature
              style. It cannot promise rankings or sales. If those are what you need, use the tool built for them, and use the workspace for the rest. Read{" "}
              <Link href="/ai-workspace/why-code-and-motions#no-promises" className={linkClass}>what we do not promise</Link>.
            </p>
          </Callout>
        </div>
        <p className="mt-10 max-w-4xl text-[13.5px] leading-relaxed text-aw-muted">
          Claude is a trademark of Anthropic. ChatGPT is a trademark of OpenAI. Fiverr and Upwork are trademarks of their owners. Code &amp; Motions is not
          affiliated with or endorsed by any of them. The details about Claude were checked on {aiWorkspace.comparisonCheckedOn} and those about Fiverr and Upwork
          on {aiWorkspace.marketplaceCheckedOn}; plans, prices and features change.
        </p>
      </Section>

      <QuickAnswers items={quick} />
      <ExploreMore current="compare" />
      <CtaBand />
    </PageShell>
  );
}
