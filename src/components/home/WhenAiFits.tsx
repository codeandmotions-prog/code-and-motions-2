import Link from "next/link";
import { ArrowRight, BarChart3, Database, Repeat2, ShieldCheck, Circle } from "lucide-react";
import { RevealGroup, RevealItem } from "./Reveal";

const fits = [
  {
    number: "01",
    icon: Repeat2,
    title: "The work repeats",
    description: "Support questions, data entry, document sorting or follow-ups that eat into your team's week.",
  },
  {
    number: "02",
    icon: Database,
    title: "Your data already exists",
    description: "Help-centre content, order history, forms or records the AI can be tested against.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "A person can check the result",
    description: "Approvals, handovers and audit trails keep people in charge of decisions that matter.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "The outcome can be measured",
    description: "Time saved, tickets resolved or leads qualified: a number you can compare before and after.",
  },
];

// Honest counterpoint: situations where we would advise against AI for now.
const notYet = [
  {
    name: "A simple website or store",
    note: "Launch it first. Add AI once there is a real job for it.",
    tag: "Build first",
  },
  {
    name: "A process nobody has written down",
    note: "Map how the work runs before automating any of it.",
    tag: "Map first",
  },
  {
    name: "Every case is a one-off",
    note: "Judgement calls are better left with your people.",
    tag: "Keep human",
  },
  {
    name: "Mistakes would be costly",
    note: "Without human review in the loop, we would advise against it.",
    tag: "Add review",
  },
];

export default function WhenAiFits() {
  return (
    <>
      <section id="when-ai-fits" aria-labelledby="when-ai-fits-heading" className="bg-(--color-surface-raised) py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-14">
            {/* left column */}
            <RevealGroup>
              <RevealItem
                as="span"
                className="inline-flex items-center rounded-full border border-(--color-cyan)/30 bg-(--color-cyan)/[0.08] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-(--color-blue)"
              >
                When AI fits
              </RevealItem>

              <RevealItem
                as="h2"
                id="when-ai-fits-heading"
                className="mt-6 text-balance text-[32px] font-extrabold leading-[1.12] tracking-[-0.02em] text-(--color-ink) sm:text-[42px] lg:text-[46px]"
              >
                Not Every Job Needs AI.
                <span className="block text-(--color-blue)">We Will Say So Plainly.</span>
              </RevealItem>

              <RevealItem as="p" className="mt-6 max-w-xl text-[16px] leading-relaxed text-(--color-ink-soft)">
                We scope every{" "}
                <Link
                  href="/services/ai-development"
                  className="font-semibold text-(--color-blue) underline decoration-(--color-blue)/30 underline-offset-2 transition-colors hover:decoration-(--color-blue)"
                >
                  AI project
                </Link>{" "}
                around four signs. If they are missing, we say so and suggest a simpler first step.
              </RevealItem>

              <div className="mt-11 space-y-8">
                {fits.map(({ number, icon: Icon, title, description }) => (
                  <RevealItem key={number} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--color-blue)">
                      <Icon size={19} className="text-white" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="flex items-baseline gap-2 text-[16.5px] font-bold text-(--color-ink)">
                        <span className="text-[13px] font-bold text-(--color-blue)">{number} —</span>
                        {title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[14.5px] leading-relaxed text-(--color-ink-soft)">{description}</p>
                    </div>
                  </RevealItem>
                ))}
              </div>
            </RevealGroup>

            {/* right column: the honest counterpoint, in the original dark panel style */}
            <RevealGroup className="lg:sticky lg:top-28">
              <RevealItem>
                <div className="overflow-hidden rounded-[24px] border border-(--color-line) bg-(--color-navy-deep) shadow-[0_40px_90px_-40px_rgba(11,28,77,0.45)]">
                  <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                    <span className="flex gap-1.5" aria-hidden="true">
                      <Circle size={9} className="fill-[#FF5F57] text-[#FF5F57]" />
                      <Circle size={9} className="fill-[#FEBC2E] text-[#FEBC2E]" />
                      <Circle size={9} className="fill-[#28C840] text-[#28C840]" />
                    </span>
                    <h3 className="ml-2 text-[13px] font-medium text-white/60">Not needed yet</h3>
                  </div>

                  <ul className="divide-y divide-white/10">
                    {notYet.map(({ name, note, tag }) => (
                      <li key={name} className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                        <div className="min-w-0">
                          <p className="text-[14.5px] font-semibold text-white">{name}</p>
                          <p className="mt-0.5 text-[12.5px] leading-snug text-white/55">{note}</p>
                        </div>
                        <span className="shrink-0 whitespace-nowrap rounded-full border border-(--color-cyan)/25 bg-(--color-cyan)/[0.08] px-3 py-1 text-[11.5px] font-semibold text-(--color-cyan-soft)">
                          {tag}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <p className="max-w-[16rem] text-[13px] leading-snug text-white/65">
                      Not sure which side you are on? We will tell you plainly.
                    </p>
                    <Link
                      href="#start-a-project"
                      className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-(--color-blue) px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-(--color-cyan) hover:text-(--color-ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Book a Free Consultation
                      <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </section>
    </>
  );
}
