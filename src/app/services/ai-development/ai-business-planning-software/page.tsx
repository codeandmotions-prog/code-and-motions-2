import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubServicePageView, { subServiceMetadata } from "@/components/services/subservice/SubServicePageView";
import { serviceCategories } from "@/data/serviceCategories";
import { getSubService } from "@/data/subServices";

// AI Business Planning is an AI service, so it lives with the other AI pages at
// /services/ai-development/. It uses the same page template as the sub-services
// under the other main services. It used to sit at
// /services/software-development/ai-business-planning-software; that address now
// redirects here permanently (see next.config.ts).
const MAIN_SLUG = "ai-development";
const SUB_SLUG = "ai-business-planning-software";

export function generateMetadata(): Metadata {
  const service = getSubService(MAIN_SLUG, SUB_SLUG);
  if (!service || service.externalHref !== undefined) {
    return {};
  }
  return subServiceMetadata(MAIN_SLUG, service);
}

export default function AiBusinessPlanningPage() {
  const service = getSubService(MAIN_SLUG, SUB_SLUG);
  const category = serviceCategories.find((item) => item.id === MAIN_SLUG);

  if (!service || !category || service.externalHref !== undefined) {
    notFound();
  }

  return <SubServicePageView slug={MAIN_SLUG} service={service} category={category} />;
}
