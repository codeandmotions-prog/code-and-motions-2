import { aiWorkspace } from "@/data/aiWorkspace";

/** The one-sentence definition directly under the hero: the sentence search engines and AI answers should quote. */
export default function Definition() {
  return (
    <section aria-label="What the AI Workspace is" className="border-y border-(--color-line) bg-white">
      <div className="mx-auto max-w-4xl px-6 py-12 lg:px-10 lg:py-16">
        <p className="text-balance font-display text-[clamp(1.2rem,2.1vw,1.6rem)] font-medium leading-[1.5] tracking-[-0.01em] text-(--color-ink)">
          <strong className="font-semibold">{aiWorkspace.name}</strong> is a browser-based, all-in-one AI workspace for
          businesses. It brings content writing, SEO audits with a prioritized fix list, and image and ad creation into
          one private login, connects you to our team for coding, Shopify stores, product research and video, runs on
          several leading AI models, and puts real human agents on WhatsApp when the AI is not enough.
        </p>
        <p className="mt-5 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-aw-muted">
          Last updated{" "}
          <time dateTime={aiWorkspace.lastUpdated.iso}>{aiWorkspace.lastUpdated.display}</time>
        </p>
      </div>
    </section>
  );
}
