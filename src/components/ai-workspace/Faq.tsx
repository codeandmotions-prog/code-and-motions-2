import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappHref } from "@/data/aiWorkspace";
import { earlyAccessSummary } from "@/data/earlyAccessPlan";
import { PlanButton } from "./EarlyAccessPlan";
import { Confirm, Open, SectionHead, WhatsAppIcon } from "./ui";

const linkClass =
  "font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 transition-colors hover:decoration-aw-indigo";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "What is the Code & Motions AI Workspace?",
    a: "It is a browser-based, all-in-one AI workspace for businesses. It combines content writing, SEO audits with a fix list, and image and ad creation in one private login, adds our team for coding, Shopify stores, product research and video, runs on several leading AI models, and gives you a real human on WhatsApp when the AI is not enough.",
  },
  {
    q: "Which services does the AI Workspace cover?",
    a: (
      <>
        Six service areas: coding and software development; website and Shopify store building; winning product
        research; a complete SEO suite (technical, on-page, off-page and local); video and animation; and digital
        marketing and visuals. At early access, AI studios handle content, SEO audits and ad creative. Our team does the
        rest on request, and a real person is on WhatsApp throughout.
      </>
    ),
  },
  {
    q: "Is the AI Workspace an alternative to Fiverr and Upwork?",
    a: (
      <>
        For many jobs, yes. Fiverr and Upwork are marketplaces where you hire a separate freelancer for each task. The AI
        Workspace puts AI and the Code &amp; Motions team behind one private account for coding, Shopify, SEO, video and
        marketing. If you need one very specific creative style, or a specialist you have already vetted, a marketplace
        can still be the better fit. See the{" "}
        <a href="#vs-fiverr-upwork" className={linkClass}>
          side-by-side comparison
        </a>
        .
      </>
    ),
  },
  {
    q: "Can the AI Workspace replace the freelancers I hire today?",
    a: "It can take over the repeatable, everyday jobs and give you one place to ask for the rest. It is not a promise that every task is automated: bigger builds are done by our team, and some work, such as a one-of-a-kind creative style, may still suit a specialist you choose yourself.",
  },
  {
    q: "Is it cheaper than hiring freelancers on Fiverr or Upwork?",
    a: "Paid plans start at $18 a month (Starter), then $52 (Pro) and $120 (Team), against often $500 or more when you hire a separate freelancer for each job. These prices are provisional until paid plans open, and nothing can be bought yet. The difference is how you pay: one monthly plan, and a free Early Access plan for early users, rather than a new quote and a new freelancer for every job. Joining the waitlist is free.",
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
    q: "Can it build a Shopify store or a website for me?",
    a: (
      <>
        Yes, with our team. Ask for a complete store setup, layouts and product pages, or a business website, and the Code
        &amp; Motions Shopify and web developers build it. See our{" "}
        <Link href="/services/shopify-development" className={linkClass}>
          Shopify development
        </Link>{" "}
        and{" "}
        <Link href="/services/website-development" className={linkClass}>
          website development
        </Link>{" "}
        services.
      </>
    ),
  },
  {
    q: "Can it write code or build software?",
    a: (
      <>
        Our{" "}
        <Link href="/services/software-development" className={linkClass}>
          software team
        </Link>{" "}
        builds web apps, automations and internal tools in modern programming languages, and you ask for the work inside
        the workspace or on WhatsApp. For a quick coding question, a general assistant such as Claude or ChatGPT is still
        a good tool to use alongside it.
      </>
    ),
  },
  {
    q: "What is winning product research?",
    a: "It is the work of finding products and angles worth testing before you spend on stock or ads: who would buy, what they want and how to present the offer. Our team prepares market angles and a store-ready offer. No one can guarantee that a product will sell. Research reduces guesswork, it does not remove risk.",
  },
  {
    q: "Does it cover technical, on-page, off-page and local SEO?",
    a: (
      <>
        Yes, across the workspace and our team. The SEO Audit &amp; Fix Pack checks technical and on-page signals on a page
        you enter and gives a ranked fix list. Off-page SEO and local SEO are done by our{" "}
        <Link href="/services/seo" className={linkClass}>
          SEO team
        </Link>{" "}
        on request. No one can guarantee rankings.
      </>
    ),
  },
  {
    q: "Can it make explainer videos and animations?",
    a: (
      <>
        Our{" "}
        <Link href="/services/video-animation" className={linkClass}>
          video team
        </Link>{" "}
        makes explainer videos, 3D and product animation, whiteboard animation, and promo and corporate videos. At early
        access this is a request to our team, not a one-click studio.
      </>
    ),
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
        Joining the waitlist is free and needs no credit card. <Confirm id="waitlistFree" /> The Early Access plan is set (15 AI replies a day and one of each studio deliverable every 10 days):{" "}
        <PlanButton className={linkClass}>see the plan</PlanButton>
        . Paid plans are Starter at $18 a month, Pro at $52 and Team at $120. These prices are provisional until paid plans open, and nothing can be bought yet.
        Paid plans include human help on WhatsApp.
      </>
    ),
  },
  {
    q: "What does the Early Access plan include?",
    a: `${earlyAccessSummary} It also includes a direct option to connect with a real human expert. It also includes 5 AI images a day and one revision on your edited video.`,
  },
  {
    q: "How do the daily and 10-day resets work?",
    a: "There are two separate resets. Your 15 AI text replies reset every 24 hours. Your studio deliverables (video, website audit, ad creative, code, home page design and product research) reset every 10 days. Both are rolling: the clock starts with your first use after the last reset, so it is not a calendar day and not midnight. Your Usage page shows each meter and when it comes back.",
  },
  {
    q: "What happens when I use all 15 AI replies?",
    a: "The workspace tells you plainly that today\u2019s replies are used and when they come back, and your unsent request stays in the box. If you need help sooner, you can message a real human expert on WhatsApp.",
  },
  {
    q: "How does the 2-hour human video delivery work?",
    a: "Raw video to short-form is done by real human experts, not by AI. You upload up to 3 minutes of raw footage and our team edits it into a short-form video for Shorts or Reels and delivers it within 2 hours. The workspace shows a status on the task, for example \u201CIn progress: delivered within 2 hours by our team\u201D. You get one video every 10 days on the Early Access plan, and you can ask for one revision of it if you want a change.",
  },
  {
    q: "Is the Early Access website audit a full audit?",
    a: "No. It is one audit every 10 days that shows 3 real errors or improvements found on your page. It is analysis only: the Early Access plan does not include the fixes. The audit works from the page content you give it.",
  },
  {
    q: "Is there a free trial?",
    a: <Open fact="trialOffer" />,
  },
  {
    q: "Who is it for?",
    a: "Small-business owners, online stores, local service businesses, marketing teams, agencies and freelancers. If your work is mostly content, SEO and ad visuals, it is built for you, and our team covers the bigger builds.",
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
