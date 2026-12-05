import { Plus } from "lucide-react";
import { homeFaqs } from "@/data/homeFaqs";

/**
 * Homepage FAQ. Native <details> elements: no client JavaScript, every answer
 * is in the served HTML (crawlable), and the keyboard and screen-reader
 * behaviour is the browser's own. Opening one closes the others.
 */
export default function HomeFaq() {
  return (
    <section id="faq" aria-labelledby="home-faq-heading" className="bg-(--color-surface) py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <div className="text-center">
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-(--color-blue)">FAQs</span>
          <h2
            id="home-faq-heading"
            className="mt-4 text-balance text-[28px] font-extrabold tracking-[-0.01em] text-(--color-ink) sm:text-[34px]"
          >
            Questions About Working With an AI Agency
          </h2>
        </div>

        <div className="mt-10 divide-y divide-(--color-line) border-y border-(--color-line)">
          {homeFaqs.map((faq, index) => (
            <details key={faq.question} name="home-faq" open={index === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-blue) [&::-webkit-details-marker]:hidden">
                <span className="text-[15.5px] font-semibold text-(--color-ink)">{faq.question}</span>
                <Plus
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-(--color-blue) transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="pb-6 pr-8 text-[14.5px] leading-relaxed text-(--color-ink-soft)">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
