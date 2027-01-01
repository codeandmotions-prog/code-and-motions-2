import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Clock3, Hourglass, ListTodo, MessageCircle, RefreshCcw, UserRound } from "lucide-react";
import PageShell from "@/components/ai-workspace/pages/PageShell";
import { Callout, CheckList, CtaBand, ExploreMore, P, PageHero, QuickAnswers, Section, linkClass, plain } from "@/components/ai-workspace/pages/blocks";
import { Open, cardClass } from "@/components/ai-workspace/ui";
import { pageGraph, pageMetadata } from "@/lib/aiWorkspacePageSeo";

export const metadata: Metadata = pageMetadata("how");

const lead =
  "You join early access, save your brand profile once, pick an AI studio or ask the Code & Motions team, fill in a short form and review an editable result. If the AI is stuck, you message a real person on WhatsApp. If your AI usage is used up, you can send the same task to the C&M Team.";

const steps: { title: string; you: string; workspace: string; get: string }[] = [
  {
    title: "Join early access",
    you: "Join the early-access list on the sign-up page. It is free and needs no credit card.",
    workspace: "Saves your place and invites people as spots open.",
    get: "An invitation, then sign-in with Google or with your email address.",
  },
  {
    title: "Save your brand profile",
    you: "Spend about two minutes on it: what you sell, who you sell to, your tone, the words to avoid, your colors and your logo.",
    workspace: "Keeps the profile and starts every job from it.",
    get: "Content, audits and ads that sound like one company.",
  },
  {
    title: "Pick a studio, or ask the team",
    you: "Choose Content Studio, SEO Audit & Fix Pack or Image & Ad Creative. For coding, a Shopify store, product research or video, ask the team.",
    workspace: "Opens the right short form, or passes your request to a person.",
    get: "A job that starts straight away, or a person who picks it up.",
  },
  {
    title: "Fill in a short form",
    you: "Give the topic, goal, audience and tone, or the address of the page to audit, or a description of the images you want.",
    workspace: "Turns your answers into the detailed request, so you do not write a prompt.",
    get: "A first result without prompt writing.",
  },
  {
    title: "Review, edit and export",
    you: "Read the draft, the audit or the images, change what you want, then download.",
    workspace: "Keeps each result in your history with the request that made it.",
    get: "Work you checked yourself, and a searchable record of it.",
  },
  {
    title: "Stuck? Tap WhatsApp",
    you: "Press the WhatsApp button on any screen.",
    workspace: "Opens a chat with a real person from Code & Motions.",
    get: "Someone who fixes the request, redoes the result by hand or takes the task over.",
  },
];

const example: { label: string; text: string }[] = [
  { label: "Brand profile", text: "The owner adds what the bakery sells, who buys it, a friendly tone and the words she never uses." },
  {
    label: "Content Studio",
    text: "She asks for four weeks of social posts about weekend cakes. The studio returns editable drafts. She changes two captions and exports the set.",
  },
  {
    label: "SEO Audit & Fix Pack",
    text: "She enters the address of her order page. The audit lists the problems by priority and gives her a new title, a new description and structured data to paste.",
  },
  {
    label: "Image & Ad Creative",
    text: "She describes a Saturday cake promotion and gets image options with matching headlines, in square, story and banner sizes.",
  },
  {
    label: "A bigger job",
    text: "She wants an online ordering store. She asks the team inside the workspace, and a person from Code & Motions picks the job up.",
  },
];

const routes = [
  {
    title: "An AI studio",
    text: "Best for jobs that a short form can describe: a draft, an audit, a set of ad images. You get a result to review and edit, and you can ask again.",
  },
  {
    title: "An AI studio, then a person",
    text: "When a result is not right or the AI keeps missing, tap WhatsApp. A person helps fix the request, redoes the work by hand or takes the task over.",
  },
  {
    title: "The team from the start",
    text: "For coding, store building, product research and video, ask the team. People do this work, and you ask for it inside the workspace or on WhatsApp.",
  },
];

