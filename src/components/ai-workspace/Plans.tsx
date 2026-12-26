import Link from "next/link";
import { ArrowRight, Check, Clock, Plus, Sparkles, UserRound, X } from "lucide-react";
import { plans, whatsappHref } from "@/data/aiWorkspace";
import { planDaily, planIncluded, planNotIncluded, planTenDay, planTurnaround } from "@/data/earlyAccessPlan";
import { Eyebrow, WhatsAppIcon } from "./ui";

/** Extra text shown on the paid plan cards next to the limits, from the plan decisions in the page copy. */
const planExtras: Record<string, string> = {
  starter: "and human help on WhatsApp",
  pro: "more brand profiles and human help",
  team: "seats, shared brand profiles and priority human help",
};

const treeItem =
  "relative pl-1 before:absolute before:-left-[21px] before:top-[0.8em] before:h-px before:w-4 before:bg-white/20";

/** The lines under "15 AI text replies": where they work, then the image allowance (which opens later). */
const dailyTree = [
  { id: "any", title: "From any service in the workspace", blurb: "Every written answer counts as one reply", soon: false },
  ...planDaily.filter((d) => d.id !== "replies"),
];

/** A bold allowance line with a round marker, like the headline rows of a plan card. */
function Headline({ title, unit }: { title: string; unit: string }) {
  return (
    <p className="flex items-center gap-3 text-[17px] text-white">
      <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-(--color-ink)">
        <Plus size={14} strokeWidth={3} />
      </span>
      <span>
        <span className="font-semibold">{title}</span> <span className="text-white/60">{unit}</span>
      </span>
    </p>
  );
}

/**
 * The plans section. Only the Early Access plan is final, so it gets the one big card; the paid plans are listed
 * quietly underneath as "announced at launch". No prices are shown or invented.
 */
