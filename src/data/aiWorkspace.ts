/**
 * AI Workspace page (/ai-workspace): the facts that only the business can supply.
 *
 * Nothing on the page is invented. Every value below that is still `null` or
 * `false` shows up on the page as a yellow marker, so it is easy to spot in a
 * review. Fill a value in (or flip a flag to `true`) and the marker turns into
 * normal text.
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
  lastUpdated: { iso: "2026-12-23", display: "23 December 2026" },
  /** Date Claude's public plan and feature pages were last checked for the comparison table. */
  comparisonCheckedOn: "23 December 2026",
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
  /** Hours and time zones when the 5-minute WhatsApp reply applies, e.g. "Monday to Saturday, 9 AM to 5 PM Pakistan time". */
  supportHours: null as string | null,
  /** When early access opens, e.g. "15 January 2027". */
  launchDate: null as string | null,
  /** Which local payment methods are accepted in Pakistan, e.g. "bank transfer, Easypaisa and JazzCash". */
  pkrPaymentMethods: null as string | null,
  /** The offer for early users: "free trial", "free tier", "founding-member price" and so on. */
  trialOffer: null as string | null,
  /** Where customer data is stored (region and host). */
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

/** Pricing plans. Every `price` and `includes` is open until the numbers are decided. */
export const plans: {
  id: string;
  name: string;
  forWho: string;
  includes: string | null;
  price: string | null;
}[] = [
  { id: "early", name: "Early access", forWho: "Founding users", includes: null, price: null },
  { id: "starter", name: "Starter", forWho: "One business", includes: null, price: null },
  { id: "pro", name: "Pro", forWho: "Growing businesses and freelancers", includes: null, price: null },
  { id: "team", name: "Team", forWho: "Agencies and teams", includes: null, price: null },
];

/** Statements on the page that are written but not yet confirmed as true. `true` once confirmed. */
export const confirmations = {
  waitlistNoCard: false, // "No credit card needed to join the waitlist"
  waitlistFree: false, // "Joining the waitlist is free"
  privacyGoogleSignIn: false, // "You sign in with Google; we do not store your Google password"
  privacyPrivateAccount: false, // "Your drafts, audits and images are private to your account"
  privacyDeleteData: false, // "You can delete your history and your account at any time"
  privacyProviderTerms: false, // "Your content goes to AI providers only to produce your results" (check each provider's terms, incl. training)
  countriesNoLimits: false, // "Available online in the USA, UK, Europe, Australia and Pakistan" (no legal or payment limits)
};

export type ConfirmationKey = keyof typeof confirmations;

/** Decisions that do not appear as a marker on the page but must be made before it goes live. */
export const launchChecks = {
  productNameConfirmed: false, // "Code & Motions AI Workspace" is a working name
  featuresBuilt: false, // every "At early access" line exists in the product
  fiveMinuteReplyStaffedAndTested: false, // someone answers within 5 minutes during the support hours
  humanHelpCapPerPlanDecided: false, // monthly cap on human help per plan, and who pays for the agent time
  whatsappNumberDecided: false, // keep +61 494 113 866 or use a dedicated support line
  homepageResponseTimeReconciled: false, // homepage says "We reply within 24 hours"; make the two lines consistent
  privacyPolicyCoversWorkspace: false, // privacy policy and terms cover the workspace and its model providers
  imageRightsChecked: false, // commercial-use terms of each image model
  claudeColumnRechecked: false, // comparison table re-checked on the publish date
  ogImageApproved: false, // social preview image approved
};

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
