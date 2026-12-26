import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { HumanLink, PlanCard } from "@/components/ai-workspace/EarlyAccessPlan";
import { Eyebrow, SectionHead } from "@/components/ai-workspace/ui";
import { isAiWorkspaceReady } from "@/data/aiWorkspace";
import { earlyAccessPlan as plan, earlyAccessSummary } from "@/data/earlyAccessPlan";

const siteUrl = "https://codeandmotions.com";
const pageUrl = plan.url;

// The site template adds " | Code & Motions".
const title = "AI Workspace Pricing: Early Access Plan";
const description =
  "AI Workspace pricing: the Early Access plan gives you 15 AI replies a day plus a website audit, ad creative, code, home page design and human-edited video.";
const socialTitle = "Code & Motions AI Workspace pricing: the Early Access plan";
const socialDescription = "15 AI replies a day, a website audit, ad creative, code, a home page design, product research and short-form video edited by real people within 2 hours.";
const ogImage = "/images/ai-workspace/og-ai-workspace.png";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  // Same rule as /ai-workspace (src/data/aiWorkspace.ts): the page is built to rank, and it switches to "index, follow" by itself
  // when every launch item there is confirmed. Until then it stays out of search results and out of the sitemap.
  robots: isAiWorkspaceReady() ? { index: true, follow: true, "max-snippet": -1 } : { index: false, follow: false },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: socialTitle,
    description: socialDescription,
    siteName: "Code & Motions",
    locale: "en_US",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Code & Motions AI Workspace: AI plus real humans" }],
  },
  twitter: { card: "summary_large_image", title: socialTitle, description: socialDescription, images: [ogImage] },
};


/** Plain-text answers are used for the page and for the FAQPage structured data, so the two always say the same thing. */
const faqs: { q: string; a: string }[] = [
  {
    q: "What does the Early Access plan include?",
    a: `${earlyAccessSummary} It also includes a direct option to connect with a real human expert. Image generation (5 images a day) is part of the plan and switches on after the first release.`,
  },
  {
    q: "How do the daily and 10-day resets work?",
    a: "There are two separate resets. Your 15 AI text replies reset every 24 hours. Your studio deliverables (video, website audit, ad creative, code, home page design and product research) reset every 10 days. Both are rolling: the clock starts with your first use after the last reset, so it is not a calendar day and not midnight. Your Usage page shows each meter and when it comes back.",
  },
  {
    q: "What happens when I use all 15 AI replies?",
    a: "The workspace tells you plainly that today\u2019s replies are used and when they come back, and your unsent request stays in the box. Replies reset 24 hours after your first reply of the day. If you need help sooner, you can message a real human expert on WhatsApp.",
  },
  {
    q: "How does the 2-hour human video delivery work?",
    a: "Raw video to short-form is done by real human experts, not by AI. You upload up to 3 minutes of raw footage and our team edits it into a short-form video for Shorts or Reels and delivers it within 2 hours. The workspace shows a status on the task, for example \u201CIn progress: delivered within 2 hours by our team\u201D. You get one video every 10 days on the Early Access plan.",
  },
  {
    q: "Is the Early Access website audit a full audit?",
    a: "No. It is one audit every 10 days that shows 3 real errors or improvements found on your page. It is analysis only: the Early Access plan does not include the fixes. The audit works from the page content you give it.",
  },
  {
    q: "What do I get for ad creative, code, home page design and product research?",
    a: "Every 10 days: one ad creative for Facebook, Instagram, LinkedIn or Google Ads; 1 to 2 pages of code for any website, app or software; one home page design for any type of website; and 3 products researched.",
  },
  {
    q: "Can I generate images on the Early Access plan?",
    a: "Image generation is part of the plan at 5 images a day, and it switches on after the first release. Until then the Usage page shows it as opening soon.",
  },
  {
    q: "Is the Early Access plan free?",
    a: "Joining the Early Access list is free and needs no credit card. Early users get a free trial and paid packages follow. We will announce the details and the prices of paid plans at launch, and no paid prices are set today.",
  },
  {
    q: "Can I talk to a real person?",
    a: "Yes. Every Early Access account has a direct option to connect with a real human expert on WhatsApp, with a first reply target of 5 minutes, any hour of the day.",
  },
  {
    q: "When does Early Access open?",
    a: "Soon. We do not have a date yet. Join the list and we will invite you as spots open.",
  },
];

