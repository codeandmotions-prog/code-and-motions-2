import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Building2, LayoutGrid, ListChecks, Palette, ShieldCheck, UserRound, Wallet, type LucideIcon } from "lucide-react";
import PageShell from "@/components/ai-workspace/pages/PageShell";
import { CheckList, Callout, CtaBand, ExploreMore, P, PageHero, QuickAnswers, Section, linkClass, plain } from "@/components/ai-workspace/pages/blocks";
import { Open, cardClass } from "@/components/ai-workspace/ui";
import { pageGraph, pageMetadata } from "@/lib/aiWorkspacePageSeo";

export const metadata: Metadata = pageMetadata("why");

const lead =
  "Businesses choose the Code & Motions AI Workspace because it pairs AI tools for everyday marketing jobs with the agency team that builds real software, stores and videos, all in one private login. When the AI gets stuck, a real person joins you on WhatsApp instead of leaving you with a help article.";

const frictions = [
  {
    title: "Good results depend on how you ask",
    text: "A general chatbot gives a good answer when the request is good. Writing a good request every time is a skill, and it takes time most owners do not have.",
  },
  {
    title: "The tools and freelancers multiply",
    text: "A writing tool, an SEO tool, an image tool, a chatbot, and then a freelancer for the parts AI cannot do. That is many logins, many bills and many places where your files end up.",
  },
  {
    title: "Nobody owns a result that goes wrong",
    text: "When an AI answer is wrong or a tool gets stuck, the usual options are a help article or a support ticket. You are left to fix it yourself.",
  },
];

type Reason = { Icon: LucideIcon; title: string; text: ReactNode; proof: { label: string; href: string } };

const reasons: Reason[] = [
  {
    Icon: UserRound,
    title: "A real person, not only a chatbot",
    text: (
      <>
        Every AI gets things wrong sometimes. The workspace has a WhatsApp button on every screen, and a member of the Code &amp; Motions team
        joins the chat. Our first-reply target is 5 minutes, and support hours are <Open fact="supportHours" />. It is a target, not a legal
        guarantee, and the people answering are the ones who build for clients, not a bot.
      </>
    ),
    proof: { label: "See how the hand-off works", href: "/ai-workspace/how-it-works#stuck" },
  },
  {
    Icon: Building2,
    title: "An agency stands behind the AI",
    text: "The workspace is built by Code & Motions, an AI agency with a team in Sydney and Sargodha. The same team designs and builds AI agents, automation, chatbots, voice agents, websites and software for businesses in the USA, UK, Europe and Australia. When a job is bigger than an AI studio can do, the people who do that work for clients pick it up.",
    proof: { label: "About the Code & Motions team", href: "/about" },
  },
  {
    Icon: LayoutGrid,
    title: "One login for the whole job list",
    text: "Most businesses end up with a developer, a Shopify expert, an SEO specialist, a video animator and a designer, each needing their own brief. The workspace keeps coding, website and store building, product research, SEO, video and marketing visuals behind one private account, one brand profile and one history.",
    proof: { label: "See the work by service area", href: "/ai-workspace/features#team-work" },
  },
  {
    Icon: ListChecks,
    title: "You start from the task, not from a blank chat",
    text: "Each job has a short form: the topic, the goal, the audience and the tone, or a page address to audit. The studio turns that into the detailed request, so you can get a usable first draft without learning how to write prompts.",
    proof: { label: "Walk through the steps", href: "/ai-workspace/how-it-works#steps" },
  },
  {
    Icon: Palette,
    title: "Your brand voice is saved once",
    text: "Tell the workspace what you sell, who you sell to, your tone, the words you never use, and your colors and logo. Every studio starts from that profile, so a blog post, an ad and a product description sound like the same company.",
    proof: { label: "Read about the brand profile", href: "/ai-workspace/features#shared" },
  },
  {
    Icon: ShieldCheck,
    title: "Results you can check before you use them",
    text: "Drafts are editable, the SEO audit is a ranked list with a note on where each fix goes, and images come as options. You read, change and export when you are satisfied. We also say plainly what the tools cannot do: AI can be wrong, and no tool can promise rankings.",
    proof: { label: "See what each studio gives back", href: "/ai-workspace/features#studios" },
  },
  {
    Icon: Wallet,
    title: "A plan that starts at $0",
    text: "The Free plan costs $0 and needs no credit card. Paid plans (Starter $18, Pro $80 and Team $180 a month) are provisional until payments open, and paying quarterly or yearly costs less. Usage limits reset on rolling windows, so you always know when AI usage comes back.",
    proof: { label: "Compare the plans", href: "/ai-workspace/pricing" },
  },
];

