import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClosingCTA from "@/components/shared/ClosingCTA";
import ServiceFAQSection from "@/components/services/detail/ServiceFAQSection";
import SoftwareListingHero from "@/components/software/SoftwareListingHero";
import ProductsGrid from "@/components/software/ProductsGrid";
import SoftwareAtAGlance from "@/components/software/SoftwareAtAGlance";
import SoftwareServicesBand from "@/components/software/SoftwareServicesBand";
import SoftwareWhy from "@/components/software/SoftwareWhy";
import { softwareProducts } from "@/data/softwareProducts";
import { hubFaqs, hubProductsIntro } from "@/data/softwareHub";

const siteUrl = "https://codeandmotions.com";
const pageUrl = `${siteUrl}/software`;
const organizationId = `${siteUrl}/#organization`;

const pageTitle = "Software Products & AI Solutions";
const pageDescription =
  "Explore Code & Motions software products built to automate business work, plus AI agents and custom software. Start with LabNova for laboratories.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/software",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${pageTitle} | Code & Motions`,
    description: pageDescription,
    url: "/software",
    type: "website",
    siteName: "Code & Motions",
    images: [
      {
        url: "/images/logo-full-v2.png",
        width: 1262,
        height: 696,
        alt: "Code & Motions logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Code & Motions`,
    description: pageDescription,
    images: ["/images/logo-full-v2.png"],
  },
};

/** Safe to inline in a <script> tag: "<" can never close the tag early. */
function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export default function SoftwareListingPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Software", item: pageUrl },
    ],
  };

  // The page is a collection of product pages. Each product is described only
  // by facts the site already publishes; no offers, ratings or reviews until
  // those are real.
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `${pageTitle} | Code & Motions`,
    description: pageDescription,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: "Code & Motions", url: siteUrl },
    about: { "@id": organizationId },
    mainEntity: {
      "@type": "ItemList",
      name: "Code & Motions software products",
      numberOfItems: softwareProducts.length,
      itemListElement: softwareProducts.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/software/${product.slug}`,
        name: product.name,
        description: product.whatItDoes,
      })),
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: hubFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  // Same @id as the homepage entity, so search engines connect this page to
  // the one organization. Only identifying facts are repeated here.
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": organizationId,
    name: "Code & Motions",
    url: siteUrl,
    logo: `${siteUrl}/images/logo-full-v2.png`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(collectionJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationJsonLd)} />

      <Header />

      <main id="main" className="flex-1">
        <SoftwareListingHero />

        <section
          id="products"
          aria-labelledby="products-heading"
          className="scroll-mt-24 bg-(--color-surface-raised) px-6 py-20 lg:px-10 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-(--color-blue)">
                Our products
              </span>
              <h2
                id="products-heading"
                className="mt-4 text-[28px] font-extrabold tracking-[-0.01em] text-(--color-ink) sm:text-[34px]"
              >
                Ready-made software from Code &amp; Motions
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-(--color-ink-soft)">
                {hubProductsIntro}
              </p>
            </div>

            <div className="mt-12">
              <ProductsGrid />
            </div>

            <SoftwareAtAGlance />
          </div>
        </section>

        <SoftwareServicesBand />

        <SoftwareWhy />

        <div className="border-t border-(--color-line)">
          <ServiceFAQSection faqs={hubFaqs} heading="Questions about our software" />
        </div>

        <ClosingCTA
          headline="Tell us what you want to automate"
          subtext="Book a free call to see whether one of our products fits, or whether a custom build makes more sense."
          primaryLabel="Talk to our team"
        />
      </main>

      <Footer />
    </>
  );
}
