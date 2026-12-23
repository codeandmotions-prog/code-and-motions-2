import { BadgeCheck, MessageCircle, UserRound } from "lucide-react";
import { whatsappHref } from "@/data/aiWorkspace";
import { Open, WhatsAppIcon } from "./ui";

const steps = [
  { Icon: MessageCircle, title: "Tap WhatsApp", text: "From any screen in the workspace." },
  { Icon: UserRound, title: "A real person joins", text: "Someone from Code & Motions joins the chat within 5 minutes." },
  { Icon: BadgeCheck, title: "You solve it together", text: "They work on your problem with you until it is solved." },
];

const badges = [
  "Real people, not a bot",
  "First reply within 5 minutes",
  "On WhatsApp, no new app",
  "Fixes the work, not just the prompt",
];

/** The one dark panel on the page: the human-help promise. */
export default function HumanHelp() {
  return (
    <section id="human-help" aria-labelledby="human-help-heading" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-(--color-ink) p-8 text-white sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(50% 60% at 0% 0%, rgba(135,49,250,0.38), transparent 65%), radial-gradient(45% 55% at 100% 100%, rgba(0,206,253,0.22), transparent 65%)",
            }}
          />
          <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-white">
                <span className="shrink-0 whitespace-nowrap rounded-full bg-aw-green-bright px-2.5 py-0.5 text-[12px] font-semibold text-(--color-ink)">
                  5 MIN
                </span>
                Human help on WhatsApp
              </p>
              <h2
                id="human-help-heading"
                className="mt-6 text-balance font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em]"
              >
                AI not helping? A real human joins you in 5 minutes.
              </h2>
              <p className="mt-6 max-w-2xl text-[18px] leading-[1.7] text-white/80">
                Every AI gets things wrong or gets stuck. When that happens you should not have to reread a help article or
                wait days for a ticket. Tap the WhatsApp button inside the workspace and a real person from our team
                connects with you within 5 minutes. They help you solve it: fix the request, redo the result by hand, or
                take the task over.
              </p>

              <ul className="mt-8 flex flex-wrap gap-2.5">
                {badges.map((b) => (
                  <li
                    key={b}
                    className="rounded-full border border-white/20 bg-white/[0.07] px-4 py-2 text-[14px] font-medium text-white"
                  >
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-aw-green-bright px-7 py-4 font-display text-[16px] font-semibold text-(--color-ink) transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat with a human now
                  <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              </div>

              <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-white/65">
                Support hours: <Open fact="supportHours" />. The 5-minute target is the time to the first human reply on
                WhatsApp. It is our aim, not a legal guarantee: at a very busy moment a reply can take longer.
              </p>
            </div>

            <ol className="relative flex flex-col gap-4 self-center" aria-label="How human help works">
              {steps.map(({ Icon, title, text }, i) => (
                <li
                  key={title}
                  className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-aw-cyan">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-cyan">
                      Step {i + 1}
                    </p>
                    <p className="mt-1 font-display text-[19px] font-semibold tracking-[-0.01em]">{title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-white/75">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
