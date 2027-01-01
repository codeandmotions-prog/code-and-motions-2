"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, UserRound } from "lucide-react";
import { billedAmount, bestDiscount, cycles, defaultCycle, discountPercent, monthlyPrice, pricingPlans, sixServices, usageFootnote, type Cycle, type PricingPlan } from "@/data/pricing";
import { freeFeatures, freePlan } from "@/data/earlyAccessPlan";
import { PlanButton } from "./EarlyAccessPlan";

const gradient = "linear-gradient(135deg,#da55fc,#493df5 45%,#00cefd)";
const darkFill = "radial-gradient(60% 40% at 0% 0%, rgba(218,85,252,0.30), transparent 62%), radial-gradient(55% 40% at 100% 100%, rgba(0,206,253,0.20), transparent 62%), linear-gradient(160deg,#151b3f,#0a0e1a)";
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

function Card({ plan, cycle }: { plan: PricingPlan; cycle: Cycle }) {
  const dark = plan.id === "early";
  /** The Free plan card shows its own checklist (src/data/earlyAccessPlan.ts); the paid cards show the owner's plan descriptions (src/data/pricing.ts). */
  const isFree = dark;
  const popular = plan.id === "pro";
  const price = monthlyPrice(plan, cycle);
  const was = plan.perMonth?.monthly ?? null;
  const pct = discountPercent(plan, cycle);
  const billed = billedAmount(plan, cycle);
  const how = cycles.find((c) => c.id === cycle)?.billed ?? "monthly";
  const heading = `price-${plan.id}`;
  const badge = isFree ? undefined : plan.badge;

  const muted = dark ? "text-white/65" : "text-aw-muted";
  const line = dark ? "border-white/12" : "border-(--color-line)";

  // The card has four rows (name, price, button, the plan's description: row-span-4). The four cards share those rows (a subgrid), so every row lines up across them.
  // A gradient border: the fill is clipped to the padding box and the gradient to the border box behind it.
  const style = dark ? { background: `${darkFill} padding-box, ${gradient} border-box` } : popular ? { background: `linear-gradient(#fff,#fff) padding-box, ${gradient} border-box` } : undefined;

  return (
    <li
      aria-labelledby={heading}
      data-testid={`plan-${plan.id}`}
      style={style}
      className={`relative mb-5 grid row-span-4 grid-rows-subgrid rounded-[24px] border ${dark ? "border-transparent text-white" : popular ? "border-transparent text-(--color-ink)" : "border-(--color-line) bg-white text-(--color-ink)"} ${popular || dark ? "shadow-[0_30px_60px_-36px_rgba(73,61,245,0.7)]" : "shadow-[0_20px_44px_-38px_rgba(10,14,26,0.4)]"}`}
    >
      {badge && (
        <p
          className={`absolute -top-3 left-4 inline-flex items-center rounded-full px-3 py-1 font-label text-[10.5px] font-medium uppercase leading-none tracking-[0.12em] ${
            dark ? "border border-white/25 bg-[#1b2150] text-aw-cyan" : popular ? "bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] text-white" : "border border-aw-indigo/20 bg-[#eceaff] text-aw-indigo"
          }`}
        >
          {badge}
        </p>
      )}

      {/* 1. Name (and the short line next to it on Free) */}
      <div className="px-4 pt-4">
        <h3 id={heading} className="font-display text-[23px] font-semibold leading-none tracking-[-0.02em]">
          {plan.name}
        </h3>
        {plan.tagline && <p className={`mt-1.5 text-[13px] leading-snug ${muted}`}>{plan.tagline}</p>}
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
      <div className="px-4 pt-3">
        {dark ? (
          <Link
            href="/ai-workspace/signup"
            className="group flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 font-display text-[14.5px] font-semibold text-(--color-ink) transition-colors hover:bg-[#efe9ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {freePlan.tagline}
            <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        ) : (
          <a
            href="#early-access"
            className={`group flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 font-display text-[14.5px] font-semibold transition-[filter,background-color] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo ${
              popular ? "bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] text-white shadow-[0_14px_30px_-14px_rgba(73,61,245,0.7)] hover:brightness-110" : "bg-(--color-ink) text-white hover:bg-[#1c2238]"
            }`}
          >
            Join the waitlist
            <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        )}
      </div>

      {/* 4. The plan's description (the Free plan shows its own checklist; a paid plan shows "Everything in ..., plus:" and its list) */}
      <div className={`mx-4 mb-3.5 mt-3.5 border-t pt-3 ${line}`}>
        {isFree ? (
          <ul className="space-y-[7px]">
            {freeFeatures.map((f, i) => (
              <li key={f.text} className="flex items-start gap-2 text-[13px] leading-snug text-white">
                {i === 0 ? (
                  <span aria-hidden="true" className="mt-px flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-white text-(--color-ink)">
                    <Plus size={11} strokeWidth={3.2} />
                  </span>
                ) : (
                  <span aria-hidden="true" className="mt-px flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-aw-cyan text-(--color-ink)">
                    <Check size={10} strokeWidth={3.4} />
                  </span>
                )}
                <span>
                  {f.lead ? (
                    <>
                      <span className="font-semibold">{f.lead}</span> <span className={muted}>{f.text}</span>
                    </>
                  ) : (
                    f.text
                  )}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <>
            {plan.lead && <p className="text-[13px] font-semibold leading-snug text-(--color-ink)">{plan.lead}</p>}
            <ul className="mt-2 space-y-[7px]">
              {plan.bullets.map((text) => (
                <li key={text} className="flex items-start gap-2 text-[13px] leading-snug text-(--color-ink)">
                  <span aria-hidden="true" className="mt-px flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-aw-indigo/12 text-aw-indigo">
                    <Check size={10} strokeWidth={3.4} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </li>
  );
}

/** The six AI services are the same on every plan, so they are listed once under the cards instead of four times inside them. */
function Studios() {
  const items = sixServices;
  return (
    <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 rounded-2xl border border-(--color-line) bg-white/70 px-4 py-3.5" data-testid="pricing-studios">
      <p className="text-[13.5px] font-semibold text-(--color-ink)">All six AI services on every plan</p>
      <ul className="flex flex-wrap justify-center gap-1.5">
        {items.map((it) => (
          <li key={it.text} className="inline-flex items-center gap-1.5 rounded-full border border-(--color-line) bg-white px-2.5 py-1 text-[12.5px] text-aw-ink-soft">
            {it.text}
            {it.human && (
              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-aw-green-bright/15 px-1.5 py-px font-label text-[9.5px] font-medium uppercase tracking-[0.08em] text-aw-green">
                <UserRound size={9} aria-hidden="true" />
                Real humans
              </span>
            )}
          </li>
        ))}
      </ul>
      <PlanButton className="text-[13px] font-semibold text-aw-indigo underline decoration-aw-indigo/40 underline-offset-4 hover:decoration-aw-indigo">See everything in the Free plan</PlanButton>
    </div>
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
      <p className="mt-3 px-1 text-center text-[12.5px] leading-relaxed text-aw-muted" data-testid="pricing-footnote">
        {usageFootnote}
      </p>
      <Studios />
    </>
  );
}
