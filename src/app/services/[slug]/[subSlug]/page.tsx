import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubServicePageView, { subServiceMetadata } from "@/components/services/subservice/SubServicePageView";
import { serviceCategories } from "@/data/serviceCategories";
import { getAllSubServiceParams, getSubService } from "@/data/subServices";

type SubServicePageProps = {
  params: Promise<{ slug: string; subSlug: string }>;
};

export function generateStaticParams() {
  return getAllSubServiceParams();
}

// Only the statically generated {slug, subSlug} pairs above are servable.
// This keeps externalHref sub-services (which intentionally have no page
// content) from ever being rendered, even on-demand.
export const dynamicParams = false;

export async function generateMetadata({ params }: SubServicePageProps): Promise<Metadata> {
  const { slug, subSlug } = await params;
  const service = getSubService(slug, subSlug);

  if (!service || service.externalHref !== undefined) {
    return {};
  }

  return subServiceMetadata(slug, service);
}

export default async function SubServicePage({ params }: SubServicePageProps) {
  const { slug, subSlug } = await params;
  const service = getSubService(slug, subSlug);
  const category = serviceCategories.find((item) => item.id === slug);

  if (!service || !category || service.externalHref !== undefined) {
    notFound();
  }

  return <SubServicePageView slug={slug} service={service} category={category} />;
}
