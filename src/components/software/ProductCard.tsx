import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Monitor } from "lucide-react";
import type { SoftwareProduct } from "@/data/softwareProducts";

type ProductCardProps = {
  product: SoftwareProduct;
  /** Wide, side-by-side layout used while the catalogue has a single product. */
  featured?: boolean;
};

export default function ProductCard({ product, featured = false }: ProductCardProps) {
  const detailHref = `/software/${product.slug}`;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[28px] border border-(--color-line) bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-35px_rgba(15,20,40,0.35)] ${
        featured ? "lg:flex-row" : ""
      }`}
    >
      <div
        className={`relative flex h-[180px] shrink-0 items-center justify-center overflow-hidden ${
          featured ? "lg:h-auto lg:w-[340px]" : ""
        }`}
        style={{
          background: `linear-gradient(155deg, ${product.accentColor} 0%, #0B1C4D 100%)`,
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 280 180"
          className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 opacity-[0.16] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
        >
          <rect x="0" y="90" width="180" height="14" rx="7" transform="rotate(-28 0 90)" fill="#fff" />
          <rect x="20" y="60" width="140" height="14" rx="7" transform="rotate(-28 20 60)" fill="#fff" />
          <rect x="40" y="30" width="90" height="12" rx="6" transform="rotate(-28 40 30)" fill="#fff" />
        </svg>

        <Image
          src={product.logoIcon}
          alt={`${product.name} ${product.category.toLowerCase()} logo`}
          width={420}
          height={414}
          className="relative h-20 w-20 rounded-3xl shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className={`flex flex-1 flex-col p-7 ${featured ? "lg:p-10" : ""}`}>
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-(--color-ink-soft)">
          {product.category}
        </p>
        <h3 className="mt-2 text-[22px] font-bold text-(--color-ink)">{product.name}</h3>
        <p className="mt-1 text-[14px] font-semibold" style={{ color: product.accentColor }}>
          {product.tagline}
        </p>
        <p className="mt-3 text-[14px] leading-relaxed text-(--color-ink-soft)">
          {product.shortDescription}
        </p>

        <p className="mt-4 text-[13.5px] leading-relaxed text-(--color-ink-soft)">
          <span className="font-semibold text-(--color-ink)">Best for:</span> {product.bestFor}.
        </p>

        <ul
          className={`mt-4 space-y-2 ${featured ? "lg:grid lg:grid-cols-2 lg:gap-x-8 lg:space-y-0 lg:gap-y-3" : ""}`}
          aria-label={`${product.name} highlights`}
        >
          {product.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2 text-[13.5px] leading-snug text-(--color-ink-soft)">
              <Check
                size={15}
                strokeWidth={2.5}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
                style={{ color: product.accentColor }}
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-1 text-[13px] text-(--color-ink-soft)">
          <div className="flex items-center gap-2">
            <dt className="sr-only">Platform</dt>
            <dd className="inline-flex items-center gap-1.5">
              <Monitor size={14} aria-hidden="true" />
              {product.platformLabel}
            </dd>
          </div>
          {product.trialSummary && (
            <div className="flex gap-1.5">
              <dt className="font-semibold text-(--color-ink)">Free trial:</dt>
              <dd>{product.trialSummary}</dd>
            </div>
          )}
          {product.pricingSummary && (
            <div className="flex gap-1.5">
              <dt className="font-semibold text-(--color-ink)">Pricing:</dt>
              <dd>{product.pricingSummary}</dd>
            </div>
          )}
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
          <Link
            href={detailHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-(--color-ink) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-blue)"
            style={{ backgroundColor: product.accentColor }}
          >
            See {product.name}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {product.download && (
            <Link
              href={`${detailHref}#download`}
              className="inline-flex min-h-11 items-center text-[13.5px] font-semibold text-(--color-ink) underline-offset-4 hover:underline"
            >
              Download for {product.download.platform}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
