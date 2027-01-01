/**
 * The six AI Workspace section pages: one address, one title, one description each.
 *
 *   /ai-workspace/why-code-and-motions   Why C&M
 *   /ai-workspace/features               Features
 *   /ai-workspace/experts                C&M Experts (added in version 7.16)
 *   /ai-workspace/compare                Compare
 *   /ai-workspace/how-it-works           How It Works
 *   /ai-workspace/pricing                Pricing
 *   /ai-workspace/faq                    FAQs
 *
 * This file is plain data. The header menu (src/data/aiWorkspaceNav.ts), the page metadata and structured data
 * (src/lib/aiWorkspacePageSeo.ts) and the sitemap (src/app/sitemap.ts) all read from it, so an address or a title is
 * changed in one place only.
 *
 * Which page owns which search topic (so the pages do not compete with each other or with /ai-workspace):
 *   /ai-workspace                        the product itself: "all-in-one AI workspace", the main hub (kept as it is)
 *   /ai-workspace/why-code-and-motions   the reasons to choose it: "AI workspace with human support", who it is for
 *   /ai-workspace/features               what each studio takes in and gives back: "AI workspace features"
 *   /ai-workspace/experts                who does what: the AI experts and the human experts behind them, by service area
 *   /ai-workspace/compare                "vs" searches: ChatGPT, Claude, Fiverr and Upwork, job by job
 *   /ai-workspace/how-it-works           the steps, the hand-off to a person and the usage windows
 *   /ai-workspace/pricing                plans, prices, billing cycles and what paying ahead saves
 *   /ai-workspace/faq                    short answers to questions the other pages do not answer
 */

import { aiWorkspace } from "./aiWorkspace";

export const SITE_URL = "https://codeandmotions.com";

/**
 * Whether the six pages are open to search engines (and listed in the sitemap).
 * Set to false to hold them back ("noindex, nofollow", and out of the sitemap) while keeping them reachable.
 * The main /ai-workspace page has its own, separate rule (aiWorkspace.ts, isAiWorkspaceReady) and is not affected.
 * If you turn this off, also remove the six lines from public/llms.txt.
 */
export const aiWorkspaceSubpagesIndexable = true;

export type AwPageKey = "why" | "features" | "experts" | "compare" | "how" | "pricing" | "faq";

export type AwPage = {
  key: AwPageKey;
  /** Last part of the address. */
  slug: string;
  path: string;
  url: string;
  /** Label in the header menu. */
  navLabel: string;
  /** Page title without the site suffix; the layout template adds " | Code & Motions". Keep it at 43 characters or fewer. */
  title: string;
  /** Meta description, 120 to 160 characters. */
  description: string;
  /** Title and description used when the page is shared. */
  socialTitle: string;
  socialDescription: string;
  /** One line on the "Explore more" cards. */
  blurb: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  /** The date the content of this page last changed (ISO). */
  updated: string;
};

const page = (p: Omit<AwPage, "path" | "url">): AwPage => ({
  ...p,
  path: `${aiWorkspace.path}/${p.slug}`,
  url: `${SITE_URL}${aiWorkspace.path}/${p.slug}`,
});

