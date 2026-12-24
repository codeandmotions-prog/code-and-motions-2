import { Briefcase, Building2, Megaphone, Store, Users, type LucideIcon } from "lucide-react";
import { SectionHead, Status, cardClass } from "./ui";

const steps = [
  { title: "Sign in", text: "Join early access and sign in with Google." },
  { title: "Save your brand profile", text: "Two minutes: what you sell, who for, your tone, words to avoid, colors and logo." },
  {
    title: "Pick a studio or ask our team",
    text: "Content Studio, SEO Audit & Fix Pack or Image & Ad Creative, or ask our team for coding, a Shopify store, product research or video.",
  },
  { title: "Fill a short form", text: "Topic, goal, audience, page address or product. No prompt writing." },
  { title: "Review and export", text: "Edit the draft, audit or images, then download." },
  { title: "Stuck? Tap WhatsApp", text: "A real person joins within 5 minutes during support hours." },
];

const jobs: { text: string; status?: "next" | "request" }[] = [
  { text: "Write four weeks of social posts for a local bakery, in a friendly tone." },
  { text: "Audit a service page and list the ten fixes that matter most, with the new title and description ready to paste." },
  { text: "Create five ad images and matching headlines for a new product, in three sizes." },
  { text: "Turn one blog post into a newsletter, a LinkedIn post and three short captions.", status: "next" },
  { text: "Rewrite product descriptions for an online store in one consistent voice." },
  { text: "Set up a Shopify store with layouts and product pages, and find the product angle to launch with.", status: "request" },
  { text: "Make a short explainer video for a new product, from script to finished animation.", status: "request" },
];

const audiences: { Icon: LucideIcon; title: string; text: string; next?: boolean }[] = [
  { Icon: Briefcase, title: "Small-business owners and solo founders", text: "who need content and marketing done without a team." },
  { Icon: Store, title: "Online store owners", text: "who write product pages and ads every week." },
  { Icon: Building2, title: "Local service businesses", text: "that need a stronger website and steady social content." },
  {
    Icon: Users,
    title: "Agencies and freelancers",
    text: "who produce for several clients and need each brand kept separate. Team seats and client profiles are coming next.",
    next: true,
  },
  { Icon: Megaphone, title: "Marketing teams", text: "that want first drafts and audits faster, with a person to call." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead
          id="how-heading"
          eyebrow="How it works"
          title="How the AI Workspace works"
          lead="You sign in, save your brand profile once, pick a studio, fill in a short form and review the result. If anything is stuck, one tap opens WhatsApp with a real person from Code & Motions."
        />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className={`${cardClass} relative`}>
              <span className="font-label text-[13px] font-medium tracking-[0.12em] text-aw-indigo">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-[21px] font-semibold tracking-[-0.015em] text-(--color-ink)">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.7] text-aw-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-display text-[26px] font-semibold tracking-[-0.02em] text-(--color-ink)">
              Example jobs people give it
            </h3>
            <ul className="mt-6 divide-y divide-(--color-line) border-y border-(--color-line)">
              {jobs.map((j) => (
                <li key={j.text} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-4 text-[16.5px] leading-[1.6] text-aw-ink-soft">
                  <span>{j.text}</span>
                  {j.status && <Status kind={j.status} />}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 id="who-for" className="font-display text-[26px] font-semibold tracking-[-0.02em] text-(--color-ink)">
              Who it is for
            </h3>
            <ul className="mt-6 space-y-4" aria-labelledby="who-for">
              {audiences.map(({ Icon, title, text, next }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-aw-indigo/10 text-aw-indigo">
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <p className="text-[16.5px] leading-[1.65] text-aw-ink-soft">
                    <strong className="font-semibold text-(--color-ink)">{title}</strong> {text}
                    {next && (
                      <>
                        {" "}
                        <Status kind="next" />
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
