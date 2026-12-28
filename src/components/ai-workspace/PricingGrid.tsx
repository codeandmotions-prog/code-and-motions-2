"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Plus, UserRound, X } from "lucide-react";
import { billedAmount, bestDiscount, cycles, defaultCycle, discountPercent, featureRows, monthlyPrice, pricingPlans, type Cycle, type PricingPlan } from "@/data/pricing";
import { PlanButton } from "./EarlyAccessPlan";

const gradientBorder = "bg-[linear-gradient(135deg,#da55fc,#493df5_45%,#00cefd)]";
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

function Headline({ title, unit, dark }: { title: string; unit: string; dark: boolean }) {
  return (
    <p className={`flex items-start gap-2.5 text-[15.5px] leading-snug ${dark ? "text-white" : "text-(--color-ink)"}`}>
      <span aria-hidden="true" className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dark ? "bg-white text-(--color-ink)" : "bg-(--color-ink) text-white"}`}>
        <Plus size={12} strokeWidth={3.2} />
      </span>
      <span>
        <span className="font-semibold">{title}</span> <span className={dark ? "text-white/60" : "text-aw-muted"}>{unit}</span>
      </span>
    </p>
  );
}

function Card({ plan, cycle }: { plan: PricingPlan; cycle: Cycle }) {
  const dark = plan.id === "early";
  const popular = plan.id === "pro";
  const price = monthlyPrice(plan, cycle);
  const was = plan.perMonth?.monthly ?? null;
  const pct = discountPercent(plan, cycle);
  const billed = billedAmount(plan, cycle);
  const how = cycles.find((c) => c.id === cycle)?.billed ?? "monthly";
  const heading = `price-${plan.id}`;
  const badge = plan.id === "early" ? "Founding users" : plan.badge;

  const muted = dark ? "text-white/65" : "text-aw-muted";
  const line = dark ? "border-white/12" : "border-(--color-line)";

  return (
    <li className={`flex ${popular ? "xl:-mt-3 xl:mb-0" : ""}`}>
      <article
        aria-labelledby={heading}
        data-testid={`plan-${plan.id}`}
        className={`flex w-full flex-col rounded-[28px] p-px ${dark || popular ? gradientBorder : "bg-(--color-line)"} ${popular || dark ? "shadow-[0_34px_70px_-38px_rgba(73,61,245,0.7)]" : "shadow-[0_24px_50px_-40px_rgba(10,14,26,0.4)]"}`}
      >
        <div
          className={`relative flex h-full flex-col overflow-hidden rounded-[27px] p-6 ${dark ? "text-white" : "bg-white text-(--color-ink)"}`}
          style={dark ? { background: "radial-gradient(60% 40% at 0% 0%, rgba(218,85,252,0.30), transparent 62%), radial-gradient(55% 40% at 100% 100%, rgba(0,206,253,0.20), transparent 62%), linear-gradient(160deg,#151b3f,#0a0e1a)" } : undefined}
        >
          <div className="h-7">
            {badge && (
              <p
                className={`inline-flex items-center rounded-full px-3 py-1 font-label text-[10.5px] font-medium uppercase tracking-[0.12em] ${
                  dark ? "border border-white/20 bg-white/10 text-aw-cyan" : popular ? "bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] text-white" : "bg-aw-indigo/10 text-aw-indigo"
                }`}
              >
                {badge}
              </p>
            )}
          </div>

          <h3 id={heading} className="mt-3 font-display text-[26px] font-semibold leading-none tracking-[-0.02em]">
            {plan.name}
          </h3>
          <p className={`mt-1.5 min-h-[2.6em] text-[14px] leading-snug ${muted}`}>{plan.tagline}</p>

          <div className="mt-5">
            {price === null ? (
              <p className="font-display text-[44px] font-bold leading-none tracking-[-0.035em]">
                <span className="bg-linear-to-r from-white via-[#e6c7ff] to-aw-cyan bg-clip-text text-transparent">Free</span>
              </p>
            ) : (
              <p className="flex items-baseline gap-2 font-display">
                {pct > 0 && was !== null && (
                  <s className="text-[20px] font-medium text-aw-muted/80">
                    <span className="sr-only">Regular price </span>
                    {money(was)}
                  </s>
                )}
                <span className="text-[44px] font-bold leading-none tracking-[-0.035em]" data-testid={`price-${plan.id}`}>
                  {money(price)}
                </span>
                <span className={`text-[15px] font-medium ${muted}`}>/ month</span>
              </p>
            )}
            <p className={`mt-2 min-h-[2.6em] text-[13.5px] leading-snug ${muted}`}>
              {price === null ? (
                "No credit card needed. Opens soon."
              ) : (
                <>
                  Billed {billed !== null ? money(billed) : ""} {how}.
                  {pct > 0 && <span className="ml-1.5 inline-flex rounded-full bg-aw-green-bright/20 px-2 py-px align-middle text-[11.5px] font-bold text-aw-green">{pct}% off</span>}
                </>
              )}
            </p>
          </div>

          {dark ? (
            <Link
              href="/ai-workspace/signup"
              className="group mt-4 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3.5 font-display text-[15.5px] font-semibold text-(--color-ink) transition-colors hover:bg-[#efe9ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Join Early Access
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          ) : (
            <a
              href="#early-access"
              className={`group mt-4 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 font-display text-[15.5px] font-semibold transition-[filter,background-color] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-indigo ${
                popular ? "bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] text-white shadow-[0_14px_30px_-14px_rgba(73,61,245,0.7)] hover:brightness-110" : "bg-(--color-ink) text-white hover:bg-[#1c2238]"
              }`}
            >
              Join the waitlist
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          )}

          <div className={`mt-6 space-y-5 border-t pt-5 ${line}`}>
            {plan.groups.map((g) => (
              <div key={g.title}>
                <Headline title={g.title} unit={g.unit} dark={dark} />
                <ul className={`ml-[9px] mt-2.5 space-y-1.5 border-l pl-4 ${dark ? "border-white/20" : "border-(--color-line)"}`}>
                  {g.items.map((it) => (
                    <li key={it.text} className="text-[14px] leading-snug">
                      <span className={dark ? "text-white" : "text-aw-ink-soft"}>{it.text}</span>
                      {it.human && (
                        <span className="ml-1.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-aw-green-bright/15 px-1.5 py-px align-middle font-label text-[9.5px] font-medium uppercase tracking-[0.08em] text-aw-green">
                          <UserRound size={9} aria-hidden="true" />
                          Real humans
                        </span>
                      )}
                      {it.soon && <span className={`ml-1.5 inline-block whitespace-nowrap rounded-full border px-1.5 py-px align-middle font-label text-[9.5px] font-medium uppercase tracking-[0.1em] ${dark ? "border-white/25 text-aw-cyan" : "border-aw-indigo/30 text-aw-indigo"}`}>Opens soon</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={`mt-5 border-t pt-5 ${line}`}>
            <p className={`flex items-center gap-2 text-[13.5px] font-semibold ${dark ? "text-white" : "text-(--color-ink)"}`}>
              <Clock size={14} aria-hidden="true" />
              {plan.turnaround}
            </p>
            <ul className="mt-3 space-y-2">
              {featureRows.map((label, i) => {
                const on = plan.features[i];
                return (
                  <li key={label} className={`flex items-start gap-2.5 text-[14px] leading-snug ${on ? (dark ? "text-white" : "text-(--color-ink)") : dark ? "text-white/40" : "text-aw-muted/70"}`}>
                    <span aria-hidden="true" className={`mt-px flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${on ? (dark ? "bg-aw-cyan text-(--color-ink)" : "bg-aw-indigo/12 text-aw-indigo") : ""}`}>
                      {on ? <Check size={11} strokeWidth={3.4} /> : <X size={13} strokeWidth={2.2} />}
                    </span>
                    <span className="sr-only">{on ? "Included: " : "Not included: "}</span>
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>

          {dark && (
            <p className="mt-auto pt-5 text-[13.5px]">
              <PlanButton className="font-semibold text-aw-cyan underline decoration-aw-cyan/40 underline-offset-4 hover:decoration-aw-cyan">See every Early Access limit</PlanButton>
            </p>
          )}
        </div>
      </article>
    </li>
  );
}

/** The billing toggle and the four plan cards side by side, laid out like the reference pricing page. */
export default function PricingGrid() {
  const [cycle, setCycle] = useState<Cycle>(defaultCycle);
  return (
    <>
      <fieldset className="mx-auto mt-8 grid w-full max-w-md grid-cols-3 gap-1 rounded-[28px] border border-(--color-line) bg-white p-1.5 sm:flex sm:w-fit sm:max-w-full sm:flex-wrap sm:justify-center sm:rounded-full">
        <legend className="sr-only">Billing period</legend>
        {cycles.map((c) => {
          const save = c.id === "monthly" ? 0 : bestDiscount(c.id);
          return (
            <label key={c.id} className="relative cursor-pointer">
              <input type="radio" name="billing" value={c.id} checked={cycle === c.id} onChange={() => setCycle(c.id)} className="peer sr-only" data-testid={`billing-${c.id}`} />
              <span className="flex h-full flex-col items-center justify-center gap-1 rounded-[22px] px-2 py-2 text-center text-[14.5px] font-semibold text-aw-ink-soft sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 transition-colors peer-checked:bg-(--color-ink) peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-aw-indigo sm:px-5 sm:py-2.5 sm:text-[15px]">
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

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:items-stretch" data-testid="pricing-cards">
        {pricingPlans.map((p) => (
          <Card key={p.id} plan={p} cycle={cycle} />
        ))}
      </ul>
    </>
  );
}
