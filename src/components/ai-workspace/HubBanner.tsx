import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Small banner for the AI Services page that points to the AI Workspace page.
 * Uses the AI Services page's own look (Manrope), not the AI Workspace fonts.
 */
export default function HubBanner() {
  return (
    <section aria-labelledby="ai-workspace-banner-heading" className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className="flex flex-col gap-6 rounded-[28px] border border-(--color-line) p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
          style={{
            background:
              "radial-gradient(60% 120% at 0% 0%, rgba(218,85,252,0.14), transparent 65%), radial-gradient(60% 120% at 100% 100%, rgba(0,206,253,0.16), transparent 65%), #f9f8ff",
          }}
        >
          <div className="max-w-2xl">
            <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#493DF5]">
              New · Early access
            </span>
            <h2
              id="ai-workspace-banner-heading"
              className="mt-3 text-[26px] font-extrabold leading-tight tracking-[-0.01em] text-(--color-ink) sm:text-[30px]"
            >
              Code&nbsp;&amp;&nbsp;Motions AI Workspace
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-(--color-ink-soft)">
              Content writing, SEO audits and ad creative in one workspace, with a real person on WhatsApp when the AI
              isn&rsquo;t enough.
            </p>
          </div>
          <Link
            href="/ai-workspace"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-(--color-ink) px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-(--color-blue) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-blue)"
          >
            See the AI Workspace
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