export default function Plans() {
  const upcoming = plans.filter((p) => p.id !== "early");
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className="rounded-[36px] border border-white p-5 sm:p-8 lg:p-12"
          style={{
            background:
              "radial-gradient(55% 45% at 0% 0%, rgba(218,85,252,0.16), transparent 62%), radial-gradient(55% 45% at 100% 0%, rgba(0,206,253,0.18), transparent 62%), #f7f5ff",
          }}
        >
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <Eyebrow>Plans</Eyebrow>
            </div>
            <h2 id="pricing-heading" className="mt-3 text-balance font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-(--color-ink)">
              Start with the Early Access plan
            </h2>
            <p className="mt-4 text-[18px] leading-[1.65] text-aw-ink-soft">
              Everything you get today is below. A{" "}
              <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text font-semibold text-transparent">real human on WhatsApp</span>{" "}
              is included whenever the AI is not enough.
            </p>
            <ul className="mt-6 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-(--color-line) bg-white p-1.5" aria-label="At a glance">
              {["Free to join", "No credit card", "Paid plans announced at launch"].map((t) => (
                <li key={t} className="rounded-full px-4 py-1.5 text-[13.5px] font-medium text-aw-ink-soft first:bg-(--color-ink) first:text-white">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 rounded-[30px] bg-[linear-gradient(135deg,#da55fc,#493df5_45%,#00cefd)] p-px shadow-[0_40px_90px_-36px_rgba(73,61,245,0.65)]" data-testid="plan-early">
            <div
              className="relative overflow-hidden rounded-[29px] p-6 text-white sm:p-9 lg:p-11"
              style={{
                background:
                  "radial-gradient(55% 60% at 0% 0%, rgba(218,85,252,0.28), transparent 62%), radial-gradient(50% 55% at 100% 100%, rgba(0,206,253,0.20), transparent 62%), linear-gradient(160deg,#151b3f,#0a0e1a)",
              }}
            >
              <p className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-label text-[11px] font-medium uppercase tracking-[0.12em] text-aw-cyan sm:right-9 sm:top-9">
                <Sparkles size={12} aria-hidden="true" />
                Founding users
              </p>

              <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
                <div className="flex flex-col pt-8 sm:pt-0">
                  <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.02em] sm:mt-0">Early Access plan</h3>
                  <p className="mt-2 text-[15.5px] text-white/65">For founding users of the AI Workspace</p>
                  <p className="mt-7 font-display text-[clamp(2.5rem,4.4vw,3.4rem)] font-bold leading-none tracking-[-0.035em]">
                    <span className="bg-linear-to-r from-white via-[#e6c7ff] to-aw-cyan bg-clip-text text-transparent">Free to join</span>
                  </p>
                  <p className="mt-3 text-[14.5px] leading-snug text-white/65">No credit card needed. Prices for paid plans are announced at launch.</p>
                  <p className="mt-4 inline-flex w-fit rounded-full bg-[#da55fc]/20 px-3 py-1 text-[12.5px] font-semibold text-[#f0b8ff]">Early Access opens soon</p>

                  <div className="mt-7 border-t border-white/10 pt-5 lg:mt-8">
                    <p className="flex items-center gap-2 text-[14px] font-medium text-white/60">
                      <Clock size={15} aria-hidden="true" />
                      {planTurnaround}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {[...planIncluded, "Free to join, no credit card"].map((t) => (
                        <li key={t} className="flex items-center gap-3 text-[15px] text-white">
                          <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aw-cyan text-(--color-ink)">
                            <Check size={12} strokeWidth={3.2} />
                          </span>
                          {t}
                        </li>
                      ))}
                      {planNotIncluded.map((t) => (
                        <li key={t} className="flex items-center gap-3 text-[15px] text-white/45">
                          <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center">
                            <X size={14} strokeWidth={2.2} />
                          </span>
                          <span className="sr-only">Not included: </span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7 flex flex-col gap-3 lg:mt-auto lg:pt-8">
                    <Link
                      href="/ai-workspace/signup"
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-display text-[16px] font-semibold text-(--color-ink) transition-colors hover:bg-[#efe9ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Join Early Access
                      <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <a
                      href={whatsappHref("Hi, I have a question about the Early Access plan of the Code & Motions AI Workspace.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-aw-green px-6 py-3.5 font-display text-[15px] font-semibold text-white transition-colors hover:bg-[#096a35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-green-bright"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Ask a human on WhatsApp
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </div>

                <div className="border-white/10 lg:border-l lg:pl-12">
                  <Headline title="15 AI text replies" unit="/ every 24 hours" />
                  <ul className="ml-[11px] mt-3 space-y-3 border-l border-white/20 pl-5">
                    {dailyTree.map((d) => (
                      <li key={d.id} className={treeItem}>
                        <span className="text-[15.5px] font-medium text-white">{d.title}</span>
                        {d.soon && <span className="ml-2 rounded-full border border-white/25 px-2 py-px align-middle font-label text-[10px] font-medium uppercase tracking-[0.1em] text-aw-cyan">Opens soon</span>}
                        <span className="block text-[13.5px] text-white/60">{d.blurb}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Headline title="One of each studio deliverable" unit="/ every 10 days" />
                    <ul className="ml-[11px] mt-3 space-y-3 border-l border-white/20 pl-5">
                      {planTenDay.map((d) => (
                        <li key={d.id} className={treeItem}>
                          <span className="text-[15.5px] font-medium text-white">{d.title}</span>
                          {d.human && (
                            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-aw-green-bright/15 px-2 py-px align-middle font-label text-[10px] font-medium uppercase tracking-[0.08em] text-aw-green-bright">
                              <UserRound size={10} aria-hidden="true" />
                              Real humans
                            </span>
                          )}
                          <span className="block text-[13.5px] text-white/60">{d.blurb}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            </div>
          </div>

          <p className="mt-10 text-center font-label text-[12px] font-medium uppercase tracking-[0.12em] text-aw-muted">Paid plans: announced at launch</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {upcoming.map((p) => (
              <li key={p.id} className="flex flex-col rounded-3xl border border-(--color-line) bg-white/80 p-6">
                <p className="font-display text-[20px] font-semibold tracking-[-0.015em] text-(--color-ink)">{p.name}</p>
                <p className="mt-1 text-[14.5px] text-aw-muted">{p.forWho}</p>
                <p className="mt-4 font-display text-[20px] font-bold tracking-[-0.02em] text-(--color-ink)">{p.price}</p>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-aw-ink-soft">
                  <span className="font-semibold text-(--color-ink)">Includes: </span>
                  {p.includes}
                  {planExtras[p.id] ? `, ${planExtras[p.id]}` : ""}
                </p>
                <a href="#early-access" className="mt-4 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo">
                  Join the list to hear first
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[14px] leading-relaxed text-aw-muted">
            Early users get a free trial, and paid packages follow. Paid plans include human help on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
