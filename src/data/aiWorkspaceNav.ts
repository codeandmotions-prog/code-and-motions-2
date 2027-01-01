/**
 * The header links shown on the AI Workspace pages (the header swaps its normal links for these there).
 * Each link opens its own page (the list comes from src/data/aiWorkspacePages.ts, in the same order).
 */
import { aiWorkspacePages } from "./aiWorkspacePages";

export type AwNavItem = { key: string; label: string; href: string };

export const awNav: AwNavItem[] = aiWorkspacePages.map((p) => ({ key: p.key, label: p.navLabel, href: p.path }));

/**
 * The button at the right of the header. On the main /ai-workspace page it scrolls to the sign-up section (`id`);
 * on the six section pages it opens the sign-up page (`href`).
 */
export const awCta = { label: "Join Early Access", id: "early-access", href: "/ai-workspace/signup" };

export const AW_PATH = "/ai-workspace";

/** True on the main AI Workspace page and on the six section pages (where the header shows the AI Workspace menu). */
export function isAwPath(pathname: string | null): boolean {
  if (!pathname) return false;
  const clean = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return clean === AW_PATH || awNav.some((item) => item.href === clean);
}
