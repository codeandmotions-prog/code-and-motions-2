import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ClosingEnquiry from "@/components/home/ClosingEnquiry";
import TrackClicks from "@/components/home/TrackClicks";
import PlatformsMarquee from "@/components/home/PlatformsMarquee";
import WhenAiFits from "@/components/home/WhenAiFits";
import BuildLaunchGrow from "@/components/home/BuildLaunchGrow";
import WhatWeHaveBuilt from "@/components/home/WhatWeHaveBuilt";
import HomeFaq from "@/components/home/HomeFaq";
import AiServicesShowcase from "@/components/home/AiServicesShowcase";
import AiWorkspaceFeature from "@/components/home/AiWorkspaceFeature";
import { showAiWorkspaceLinks } from "@/data/aiWorkspace";
import { contactInfo } from "@/data/contactInfo";
import { aiServiceHref, aiServices } from "@/data/aiServices";
import { homeFaqs } from "@/data/homeFaqs";
import { getServiceSearchItems } from "@/data/serviceSearchIndex";

const siteUrl = "https://codeandmotions.com";

export const metadata: Metadata = {
  title: "AI Agency: Agents, Automation & Software | Code & Motions",
  description:
    "AI agency and software development company. AI agents, automation, chatbots and AI software, plus Shopify and web, for the USA, UK, Europe and Australia.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "AI Agency: Agents, Automation & Software | Code & Motions",
    description:
      "AI agency and software development company. AI agents, automation, chatbots and AI software, plus Shopify and web, for the USA, UK, Europe and Australia.",
    url: siteUrl,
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
    title: "AI Agency: Agents, Automation & Software | Code & Motions",
    description:
      "AI agency and software development company. AI agents, automation, chatbots and AI software, plus Shopify and web, for the USA, UK, Europe and Australia.",
    images: ["/images/logo-full-v2.png"],
  },
};

export default function Home() {
  // One business entity, identified by the same @id the Contact and About pages
  // use, so search engines and AI assistants read them as one organisation.
  // Every value is on the visible page or in contactInfo.ts. The street line is
  // not available, so none is published, and no postal code is published.
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    name: "Code & Motions",
    url: siteUrl,
    logo: `${siteUrl}/images/logo-full-v2.png`,
    description:
      "AI agency and software development company. AI agents, workflow automation, chatbots, voice agents and AI software, plus Shopify, websites, SEO, design and animation, for businesses in the USA, UK, Europe and Australia.",
    slogan: "Design, Develop, Grow.",
    email: contactInfo.email,
    telephone: contactInfo.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: contactInfo.address.locality,
      addressRegion: contactInfo.address.region,
      addressCountry: contactInfo.address.countryCode,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    areaServed: ["United States", "United Kingdom", "Europe", "Australia"],
    sameAs: [contactInfo.instagramUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI services",
      itemListElement: [
        ...aiServices.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            url: `${siteUrl}${aiServiceHref(service.slug)}`,
          },
        })),
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI-Powered Business Planning",
            url: `${siteUrl}/services/ai-development/ai-business-planning-software`,
          },
        },
      ],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Code & Motions",
    url: siteUrl,
    inLanguage: "en",
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  // Mirrors the visible FAQ section word for word (both read from homeFaqs).
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <TrackClicks />
      <Header />

      <main id="main" className="flex-1">
        <Hero serviceSearchItems={getServiceSearchItems()} />
        <AiServicesShowcase />
        {showAiWorkspaceLinks && <AiWorkspaceFeature />}
        <PlatformsMarquee />
        <WhenAiFits />
        <BuildLaunchGrow />
        <WhatWeHaveBuilt />
        <HomeFaq />
        <ClosingEnquiry />
      </main>

      <Footer />
    </>
  );
}
