/**
 * THE PRICING SECTION'S DATA: the four plan cards on /ai-workspace (section "Pricing").
 * The dashboard draws the same four cards on its Plans page, from its own copy of this list (src/lib/pricing.ts in the AI Workspace app).
 * Keep the two in step.
 *
 *  - Early Access is the only FINAL plan: free, with the limits in src/data/earlyAccessPlan.ts.
 *  - Starter, Pro and Team are PLACEHOLDERS. Their prices and limits below are dummy numbers so the layout can be built and judged.
 *    No payment exists yet, so nobody can buy them. Replace the numbers here (nothing else needs to change) when the real plans are decided.
 *    Until then the page says, under the cards, that paid prices are provisional and open at launch.
 */

export type Cycle = "monthly" | "quarterly" | "yearly";

export const cycles: { id: Cycle; label: string; months: number; billed: string }[] = [
  { id: "monthly", label: "Monthly", months: 1, billed: "monthly" },
  { id: "quarterly", label: "Quarterly", months: 3, billed: "every 3 months" },
  { id: "yearly", label: "Yearly", months: 12, billed: "yearly" },
];

/** The cycle shown first, like the reference page. */
export const defaultCycle: Cycle = "yearly";

export type PlanId = "early" | "starter" | "pro" | "team";

export type PricingPlan = {
  id: PlanId;
  name: string;
  tagline: string;
  badge?: string;
  /** Price per month for each billing cycle, in US dollars. `null` = free. DUMMY numbers for Starter, Pro and Team. */
  perMonth: Record<Cycle, number> | null;
  groups: { title: string; unit: string; items: { text: string; soon?: boolean; human?: boolean }[] }[];
  turnaround: string;
  /** The same rows in the same order on every card, so a missing feature shows as a cross. */
  features: boolean[];
};

/** The checklist rows, in order. `features` on each plan lines up with these. */
export const featureRows = ["A real human on WhatsApp", "A clear status on video tasks", "Fixes for audit findings", "Priority queue", "More brand profiles", "Team seats and shared brand profiles"];

/** The six studio deliverables, the same on every plan: only the number per 10 days changes. */
const tenDay = (): PricingPlan["groups"][number]["items"] => [
  { text: "Raw video to Shorts & Reels", human: true },
  { text: "Website audit" },
  { text: "Ad creative" },
  { text: "Code generation" },
  { text: "Home page design" },
  { text: "Product research" },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "early",
    name: "Early Access",
    tagline: "For founding users of the AI Workspace",
    perMonth: null,
    groups: [
      { title: "15 AI text replies", unit: "/ every 24 hours", items: [{ text: "5 AI images a day", soon: true }] },
      { title: "1 of each studio deliverable", unit: "/ every 10 days", items: tenDay() },
    ],
    turnaround: "Video edits back within 2 hours",
    features: [true, true, false, false, false, false],
  },
  {
    id: "starter",
    name: "Starter",
    tagline: "For one business getting started",
    perMonth: { monthly: 19, quarterly: 16, yearly: 13 },
    groups: [
      { title: "60 AI text replies", unit: "/ every 24 hours", items: [{ text: "20 AI images a day", soon: true }] },
      { title: "3 of each studio deliverable", unit: "/ every 10 days", items: tenDay() },
    ],
    turnaround: "Video edits back within 2 hours",
    features: [true, true, true, false, false, false],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For growing businesses and freelancers",
    badge: "Most popular",
    perMonth: { monthly: 49, quarterly: 41, yearly: 32 },
    groups: [
      { title: "200 AI text replies", unit: "/ every 24 hours", items: [{ text: "60 AI images a day", soon: true }] },
      { title: "10 of each studio deliverable", unit: "/ every 10 days", items: tenDay() },
    ],
    turnaround: "Video edits back within 2 hours",
    features: [true, true, true, true, true, false],
  },
  {
    id: "team",
    name: "Team",
    tagline: "For agencies and teams",
    badge: "Best value",
    perMonth: { monthly: 129, quarterly: 108, yearly: 84 },
    groups: [
      { title: "600 AI text replies", unit: "/ every 24 hours", items: [{ text: "200 AI images a day", soon: true }] },
      { title: "30 of each studio deliverable", unit: "/ every 10 days", items: tenDay() },
    ],
    turnaround: "Video edits back within 2 hours",
    features: [true, true, true, true, true, true],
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
