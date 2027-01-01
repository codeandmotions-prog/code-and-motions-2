/**
 * AI Workspace page (/ai-workspace): the facts that only the business can supply.
 *
 * Nothing on the page is invented. A statement that is not confirmed yet shows
 * up on the page as a yellow marker (see `confirmations`). Facts and launch
 * checks that are still open are listed by `openItems()` and in
 * AI_WORKSPACE_TODO.md. Fill a value in (or flip a flag to `true`) and the
 * marker disappears.
 *
 * While anything here is still open, the page is `noindex` and left out of the
 * sitemap, so a draft can never be indexed by accident. When every item is
 * filled and confirmed, `isAiWorkspaceReady()` becomes true and the page
 * switches itself to "index, follow" and appears in the sitemap.
 */

export const aiWorkspace = {
  name: "Code & Motions AI Workspace",
  path: "/ai-workspace",
  url: "https://codeandmotions.com/ai-workspace",
  /** Date the page copy was last changed. Update when the copy changes. */
  lastUpdated: { iso: "2027-01-01", display: "1 January 2027" },
  /** Date Claude's public plan and feature pages were last checked for the comparison table. */
  comparisonCheckedOn: "23 December 2026",
  /** Date the Fiverr and Upwork comparison and its price guides were last checked. */
  marketplaceCheckedOn: "24 December 2026",
} as const;

/** WhatsApp number used for human help. Same number as the rest of the site until a dedicated line is chosen. */
export const whatsappNumber = "61494113866";

/** Prefilled message for visitors on this page. */
export const whatsappVisitorText = "Hi, I have a question about the Code & Motions AI Workspace.";

/** Prefilled message for use inside the product, once it exists (not used on this page yet). */
export const whatsappInAppText = "Hi, I'm using the Code & Motions AI Workspace and I need a human to help with: ";

export function whatsappHref(text: string = whatsappVisitorText): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Plain-text facts. `null` means "not decided yet". */
export const facts = {
  /** Hours and time zones when the 5-minute WhatsApp reply applies. Confirmed 24 December 2026: round the clock. */
  supportHours: "24 hours a day, 7 days a week" as string | null,
  /** When early access opens. Confirmed 24 December 2026: no date yet, so the page says "soon". */
  launchDate: "soon" as string | null,
  /** Local payment methods for Pakistan. Confirmed 24 December 2026. The payment route that supports them is still a launch check. */
  pkrPaymentMethods: "JazzCash, Easypaisa and bank transfer" as string | null,
  /** The offer for early users. Confirmed 24 December 2026: a free trial and paid packages; details at launch. */
  trialOffer: "Yes. Early users get a free trial, and paid packages follow. We will announce the details of the trial and the packages at launch." as string | null,
  /** Where customer data is stored (region and host). NOT decided yet: recommended US East (North Virginia) or Frankfurt. */
  dataRegion: null as string | null,
};

export type FactKey = keyof typeof facts;

/** Label shown inside the yellow marker for each open fact. */
export const factLabels: Record<FactKey, string> = {
  supportHours: "SUPPORT HOURS",
  launchDate: "LAUNCH DATE",
  pkrPaymentMethods: "PKR PAYMENT METHODS",
  trialOffer: "FREE TRIAL OR FOUNDING PRICE",
  dataRegion: "REGION AND HOST",
};

/**
 * Pricing plans. Monthly prices set by the owner on 1 January 2027 (Starter $18, Pro $80, Team $180), provisional until payments open.
 * The cards themselves are drawn from src/data/pricing.ts; this list only feeds the launch checklist.
 */
const LIMITS_TEXT = "more AI usage every 4 hours and every 10 days, with C&M Team tasks every 10 days: see the plan cards";

export const plans: {
  id: string;
  name: string;
  forWho: string;
  includes: string | null;
  price: string | null;
}[] = [
  { id: "early", name: "Free plan", forWho: "Everyone", includes: "Limited AI usage every 4 hours and every 10 days, all six services, up to 3 minutes of raw footage converted into shorts with professional-level editing, web search, file creation and code, upload and analysis of PDFs, documents, spreadsheets and images, and tasks completed with the C&M Team when AI usage is limited", price: "$0" },
  { id: "starter", name: "Starter", forWho: "One business", includes: LIMITS_TEXT, price: "$18 a month (provisional)" },
  { id: "pro", name: "Pro", forWho: "Growing businesses and freelancers", includes: LIMITS_TEXT, price: "$80 a month (provisional)" },
  { id: "team", name: "Team", forWho: "Agencies and teams", includes: LIMITS_TEXT, price: "$180 a month (provisional)" },
];

