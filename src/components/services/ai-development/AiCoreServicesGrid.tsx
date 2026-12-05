import ServiceCardShell from "@/components/services/card/ServiceCardShell";
import { aiServiceHref, aiServices } from "@/data/aiServices";

/**
 * The five detailed AI service pages, linked from the AI Development hub.
 * Same cards as the homepage so a visitor who clicks "Explore AI Services"
 * lands on the same, familiar set.
 */
export default function AiCoreServicesGrid() {
  return (
    <section id="core-ai-services" aria-labelledby="core-ai-services-heading" className="bg-(--color-surface-raised) py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-xl">
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-(--color-blue)">
            Core AI services
          </span>
          <h2
            id="core-ai-services-heading"
            className="mt-4 text-[28px] font-extrabold tracking-[-0.01em] text-(--color-ink) sm:text-[32px]"
          >
            AI agents, chatbots, automation, voice and SaaS
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--color-ink-soft)">
            Each has its own page with the detail you need to scope a project: what it is, how we build it, what it
            costs to run and where it fits.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
          {aiServices.map((service, index) => {
            const Icon = service.icon;
            // Desktop: first three cards take 2 of 6 columns, last two take 3 of 6.
            const span = index < 3 ? "lg:col-span-2" : "lg:col-span-3";
            // Tablet: the odd fifth card spans both columns.
            const tablet = index === aiServices.length - 1 ? "sm:col-span-2" : "";
            return (
              <li key={service.slug} className={`${span} ${tablet}`}>
                <ServiceCardShell
                  name={service.name}
                  description={service.cardDescription}
                  icon={Icon}
                  illustration={`ai-kind-${service.kind}`}
                  chips={service.cardTags}
                  chipsLabel={`${service.name} highlights`}
                  href={aiServiceHref(service.slug)}
                  cta={{ label: `Explore ${service.name}` }}
                  overlayLink
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
