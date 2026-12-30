/**
 * The Early Access plan: the one place with its numbers on the website.
 * (The dashboard keeps the same numbers in its own file, src/lib/plan.ts in the AI Workspace app. Keep the two in step.)
 *
 * Early Access is final. Paid plan prices ($18, $52 and $120 a month) are set in src/data/pricing.ts and stay provisional until payments open;
 * nothing can be bought yet. The plan is shown inside the /ai-workspace page (a card that opens from the link
 * beside the breadcrumb and from the plans grid). There is no separate pricing page.
 */

type Item = {
  id: string;
  /** Short title and one-line text for the card. */
  title: string;
  blurb: string;
  /** Switches on later (shown with an "Opens soon" tag). */
  soon?: boolean;
  /** Done by real people, not by AI. */
  human?: boolean;
};

/** Resets every 24 hours. */
export const planDaily: Item[] = [
  { id: "replies", title: "15 AI text replies", blurb: "Every 24 hours, from any service" },
  { id: "images", title: "5 AI images a day", blurb: "Describe a picture and the AI draws it, from any service" },
];

/** Resets every 10 days. */
export const planTenDay: Item[] = [
  { id: "video", title: "Raw video to Shorts & Reels", blurb: "Up to 3 min of footage, edited by real humans within 2 hours, plus 1 revision", human: true },
  { id: "audit", title: "Website audit", blurb: "3 real errors or improvements. Analysis only" },
  { id: "ad", title: "Ad creative", blurb: "1 for Facebook, Instagram, LinkedIn or Google Ads" },
  { id: "code", title: "Code generation", blurb: "1 to 2 pages for any website, app or software" },
  { id: "homepage", title: "Home page design", blurb: "1 home page for any type of website" },
  { id: "research", title: "Product research", blurb: "3 products researched" },
];

/** Included with the plan on top of the limits. */
export const planIncluded: string[] = ["A direct line to a real human expert", "A clear status on video tasks"];

/** Shown with a cross on the plan card, so it is clear what the plan does not do. Only things that are true of the plan today. */
export const planNotIncluded: string[] = ["Fixes for the audit findings (Early Access is analysis only)", "Higher limits (paid plans from $18 a month, open at launch)"];

/** The line above the checklist on the plan card. */
export const planTurnaround = "Video edits back within 2 hours, with 1 revision";

/** The same facts as one sentence, used in the FAQ. Keep in step with the lists above. */
export const earlyAccessSummary =
  "15 AI text replies and 5 AI images every 24 hours and, every 10 days, one website audit showing 3 real errors or improvements, one ad creative, 1 to 2 pages of code, one home page design, 3 products researched and one raw video edited into a short-form video by real human experts within 2 hours, with one revision if you want a change.";
