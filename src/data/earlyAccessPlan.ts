/**
 * The Free plan: the one place with its wording on the website.
 * (The dashboard keeps its own plan numbers in src/lib/plan.ts in the AI Workspace app. Its Free plan is the plan called "Early Access" there.)
 *
 * The Free plan is final. Paid plan prices ($18, $52 and $120 a month) are set in src/data/pricing.ts and stay provisional until payments open;
 * nothing can be bought yet. The plan is shown inside the /ai-workspace page (a card that opens from the link
 * beside the breadcrumb and from the plans grid; the old /pricing address redirects to it). There is no separate pricing page.
 * The file keeps its old name so that every import stays valid.
 */

/** The heading block of the Free plan card. */
export const freePlan = {
  name: "Free",
  /** Shown under the name, and on the button. */
  tagline: "Try C&M",
  price: "$0",
  caption: "For everyone",
};

/** The checklist on the Free plan card, in order. `lead` is the bold start of a line. */
export const freeFeatures: { lead?: string; text: string }[] = [
  { lead: "Limited AI usage", text: "every 4 hours and every 10 days" },
  { text: "Convert up to 3 minutes of raw footage into engaging shorts with professional-level editing" },
  { text: "Search the web, create files, and write code" },
  { text: "Upload and analyze PDFs, documents, spreadsheets, and images" },
  { text: "Complete tasks with the C&M Team when AI usage is limited" },
  { text: "Access all six services: Ads & Creative, SEO, Video & Animations, Coding, Website & Shopify, and Product Research" },
];

/** A line under the price on the plan card. Only things that are true of the plan today. */
export const planNote = "No credit card needed. Paid plans from $18 a month open at launch.";

/** The same facts as one sentence, used in the FAQ and in the sign-up section. Keep in step with the list above. */
export const freePlanSummary =
  "Limited AI usage every 4 hours and every 10 days. It covers all six services (Ads & Creative, SEO, Video & Animations, Coding, Website & Shopify, and Product Research), lets you search the web, create files, write code, and upload PDFs, documents, spreadsheets and images for the AI to analyze, and includes up to 3 minutes of raw footage converted into engaging shorts with professional-level editing. When AI usage is limited, you can complete tasks with the C&M Team.";