export default function PricingPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en",
        dateModified: plan.lastUpdated.iso,
        isPartOf: { "@id": `${siteUrl}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "AI Workspace", item: `${siteUrl}/ai-workspace` },
          { "@type": "ListItem", position: 3, name: "Pricing", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <Header />

      <main id="main" className="flex-1">
        <section aria-labelledby="pricing-h1" className="pb-10 pt-32 sm:pt-36 lg:pb-14 lg:pt-44">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-aw-muted">
              <Link href="/" className="hover:text-aw-indigo">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/ai-workspace" className="hover:text-aw-indigo">AI Workspace</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page" className="text-(--color-ink)">Pricing</span>
            </nav>
            <Eyebrow>Code &amp; Motions AI Workspace</Eyebrow>
            <h1 id="pricing-h1" className="mt-3 max-w-4xl text-balance font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-(--color-ink)">
              AI Workspace pricing: the Early Access plan
            </h1>
            <p className="mt-6 max-w-3xl text-[19px] leading-[1.7] text-aw-ink-soft">
              The Early Access plan gives you {earlyAccessSummary.charAt(0).toLowerCase()}
              {earlyAccessSummary.slice(1)} Joining the list is free and needs no credit card.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/ai-workspace#early-access"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-(--color-ink) px-7 py-4 font-display text-[16px] font-semibold text-white transition-colors hover:bg-aw-indigo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo"
              >
                Join Early Access
                <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <HumanLink>Ask a human on WhatsApp</HumanLink>
            </div>
            <p className="mt-5 text-[14.5px] text-aw-muted">Early Access opens soon. Last updated {plan.lastUpdated.display}.</p>
          </div>
        </section>

        <section aria-labelledby="plan-heading" className="py-8 lg:py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <PlanCard headingId="plan-heading" />
          </div>
        </section>

        <section aria-labelledby="resets-heading" className="py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <SectionHead
              id="resets-heading"
              eyebrow="Limits and resets"
              title="Two resets: every 24 hours and every 10 days"
              lead="Your AI replies and your studio deliverables reset on different clocks, and your Usage page in the workspace shows both, side by side."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-(--color-line) bg-white p-7">
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-(--color-ink)">The 24-hour reset</h3>
                <p className="mt-3 text-[16.5px] leading-[1.7] text-aw-ink-soft">
                  Your 15 AI text replies come back 24 hours after your first reply. It is a rolling reset: if your first reply is at 3 pm, the replies are back at 3 pm the next day, not at midnight.
                </p>
              </div>
              <div className="rounded-3xl border border-(--color-line) bg-white p-7">
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-(--color-ink)">The 10-day reset</h3>
                <p className="mt-3 text-[16.5px] leading-[1.7] text-aw-ink-soft">
                  Your video, website audit, ad creative, code, home page design and product research each come back 10 days after you use them. Using one does not use up the others.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="human-heading" className="bg-aw-wash py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-10">
            <SectionHead
              id="human-heading"
              eyebrow="Real people"
              title="Real human experts, not just AI"
              lead="Your short-form video is edited by real human experts and delivered within 2 hours, and you can connect with a real human expert on WhatsApp whenever the AI is not enough."
            />
            <div className="self-center">
              <ul className="space-y-3 text-[16.5px] leading-[1.7] text-aw-ink-soft">
                <li>Upload up to 3 minutes of raw footage and get a Short or Reel back within 2 hours.</li>
                <li>See the status of the task in your workspace while our team works on it.</li>
                <li>Message a person on WhatsApp with a first reply target of 5 minutes, any hour of the day.</li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="paid-heading" className="py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <SectionHead
              id="paid-heading"
              eyebrow="What comes next"
              title="Paid plans are announced at launch"
              lead="Only the Early Access plan is final today. We will announce paid packages and their prices at launch, and we will not show prices here until they are real."
            />
          </div>
        </section>

        <section id="faq" aria-labelledby="pricing-faq-heading" className="scroll-mt-24 bg-aw-wash py-14 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16 lg:px-10">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHead
                id="pricing-faq-heading"
                eyebrow="FAQ"
                title="Early Access plan questions"
                lead="Limits, resets and human video delivery, answered in plain words."
              />
              <div className="mt-7">
                <HumanLink>Ask a human on WhatsApp</HumanLink>
              </div>
            </div>
            <div className="divide-y divide-(--color-line) border-y border-(--color-line)">
              {faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-(--color-ink)">{f.q}</h3>
                  <p className="mt-2.5 text-[16.5px] leading-[1.7] text-aw-ink-soft">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="closing-heading" className="py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="rounded-[32px] bg-(--color-ink) p-9 text-white sm:p-12">
              <h2 id="closing-heading" className="max-w-3xl text-balance font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
                Get early access to the AI Workspace
              </h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/75">
                Join the Early Access list for free. We will invite you as spots open. Want to know more about the workspace first? Read about the{" "}
                <Link href="/ai-workspace" className="font-semibold text-white underline underline-offset-4">Code &amp; Motions AI Workspace</Link>.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/ai-workspace#early-access"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-display text-[16px] font-semibold text-(--color-ink) transition-colors hover:bg-aw-wash focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Join Early Access
                  <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
