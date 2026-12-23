import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubServiceHero from "@/components/services/subservice/SubServiceHero";
import ServiceDefinition from "@/components/services/detail/ServiceDefinition";
import ServiceOverview from "@/components/services/detail/ServiceOverview";
import ServiceUseCases from "@/components/services/detail/ServiceUseCases";
import ServiceProcessSteps from "@/components/services/detail/ServiceProcessSteps";
import ServiceFAQSection from "@/components/services/detail/ServiceFAQSection";
import SubServiceSections from "@/components/services/subservice/SubServiceSections";
import SubServiceRelated from "@/components/services/subservice/SubServiceRelated";
import ClosingCTA from "@/components/shared/ClosingCTA";
import type { ServiceCategory } from "@/data/serviceCategories";
import type { SubService } from "@/data/subServiceTypes";

const siteUrl = "https://codeandmotions.com";

/** A sub-service that has its own full page (not an externalHref card). */
export type PageSubService = Exclude<SubService, { externalHref: string }>;

/**
 * Shared by every sub-service page that uses the generic template: the
 * /services/{slug}/{subSlug} route, and any page that lives under a main
 * service with its own folder (such as AI Business Planning, which sits under
 * /services/ai-development).
 */
export function subServiceMetadata(slug: string, service: PageSubService): Metadata {
  const pageUrl = `${siteUrl}/services/${slug}/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${slug}/${service.slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${service.seoTitle} | Code & Motions`,
      description: service.metaDescription,
      url: pageUrl,
      type: "website",
      siteName: "Code & Motions",
      locale: "en_US",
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
      title: `${service.seoTitle} | Code & Motions`,
      description: service.metaDescription,
      images: ["/images/logo-full-v2.png"],
    },
  };
}

type SubServicePageViewProps = {
  slug: string;
  service: PageSubService;
  category: ServiceCategory;
};

export default function SubServicePageView({ slug, service, category }: SubServicePageViewProps) {
  const pageUrl = `${siteUrl}/services/${slug}/${service.slug}`;
  const parentUrl = `${siteUrl}/services/${slug}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    serviceType: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "Organization",
      name: "Code & Motions",
      url: siteUrl,
    },
    areaServed: service.areaServed ?? ["United States", "United Kingdom", "Europe"],
    url: pageUrl,
    isPartOf: {
      "@type": "Service",
      name: category.title,
      url: parentUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
      { "@type": "ListItem", position: 3, name: category.title, item: parentUrl },
      { "@type": "ListItem", position: 4, name: service.h1, item: pageUrl },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Header />

      <main id="main" className="flex-1">
        <SubServiceHero
          mainSlug={slug}
          subSlug={service.slug}
          parentHref={`/services/${slug}`}
          parentTitle={category.title}
          title={service.h1}
          intro={service.intro}
          ctas={service.heroCtas}
        />

        <ServiceDefinition question={service.whatIsQuestion} answer={service.whatIsAnswer} />

        {service.sections && service.sections.length > 0 && (
          <SubServiceSections sections={service.sections} tone="soft" />
        )}

        <ServiceOverview
          title={service.name}
          offerings={service.capabilities}
          offeringsHeading={service.capabilitiesHeading}
          benefits={service.benefits}
          heading={service.benefitsHeading}
          seeAlso={service.relatedLink}
          relatedTool={service.relatedTool}
        />

        {service.useCases && service.useCases.length > 0 && (
          <ServiceUseCases useCases={service.useCases} heading={service.useCasesHeading} />
        )}

        {service.process && service.process.length > 0 && (
          <ServiceProcessSteps steps={service.process} heading={service.processHeading} />
        )}

        {service.laterSections && service.laterSections.length > 0 && (
          <SubServiceSections sections={service.laterSections} tone="light" />
        )}

        <ServiceFAQSection faqs={service.faqs} heading={service.faqHeading} />

        {service.relatedLinks && <SubServiceRelated links={service.relatedLinks} />}

        <ClosingCTA
          headline={
            service.closingCta?.headline ??
            `Ready to start your ${service.name.toLowerCase()} project?`
          }
          subtext={
            service.closingCta?.subtext ??
            "Tell us what you're building and we'll put together the right plan for it."
          }
          primaryLabel={service.closingCta ? "Discuss Your Project" : undefined}
        />
      </main>

      <Footer />
    </>
  );
}
