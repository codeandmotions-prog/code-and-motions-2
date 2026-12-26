import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { facts, plans } from "@/data/aiWorkspace";
import { Confirm, Marker, SectionHead, cardClass } from "./ui";
import { PlanButton } from "./EarlyAccessPlan";

/** Extra text shown on a plan card next to the limits, from the plan decisions in the page copy. */
const planExtras: Record<string, string> = {
  early: "",
  starter: "and human help on WhatsApp",
  pro: "more brand profiles and human help",
  team: "seats, shared brand profiles and priority human help",
};

export default function Trust() {
  return (
    <section id="trust" aria-labelledby="trust-heading" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead
              id="trust-heading"
              eyebrow="Who is behind it"
              title="Built by people, backed by people"
              lead={
                <>
                  The AI Workspace is built by Code &amp; Motions, an AI agency that designs and builds AI agents,
                  automation, chatbots, voice agents, websites and software for businesses in the USA, UK, Europe and
                  Australia, with a team in Sydney and Sargodha. The same people who build for clients answer the WhatsApp
                  chat. Read more <Link href="/about" className="font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo">about the team</Link> or
                  our{" "}
                  <Link href="/services/ai-development" className="font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo">AI services</Link>.
                </>
              }
            />
            <div className={`${cardClass} mt-8`}>
              <h3 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-(--color-ink)">
                Early access, said plainly
              </h3>
              <p className="mt-2 text-[16px] leading-[1.7] text-aw-ink-soft">
                The workspace is in early access. The three studios above are the first release. We add features in the order
                early users ask for them, and we tell you what works and what does not.
              </p>
            </div>
          </div>

          <div id="privacy" className="scroll-mt-24">
            <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-aw-indigo">Privacy and security</p>
            <h2 className="mt-3 text-balance font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-(--color-ink)">
              Your data, your control
            </h2>
            <ul className="mt-6 space-y-3.5">
              {[
                { t: "Sign in with Google or with your email address.", id: "privacyGoogleSignIn" as const },
                { t: "Your drafts, audits and images are private to your account.", id: "privacyPrivateAccount" as const },
                { t: "You can delete your history and your account at any time.", id: "privacyDeleteData" as const },
                {
                  t: "Your content is sent to our AI model providers only to produce your results.",
                  id: "privacyProviderTerms" as const,
                },
              ].map((l) => (
                <li key={l.t} className="flex gap-3 text-[16.5px] leading-[1.65] text-aw-ink-soft">
                  <Check size={19} className="mt-[0.3em] shrink-0 text-aw-green" strokeWidth={2.4} aria-hidden="true" />
                  <span>
                    {l.t} <Confirm id={l.id} />
                  </span>
                </li>
              ))}
              <li className="flex gap-3 text-[16.5px] leading-[1.65] text-aw-ink-soft">
                <Check size={19} className="mt-[0.3em] shrink-0 text-aw-green" strokeWidth={2.4} aria-hidden="true" />
                <span>
                  {facts.dataRegion
                    ? `Where the data is stored: ${facts.dataRegion}.`
                    : "Where your data is stored will be stated here before launch."}
                </span>
              </li>
            </ul>
            <p className="mt-6 rounded-2xl border border-(--color-line) bg-aw-wash px-5 py-4 text-[15px] leading-relaxed text-aw-ink-soft">
              <span className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-muted">
                Shown under every result
              </span>
              <br />
              AI can make mistakes. Check important facts before you publish.
            </p>
            <p className="mt-4 text-[14.5px] text-aw-muted">
              Read our{" "}
              <Link href="/privacy-policy" className="font-semibold text-aw-indigo underline decoration-aw-indigo/30 underline-offset-4 hover:decoration-aw-indigo">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div id="pricing" className="mt-20 scroll-mt-24 lg:mt-28">
          <SectionHead id="pricing-heading" eyebrow="Pricing" title="Early-access pricing" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((p) =>
              p.id === "early" ? (
                <li
                  key={p.id}
                  className="flex flex-col rounded-3xl bg-[linear-gradient(135deg,#da55fc,#493df5_45%,#00cefd)] p-px shadow-[0_24px_60px_-28px_rgba(73,61,245,0.6)]"
                >
                  <div
                    className="flex h-full flex-col rounded-[23px] p-7 text-white"
                    style={{
                      background:
                        "radial-gradient(70% 60% at 0% 0%, rgba(218,85,252,0.30), transparent 62%), radial-gradient(60% 55% at 100% 100%, rgba(0,206,253,0.20), transparent 62%), linear-gradient(160deg,#151b3f,#0a0e1a)",
                    }}
                  >
                    <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-label text-[10.5px] font-medium uppercase tracking-[0.12em] text-aw-cyan">
                      <Sparkles size={11} aria-hidden="true" />
                      Founding users
                    </p>
                    <p className="mt-3 font-display text-[22px] font-semibold tracking-[-0.015em]">{p.name}</p>
                    <p className="mt-4 font-display text-[26px] font-bold leading-none tracking-[-0.02em]">
                      <span className="bg-linear-to-r from-white via-[#e6c7ff] to-aw-cyan bg-clip-text text-transparent">{p.price}</span>
                    </p>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-white/75">
                      <span className="font-semibold text-white">Includes: </span>
                      {p.includes}. Plus a real human expert on WhatsApp.
                    </p>
                    <PlanButton className="mt-5 inline-flex items-center justify-center gap-2 self-start rounded-full bg-white px-5 py-2.5 font-display text-[14.5px] font-semibold text-(--color-ink) transition-colors hover:bg-[#efe9ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:mt-auto">
                      View the plan
                      <ArrowRight size={15} aria-hidden="true" />
                    </PlanButton>
                  </div>
                </li>
              ) : (
                <li key={p.id} className={`${cardClass} flex flex-col`}>
                  <p className="font-display text-[22px] font-semibold tracking-[-0.015em] text-(--color-ink)">{p.name}</p>
                  <p className="mt-1 text-[14.5px] text-aw-muted lg:min-h-[2.75rem]">{p.forWho}</p>
                  <p
                    className={`mt-6 font-display font-bold tracking-[-0.02em] text-(--color-ink) ${
                      p.price && p.price.length > 10 ? "text-[22px] leading-[2.05rem]" : "text-[30px]"
                    }`}
                  >
                    {p.price ?? <Marker label="YOUR PRICE" className="text-[15px]!" />}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-aw-ink-soft">
                    <span className="font-semibold text-(--color-ink)">Includes: </span>
                    {p.includes ?? <Marker label="LIMITS" />}
                    {planExtras[p.id] ? `, ${planExtras[p.id]}` : ""}
                  </p>
                </li>
              ),
            )}
          </ul>
          <p className="mt-6 max-w-3xl text-[14.5px] leading-relaxed text-aw-muted">
            Early users get a free trial, and paid packages follow. The Early Access plan is set: open it to see what it includes and how its limits reset. Prices and limits for paid plans are announced at launch. Paid plans include human help on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