const windows = [
  {
    Icon: Clock3,
    title: "The 6-hour session",
    text: "A session starts with your first reply and resets 6 hours later. The Team plan has no 6-hour session limit.",
  },
  {
    Icon: Hourglass,
    title: "The rolling 10-day allowance",
    text: "A second allowance runs over 10 days. The 10 days start with your first use after the last reset.",
  },
  {
    Icon: ListTodo,
    title: "C&M Team tasks",
    text: "A separate count that resets every 10 days. Each task you send to the team uses one of them.",
  },
  {
    Icon: RefreshCcw,
    title: "Rolling, not calendar",
    text: "Every window starts with your first use, so it is not a calendar day and it does not reset at midnight.",
  },
];

const quick = [
  {
    q: "How long does setup take?",
    a: "About two minutes for the brand profile, and there is nothing to install because the workspace runs in your browser. After that, each job starts with a short form.",
  },
  {
    q: "Do I have to write prompts?",
    a: "No. Each studio has a short form (topic, goal, audience and tone, or a page address), and the studio builds the detailed request for you. You can still edit the result and ask again.",
  },
  {
    q: "Can I use the AI studios without contacting the team?",
    a: "Yes. The studios work on their own. The team is there when you want a bigger build done, when the AI is stuck, or when your AI usage is used up.",
  },
  {
    q: "Where are my drafts and images kept?",
    a: "In your history, with the request that produced each one, in one searchable place that is private to your account. You can delete your history at any time. See the [features page](/ai-workspace/features#shared).",
  },
];

const howTo = {
  name: "How to use the Code & Motions AI Workspace",
  description: "From joining early access to a finished result, and what to do when the AI is stuck.",
  steps: [
    { name: "Join early access", text: steps[0].you + " " + steps[0].get },
    { name: "Save your brand profile", text: steps[1].you },
    { name: "Pick a studio, or ask the team", text: steps[2].you },
    { name: "Fill in a short form", text: steps[3].you },
    { name: "Review, edit and export", text: steps[4].you },
    { name: "Stuck? Tap WhatsApp", text: steps[5].you + " " + steps[5].get },
  ].map((s) => ({ ...s, anchor: "steps" })),
};

