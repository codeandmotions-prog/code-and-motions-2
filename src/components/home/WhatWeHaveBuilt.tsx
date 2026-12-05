import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { RevealGroup, RevealItem } from "./Reveal";
import { softwareProducts } from "@/data/softwareProducts";
import { freeTools } from "@/data/tools";

const labnova = softwareProducts.find((product) => product.slug === "labnova");

// Only tools that are live (they have a real page) are shown.
const liveTools = freeTools.filter((tool) => tool.href && tool.slug !== "all-calculators");

const cardClasses =
  "group flex h-full flex-col rounded-[24px] border border-(--color-line) bg-(--color-surface-raised) p-7 transition-all duration-300 hover:border-(--color-blue)/40 hover:shadow-[0_24px_50px_-30px_rgba(21,71,224,0.4)] sm:p-8";

const chipClasses =
  "rounded-full border border-(--color-line) bg-(--color-surface) px-3.5 py-1.5 text-[12.5px] font-medium text-(--color-ink-soft)";

const ctaClasses =
  "group/cta inline-flex items-center gap-2 rounded-full bg-(--color-blue) px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-(--color-ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-blue)";

export default function WhatWeHaveBuilt() {
  if (!labnova) return null;

  return (
    <>
      <section id="what-we-have-built" aria-labelledby="what-we-have-built-heading" className="bg-(--color-surface-raised) py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealGroup className="max-w-3xl">
            <RevealItem
              as="span"
              className="inline-flex items-center rounded-full border border-(--color-cyan)/30 bg-(--color-cyan)/[0.08] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-(--color-blue)"
            >
              What we have built
            </RevealItem>
            <RevealItem
              as="h2"
              id="what-we-have-built-heading"
              className="mt-6 text-balance text-[30px] font-extrabold leading-[1.14] tracking-[-0.02em] text-(--color-ink) sm:text-[42px] lg:text-[46px]"
            >
              Our Own Products,
              <span className="block text-(--color-blue)">Live Today</span>
            </RevealItem>
            <RevealItem as="p" className="mt-5 text-[16px] leading-relaxed text-(--color-ink-soft)">
              Alongside client work, we design, build and run our own software and free tools.
            </RevealItem>
          </RevealGroup>

          <RevealGroup className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {/* LabNova */}
            <RevealItem as="article" className={cardClasses}>
              <div className="flex items-center gap-4">
                <Image
                  src={labnova.logoIcon}
                  alt=""
                  width={420}
                  height={414}
                  className="h-16 w-16 rounded-2xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.35)]"
                />
                <div>
                  <h3 className="text-[22px] font-bold text-(--color-ink)">{labnova.name}</h3>
                  <p className="text-[14px] font-semibold text-(--color-blue)">{labnova.tagline}</p>
                </div>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-(--color-ink-soft)">{labnova.shortDescription}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="LabNova highlights">
                {["Patient records", "Test results", "Reports and printing", "Windows desktop"].map((chip) => (
                  <li key={chip} className={chipClasses}>
                    {chip}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link href={`/software/${labnova.slug}`} className={ctaClasses}>
                  Explore LabNova
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-1" />
                </Link>
              </div>
            </RevealItem>

            {/* Free tools */}
            <RevealItem as="article" className={cardClasses}>
              <div className="flex items-center gap-4">
                <span
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_16px_32px_-16px_rgba(11,28,77,0.5)]"
                  style={{ background: "linear-gradient(155deg, #0B1C4D 0%, #142B6B 55%, #1547E0 100%)" }}
                  aria-hidden="true"
                >
                  <Calculator size={28} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-[22px] font-bold text-(--color-ink)">Free Tools</h3>
                  <p className="text-[14px] font-semibold text-(--color-blue)">Checkers and calculators</p>
                </div>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-(--color-ink-soft)">
                Practical tools for Shopify and SaaS teams, plus everyday calculators, free in your browser.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Free tools">
                {liveTools.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={tool.href as string}
                      className={`${chipClasses} inline-block transition-colors hover:border-(--color-blue)/40 hover:text-(--color-blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-blue)`}
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link href="/tools" className={ctaClasses}>
                  Try the Free Tools
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-1" />
                </Link>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
