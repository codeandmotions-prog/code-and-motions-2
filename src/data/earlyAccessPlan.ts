/**
 * The Free plan: the one place with its wording on the website.
 * (The dashboard keeps its own plan numbers in src/lib/plan.ts in the AI Workspace app. Its Free plan has the plan id "early" there.)
 *
 * The Free plan is final. Paid plan prices ($18, $80 and $180 a month) are set in src/data/pricing.ts and stay provisional until payments open;
 * nothing can be bought yet. Each plan card lists the plan's description (version 7.17 brought the descriptions back). The old /pricing address
 * redirects to /ai-workspace#pricing.
 * The file keeps its old name so that every import stays valid.
 */

/** The Free plan card: its name, price, billing line and button text. */
export const freePlan = {
  name: "Free",
  /** The text on the button of every plan card. */
  cta: "Try C&M",
  price: "$0",
  /** The billing information under the price. */
  caption: "No credit card needed.",
};

/** The checklist on the Free plan card, in order. `lead` is the bold start of a line. */
export const freeFeatures: { lead?: string; text: string }[] = [
  { lead: "Limited AI usage", text: "every 6 hours and every 10 days*" },
  { text: "Convert up to 3 minutes of raw footage into engaging shorts with professional-level editing" },
  { text: "Search the web, create files, and write code" },
  { text: "Upload and analyze PDFs, documents, spreadsheets, and images" },
  { text: "Complete tasks with the C&M Team when AI usage is limited" },
  { text: "Access all AI services: Ads & Creative, SEO, Video & Animations, Coding, Shopify & Website Development, and Product Research" },
];

/** A line of price information. Only things that are true today. */
export const planNote = "Paid plans from $18 a month open at launch.";
