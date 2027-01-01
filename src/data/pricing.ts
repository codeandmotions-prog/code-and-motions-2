/**
 * THE PRICING SECTION'S DATA: the four plan cards on /ai-workspace (section "Pricing").
 * The dashboard draws the same four cards on its Plans page, from its own copy of this list (src/lib/pricing.ts in the AI Workspace app).
 * Keep the two in step.
 *
 *  - The Free plan is the only FINAL plan: $0, with its wording in src/data/earlyAccessPlan.ts (the card shows that wording).
 *  - Starter, Pro and Team have the prices the owner set on 1 January 2027: $18, $80 and $180 a month. The quarterly and yearly
 *    prices are about 15% and 33% below paying monthly (whole dollars). No payment exists yet, so nobody can buy them, and the page
 *    says, under the cards, that paid prices are provisional and open at launch. Change the numbers here and nothing else needs to change.
 *  - The words on each paid card are the owner's exact plan descriptions: `lead` ("Everything in Free, plus:") and `bullets`.
 */

export type Cycle = "monthly" | "quarterly" | "yearly";

export const cycles: { id: Cycle; label: string; months: number; billed: string }[] = [
  { id: "monthly", label: "Monthly", months: 1, billed: "monthly" },
  { id: "quarterly", label: "Quarterly", months: 3, billed: "every 3 months" },
  { id: "yearly", label: "Yearly", months: 12, billed: "yearly" },
];

/** The cycle shown first: the monthly prices are the headline prices (Starter $18, Pro $80, Team $180 a month). */
export const defaultCycle: Cycle = "monthly";

export type PlanId = "early" | "starter" | "pro" | "team";

export type PricingPlan = {
  id: PlanId;
  name: string;
  /** Next to the name: "Try C&M" on Free, empty on the paid plans. */
  tagline: string;
  badge?: string;
  /** Price per month for each billing cycle, in US dollars. `null` = free. Starter, Pro and Team are provisional until payments open. */
  perMonth: Record<Cycle, number> | null;
  /** The line above the list on a paid plan: "Everything in Free, plus:". */
  lead: string | null;
  /** The plan's description, one line each, in the owner's words (the Free plan's lines are in src/data/earlyAccessPlan.ts). */
  bullets: string[];
};

/** The line under the cards that explains the * on the usage lines. */
export const usageFootnote = "* Usage limits reset on a rolling basis: a 4-hour session starts with your first reply, and the 10 days start with your first use.";

/** The six AI services, the same on every plan. */
export const sixServices: { text: string; human?: boolean }[] = [
  { text: "Ads & Creative" },
  { text: "SEO" },
  { text: "Video & Animations", human: true },
  { text: "Coding" },
  { text: "Website & Shopify" },
  { text: "Product Research" },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "early",
    name: "Free",
    tagline: "Try C&M",
    perMonth: null,
    lead: null,
    bullets: [],
  },
  {
    id: "starter",
    name: "Starter",
    tagline: "",
    perMonth: { monthly: 18, quarterly: 15, yearly: 12 },
    lead: "Everything in Free, plus:",
    bullets: [
      "More AI usage with higher limits every 4 hours and every 10 days*",
      "6 C&M Team tasks every 10 days",
      "Access to all six specialized AI agents",
      "Advanced SEO and competitor research",
      "Website and Shopify assistance",
      "Professional video editing and animation support",
      "Ads and creative content generation",
      "Coding and development assistance",
      "Product and market research",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "",
    badge: "Most popular",
    perMonth: { monthly: 80, quarterly: 68, yearly: 54 },
    lead: "Everything in Starter, plus:",
    bullets: [
      "Significantly higher AI usage every 4 hours and every 10 days*",
      "12 C&M Team tasks every 10 days",
      "Advanced AI research across all six services",
      "Priority handling for team tasks",
      "More advanced video and creative production",
      "Deeper SEO and competitor analysis",
      "Advanced coding and website development",
      "Enhanced product and market research",
      "Access to premium AI capabilities",
    ],
  },
  {
    id: "team",
    name: "Team",
    tagline: "",
    badge: "Best value",
    perMonth: { monthly: 180, quarterly: 153, yearly: 121 },
    lead: "Everything in Pro, plus:",
    bullets: [
      "No 4-hour session limit",
      "Highest AI usage allowance every 10 days*",
      "30 C&M Team tasks every 10 days",
      "Priority team task handling",
      "Advanced access across all six AI services",
      "Higher capacity for video editing and creative production",
      "Advanced SEO, research and development support",
      "Team collaboration and shared workspace",
      "Dedicated support from the C&M team",
    ],
  },
];

/** What one month costs on this cycle, or null when the plan is free. */
export function monthlyPrice(plan: PricingPlan, cycle: Cycle): number | null {
  return plan.perMonth ? plan.perMonth[cycle] : null;
}

/** The whole amount charged each time, for the note under the price. */
export function billedAmount(plan: PricingPlan, cycle: Cycle): number | null {
  const m = monthlyPrice(plan, cycle);
  return m === null ? null : m * (cycles.find((c) => c.id === cycle)?.months ?? 1);
}

/** How much cheaper this cycle is than paying month by month, in whole percent (0 for monthly or a free plan). */
export function discountPercent(plan: PricingPlan, cycle: Cycle): number {
  if (!plan.perMonth || cycle === "monthly") return 0;
  return Math.round((1 - plan.perMonth[cycle] / plan.perMonth.monthly) * 100);
}

/** The biggest saving on a cycle across the paid plans: "Save up to 35%". */
export function bestDiscount(cycle: Cycle): number {
  return Math.max(0, ...pricingPlans.map((p) => discountPercent(p, cycle)));
}
