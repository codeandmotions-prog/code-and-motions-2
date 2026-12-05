import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import HeroProjectCTA from "@/components/home/HeroProjectCTA";
import PlatformsMarquee from "@/components/home/PlatformsMarquee";
import WhyWorkWithUs from "@/components/home/WhyWorkWithUs";
import ByTheNumbers from "@/components/home/ByTheNumbers";
import BusinessPlanningSolutions from "@/components/home/BusinessPlanningSolutions";
import AiServicesShowcase from "@/components/home/AiServicesShowcase";
import { contactInfo } from "@/data/contactInfo";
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
        url: "/images/logo-full.png",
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
    images: ["/images/logo-full.png"],
  },
};

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Code & Motions",
    url: siteUrl,
    logo: `${siteUrl}/images/logo-full.png`,
    description:
      "Code & Motions is a digital solutions agency and web and software development company offering software development, website development, Shopify development, AI development, video & animation, graphic design and SEO.",
    slogan: "Design, Develop, Grow.",
    sameAs: [contactInfo.instagramUrl],
    areaServed: ["United States", "United Kingdom", "Europe"],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Code & Motions",
    url: siteUrl,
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

      <Header />

      <main id="main" className="flex-1">
        <Hero serviceSearchItems={getServiceSearchItems()} />
        <HeroProjectCTA />
        <PlatformsMarquee />
        <WhyWorkWithUs />
        <ByTheNumbers />
        <CTA />
        <BusinessPlanningSolutions />
        <AiServicesShowcase />
      </main>

      <Footer />
    </>
  );
}
