import type { SubService } from "../subServiceTypes";
import { softwareDevelopmentSubServices } from "./softwareDevelopment";
import { websiteDevelopmentSubServices } from "./websiteDevelopment";
import { shopifyDevelopmentSubServices } from "./shopifyDevelopment";
import { videoAnimationSubServices } from "./videoAnimation";
import { planningSubServices } from "./planning";
import { aiBusinessPlanningSoftware } from "./planning/aiBusinessPlanning";

/** The AI Services main page. Its pages are served by their own folder. */
const AI_MAIN_SLUG = "ai-development";

/**
 * All sub-service groups, keyed by their parent main service's slug
 * (matching serviceCategories ids). Adding a new main service's
 * sub-services means adding one entry here — nothing else needs to
 * change: the [slug]/page.tsx grid, the [slug]/[subSlug]/page.tsx
 * route and the sitemap all read from this single map.
 */
export const subServicesByMainSlug: Record<string, SubService[]> = {
  "software-development": [...softwareDevelopmentSubServices, ...planningSubServices],
  "website-development": websiteDevelopmentSubServices,
  "shopify-development": shopifyDevelopmentSubServices,
  "video-animation": videoAnimationSubServices,
  // AI services that use the generic sub-service page template. They are listed
  // on, and live under, the AI Services page (/services/ai-development/...).
  // The other AI pages come from data/aiDevelopment.ts and data/aiServices.
  "ai-development": [aiBusinessPlanningSoftware],
};

export function getSubServicesForMainService(mainSlug: string): SubService[] {
  return subServicesByMainSlug[mainSlug] ?? [];
}

export function getSubService(mainSlug: string, subSlug: string): SubService | undefined {
  return getSubServicesForMainService(mainSlug).find((s) => s.slug === subSlug);
}

/**
 * Every real {slug, subSlug} pair that should get its own generated page.
 * Sub-services with an externalHref are intentionally excluded — their
 * card links to an existing dedicated page elsewhere instead of
 * generating a near-duplicate one.
 */
export function getAllSubServiceParams(): { slug: string; subSlug: string }[] {
  return Object.entries(subServicesByMainSlug)
    // AI pages are served by their own folder under /services/ai-development/,
    // not by the generic /services/[slug]/[subSlug] route.
    .filter(([mainSlug]) => mainSlug !== AI_MAIN_SLUG)
    .flatMap(([mainSlug, subs]) =>
      subs.filter((s) => !s.externalHref).map((s) => ({ slug: mainSlug, subSlug: s.slug }))
    );
}

/** Every AI page that uses the generic template, as {slug} for the sitemap. */
export function getAiTemplateSubServices(): SubService[] {
  return (subServicesByMainSlug[AI_MAIN_SLUG] ?? []).filter((s) => !s.externalHref);
}