const whoFor = [
  { who: "You run the business and write your own content", start: "Start with Content Studio: four weeks of posts in your tone, or product descriptions in one voice." },
  { who: "You sell products online", start: "Start with Image & Ad Creative and your product pages, and ask our team about a Shopify store setup." },
  { who: "You run a local service business", start: "Start with an SEO audit of your main service page, then steady social content." },
  { who: "You lead marketing", start: "Use the studios for first drafts and audits, and keep a person on call for the rest." },
  { who: "You work for several clients", start: "Use it for production work. Team seats and shared brand profiles are coming next." },
];

const notFor = [
  "You need one very specific creative style, or a named specialist you have already vetted.",
  "You want a tool that promises rankings, traffic or sales.",
  "You only need a general assistant for long research, analysis or building your own agents.",
  "You need shared team seats today. They are coming next.",
];

const noPromises = [
  "Rankings. No tool can promise them. The SEO Audit & Fix Pack finds the problems that hold a page back and gives you the fixes.",
  "Sales. Product research reduces guesswork. It does not remove risk, and no one can promise that a product will sell.",
  "An exact reply time. Five minutes is our first-reply target on WhatsApp, not a legal guarantee. At a very busy moment a reply can take longer.",
  "Models we built. The workspace uses several leading AI models and picks one for each task. We do not claim to have trained them.",
  "That everything is automated. Bigger builds are done by people, and some work still suits a specialist you choose yourself.",
  "Features that do not exist yet. Anything planned is marked Coming next on the features page.",
];

const quick = [
  {
    q: "Who is behind the Code & Motions AI Workspace?",
    a: "Code & Motions, an AI agency with a team in Sydney and Sargodha. The same team builds AI agents, automation, chatbots, voice agents, websites and software for clients, and members of that team answer the WhatsApp chat. [About Code & Motions](/about) has more.",
  },
  {
    q: "Is the AI Workspace only AI, or are real people involved?",
    a: "Both. AI studios do the everyday jobs, and real people from Code & Motions do the bigger builds on request and join you on WhatsApp when the AI is not enough. The chat is answered by people, not by a bot.",
  },
  {
    q: "Who should not use the AI Workspace?",
    a: "If you need one specific creative style from a named artist, a guaranteed ranking or sales result, or only a general assistant for research and analysis, another tool may suit you better. The [comparison page](/ai-workspace/compare) shows which tool fits which job.",
  },
  {
    q: "What does early access mean for me?",
    a: "The workspace is opening in stages. You can join the early-access list for free with no credit card, and we invite people as spots open. The first release has AI studios for content, SEO audits and ad creative, with our team covering the rest on request. Paid plans cannot be bought yet. See [how it works](/ai-workspace/how-it-works) for the steps.",
  },
];

