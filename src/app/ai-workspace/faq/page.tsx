import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/ai-workspace/pages/PageShell";
import { CtaBand, ExploreMore, PageHero, Rich, linkClass, plain } from "@/components/ai-workspace/pages/blocks";
import { Eyebrow } from "@/components/ai-workspace/ui";
import { facts } from "@/data/aiWorkspace";
import { discountOff, money, pricingPlans } from "@/data/pricing";
import { pageGraph, pageMetadata } from "@/lib/aiWorkspacePageSeo";

export const metadata: Metadata = pageMetadata("faq");

const lead =
  "Short answers first. This page covers joining early access, the AI studios, plans and usage limits, C&M Team tasks, human help on WhatsApp, privacy, and how results and rankings work. If your question is not here, a real person can answer it on WhatsApp.";

const plan = (id: string) => pricingPlans.find((p) => p.id === id);
const tasks = (id: string) => plan(id)?.bullets.map((b) => /^(\d+) C&M Team tasks/.exec(b)?.[1]).find(Boolean) ?? "";

type Group = { id: string; label: string; title: string; lead: string; items: { q: string; a: string }[] };

const groups: Group[] = [
  {
    id: "getting-started",
    label: "Getting started",
    title: "Getting started",
    lead: "Joining, launch, countries and where to begin.",
    items: [
      {
        q: "How do I join the AI Workspace?",
        a: "Join the early-access list on the [sign-up page](/ai-workspace/signup). It is free and needs no credit card. We invite people as spots open, and you then sign in with Google or with your email address.",
      },
      {
        q: "When does the AI Workspace launch?",
        a: `Early access opens ${facts.launchDate ?? "soon"}. There is no fixed date yet, and we invite people from the list as spots open.`,
      },
      {
        q: "Which countries can use it?",
        a: "It is available online to businesses in the USA, UK, Europe, Australia and Pakistan, and to people in many other countries. If a country is not supported yet, sign-up tells you so.",
      },
      {
        q: "Do I need technical skills?",
        a: "No. Each studio is a short form, and you can ask a person on WhatsApp whenever you are unsure. You do not need to write prompts.",
      },
      {
        q: "What should I try first?",
        a: "Save your brand profile, then run one job you do every week, such as a set of social posts, an SEO audit of your main page or a few ad images. Compare the result with how you do that job today. The [how it works page](/ai-workspace/how-it-works) shows the steps.",
      },
      {
        q: "Which languages does it work in?",
        a: "English today. Content, SEO fixes and ad creative are written in English, with human help on WhatsApp.",
      },
    ],
  },
  {
    id: "studios",
    label: "The AI studios",
    title: "Using the AI studios",
    lead: "Editing results, the brand profile, videos and what the studios cannot do.",
    items: [
      {
        q: "Can I edit what the studios produce?",
        a: "Yes. Drafts are editable, the SEO audit is a list you act on, and images come as options. Read and change each result, then export it when you are happy with it.",
      },
      {
        q: "How does the brand profile change my results?",
        a: "Every studio starts from it. Once you save what you sell, who you sell to, your tone, the words to avoid, your colors and your logo, a post, an ad and a product description come out in the same voice.",
      },
      {
        q: "Can the AI Workspace make videos?",
        a: "Our video team makes explainer videos, 3D and product animation, whiteboard animation, and promo and corporate videos on request. On the Free plan you can also upload up to 3 minutes of raw footage, and human editors turn it into a short-form video for Shorts or Reels, delivered within 2 hours. You get one every 10 days and can ask for one revision.",
      },
      {
        q: "What is a Fix Pack?",
        a: "It is the second half of an SEO audit. After the ranked problem list, the Fix Pack gives you new titles and descriptions, ready-to-paste structured data, a rewritten opening paragraph and FAQ drafts, each marked with where to paste it. See the [SEO Audit & Fix Pack](/ai-workspace/features#seo-audit-fix-pack) details.",
      },
      {
        q: "What does the Free plan website audit include?",
        a: "One audit every 10 days. It lists 3 real errors or improvements found on the page you give it, and it is analysis only, so the fixes are not part of the Free plan. Starter adds advanced SEO and competitor research.",
      },
    ],
  },
  {
    id: "plans-limits",
    label: "Plans, limits and tasks",
    title: "Plans, usage limits and C&M Team tasks",
    lead: "What each window means, what happens at a limit, and what a task is.",
    items: [
      {
        q: "What does the Free plan include?",
        a: "The Free plan costs $0 and covers all AI services with limited AI usage every 6 hours and every 10 days. You can search the web, create files, write code and upload PDFs, documents, spreadsheets and images for the AI to analyze. It also includes up to 3 minutes of raw footage turned into shorts, and tasks with the C&M Team when AI usage is limited.",
      },
      {
        q: "What is the difference between the 6-hour session and the 10-day allowance?",
        a: "The 6-hour session limits how much you can use in one stretch, and the 10-day allowance limits your total over a rolling 10 days. Both start with your first use after the last reset, so neither follows the calendar or resets at midnight. The Team plan has no 6-hour session limit.",
      },
      {
        q: "What does “Chat paused until” mean?",
        a: "It means you have reached an AI usage limit. The chat shows when usage comes back, in your local time, and offers two choices: send the same task to the C&M Team, or wait. Your request is not lost.",
      },
      {
        q: "What is a C&M Team task?",
        a: `One job that you send to the Code & Motions team instead of the AI, for example when your AI usage is used up. Each task you send uses one of your C&M Team tasks for the current 10 days: ${tasks("starter")} on Starter, ${tasks("pro")} on Pro and ${tasks("team")} on Team. They reset every 10 days.`,
      },
      {
        q: "Can I buy a paid plan today?",
        a: `Not yet. Payments are not open, and Starter, Pro and Team prices are provisional until they are. Paying quarterly will cost ${discountOff.quarterly}% less and yearly ${discountOff.yearly}% less per month than paying monthly. See the [plans and prices](/ai-workspace/pricing).`,
      },
      {
        q: "What does the Team plan add?",
        a: `Everything in Pro, plus no 6-hour session limit, the highest AI usage allowance every 10 days, ${tasks("team")} C&M Team tasks, a shared workspace and dedicated support from the C&M team. It costs ${money(plan("team")?.perMonth?.monthly ?? 0)} a month (provisional).`,
      },
    ],
  },
  {
    id: "human-help",
    label: "Human help",
    title: "Human help and the Code & Motions team",
    lead: "Who answers, how fast, and what the team can build.",
    items: [
      {
        q: "Is the WhatsApp help a chatbot?",
        a: "No. A member of the Code & Motions team answers, the same people who build AI agents, automation, websites and software for clients.",
      },
      {
        q: "How fast will a person reply?",
        a: `Our first-reply target is 5 minutes, ${facts.supportHours ?? "during support hours"}. It is a target, not a legal guarantee: at a very busy moment a reply can take longer.`,
      },
      {
        q: "What can a person do for me on WhatsApp?",
        a: "They can fix the request, redo the result by hand or take the task over. The chat is also where you ask for bigger work such as coding, a store, product research or a video.",
      },
      {
        q: "Can the team build a website, a Shopify store or software for me?",
        a: "Yes, on request. The Code & Motions software, Shopify, web, SEO, video and design teams do this work, and you ask inside the workspace or on WhatsApp. Prices and turnaround times for team work are announced at launch. See our [services](/services).",
      },
      {
        q: "Can Code & Motions build a custom AI workspace or agent for my company?",
        a: "Yes. Code & Motions builds custom AI agents, automation, chatbots, voice agents and software. Read about our [AI services](/services/ai-development) or [contact us](/contact).",
      },
    ],
  },
  {
    id: "privacy",
    label: "Privacy and data",
    title: "Privacy and your data",
    lead: "What is private, what you can delete, and how you sign in.",
    items: [
      { q: "Is my work private?", a: "Yes. Your drafts, audits and images are private to your account." },
      { q: "Can I delete my data?", a: "Yes. You can delete your history and your account at any time." },
      { q: "How do I sign in?", a: "With Google or with your email address." },
      { q: "Where can I read the privacy policy?", a: "On the [privacy policy page](/privacy-policy). The [terms and conditions](/terms-and-conditions) are on their own page." },
    ],
  },
  {
    id: "seo-results",
    label: "SEO and results",
    title: "SEO, AI search and results",
    lead: "What the audit can and cannot do for your rankings.",
    items: [
      {
        q: "Can the AI Workspace guarantee that my site will rank on Google?",
        a: "No, and no tool can. The SEO Audit & Fix Pack finds the problems that hold a page back and gives you the fixes. Rankings also depend on your content, your competitors and your site's reputation.",
      },
      {
        q: "Can it help my business appear in AI answers such as ChatGPT, Perplexity or Google's AI features?",
        a: "It checks the page signals that help those systems understand and quote a page: clear definitions, accurate structured data, crawl access and helpful content. No one can guarantee a citation, and Google says standard SEO practice applies to its AI features. See [Google's AI search guidance](https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search).",
      },
      {
        q: "Is AI-written content safe to publish?",
        a: "Google's guidance is about quality, not about how content is made. Helpful, accurate content is fine, and mass-producing thin pages is not. Read and edit every draft before you publish, and add what only you know.",
      },
      {
        q: "Does the workspace cover off-page and local SEO?",
        a: "The SEO Audit & Fix Pack covers the technical and on-page signals of a page you enter. Off-page SEO and local SEO are done by our SEO team on request. See our [SEO services](/services/seo).",
      },
    ],
  },
  {
    id: "compare",
    label: "Compared with other tools",
    title: "Compared with other tools",
    lead: "Short versions of answers that the comparison page covers in full.",
    items: [
      {
        q: "How is the AI Workspace different from ChatGPT or Claude?",
        a: "ChatGPT and Claude are general-purpose assistants that start from a chat. The AI Workspace starts from a task, such as an SEO audit or a set of ad images, saves your brand profile, and puts a real person behind the AI. Many teams use both. See the [full comparison](/ai-workspace/compare).",
      },
      {
        q: "Is the AI Workspace a Fiverr or Upwork alternative?",
        a: "For many repeatable jobs, yes. Fiverr and Upwork are marketplaces where you hire a separate freelancer for each job, and the AI Workspace puts AI and one team behind a single account. For one specific creative style or a specialist you have vetted, a marketplace can still fit better. See [which to use for which job](/ai-workspace/compare#by-job).",
      },
    ],
  },
];

