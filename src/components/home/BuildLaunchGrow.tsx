import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealGroup, RevealItem } from "./Reveal";
import { serviceCategories } from "@/data/serviceCategories";

// The supporting services, in the order a project usually needs them. Titles,
// descriptions and icons come from the same data the Services page uses, so the
// homepage can never drift from it.
const order = [
  "website-development",
  "shopify-development",
  "software-development",
  "graphic-design",
  "video-animation",
  "seo",
];

const services = order
  .map((id) => serviceCategories.find((category) => category.id === id))
  .filter((category): category is NonNullable<typeof category> => Boolean(category));

export default function BuildLaunchGrow() {
  return (
    <>
      <section id="build-launch-grow" aria-labelledby="build-launch-grow-heading" className="bg-(--color-surface) py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealGroup className="max-w-3xl">
            <RevealItem
              as="span"
              className="inline-flex items-center rounded-full border border-(--color-cyan)/30 bg-(--color-cyan)/[0.08] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-(--color-blue)"
            >
              Build, launch and grow
            </RevealItem>
            <RevealItem
              as="h2"
              id="build-launch-grow-heading"
              className="mt-6 text-balance text-[30px] font-extrabold leading-[1.14] tracking-[-0.02em] text-(--color-ink) sm:text-[42px] lg:text-[46px]"
            >
              Everything Around the AI,
              <span className="block text-(--color-blue)">From the Same Team</span>
            </RevealItem>
            <RevealItem as="p" className="mt-5 text-[16px] leading-relaxed text-(--color-ink-soft)">
              Websites, Shopify stores, custom software, design, video and SEO, so one team can take your idea from
              first sketch to a live, findable product.
            </RevealItem>
          </RevealGroup>

          <RevealGroup as="ul" className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {services.map(({ id, title, description, icon: Icon }) => (
              <RevealItem as="li" key={id}>
                <Link
                  href={`/services/${id}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-(--color-line) bg-(--color-surface-raised) p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--color-blue)/40 hover:shadow-[0_18px_40px_-24px_rgba(21,71,224,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-blue) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--color-blue)/[0.08] text-(--color-blue) transition-colors group-hover:bg-(--color-blue) group-hover:text-white">
                    <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-[16.5px] font-bold leading-snug text-(--color-ink)">{title}</span>
                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-(--color-ink-soft) transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--color-blue)"
                      />
                    </span>
                    <span className="mt-1.5 block text-[14px] leading-relaxed text-(--color-ink-soft)">{description}</span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
