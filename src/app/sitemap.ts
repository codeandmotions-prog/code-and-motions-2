import type { MetadataRoute } from "next";
import { serviceCategories } from "@/data/serviceCategories";
import { softwareProducts } from "@/data/softwareProducts";
import { aiSubServices } from "@/data/aiDevelopment";
import { aiServices, aiServiceHref } from "@/data/aiServices";
import { getAllSubServiceParams, getAiTemplateSubServices } from "@/data/subServices";
import { calculators } from "@/data/calculators/registry";
import { isAiWorkspaceReady } from "@/data/aiWorkspace";
import { aiWorkspacePages, aiWorkspaceSubpagesIndexable } from "@/data/aiWorkspacePages";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://codeandmotions.com";

  // lastmod is only published where we know the content really changed. Stamping
  // every URL with the build time tells crawlers everything changed on every
  // deploy, which teaches them to ignore the field. Add a URL here, with the date
  // of its last real content change, whenever that page is edited.
  const knownContentChanges: Record<string, Date> = {
    [siteUrl]: new Date("2026-12-05"),
    [`${siteUrl}/services/ai-development`]: new Date("2026-12-23"),
    [`${siteUrl}/services/ai-development/ai-business-planning-software`]: new Date("2026-12-23"),
    [`${siteUrl}/services/software-development`]: new Date("2026-12-23"),
    [`${siteUrl}/services/video-animation`]: new Date("2026-12-23"),
    [`${siteUrl}/software`]: new Date("2026-12-19"),
    [`${siteUrl}/ai-workspace`]: new Date("2026-12-24"),
    // The six AI Workspace section pages (src/data/aiWorkspacePages.ts): the date each one's content last changed.
    ...Object.fromEntries(aiWorkspacePages.map((p) => [p.url, new Date(p.updated)])),
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/software`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/tools`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/tools/shopify-speed-checker`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/tools/woocommerce-to-shopify-migration-checker`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/tools/saas-mvp-cost-estimator`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/tools/calculators`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/faq`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms-and-conditions`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/refund-cancellation`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // /thank-you is intentionally excluded — it's a noindex, post-conversion
    // redirect target, not a public SEO landing page.
  ];

  // The AI Workspace page is listed only once every open item in src/data/aiWorkspace.ts is filled
  // in and confirmed. Until then the page is noindex and stays out of the sitemap.
  const aiWorkspaceRoutes: MetadataRoute.Sitemap = isAiWorkspaceReady()
    ? [{ url: `${siteUrl}/ai-workspace`, changeFrequency: "weekly", priority: 0.9 }]
    : [];

  // The AI Workspace section pages (Why C&M, Features, Experts, Compare, How It Works, Pricing, FAQs). They follow their own switch,
  // aiWorkspaceSubpagesIndexable in src/data/aiWorkspacePages.ts, not the readiness rule of the main page above.
  const aiWorkspacePageRoutes: MetadataRoute.Sitemap = aiWorkspaceSubpagesIndexable
    ? aiWorkspacePages.map((p) => ({ url: p.url, changeFrequency: p.changeFrequency, priority: p.priority }))
    : [];

  const calculatorRoutes: MetadataRoute.Sitemap = calculators.map((calc) => ({
    url: `${siteUrl}/tools/${calc.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = serviceCategories.map((service) => ({
    url: `${siteUrl}/services/${service.id}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const aiSubServiceRoutes: MetadataRoute.Sitemap = aiSubServices.map((service) => ({
    url: `${siteUrl}/services/ai-development/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // AI pages built from the generic sub-service template (AI Business Planning).
  const aiTemplateRoutes: MetadataRoute.Sitemap = getAiTemplateSubServices().map((service) => ({
    url: `${siteUrl}/services/ai-development/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const aiServicePageRoutes: MetadataRoute.Sitemap = aiServices.map((service) => ({
    url: `${siteUrl}${aiServiceHref(service.slug)}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const softwareRoutes: MetadataRoute.Sitemap = softwareProducts.map((product) => ({
    url: `${siteUrl}/software/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const subServiceRoutes: MetadataRoute.Sitemap = getAllSubServiceParams().map(({ slug, subSlug }) => ({
    url: `${siteUrl}/services/${slug}/${subSlug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...aiWorkspaceRoutes,
    ...aiWorkspacePageRoutes,
    ...calculatorRoutes,
    ...serviceRoutes,
    ...aiSubServiceRoutes,
    ...aiTemplateRoutes,
    ...aiServicePageRoutes,
    ...softwareRoutes,
    ...subServiceRoutes,
  ].map((entry) => {
    const changed = knownContentChanges[entry.url];
    return changed ? { ...entry, lastModified: changed } : entry;
  });
}