export default function WhyPage() {
  const graph = pageGraph({ key: "why", faq: quick.map((f) => ({ q: f.q, a: plain(f.a) })) });
  return (
    <PageShell graph={graph}>
      <PageHero
        pageKey="why"
        eyebrow="Why Code & Motions"
        title={
          <>
            Why businesses choose the Code &amp; Motions{" "}
            <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text text-transparent">AI Workspace</span>
          </>
        }
        lead={lead}
        facts={[
          { label: "What it is", value: "A browser-based, all-in-one AI workspace for businesses" },
          { label: "Built by", value: "Code & Motions, an AI agency with a team in Sydney and Sargodha" },
          { label: "Human help", value: <>WhatsApp, first-reply target 5 minutes, <Open fact="supportHours" /></> },
          { label: "Stage", value: "Early access. Joining the list is free, with no credit card" },
          { label: "Cost", value: "Free plan at $0. Paid plans from $18 a month (provisional)" },
        ]}
        toc={[
          { id: "problem", label: "The problem" },
          { id: "reasons", label: `${reasons.length} reasons` },
          { id: "who-for", label: "Who it suits" },
          { id: "early-access", label: "Early access" },
          { id: "no-promises", label: "What we do not promise" },
          { id: "quick-answers", label: "Quick answers" },
        ]}
      />

      <Section
        id="problem"
        eyebrow="The problem"
        title="AI is easy to try and hard to rely on"
        lead="Most owners can open a chatbot in seconds. The hard part is getting a good result every week, in your own voice, without managing a pile of tools and freelancers."
      >
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {frictions.map((f) => (
            <li key={f.title} className={cardClass}>
              <h3 className="font-display text-[20px] font-semibold leading-snug tracking-[-0.015em] text-(--color-ink)">{f.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-aw-ink-soft">{f.text}</p>
            </li>
          ))}
        </ul>
        <P>
          The Code &amp; Motions AI Workspace is built around those three problems. It gives each job a ready workflow, keeps your brand and your files in
          one place, and puts a person behind the AI.
        </P>
      </Section>

      <Section
        id="reasons"
        eyebrow="Reasons"
        title={`${reasons.length} reasons to choose the Code & Motions AI Workspace`}
        lead="Each reason says what it means in practice and points to the page where you can check it."
        tone="wash"
      >
        <ol className="mt-10 grid gap-5 md:grid-cols-2">
          {reasons.map(({ Icon, title, text, proof }, i) => (
            <li key={title} className={`${cardClass} flex flex-col`}>
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-aw-indigo/10 text-aw-indigo">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="font-label text-[13px] font-medium tracking-[0.12em] text-aw-indigo">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 text-balance font-display text-[21px] font-semibold leading-snug tracking-[-0.015em] text-(--color-ink)">{title}</h3>
              <p className="mt-3 flex-1 text-[16px] leading-[1.7] text-aw-ink-soft">{text}</p>
              <Link href={proof.href} className={`${linkClass} mt-5 inline-flex w-fit items-center gap-1.5 text-[15px]`}>
                {proof.label}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="who-for"
        eyebrow="Who it suits"
        title="Who the AI Workspace is for, and who it is not for"
        lead="It is built for businesses with repeatable content, SEO and ad jobs and the occasional bigger build. It is not the best choice for every job."
      >
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className={cardClass}>
            <h3 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">It suits you if</h3>
            <ul className="mt-4 divide-y divide-(--color-line)">
              {whoFor.map((w) => (
                <li key={w.who} className="py-4 first:pt-2 last:pb-0">
                  <p className="font-display text-[17px] font-semibold tracking-[-0.01em] text-(--color-ink)">{w.who}</p>
                  <p className="mt-1 text-[15.5px] leading-[1.65] text-aw-ink-soft">{w.start}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={cardClass}>
            <h3 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">It may not suit you if</h3>
            <CheckList tone="muted" items={notFor} />
            <p className="mt-6 text-[15.5px] leading-[1.65] text-aw-ink-soft">
              Not sure? <Link href="/ai-workspace/compare" className={linkClass}>Compare it with ChatGPT, Claude, Fiverr and Upwork</Link>, job by job.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="early-access"
        eyebrow="Early access"
        title="What early access means today"
        lead="The workspace is opening in stages. This is where it stands, said plainly."
        tone="wash"
      >
        <div className="mt-8 max-w-3xl">
          <CheckList
            items={[
              "You can join the early-access list now. It is free and needs no credit card.",
              <>
                Early access opens <Open fact="launchDate" />. We invite people as spots open.
              </>,
              "The first release has AI studios for content, SEO audits and ad creative. Coding, store building, product research and video are done by our team on request.",
              "Paid plans are provisional. Nothing can be bought yet, and prices can change before payments open.",
              "We add features in the order early users ask for them, and we tell you what works and what does not.",
            ]}
          />
          <p className="mt-6 text-[16.5px] leading-[1.75] text-aw-ink-soft">
            See every feature and its status on the <Link href="/ai-workspace/features" className={linkClass}>features page</Link>, and the plans on the{" "}
            <Link href="/ai-workspace/pricing" className={linkClass}>pricing page</Link>.
          </p>
        </div>
      </Section>

      <Section id="no-promises" eyebrow="Honest limits" title="What we do not promise" lead="Saying what a tool cannot do is part of why you can trust what it says it can.">
        <div className="mt-8 max-w-4xl">
          <Callout title="We do not promise">
            <ul className="mt-1 space-y-3">
              {noPromises.map((t) => {
                const [head, ...rest] = t.split(". ");
                return (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-aw-indigo" />
                    <span>
                      <strong className="font-semibold text-(--color-ink)">{head}.</strong> {rest.join(". ")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Callout>
        </div>
      </Section>

      <QuickAnswers items={quick} />
      <ExploreMore current="why" />
      <CtaBand />
    </PageShell>
  );
}
