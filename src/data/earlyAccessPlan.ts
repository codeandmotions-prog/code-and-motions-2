/**
 * The Free plan: the one place with its few words on the website.
 * (The dashboard keeps its own plan numbers in src/lib/plan.ts in the AI Workspace app. Its Free plan has the plan id "early" there.)
 *
 * The Free plan is final. Paid plan prices ($18, $80 and $180 a month) are set in src/data/pricing.ts and stay provisional until payments open;
 * nothing can be bought yet. A plan shows only its name, price, billing information and one button: no features, tasks, limits or deliverables
 * are listed for any plan. The old /pricing address redirects to /ai-workspace#pricing.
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

/** A line of price information. Only things that are true today. */
export const planNote = "Paid plans from $18 a month open at launch.";
