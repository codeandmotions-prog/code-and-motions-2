import type { ReactNode } from "react";
import { Open, SectionHead } from "./ui";

const markets: { code: string; name: string; text: ReactNode }[] = [
  {
    code: "US",
    name: "For businesses in the United States",
    text: "US small businesses are adopting AI quickly, but many have no time to learn prompting. The workspace gives them ready content, SEO and ad workflows, with human help on WhatsApp during support hours.",
  },
  {
    code: "UK",
    name: "For businesses in the United Kingdom",
    text: "Content, SEO fixes and ad creative for UK small businesses, with human help on WhatsApp during support hours.",
  },
  {
    code: "AU",
    name: "For businesses in Australia",
    text: "Built by a team in Sydney. Content, SEO fixes and ad creative for Australian small businesses, with human help on WhatsApp during support hours.",
  },
  {
    code: "PK",
    name: "For businesses in Pakistan",
    text: (
      <>
        Built by a team in Sargodha. Pay in Pakistani rupees through <Open fact="pkrPaymentMethods" />, so you do not need
        an international card. Human help on WhatsApp during support hours.
      </>
    ),
  },
  {
    code: "EU",
    name: "For businesses in Europe",
    text: "Content, SEO fixes and ad creative in English today, with human help on WhatsApp during support hours.",
  },
];

export default function Markets() {
  return (
    <section id="markets" aria-labelledby="markets-heading" className="scroll-mt-24 bg-aw-wash py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead
          id="markets-heading"
          eyebrow="Where it works"
          title="AI Workspace for businesses in the USA, UK, Europe, Australia and Pakistan"
          lead="The workspace is online, so you can use it from anywhere. Here is what it means in each market we work in."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {markets.map((m, i) => (
            <li
              key={m.code}
              className={`rounded-3xl border border-(--color-line) bg-white p-7 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
            >
              <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full bg-(--color-ink) px-3 font-label text-[12px] font-semibold tracking-[0.08em] text-white">
                {m.code}
              </span>
              <h3 className="mt-4 font-display text-[20px] font-semibold leading-snug tracking-[-0.015em] text-(--color-ink)">
                {m.name}
              </h3>
              <p className="mt-2 text-[16px] leading-[1.7] text-aw-ink-soft">{m.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
