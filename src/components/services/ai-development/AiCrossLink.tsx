import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AiRelatedLink } from "@/data/aiDevelopment";

/** A single, quiet pointer to a sibling AI page on a neighbouring topic. */
export default function AiCrossLink({ link }: { link: AiRelatedLink }) {
  return (
    <section aria-label="Related AI service" className="bg-(--color-surface-raised) pb-4 pt-2">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <Link
          href={link.href}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-(--color-line) bg-(--color-surface) p-5 transition-colors hover:border-(--color-blue)/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-blue) sm:p-6"
        >
          <span>
            <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-(--color-blue)">
              Looking for something broader?
            </span>
            <span className="mt-1 block text-[16.5px] font-bold text-(--color-ink)">{link.label}</span>
            <span className="mt-1 block text-[14px] leading-relaxed text-(--color-ink-soft)">{link.description}</span>
          </span>
          <ArrowRight
            size={20}
            aria-hidden="true"
            className="shrink-0 text-(--color-blue) transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
