import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealGroup, RevealItem } from "./Reveal";
import { aiServiceHref, aiServices } from "@/data/aiServices";
import { aiBusinessPlanningSoftware } from "@/data/subServices/planning/aiBusinessPlanning";
import ServiceCardShell from "@/components/services/card/ServiceCardShell";
import { illustrationKeyFor } from "@/components/services/card/ServiceIllustration";

// The sixth card is the AI-powered planning software page. It replaces the old
// ten-card planning block on the homepage; the ten planning pages stay live and
// are still listed on the Software Development page.
const planningCard = {
  slug: aiBusinessPlanningSoftware.slug,
  name: aiBusinessPlanningSoftware.name,
  icon: aiBusinessPlanningSoftware.icon,
  description: aiBusinessPlanningSoftware.shortDescription,
  illustration: illustrationKeyFor(aiBusinessPlanningSoftware.slug, "software-development"),
  chips: ["Forecasting", "Explanations", "Approvals"],
  href: `/services/software-development/${aiBusinessPlanningSoftware.slug}`,
  label: `Explore ${aiBusinessPlanningSoftware.name}`,
};

const cards = [
  ...aiServices.map((service) => ({
    slug: service.slug,
    name: service.name,
    icon: service.icon,
    description: service.cardDescription,
    illustration: `ai-kind-${service.kind}`,
    chips: service.cardTags,
    href: aiServiceHref(service.slug),
    label: `Explore ${service.name}`,
  })),
  planningCard,
];

/**
 * Homepage showcase for the six AI services. Each card is one link to its
 * own page. Layout: 1 column on phones, 2 on tablets, 3 on desktop.
 */
export default function AiServicesShowcase() {
  return (
    <>
      <section
        id="ai-services"
        data-track-section="ai_services"
        aria-labelledby="ai-services-heading"
        className="relative overflow-hidden bg-white py-20 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-(--color-blue)/30 to-transparent"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <RevealGroup className="max-w-3xl">
            <RevealItem as="p" className="text-[13px] font-semibold uppercase tracking-[0.14em] text-(--color-blue)">
              AI services
            </RevealItem>
            <RevealItem
              as="h2"
              id="ai-services-heading"
              className="mt-4 text-[32px] font-extrabold leading-[1.12] tracking-[-0.02em] text-(--color-ink) sm:text-[42px] lg:text-[48px]"
            >
              AI Built Around How Your Business Actually Works
            </RevealItem>
            <RevealItem as="p" className="mt-5 text-[16.5px] leading-relaxed text-(--color-ink-soft)">
              Practical AI for support, operations and product: agents, chatbots, workflow automation, voice and
              SaaS. Each one is scoped to a real job, tested on your own data and honest about its limits.
            </RevealItem>
          </RevealGroup>

          <RevealGroup as="ul" className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <RevealItem as="li" key={card.slug} className="lg:col-span-2">
                  <ServiceCardShell
                    name={card.name}
                    description={card.description}
                    icon={Icon}
                    illustration={card.illustration}
                    chips={card.chips}
                    chipsLabel={`${card.name} highlights`}
                    href={card.href}
                    cta={{ label: card.label }}
                    overlayLink
                  />
                </RevealItem>
              );
            })}
          </RevealGroup>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-(--color-line) bg-(--color-surface) p-7 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-[20px] font-extrabold text-(--color-ink)">Not sure where AI would help first?</h3>
              <p className="mt-1.5 max-w-xl text-[14.5px] leading-relaxed text-(--color-ink-soft)">
                Tell us about the work that takes most of your team&apos;s time. We will say plainly whether AI is the
                right answer.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/services/ai-development"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-(--color-ink)/20 px-7 py-4 text-[15px] font-semibold text-(--color-ink) transition-colors hover:border-(--color-blue) hover:text-(--color-blue) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-blue)"
              >
                See All AI Services
              </Link>
              <Link
                href="#start-a-project"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-(--color-ink) px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-(--color-blue) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-blue)"
              >
                Talk to Us
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
