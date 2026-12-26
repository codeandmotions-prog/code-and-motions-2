import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/ai-workspace/Hero";
import Definition from "@/components/ai-workspace/Definition";
import HumanHelp from "@/components/ai-workspace/HumanHelp";
import Why from "@/components/ai-workspace/Why";
import Inside from "@/components/ai-workspace/Inside";
import FullStack from "@/components/ai-workspace/FullStack";
import FreelancerCompare from "@/components/ai-workspace/FreelancerCompare";
import Compare from "@/components/ai-workspace/Compare";
import HowItWorks from "@/components/ai-workspace/HowItWorks";
import Markets from "@/components/ai-workspace/Markets";
import Trust from "@/components/ai-workspace/Trust";
import Faq from "@/components/ai-workspace/Faq";
import Plans from "@/components/ai-workspace/Plans";
import { PlanDialog } from "@/components/ai-workspace/EarlyAccessPlan";
import EarlyAccess from "@/components/ai-workspace/EarlyAccess";
import StickyHelp from "@/components/ai-workspace/StickyHelp";
import { aiWorkspace, isAiWorkspaceReady } from "@/data/aiWorkspace";
import { stackServices } from "@/data/aiWorkspaceStack";

const siteUrl = "https://codeandmotions.com";
const pageUrl = aiWorkspace.url;

// 43 characters; the site template adds " | Code & Motions".
const title = "All-in-One AI Workspace: Fiverr Alternative";
const description =
  "One private AI workspace for coding, Shopify, SEO, video and marketing, with a real team on WhatsApp within 5 minutes. A Fiverr and Upwork alternative.";
const socialTitle = "Code & Motions AI Workspace: AI plus a real team in one login";
const socialDescription =
  "Coding, Shopify, SEO, video and marketing in one private workspace. Stuck? A real person joins on WhatsApp within 5 minutes.";
const ogImage = "/images/ai-workspace/og-ai-workspace.png";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ai-workspace" },
  // While the page still has open items (src/data/aiWorkspace.ts) it is kept out of search results.
  // It becomes "index, follow" by itself once every item is filled in and confirmed.
  robots: isAiWorkspaceReady()
    ? { index: true, follow: true, "max-snippet": -1 }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: socialTitle,
    description: socialDescription,
    siteName: "Code & Motions",
    locale: "en_US",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Code & Motions AI Workspace: AI plus real humans" }],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [ogImage],
  },
};

export default function AiWorkspacePage() {
  // One connected graph. It reuses the "#website" and "#organization" ids the homepage already outputs.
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
        dateModified: aiWorkspace.lastUpdated.iso,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${pageUrl}#app` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        name: aiWorkspace.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "A browser-based, all-in-one AI workspace for businesses. AI studios for content writing, SEO audits with a fix list, and image and ad creation, plus the Code & Motions team for coding, Shopify stores, product research and video, with real human agents on WhatsApp when the AI is not enough.",
        url: pageUrl,
        publisher: { "@id": `${siteUrl}/#organization` },
        featureList: [
          "Content Studio: drafts in your brand voice",
          "SEO Audit & Fix Pack: ranked fix list with ready-to-paste fixes",
          "Image & Ad Creative: ad images and ad copy variants",
          "Human help on WhatsApp",
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#services`,
        name: "Service areas in the Code & Motions AI Workspace",
        itemListElement: stackServices.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.title,
          url: `${siteUrl}${service.href}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "AI Workspace", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />

      <Header />

      <main id="main" className="flex-1">
        <Hero />
        <Definition />
        <HumanHelp />
        <Why />
        <Inside />
        <FullStack />
        <FreelancerCompare />
        <Compare />
        <HowItWorks />
        <Markets />
        <Trust />
        <Plans />
        <Faq />
        <EarlyAccess />
      </main>

      <PlanDialog />
      <StickyHelp />
      <Footer />
    </>
  );
}
