/**
 * The header links shown on the /ai-workspace page (the header swaps its normal links for these there).
 * Each link jumps to a section of that page. `ids` are the section anchors that belong to the link: while any of them is
 * the section being read, the link is highlighted. Keep the list in the same order as the sections on the page, so the
 * highlight moves left to right as people scroll down.
 */
export type AwNavItem = { key: string; label: string; ids: string[] };

export const awNav: AwNavItem[] = [
  { key: "why", label: "Why", ids: ["why"] },
  { key: "features", label: "Features", ids: ["inside", "full-stack"] },
  { key: "compare", label: "Compare", ids: ["vs-fiverr-upwork", "compare"] },
  { key: "how", label: "How it works", ids: ["how-it-works", "markets"] },
  { key: "pricing", label: "Pricing", ids: ["pricing"] },
  { key: "faq", label: "FAQ", ids: ["faq"] },
];

/** The button at the right of the header on this page. */
export const awCta = { label: "Join Early Access", id: "early-access" };

/**
 * Sections that are not links but end the highlight of the one above them
 * (so "How it works" is not lit while the reader is in the "Who is behind it" part, and nothing is lit on the sign-up form).
 */
export const awSpyExtras: AwNavItem[] = [
  { key: "trust", label: "", ids: ["trust"] },
  { key: "early-access", label: "", ids: [awCta.id] },
];

export const AW_PATH = "/ai-workspace";