export const aiWorkspacePages: AwPage[] = [
  page({
    key: "why",
    slug: "why-code-and-motions",
    navLabel: "Why C&M",
    title: "Why Choose an AI Workspace With Human Help",
    description:
      "Why businesses choose the Code & Motions AI Workspace: AI studios, a real agency team and human help on WhatsApp in one private login. See who it suits.",
    socialTitle: "Why businesses choose the Code & Motions AI Workspace",
    socialDescription: "AI studios for everyday jobs, an agency team for bigger builds and a real person on WhatsApp when the AI is stuck.",
    blurb: "The reasons to choose it, who it suits, and what we do not promise.",
    changeFrequency: "monthly",
    priority: 0.8,
    updated: "2027-01-01",
  }),
  page({
    key: "features",
    slug: "features",
    navLabel: "Features",
    title: "AI Workspace Features: Content, SEO, Ads",
    description:
      "Every Code & Motions AI Workspace feature: Content Studio, SEO Audit & Fix Pack, Image & Ad Creative, brand profile, history, model choice and human help.",
    socialTitle: "Code & Motions AI Workspace features",
    socialDescription: "What each studio takes in, what it gives back, and which work our team does on request.",
    blurb: "What each studio takes in and gives back, and what our team does on request.",
    changeFrequency: "monthly",
    priority: 0.85,
    updated: "2027-01-01",
  }),
  page({
    key: "experts",
    slug: "experts",
    navLabel: "Experts",
    title: "C&M Experts: AI Plus Human Specialists",
    description:
      "Meet the Code & Motions experts: AI specialists for ads, SEO, video, coding, Shopify and websites, and product research, each backed by human professionals.",
    socialTitle: "Meet the Code & Motions experts: AI plus human specialists",
    socialDescription: "Each expert pairs an AI specialist with human professionals, so the work is planned fast and finished by people.",
    blurb: "Which expert handles what, and where a person takes over.",
    changeFrequency: "monthly",
    priority: 0.85,
    updated: "2027-01-02",
  }),
  page({
    key: "compare",
    slug: "compare",
    navLabel: "Compare",
    title: "AI Workspace vs ChatGPT, Claude and Fiverr",
    description:
      "How the Code & Motions AI Workspace compares with ChatGPT, Claude, Fiverr and Upwork on cost, speed, workflow and help. Which to use for which job.",
    socialTitle: "Code & Motions AI Workspace vs ChatGPT, Claude, Fiverr and Upwork",
    socialDescription: "Which to use for which job: a general AI assistant, a freelance marketplace or an AI workspace with a real team.",
    blurb: "Which to use for which job: an AI assistant, a marketplace or the workspace.",
    changeFrequency: "monthly",
    priority: 0.85,
    updated: "2027-01-01",
  }),
  page({
    key: "how",
    slug: "how-it-works",
    navLabel: "How It Works",
    title: "How the AI Workspace Works, Step by Step",
    description:
      "How the Code & Motions AI Workspace works: join, save your brand profile, pick a studio, review the result, and message a real person when the AI is stuck.",
    socialTitle: "How the Code & Motions AI Workspace works",
    socialDescription: "Join, save your brand profile once, pick a studio, review the result. Stuck? A person is a tap away.",
    blurb: "The steps and the hand-off to a person.",
    changeFrequency: "monthly",
    priority: 0.8,
    updated: "2027-01-01",
  }),
  page({
    key: "pricing",
    slug: "pricing",
    navLabel: "Pricing",
    title: "AI Workspace Pricing and Plans, From $0",
    description:
      "Code & Motions AI Workspace plans: Free at $0, Starter $18, Pro $80 and Team $180 a month (provisional). Save 15% paying quarterly or 30% paying yearly.",
    socialTitle: "Code & Motions AI Workspace pricing",
    socialDescription: "Free at $0. Starter, Pro and Team from $18 a month (provisional). Save 15% quarterly or 30% yearly.",
    blurb: "Four plans and what paying ahead saves.",
    changeFrequency: "weekly",
    priority: 0.9,
    updated: "2027-01-01",
  }),
  page({
    key: "faq",
    slug: "faq",
    navLabel: "FAQs",
    title: "AI Workspace FAQ: Your Questions Answered",
    description:
      "Answers about the Code & Motions AI Workspace: joining, pricing, human help on WhatsApp, privacy and how it differs from ChatGPT.",
    socialTitle: "Code & Motions AI Workspace FAQ",
    socialDescription: "Short answers on joining, pricing, human help and privacy.",
    blurb: "Short answers on joining, pricing, human help and privacy.",
    changeFrequency: "monthly",
    priority: 0.75,
    updated: "2027-01-01",
  }),
];

export function getAwPage(key: AwPageKey): AwPage {
  const found = aiWorkspacePages.find((p) => p.key === key);
  if (!found) throw new Error(`Unknown AI Workspace page: ${key}`);
  return found;
}

/** "1 January 2027" from an ISO date, the same on the server and in the browser. */
export function displayDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