/** Statements on the page that are written but not yet confirmed as true. `true` once confirmed. */
export const confirmations = {
  waitlistNoCard: true, // "No credit card needed to join the waitlist" (confirmed 24 December 2026)
  waitlistFree: true, // "Joining the waitlist is free" (confirmed 24 December 2026)
  privacyGoogleSignIn: true, // "Sign in with Google or with your email address" (confirmed 24 December 2026; the page no longer says passwords are not stored)
  privacyPrivateAccount: true, // "Your drafts, audits and images are private to your account" (confirmed 24 December 2026)
  privacyDeleteData: true, // "You can delete your history and your account at any time" (confirmed 24 December 2026; must be built, see launchChecks)
  privacyProviderTerms: false, // "Your content goes to our AI model providers only to produce your results": OPEN until each provider's terms (incl. training) are checked
  countriesNoLimits: true, // "Available online in the USA, UK, Europe, Australia, Pakistan and more" (confirmed 24 December 2026; provider country lists are a launch check)
};

export type ConfirmationKey = keyof typeof confirmations;

/** Decisions that do not appear as a marker on the page but must be made before it goes live. */
export const launchChecks = {
  productNameConfirmed: false, // "Code & Motions AI Workspace" is a working name
  featuresBuilt: false, // every "At early access" line exists in the product
  fiveMinuteReplyStaffedAndTested: false, // a rota covers 24 hours a day, 7 days a week, and someone answers within 5 minutes (tested)
  humanHelpCapPerPlanDecided: false, // monthly cap on human help per plan, and who pays for the agent time
  whatsappNumberDecided: false, // keep +61 494 113 866 or use a dedicated support line
  homepageResponseTimeReconciled: true, // done 24 December 2026: homepage now says "We reply to project enquiries within 24 hours", so it does not clash with the workspace's 5-minute WhatsApp target
  privacyPolicyCoversWorkspace: false, // privacy policy and terms cover the workspace and its model providers
  imageRightsChecked: false, // commercial-use terms of each image model
  claudeColumnRechecked: false, // comparison table re-checked on the publish date
  freelancerComparisonRechecked: false, // Fiverr and Upwork comparison, and the price guides behind the "$500-$3,000+" line, re-checked on the publish date; the range itself was supplied by the owner
  fullStackDeliveryConfirmed: false, // for each of the six service areas: what the AI studios do, what the team does, whether team work is included in plans, and how it is requested (the animated demo shows the AI drafting a brief that is handed to the team). Also confirm "winning product research" and the off-page and local SEO work, which are not listed on the site's service pages yet
  ogImageApproved: false, // social preview image approved
  dataRegionDecided: false, // database region chosen (US East or Frankfurt recommended); it cannot be changed later without a migration. Then fill facts.dataRegion
  payRouteSupportsPkrMethods: false, // the payment route really supports JazzCash, Easypaisa and bank transfer in rupees
  providerTermsChecked: false, // each AI provider's terms: rebranding allowed, no training on user content, supported countries
  unsupportedCountriesBlocked: false, // blockedCountries below filled from the providers' supported-country lists, and sign-up refuses them
  accountSystemBuilt: false, // Google and email sign-up, email verification, password reset and sign-in are real (see src/lib/aiWorkspaceAuth.ts)
  deleteHistoryAndAccountBuilt: false, // users can delete their history and their account
  modelNamesChosen: false, // our own model names shown in the app; the page never claims we built or trained the models
};

/**
 * Sign-up page switches. See src/lib/aiWorkspaceAuth.ts.
 *
 * accountsLive: while false, sign-up works as an early-access list. We save name, country, WhatsApp number and
 * email only. The password field is shown but locked, and no password is ever sent or stored. Set to true only
 * when a real sign-in system is connected in src/lib/aiWorkspaceAuth.ts.
 */
export const accountsLive = process.env.NEXT_PUBLIC_AW_ACCOUNTS_LIVE === "1";

/** Show the "AI Workspace" link in the header and on the homepage. Set to false to hide it everywhere at once. */
export const showAiWorkspaceLinks = true;

/**
 * Country codes (ISO 3166-1) that sign-up refuses because an AI or payment provider does not serve them.
 * Empty until the providers' supported-country lists are checked (see launchChecks.unsupportedCountriesBlocked).
 */
export const blockedCountries: string[] = [];

/** Everything that is still open, as plain text, for the launch checklist. */
export function openItems(): string[] {
  return [
    ...(Object.keys(facts) as FactKey[]).filter((k) => facts[k] === null).map((k) => `Fact: ${factLabels[k]}`),
    ...plans.flatMap((p) => [
      ...(p.price === null ? [`Price: ${p.name}`] : []),
      ...(p.includes === null ? [`Limits and inclusions: ${p.name}`] : []),
    ]),
    ...(Object.keys(confirmations) as ConfirmationKey[]).filter((k) => !confirmations[k]).map((k) => `Confirm: ${k}`),
    ...(Object.keys(launchChecks) as (keyof typeof launchChecks)[]).filter((k) => !launchChecks[k]).map((k) => `Launch check: ${k}`),
  ];
}

export function isAiWorkspaceReady(): boolean {
  return openItems().length === 0;
}
