import { redirect } from "next/navigation";

/**
 * There is no pricing page: the Early Access plan lives on the AI Workspace page.
 *
 * This file is kept on purpose, and only redirects. Website ZIPs are usually extracted over the existing files, and
 * extracting never deletes a file that a newer version removed. An old pricing page left behind would import things
 * that no longer exist and stop the build. This small file replaces it, so an overlay deploy and a clean deploy both build.
 * (next.config.ts redirects /pricing as well; that one runs first, this one is the safety net.)
 */
export const dynamic = "force-dynamic";

export default function PricingRedirect(): never {
  redirect("/ai-workspace#plan");
}
