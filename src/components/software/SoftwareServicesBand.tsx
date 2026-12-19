import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hubServiceLinks } from "@/data/softwareHub";

export default function SoftwareServicesBand() {
  return (
    <section
      aria-labelledby="built-for-you-heading"
      className="border-y border-(--color-line) bg-(--color-surface) px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-(--color-blue)">
            Built for you
          </span>
          <h2
            id="built-for-you-heading"
            className="mt-4 text-[28px] font-extrabold tracking-[-0.01em] text-(--color-ink) sm:text-[34px]"
          >
            Need something built for you?
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-(--color-ink-soft)">
            If a product is close but not exact, or you need something new, the same team builds it.
            Tell us what you want to automate and we will say whether a product fits or a custom build
            makes more sense.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {hubServiceLinks.map((item) => (
            <li
              key={item.title}
              className="flex h-full flex-col rounded-[24px] border border-(--color-line) bg-white p-7"
            >
              <h3 className="text-[19px] font-bold text-(--color-ink)">{item.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-(--color-ink-soft)">{item.description}</p>
              <div className="mt-auto flex flex-col gap-2 pt-6">
                <Link
                  href={item.primary.href}
                  className="group inline-flex min-h-11 items-center gap-1.5 text-[14px] font-semibold text-(--color-blue)"
                >
                  {item.primary.label}
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                {item.secondary && (
                  <Link
                    href={item.secondary.href}
                    className="group inline-flex min-h-11 items-center gap-1.5 text-[14px] font-semibold text-(--color-ink)"
                  >
                    {item.secondary.label}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