export default function HowItWorksPage() {
  const graph = pageGraph({ key: "how", faq: quick.map((f) => ({ q: f.q, a: plain(f.a) })), howTo });

  return (
    <PageShell graph={graph}>
      <PageHero
        pageKey="how"
        eyebrow="How it works"
        title={
          <>
            How the Code &amp; Motions{" "}
            <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text text-transparent">AI Workspace works</span>, step by step
          </>
        }
        lead={lead}
        facts={[
          { label: "Setup", value: "Join the list, then a brand profile that takes about two minutes" },
          { label: "Install", value: "Nothing. The workspace runs in your browser" },
          { label: "Sign in", value: "With Google or with your email address" },
          { label: "When stuck", value: "WhatsApp, with a first-reply target of 5 minutes" },
          { label: "Usage windows", value: "A 6-hour session and a rolling 10-day allowance" },
        ]}
        toc={[
          { id: "steps", label: "The steps" },
          { id: "example", label: "A worked example" },
          { id: "routes", label: "Three ways to get it done" },
          { id: "stuck", label: "When the AI is stuck" },
          { id: "limits", label: "Usage limits" },
          { id: "data", label: "Your data" },
          { id: "quick-answers", label: "Quick answers" },
        ]}
      />

      <Section
        id="steps"
        eyebrow="The steps"
        title="From joining to a finished result, step by step"
        lead="Each step says what you do, what the workspace does and what you get. You can stop after any step and come back."
      >
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className={`${cardClass} flex flex-col`}>
              <span className="font-label text-[13px] font-medium tracking-[0.12em] text-aw-indigo">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">{s.title}</h3>
              <dl className="mt-4 flex flex-1 flex-col gap-3.5">
                {[
                  ["You", s.you],
                  ["The workspace", s.workspace],
                  ["You get", s.get],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-muted">{k}</dt>
                    <dd className="mt-1 text-[15.5px] leading-[1.65] text-aw-ink-soft">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
        <P>
          Ready to start? <Link href="/ai-workspace/signup" className={linkClass}>Join the early-access list</Link>. Want to see what each studio does first?
          Read the <Link href="/ai-workspace/features#studios" className={linkClass}>studio details</Link>.
        </P>
      </Section>

      <Section
        id="example"
        eyebrow="A worked example"
        title="A worked example: one bakery, one afternoon"
        lead="This is an illustration of the steps on a typical job list. It is not a customer story, and it promises no result."
        tone="wash"
      >
        <ol className="mt-10 max-w-3xl space-y-0">
          {example.map((e, i) => (
            <li key={e.label} className="relative flex gap-5 pb-8 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-aw-indigo font-label text-[13px] font-semibold text-white">{i + 1}</span>
                {i < example.length - 1 && <span aria-hidden="true" className="mt-2 w-px flex-1 bg-aw-indigo/25" />}
              </div>
              <div className="pb-1">
                <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-(--color-ink)">{e.label}</h3>
                <p className="mt-1.5 text-[16px] leading-[1.7] text-aw-ink-soft">{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="routes"
        eyebrow="Three ways"
        title="Three ways a job gets done"
        lead="You choose the route for each job, and you can switch routes in the middle of a job."
      >
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {routes.map((r) => (
            <li key={r.title} className={cardClass}>
              <h3 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">{r.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-aw-ink-soft">{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="stuck"
        eyebrow="When the AI is stuck"
        title="What happens when the AI gets stuck"
        lead={
          <>
            Tap the WhatsApp button on any screen and a real person from Code &amp; Motions joins the chat. Our first-reply target is 5 minutes, and support
            hours are <Open fact="supportHours" />.
          </>
        }
        tone="wash"
      >
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { Icon: MessageCircle, title: "You tap WhatsApp", text: "From any screen in the workspace. No new app is needed." },
            { Icon: UserRound, title: "A person joins", text: "Someone from the Code & Motions team, the same people who build for clients. It is not a bot." },
            { Icon: BadgeCheck, title: "You solve it together", text: "They fix the request, redo the result by hand or take the task over." },
          ].map(({ Icon, title, text }) => (
            <div key={title} className={cardClass}>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-aw-green-bright/15 text-aw-green">
                <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-[20px] font-semibold tracking-[-0.015em] text-(--color-ink)">{title}</h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-aw-ink-soft">{text}</p>
            </div>
          ))}
        </div>
        <P>
          Five minutes is a target for the first human reply, not a legal guarantee: at a very busy moment a reply can take longer. See{" "}
          <Link href="/ai-workspace/why-code-and-motions" className={linkClass}>why businesses choose a workspace with human help</Link>.
        </P>
      </Section>

      <Section
        id="limits"
        eyebrow="Usage limits"
        title="How usage limits work"
        lead="AI usage runs in two rolling windows: a 6-hour session and a 10-day allowance. When you reach a limit the chat pauses, tells you when it comes back, and lets you send the same task to the C&M Team or wait."
      >
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {windows.map(({ Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-(--color-line) bg-aw-wash p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-aw-indigo shadow-sm">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-[18px] font-semibold tracking-[-0.01em] text-(--color-ink)">{title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.65] text-aw-ink-soft">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-4xl">
          <Callout title="When you reach a limit">
            <CheckList
              items={[
                "The chat shows that it is paused and the time it comes back, in your local time.",
                "A pop-up offers two choices: send the same task to the C&M Team from the point where the AI stopped, or wait until the time shown.",
                "Your request is not lost. Sending the task to the team uses one of your C&M Team tasks for the current 10 days.",
              ]}
            />
            <p className="mt-4">
              How much usage each plan allows is on the <Link href="/ai-workspace/pricing" className={linkClass}>pricing page</Link>.
            </p>
          </Callout>
        </div>
      </Section>

      <Section
        id="data"
        eyebrow="Your data"
        title="Where your work is kept"
        lead="Your drafts, audits and images belong to your account, and you stay in control of them."
        tone="wash"
      >
        <div className="mt-8 max-w-3xl">
          <CheckList
            items={[
              "Your drafts, audits and images are private to your account.",
              "You can delete your history and your account at any time.",
              "You sign in with Google or with your email address.",
            ]}
          />
          <p className="mt-6 text-[16.5px] leading-[1.75] text-aw-ink-soft">
            Read the <Link href="/privacy-policy" className={linkClass}>privacy policy</Link> for the details.
          </p>
        </div>
      </Section>

      <QuickAnswers items={quick} />
      <ExploreMore current="how" />
      <CtaBand />
    </PageShell>
  );
}
