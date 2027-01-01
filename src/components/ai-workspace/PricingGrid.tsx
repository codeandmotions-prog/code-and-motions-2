"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { billedAmount, bestDiscount, cycles, defaultCycle, discountPercent, money, monthlyPrice, pricingPlans, type Cycle, type PricingPlan } from "@/data/pricing";
import { freePlan } from "@/data/earlyAccessPlan";

const gradient = "linear-gradient(135deg,#da55fc,#493df5 45%,#00cefd)";
const darkFill = "radial-gradient(60% 40% at 0% 0%, rgba(218,85,252,0.30), transparent 62%), radial-gradient(55% 40% at 100% 100%, rgba(0,206,253,0.20), transparent 62%), linear-gradient(160deg,#151b3f,#0a0e1a)";

function Card({ plan, cycle }: { plan: PricingPlan; cycle: Cycle }) {
  const dark = plan.id === "early";
  const price = monthlyPrice(plan, cycle);
  const was = plan.perMonth?.monthly ?? null;
  const pct = discountPercent(plan, cycle);
  const billed = billedAmount(plan, cycle);
  const how = cycles.find((c) => c.id === cycle)?.billed ?? "monthly";
  const heading = `price-${plan.id}`;

  const muted = dark ? "text-white/65" : "text-aw-muted";

  // The card has three rows (name, price with its billing line, button: row-span-3). The four cards share those rows (a subgrid), so every row lines up across them.
  // A gradient border: the fill is clipped to the padding box and the gradient to the border box behind it.
  const style = dark ? { background: `${darkFill} padding-box, ${gradient} border-box` } : undefined;

  return (
    <li
      aria-labelledby={heading}
      data-testid={`plan-${plan.id}`}
      style={style}
      className={`relative mb-5 grid row-span-3 grid-rows-subgrid rounded-[24px] border ${dark ? "border-transparent text-white" : "border-(--color-line) bg-white text-(--color-ink)"} ${dark ? "shadow-[0_30px_60px_-36px_rgba(73,61,245,0.7)]" : "shadow-[0_20px_44px_-38px_rgba(10,14,26,0.4)]"}`}
    >
      {/* 1. Name */}
      <div className="px-4 pt-4">
        <h3 id={heading} className="font-display text-[23px] font-semibold leading-none tracking-[-0.02em]">
          {plan.name}
        </h3>
      </div>

      {/* 2. Price */}
      <div className="px-4 pt-3">
        {price === null ? (
          <p className="font-display text-[38px] font-bold leading-none tracking-[-0.035em]">
            <span className="bg-linear-to-r from-white via-[#e6c7ff] to-aw-cyan bg-clip-text text-transparent">{freePlan.price}</span>
          </p>
        ) : (
          <p className="flex items-baseline gap-1.5 font-display">
            {pct > 0 && was !== null && (
              <s className="text-[17px] font-medium text-aw-muted/80">
                <span className="sr-only">Regular price </span>
                {money(was)}
              </s>
            )}
            <span className="text-[38px] font-bold leading-none tracking-[-0.035em]" data-testid={`price-${plan.id}`}>
              {money(price)}
            </span>
            <span className={`text-[13.5px] font-medium ${muted}`}>/ month</span>
          </p>
        )}
        <p className={`mt-1.5 text-[12.5px] leading-snug ${muted}`}>
          {price === null ? (
            freePlan.caption
          ) : (
            <>
              Billed {billed !== null ? money(billed) : ""} {how}.
              {pct > 0 && <span className="ml-1.5 inline-flex rounded-full bg-aw-green-bright/20 px-2 py-px align-middle text-[11px] font-bold text-aw-green">{pct}% off</span>}
            </>
          )}
        </p>
      </div>

      {/* 3. Button */}
      <div className="px-4 pb-4 pt-3">
        {dark ? (
          <Link
            href="/ai-workspace/signup"
            className="group flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 font-display text-[14.5px] font-semibold text-(--color-ink) transition-colors hover:bg-[#efe9ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {freePlan.cta}
            <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        ) : (
          <Link
            href="/ai-workspace/signup"
            className="group flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-(--color-ink) px-4 py-2.5 font-display text-[14.5px] font-semibold text-white transition-[filter,background-color] hover:bg-[#1c2238] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo"
          >
            {freePlan.cta}
            <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        )}
      </div>

    </li>
  );
}

/** The billing toggle and the four plan cards side by side, laid out like the reference pricing page. Compact, so the whole row fits on one screen. */
export default function PricingGrid() {
  const [cycle, setCycle] = useState<Cycle>(defaultCycle);
  return (
    <>
      <fieldset className="mx-auto mt-5 grid w-full max-w-md grid-cols-3 gap-1 rounded-[28px] border border-(--color-line) bg-white p-1.5 sm:flex sm:w-fit sm:max-w-full sm:flex-wrap sm:justify-center sm:rounded-full">
        <legend className="sr-only">Billing period</legend>
        {cycles.map((c) => {
          const save = c.id === "monthly" ? 0 : bestDiscount(c.id);
          return (
            <label key={c.id} className="relative cursor-pointer">
              <input type="radio" name="billing" value={c.id} checked={cycle === c.id} onChange={() => setCycle(c.id)} className="peer sr-only" data-testid={`billing-${c.id}`} />
              <span className="flex h-full flex-col items-center justify-center gap-1 rounded-[22px] px-2 py-2 text-center text-[14.5px] font-semibold text-aw-ink-soft transition-colors peer-checked:bg-(--color-ink) peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-aw-indigo sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 sm:py-2 sm:text-[15px]">
                {c.label}
                {save > 0 && <span className="whitespace-nowrap rounded-full bg-[#25d366] px-2 py-0.5 text-[10.5px] font-bold text-[#06210f] sm:text-[11px]">Save up to {save}%</span>}
              </span>
            </label>
          );
        })}
      </fieldset>
      <p className="sr-only" role="status">
        Showing {cycles.find((c) => c.id === cycle)?.label.toLowerCase()} prices.
      </p>

      {/* Four across from 1024px; two across below that; one on phones. */}
      <ul className="mt-8 grid gap-x-4 sm:grid-cols-2 lg:grid-cols-4" data-testid="pricing-cards">
        {pricingPlans.map((p) => (
          <Card key={p.id} plan={p} cycle={cycle} />
        ))}
      </ul>
    </>
  );
}
