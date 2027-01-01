/**
 * THE PRICING SECTION'S DATA: the four plan cards on /ai-workspace (section "Pricing").
 * The dashboard draws the same four cards on its Plans page, from its own copy of this list (src/lib/pricing.ts in the AI Workspace app).
 * Keep the two in step.
 *
 *  - A plan card shows only the plan name, the price, the billing information and one button. It lists no features, tasks, limits or
 *    deliverables: people use C&M the way they use Claude or ChatGPT. The Free plan's few words are in src/data/earlyAccessPlan.ts.
 *  - Starter, Pro and Team have the prices the owner set on 1 January 2027: $18, $80 and $180 a month. Paying ahead is cheaper:
 *    quarterly is 15% and yearly is 30% below paying monthly (`discountOff` below; the prices are worked out from it, to the cent). No payment exists yet, so nobody can buy them, and the page
 *    says, under the cards, that paid prices are provisional and open at launch. Change the numbers here and nothing else needs to change.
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

/** The owner's discounts for paying ahead, in percent below paying month by month: 15% for quarterly, 30% for yearly. */
export const discountOff: Record<Cycle, number> = { monthly: 0, quarterly: 15, yearly: 30 };

const toCents = (n: number) => Math.round(n * 100) / 100;

/** What one month costs on each billing cycle, worked out from the monthly price and `discountOff` (to the cent). */
const prices = (monthly: number): Record<Cycle, number> => ({ monthly, quarterly: toCents(monthly * (1 - discountOff.quarterly / 100)), yearly: toCents(monthly * (1 - discountOff.yearly / 100)) });

/** A price in words: "$18", or "$15.30" when it has cents. */
export const money = (n: number) => (Number.isInteger(n) ? `$${n.toLocaleString("en-US")}` : `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

export type PricingPlan = {
  id: PlanId;
  name: string;
  /** Price per month for each billing cycle, in US dollars. `null` = free. Starter, Pro and Team are provisional until payments open. */
  perMonth: Record<Cycle, number> | null;
};

export const pricingPlans: PricingPlan[] = [
  { id: "early", name: "Free", perMonth: null },
  { id: "starter", name: "Starter", perMonth: prices(18) },
  { id: "pro", name: "Pro", perMonth: prices(80) },
  { id: "team", name: "Team", perMonth: prices(180) },
];

/** What one month costs on this cycle, or null when the plan is free. */
export function monthlyPrice(plan: PricingPlan, cycle: Cycle): number | null {
  return plan.perMonth ? plan.perMonth[cycle] : null;
}

/** The whole amount charged each time, for the note under the price. */
export function billedAmount(plan: PricingPlan, cycle: Cycle): number | null {
  const m = monthlyPrice(plan, cycle);
  return m === null ? null : toCents(m * (cycles.find((c) => c.id === cycle)?.months ?? 1));
}

/** How much cheaper this cycle is than paying month by month, in whole percent (0 for monthly or a free plan). */
export function discountPercent(plan: PricingPlan, cycle: Cycle): number {
  if (!plan.perMonth || cycle === "monthly") return 0;
  return discountOff[cycle];
}

/** The biggest saving on a cycle across the paid plans: "Save up to 30%". */
export function bestDiscount(cycle: Cycle): number {
  return Math.max(0, ...pricingPlans.map((p) => discountPercent(p, cycle)));
}