const allQuestions = groups.flatMap((g) => g.items);

export default function FaqPage() {
  const graph = pageGraph({ key: "faq", faqIsPage: true, faq: allQuestions.map((f) => ({ q: f.q, a: plain(f.a) })) });

  return (
    <PageShell graph={graph}>
      <PageHero
        pageKey="faq"
        eyebrow="FAQs"
        title={
          <>
            <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text text-transparent">AI Workspace FAQs</span>: answers about plans, limits,
            human help and privacy
          </>
        }
        lead={lead}
        facts={[
          { label: "Joining", value: "Free, with no credit card" },
          { label: "Plans", value: "Free at $0. Paid plans from $18 a month (provisional)" },
          { label: "Human help", value: "WhatsApp, with a first-reply target of 5 minutes" },
          { label: "Not answered here?", value: "Ask a person on WhatsApp, or contact Code & Motions" },
        ]}
        toc={groups.map((g) => ({ id: g.id, label: g.label }))}
      />

      {groups.map((g, gi) => (
        <section
          key={g.id}
          id={g.id}
          aria-labelledby={`${g.id}-heading`}
          className={`scroll-mt-24 py-12 lg:py-16 ${gi % 2 === 0 ? "bg-aw-wash" : ""}`}
        >
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.7fr_1.6fr] lg:gap-16 lg:px-10">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow>{g.label}</Eyebrow>
              <h2
                id={`${g.id}-heading`}
                className="mt-3 text-balance font-display text-[clamp(1.6rem,2.8vw,2.3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-(--color-ink)"
              >
                {g.title}
              </h2>
              <p className="mt-3 text-[16px] leading-[1.7] text-aw-ink-soft">{g.lead}</p>
            </div>
            <div className="divide-y divide-(--color-line) border-y border-(--color-line)">
              {g.items.map((f) => (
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
      ))}

      <section aria-label="More about the AI Workspace" className="py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="max-w-3xl text-[16.5px] leading-[1.75] text-aw-ink-soft">
            Looking for something longer than a short answer? Read{" "}
            <Link href="/ai-workspace/how-it-works" className={linkClass}>how the workspace works</Link>, see{" "}
            <Link href="/ai-workspace/features" className={linkClass}>every feature</Link>, or check the{" "}
            <Link href="/ai-workspace/pricing" className={linkClass}>plans and prices</Link>. For questions about Code &amp; Motions services in general, see the{" "}
            <Link href="/faq" className={linkClass}>Code &amp; Motions FAQ</Link>.
          </p>
        </div>
      </section>

      <ExploreMore current="faq" />
      <CtaBand title="Still have a question?" text="Ask a real person on WhatsApp, or join the early-access list. Joining is free and needs no credit card." />
    </PageShell>
  );
}
