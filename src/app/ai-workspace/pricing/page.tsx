import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/ai-workspace/pages/PageShell";
import { CheckList, CtaBand, DataTable, ExploreMore, P, PageHero, QuickAnswers, Section, linkClass, plain } from "@/components/ai-workspace/pages/blocks";
import PricingGrid from "@/components/ai-workspace/PricingGrid";
import { Eyebrow, Open } from "@/components/ai-workspace/ui";
import { facts } from "@/data/aiWorkspace";
import { getAwPage } from "@/data/aiWorkspacePages";
import { discountOff, money, pricingPlans, type PricingPlan } from "@/data/pricing";
import { pageGraph, pageMetadata } from "@/lib/aiWorkspacePageSeo";

export const metadata: Metadata = pageMetadata("pricing");

const byId = (id: PricingPlan["id"]) => {
  const found = pricingPlans.find((p) => p.id === id);
  if (!found) throw new Error(`Missing plan: ${id}`);
  return found;
};
const starter = byId("starter");
const pro = byId("pro");
const team = byId("team");
const paid = [starter, pro, team];

const round2 = (n: number) => Math.round(n * 100) / 100;
const monthly = (p: PricingPlan) => p.perMonth?.monthly ?? 0;

const q = discountOff.quarterly;
const y = discountOff.yearly;

const lead = `The Free plan costs $0. Paid plans are Starter at ${money(monthly(starter))}, Pro at ${money(monthly(pro))} and Team at ${money(monthly(team))} a month, with ${q}% off when you pay quarterly and ${y}% off when you pay yearly. Paid prices are provisional until payments open, and nothing can be bought yet.`;

const quick = [
  {
    q: "Is there a free trial?",
    a: facts.trialOffer ?? "The details of any trial will be announced at launch.",
  },
  {
    q: "Why are the paid prices provisional?",
    a: "Payments are not open yet, so the Starter, Pro and Team prices are set but can change before launch. The Free plan is final. Nothing can be bought until payments open.",
  },
  {
    q: "How is the quarterly and yearly discount worked out?",
    a: `Each price is the monthly price less ${q}% for quarterly or ${y}% for yearly, worked out to the cent. For Starter that is ${money(starter.perMonth?.quarterly ?? 0)} a month paid quarterly and ${money(starter.perMonth?.yearly ?? 0)} a month paid yearly.`,
  },
  {
    q: "Which currency are the prices in?",
    a: `All prices are in US dollars. Local payment methods for Pakistan: ${facts.pkrPaymentMethods ?? "to be announced"}.`,
  },
];

