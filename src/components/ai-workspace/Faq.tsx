import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappHref } from "@/data/aiWorkspace";
import { Confirm, Open, SectionHead, WhatsAppIcon } from "./ui";

const linkClass =
  "font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 transition-colors hover:decoration-aw-indigo";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "What is the Code & Motions AI Workspace?",
    a: "It is a browser-based AI workspace for businesses. It combines content writing, SEO audits with a fix list, and image and ad creation in one login, runs on several leading AI models, and gives you a real human on WhatsApp when the AI is not enough.",
  },
  {
    q: "How is it different from Claude?",
    a: "Claude is a general-purpose assistant made by Anthropic. The AI Workspace is a set of task-first business tools with a saved brand profile and human help on WhatsApp. They suit different jobs, and you can use both.",
  },
  {
    q: "How is it different from ChatGPT?",
    a: "ChatGPT is a general-purpose assistant made by OpenAI. The AI Workspace starts from a task, such as an SEO audit or a set of ad images, and delivers a finished result with a person you can message if it goes wrong.",
  },
  {
    q: "Do I still need Claude or ChatGPT if I use the AI Workspace?",
    a: "Not for the jobs the workspace covers: content, SEO audits and ad creative. If you also use a general assistant for coding, research or analysis, keep it. The two work side by side.",
  },
  {
    q: "Which AI models does it use?",
    a: "It uses several leading AI models behind the scenes and picks the best one for each task. Inside the workspace you work with our own named models, so you never have to choose between providers.",
  },
  {
    q: "What happens if the AI is not helping?",
    a: (
      <>
        Tap the WhatsApp button on any screen. A real person from Code &amp; Motions connects with you within 5 minutes
        (support hours: <Open fact="supportHours" />) and helps you solve the problem: fixing the request, redoing the
        result, or taking the task over.
      </>
    ),
  },
  {
    q: "Is the 5-minute response guaranteed?",
    a: (
      <>
        The 5-minute target is for the first human reply on WhatsApp. Support hours are <Open fact="supportHours" />.
        It is our aim, not a legal guarantee: at a very busy moment a reply can take longer.
      </>
    ),
  },
  {
    q: "Who answers on WhatsApp?",
    a: "Members of the Code & Motions team, the same people who build AI agents, automation, websites and software for clients. It is not a chatbot.",
  },
  {
    q: "What does the SEO Audit & Fix Pack include?",
    a: "A ranked list of problems on the page you enter (titles, descriptions, headings, canonical tags, indexability, structured data, internal links, image text, answer clarity) plus ready-to-paste fixes such as new titles, descriptions, structured data and FAQ drafts.",
  },
  {
    q: "Can it guarantee my site will rank on Google?",
    a: "No. No tool can. It finds the problems that hold a page back and gives you the fixes. Rankings also depend on your content, your competitors and your site\u2019s reputation.",
  },
  {
    q: "Can it help my business appear in ChatGPT, Perplexity or Google AI answers?",
    a: "It checks the page signals that help those systems understand and quote a page: clear definitions, accurate structured data, crawl access and helpful content. No one can guarantee a citation, and Google says standard SEO is what applies to its AI features.",
  },
  {
    q: "Will it write in my brand voice?",
    a: "Yes, once you save your brand profile: what you sell, who for, your tone and the words to avoid. Every studio starts from it, so your content sounds like one company.",
  },
  {
    q: "Is AI-written content safe for Google?",
    a: (
      <>
        Google&rsquo;s guidance is about quality, not about how content is made. Content that is helpful and accurate is
        fine; mass-producing thin pages is not. Read and edit every draft before you publish, and add what only you know.
        See{" "}
        <a
          href="https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Google&rsquo;s AI search guidance
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </>
    ),
  },
  {
    q: "Is my data private?",
    a: (
      <>
        Your work is private to your account, you can delete your history and your account, and content goes to our AI
        providers only to produce your results. <Confirm id="privacyProviderTerms" />
      </>
    ),
  },
  {
    q: "How much does it cost?",
    a: (
      <>
        Prices and monthly limits are announced at launch. Early users get a free trial and paid packages follow, and paid
        plans include human help on WhatsApp. Joining the waitlist is free and needs no credit card.{" "}
        <Confirm id="waitlistFree" />
      </>
    ),
  },
  {
    q: "Is there a free trial?",
    a: <Open fact="trialOffer" />,
  },
  {
    q: "Who is it for?",
    a: "Small-business owners, online stores, local service businesses, marketing teams, agencies and freelancers. If your work is mostly content, SEO and ad visuals, it is built for you.",
  },
  {
    q: "Which countries is it available in?",
    a: (
      <>
        It is available online to businesses in the USA, UK, Europe, Australia and Pakistan, and to people in many other
        countries. If a country is not supported yet, sign-up tells you so. <Confirm id="countriesNoLimits" />
      </>
    ),
  },
  {
    q: "Can I pay in Pakistani rupees?",
    a: (
      <>
        Local payment methods for Pakistan: <Open fact="pkrPaymentMethods" />.
      </>
    ),
  },
  {
    q: "Can you build a custom AI workspace or agent for my company?",
    a: (
      <>
        Yes. Code &amp; Motions builds custom AI agents, automation, chatbots, voice agents and software. See our{" "}
        <Link href="/services/ai-development" className={linkClass}>
          AI services
        </Link>{" "}
        or message us on WhatsApp.
      </>
    ),
  },
  {
    q: "When does it launch?",
    a: (
      <>
        Early access opens <Open fact="launchDate" />. Join the list and we will invite you as spots open.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-aw-wash py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16 lg:px-10">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead
            id="faq-heading"
            eyebrow="FAQ"
            title="Questions about the AI Workspace"
            lead="Short answers first, then the detail. Still not sure? Ask a real person."
          />
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-aw-green px-6 py-3.5 font-display text-[15px] font-semibold text-white transition-colors hover:bg-[#096a35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-green"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Ask a human on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <div className="divide-y divide-(--color-line) border-y border-(--color-line)">
          {faqs.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-(--color-ink)">
                {f.q}
              </h3>
              <p className="mt-2.5 text-[16.5px] leading-[1.7] text-aw-ink-soft">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
