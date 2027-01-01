/**
 * Metadata and structured data for the AI Workspace section pages.
 *
 * Every page gets its own canonical address, Open Graph and Twitter card, and one connected JSON-LD graph:
 * WebPage (or FAQPage), BreadcrumbList, the product (same "@id" as the main page, so search engines see one entity),
 * plus the nodes of that page (FAQ, steps, offers, list). Everything in the graph is also visible on the page.
 * The ids "#website" and "#organization" are the ones the homepage already outputs.
 */

import type { Metadata } from "next";
import { aiWorkspace } from "@/data/aiWorkspace";
import { SITE_URL, aiWorkspaceSubpagesIndexable, getAwPage, type AwPageKey } from "@/data/aiWorkspacePages";

const OG_IMAGE = "/images/ai-workspace/og-ai-workspace.png";

export function pageMetadata(key: AwPageKey): Metadata {
  const p = getAwPage(key);
  return {
    title: p.title,
    description: p.description,
    // The root layout sets the homepage as the default canonical, so every page must set its own.
    alternates: { canonical: p.path },
    robots: aiWorkspaceSubpagesIndexable
      ? { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      url: p.url,
      title: p.socialTitle,
      description: p.socialDescription,
      siteName: "Code & Motions",
      locale: "en_US",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Code & Motions AI Workspace: AI plus real humans" }],
    },
    twitter: { card: "summary_large_image", title: p.socialTitle, description: p.socialDescription, images: [OG_IMAGE] },
  };
}

export type FaqItem = { q: string; a: string };
export type HowToStep = { name: string; text: string; anchor?: string };
type Node = Record<string, unknown>;

type GraphInput = {
  key: AwPageKey;
  /** Extra nodes for this page (an ItemList, offers, and so on). */
  extra?: Node[];
  /** The questions shown on the page, as plain text. Makes a FAQPage node (or makes the page itself a FAQPage). */
  faq?: FaqItem[];
  /** When true the WebPage itself is the FAQPage (the /faq page). */
  faqIsPage?: boolean;
  /** Steps shown on the page. Makes a HowTo node. */
  howTo?: { name: string; description: string; steps: HowToStep[] };
  /** Plans shown on the page (the Pricing page). Added to the product as its offers. */
  offers?: Node[];
};

const appId = `${SITE_URL}${aiWorkspace.path}#app`;

/** The product, described the same way on every page that mentions it. */
const application: Node = {
  "@type": "SoftwareApplication",
  "@id": appId,
  name: aiWorkspace.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}${aiWorkspace.path}`,
  publisher: { "@id": `${SITE_URL}/#organization` },
  description:
    "A browser-based, all-in-one AI workspace for businesses: AI studios for content writing, SEO audits with a fix list, and image and ad creation, plus the Code & Motions team for coding, Shopify stores, product research and video, and a real person on WhatsApp when the AI is not enough.",
  featureList: [
    "Content Studio: drafts in your brand voice",
    "SEO Audit & Fix Pack: ranked fix list with ready-to-paste fixes",
    "Image & Ad Creative: ad images and ad copy variants",
    "Human help on WhatsApp",
  ],
};

const faqNode = (url: string, faq: FaqItem[], id: string): Node => ({
  "@type": "FAQPage",
  "@id": id,
  url,
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function pageGraph({ key, extra = [], faq, faqIsPage = false, howTo, offers }: GraphInput): Node {
  const p = getAwPage(key);
  const webPageId = `${p.url}#webpage`;

  const webPage: Node = {
    "@type": faqIsPage && faq ? ["WebPage", "FAQPage"] : "WebPage",
    "@id": webPageId,
    url: p.url,
    name: `${p.title} | Code & Motions`,
    description: p.description,
    inLanguage: "en",
    datePublished: "2027-01-01",
    dateModified: p.updated,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": appId },
    breadcrumb: { "@id": `${p.url}#breadcrumb` },
    primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${OG_IMAGE}`, width: 1200, height: 630 },
    // The one-sentence answer under the heading is what voice assistants and answer engines should read out.
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "[data-answer]"] },
  };
  if (faqIsPage && faq) {
    webPage.mainEntity = faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }));
  }

  const breadcrumb: Node = {
    "@type": "BreadcrumbList",
    "@id": `${p.url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "AI Workspace", item: `${SITE_URL}${aiWorkspace.path}` },
      { "@type": "ListItem", position: 3, name: p.navLabel, item: p.url },
    ],
  };

  const nodes: Node[] = [webPage, breadcrumb, offers ? { ...application, offers } : application, ...extra];
  if (faq && !faqIsPage) nodes.push(faqNode(p.url, faq, `${p.url}#quick-answers`));
  if (howTo) {
    nodes.push({
      "@type": "HowTo",
      "@id": `${p.url}#howto`,
      name: howTo.name,
      description: howTo.description,
      inLanguage: "en",
      step: howTo.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
        url: s.anchor ? `${p.url}#${s.anchor}` : p.url,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": nodes };
}