export default function PricingPage() {
  const page = getAwPage("pricing");

  const offers = [
    {
      "@type": "Offer",
      name: "Free",
      price: "0",
      priceCurrency: "USD",
      url: page.url,
      description: "The Free plan. No credit card needed.",
    },
    ...paid.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: monthly(p).toFixed(2),
      priceCurrency: "USD",
      url: page.url,
      description: `${p.name} plan, per month when paid monthly. Provisional until payments open; nothing can be bought yet.`,
      priceSpecification: { "@type": "UnitPriceSpecification", price: monthly(p).toFixed(2), priceCurrency: "USD", billingDuration: "P1M" },
    })),
  ];

  const graph = pageGraph({
    key: "pricing",
    offers,
    faq: quick.map((f) => ({ q: f.q, a: plain(f.a) })),
  });

  return (
    <PageShell graph={graph}>
      <PageHero
        pageKey="pricing"
        eyebrow="Pricing"
        title={
          <>
            Code &amp; Motions{" "}
            <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text text-transparent">AI Workspace pricing</span> and plans
          </>
        }
        lead={lead}
        facts={[
          { label: "Free", value: "$0, with no credit card needed" },
          { label: "Starter", value: `${money(monthly(starter))} a month` },
          { label: "Pro", value: `${money(monthly(pro))} a month` },
          { label: "Team", value: `${money(monthly(team))} a month` },
          { label: "Pay ahead", value: `${q}% off paid quarterly, ${y}% off paid yearly` },
          { label: "Status", value: "Paid prices are provisional. Nothing can be bought yet" },
        ]}
        toc={[
          { id: "plans", label: "The four plans" },
          { id: "side-by-side", label: "Plan prices" },
          { id: "billing", label: "What paying ahead saves" },
          { id: "payments", label: "Payment and availability" },
          { id: "quick-answers", label: "Quick answers" },
        ]}
      />

      <section id="plans" aria-labelledby="plans-heading" className="scroll-mt-16 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div
            className="rounded-[36px] border border-white px-5 py-9 sm:px-8 lg:py-10"
            style={{
              background:
                "radial-gradient(55% 40% at 0% 0%, rgba(218,85,252,0.16), transparent 62%), radial-gradient(55% 40% at 100% 0%, rgba(0,206,253,0.18), transparent 62%), #f7f5ff",
            }}
          >
            <div className="mx-auto max-w-3xl text-center">
              <div className="flex justify-center">
                <Eyebrow>The four plans</Eyebrow>
              </div>
              <h2 id="plans-heading" className="mt-2 text-balance font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-(--color-ink)">
                AI Workspace plans and prices
              </h2>
              <p className="mt-3 text-[16.5px] leading-[1.65] text-aw-ink-soft">
                Pick a billing period to see each plan&rsquo;s monthly price. Paying quarterly or yearly costs less.
              </p>
            </div>
            <PricingGrid />
            <p className="mx-auto mt-6 max-w-2xl text-center text-[14.5px] leading-relaxed text-aw-muted">
              Starter, Pro and Team prices are provisional until payments open, and nothing can be bought yet. The Free plan is final.
            </p>
          </div>
        </div>
      </section>

      <Section
        id="side-by-side"
        eyebrow="Side by side"
        title="Plan prices"
        lead="The monthly price of each plan, and what it costs a month when you pay quarterly or yearly."
        tone="wash"
      >
        <DataTable
          caption="Free, Starter, Pro and Team plan prices by billing period"
          corner="Price"
          columns={[{ label: "Free" }, { label: "Starter" }, { label: "Pro" }, { label: "Team" }]}
          rows={[
            { label: "Price a month, paid monthly", cells: [money(0), ...paid.map((p) => money(monthly(p)))] },
            { label: `A month, paid quarterly (${q}% off)`, cells: [money(0), ...paid.map((p) => money(p.perMonth?.quarterly ?? 0))] },
            { label: `A month, paid yearly (${y}% off)`, cells: [money(0), ...paid.map((p) => money(p.perMonth?.yearly ?? 0))] },
          ]}
        />
      </Section>

      <Section
        id="billing"
        eyebrow="What paying ahead saves"
        title={`Pay quarterly and save ${q}%, or pay yearly and save ${y}%`}
        lead="The longer you pay for at once, the less each month costs. Prices are worked out to the cent from the monthly price."
      >
        <DataTable
          caption="What each paid plan costs when paid monthly, quarterly or yearly, and what paying ahead saves"
          corner="Plan"
          columns={[{ label: "Paid monthly" }, { label: `Paid quarterly (${q}% off)` }, { label: `Paid yearly (${y}% off)`, highlight: true }]}
          rows={paid.map((p) => {
            const m = monthly(p);
            const qm = p.perMonth?.quarterly ?? m;
            const ym = p.perMonth?.yearly ?? m;
            const qBilled = round2(qm * 3);
            const yBilled = round2(ym * 12);
            return {
              label: p.name,
              cells: [
                `${money(m)} a month`,
                `${money(qm)} a month, billed ${money(qBilled)} every 3 months. Saves ${money(round2(m * 3 - qBilled))} every 3 months.`,
                `${money(ym)} a month, billed ${money(yBilled)} a year. Saves ${money(round2(m * 12 - yBilled))} a year.`,
              ],
            };
          })}
        />
        <P>
          Paid prices are provisional until payments open. The <Link href="/ai-workspace/compare#cost" className={linkClass}>comparison page</Link> sets a monthly plan
          beside a subscription and beside hiring separate freelancers.
        </P>
      </Section>

      <Section
        id="payments"
        eyebrow="Payment and availability"
        title="Payment, availability and the fine print"
        lead="What you can and cannot do today, and where to read the terms."
      >
        <div className="mt-8 max-w-3xl">
          <CheckList
            items={[
              "Nothing can be bought yet. Paid prices are provisional until payments open and can change before then.",
              "All prices are in US dollars.",
              <>
                Local payment methods for Pakistan: <Open fact="pkrPaymentMethods" />.
              </>,
              "The AI Workspace is available online to businesses in the USA, UK, Europe, Australia and Pakistan, and to people in many other countries. If a country is not supported yet, sign-up tells you so.",
              "Joining the early-access list is free and needs no credit card.",
            ]}
          />
          <p className="mt-6 text-[16.5px] leading-[1.75] text-aw-ink-soft">
            Read the <Link href="/refund-cancellation" className={linkClass}>refund and cancellation policy</Link> and the{" "}
            <Link href="/terms-and-conditions" className={linkClass}>terms and conditions</Link>. To ask about a plan before you join,{" "}
            <Link href="/contact" className={linkClass}>contact Code &amp; Motions</Link>.
          </p>
        </div>
      </Section>

      <QuickAnswers items={quick} />
      <ExploreMore current="pricing" />
      <CtaBand title="Start free. Grow when you are ready." />
    </PageShell>
  );
}
