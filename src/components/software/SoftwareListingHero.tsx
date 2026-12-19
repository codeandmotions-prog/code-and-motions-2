import Link from "next/link";
import { ChevronRight, Package, MessageCircle } from "lucide-react";
import MotionStreaks from "@/components/MotionStreaks";
import { hubHeading, hubIntro } from "@/data/softwareHub";

/**
 * Hero for the /software hub.
 *
 * Deliberately a server component with no entrance animation on the text: the
 * H1 is the largest element on first paint, and starting it at opacity 0 until
 * JavaScript hydrates would delay Largest Contentful Paint and hide the page's
 * main heading from anything that does not run scripts.
 */
export default function SoftwareListingHero() {
  return (
    <section className="relative overflow-hidden bg-(--color-navy-deep) pb-20 pt-16 lg:pb-28 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 100% at 15% 0%, #123a7a 0%, #0b1c4d 45%, #060d24 100%)",
        }}
      />
      {/* subtle grid-line texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <MotionStreaks className="pointer-events-none absolute -right-16 top-8 h-72 w-72 opacity-25 lg:h-96 lg:w-96 lg:opacity-30" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[13px] font-medium text-white/50"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-white/80" aria-current="page">
            Software
          </span>
        </nav>

        <h1 className="mt-7 max-w-4xl text-[36px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px]">
          {hubHeading}
        </h1>

        <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-white/70 lg:text-[17px]">
          {hubIntro}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            href="#products"
            className="inline-flex items-center gap-2 rounded-full bg-(--color-cyan) px-7 py-4 text-[15px] font-semibold text-(--color-ink) transition-colors hover:bg-white"
          >
            <Package size={17} aria-hidden="true" />
            Explore our software
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:border-white"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Talk to our team
          </Link>
        </div>
      </div>
    </section>
  );
}
