# AI Workspace: what is still open before launch

Updated 24 December 2026. The page is at `/ai-workspace`. Everything that is still undecided is controlled from one
file: `src/data/aiWorkspace.ts`. A yellow `[MARKER]` on the page means a statement is not confirmed yet.

While anything below is open, the page is **noindex** and **left out of the sitemap**. When every item is filled in
and confirmed, the page switches itself to "index, follow" and appears in `sitemap.xml`. Nothing else has to change.
The sign-up screens (`/ai-workspace/signup`, `/signin`, `/forgot-password`) are always `noindex`.

## Done (confirmed 24 December 2026)
- Support hours: 24 hours a day, 7 days a week
- Launch date: shown as "soon"
- Pakistani payment methods: JazzCash, Easypaisa and bank transfer
- Early users: a free trial and paid packages; prices and monthly limits shown as "Announced at launch"
- Joining is free and needs no credit card
- Sign-in with Google and with email; work is private to each account; history and account can be deleted
- Available worldwide (the page names USA, UK, Europe, Australia, Pakistan "and many other countries")
- AI providers stay internal; the app shows our own model names (the page never names the providers)
- Homepage reply line now says "We reply to project enquiries within 24 hours", so it no longer clashes with the 5-minute WhatsApp target

## Still open
Facts:
- Where customer data is stored (region and host). Recommended: US East (North Virginia); Frankfurt if UK and EU buyers are the core. Fill `facts.dataRegion` once chosen. The page says "will be stated here before launch" until then.

Statements:
- "Your content is sent to our AI model providers only to produce your results" (`privacyProviderTerms`). Shows a yellow [CONFIRM] until each provider's terms are checked, including training on user content.

Decisions and checks with no marker (`launchChecks`):
- Product name and the names of our own models shown in the app (`productNameConfirmed`, `modelNamesChosen`)
- Every "At early access" line exists in the product (`featuresBuilt`), plus the account system (`accountSystemBuilt`) and delete history and account (`deleteHistoryAndAccountBuilt`)
- A rota covers 24 hours a day, 7 days a week, and the 5-minute WhatsApp reply is tested (`fiveMinuteReplyStaffedAndTested`)
- Monthly cap on human help per plan, and who pays for the agent time
- WhatsApp number: keep +61 494 113 866 or use a dedicated support line
- Database region chosen (`dataRegionDecided`)
- The payment route really supports JazzCash, Easypaisa and bank transfer in rupees (`payRouteSupportsPkrMethods`)
- Each AI provider's terms checked: rebranding, training, supported countries (`providerTermsChecked`)
- `blockedCountries` filled from the providers' supported-country lists, so sign-up refuses unsupported countries (`unsupportedCountriesBlocked`)
- Privacy policy and terms cover the workspace and its model providers
- Commercial-use terms of each image model
- Re-check the Claude column of the comparison table on the publish date (last checked 23 December 2026)
- Re-check the Fiverr and Upwork comparison on the publish date (last checked 24 December 2026), including the "$500 to $3,000+" cost line and the three price guides linked under the table (`freelancerComparisonRechecked`). The range itself was supplied by the owner; the page words it as a combined total and says single small gigs cost less.
- Confirm how each of the six service areas is delivered (`fullStackDeliveryConfirmed`): what the AI studios do, what the team does on request, whether team work is included in each plan, and how a request is made. The animated window on the homepage and the page shows the AI drafting a brief that goes to the team (sample content in `src/data/aiWorkspaceDemo.ts`), so check that this matches how requests will really work. Two items are not listed on the site's service pages yet: **winning product research** and **off-page and local SEO** as team work. Either add them to the service pages or reword the page.
- Approve the social preview image (`public/images/ai-workspace/og-ai-workspace.png`)

## What the page says about the six service areas
- Tags: "At early access" = an AI studio does it (content, technical and on-page SEO audits, ad and social images). "On request" = the Code & Motions team does the work when asked (coding, Shopify and websites, product research, off-page and local SEO, video and animation, brand graphics).
- The page never says we trained our own base model, never gives a price or a turnaround time, and says "opens soon" and "announced at launch" where those are still open.
- The copy for the six areas lives in `src/data/aiWorkspaceStack.ts`; the sections are `components/ai-workspace/FullStack.tsx` and `FreelancerCompare.tsx`.

## Sign-up screens: how they work today
- `accountsLive` (in `src/data/aiWorkspace.ts`) is **false**. The screens run as an early-access list. Name, country,
  WhatsApp number and email are sent through the site's existing enquiry form (`/api/enquiry`), so they arrive wherever
  the other forms arrive. The password field is shown but locked, and **no password is ever sent or stored**.
- The real account system (Google and email sign-up, email verification, sign-in, password reset) is connected in
  one place: `src/lib/aiWorkspaceAuth.ts`. Until then every call there refuses, even if `accountsLive` is switched on
  by mistake. When it is connected, set `NEXT_PUBLIC_AW_ACCOUNTS_LIVE=1`.
- **Real accounts live in the separate dashboard app** (`code-and-motions-workspace-app`, Better Auth: Google and email).
  To hand the website's sign-up, sign-in and reset pages to it, set `NEXT_PUBLIC_AW_APP_URL` (for example
  `https://app.codeandmotions.com`) in the website's environment and rebuild. The three pages then redirect (307) to the
  app's `/signup`, `/signin` and `/forgot-password`. Leave it empty and nothing changes: the pages stay an early-access list.
  The website and the app are on different addresses, so no password or login cookie ever passes through the website.
- Flags: flag-icons (MIT), 4:3 SVGs in `public/images/flags`. Country names and dialling codes: `src/data/countries.ts`.

## C&M Experts page (version 7.16)
- `/ai-workspace/experts` lists the six AI assistants with their sub-services. Content: `src/data/aiWorkspaceExperts.ts`; the dashboard copy is `src/data/expertsCatalog.ts` in the dashboard project. Keep names, order, main service titles and sub-services in step in both.
- The sub-service lists were supplied by the owner. Ads, social media marketing, campaign management, Shopify ads, automated Shopify stores, product research, 3D modelling and rendering have no service page of their own yet, so those items are text only (no link).
- The page is in the sitemap and the header menu through `src/data/aiWorkspacePages.ts` like the other AI Workspace pages.

## Where the AI Workspace is linked
- Top menu (desktop and phone) with a "New" tag; homepage hero chip and a feature section under the AI services; footer band and the AI Services column; AI Services page banner
- To hide the links everywhere at once, set `showAiWorkspaceLinks` to `false` in `src/data/aiWorkspace.ts`

## Free plan (was the Early Access plan; renamed in website v7.10)
- v7.10: the plan is called **Free** on the website. Card text: Free, Try C&M, $0, For everyone, plus six checklist lines, all in `src/data/earlyAccessPlan.ts`. The notes below describe the earlier versions.
- There is no separate pricing page. The Early Access plan is a card inside `/ai-workspace`: it opens from the "View the plan" button in the plans grid, from the sign-up section and from the FAQ (`src/components/ai-workspace/EarlyAccessPlan.tsx`). The address `/pricing` redirects (307) to `/ai-workspace#plan`, which opens the card. `src/app/pricing/page.tsx` is kept as a tiny redirect on purpose: a ZIP extracted over old files never deletes the old pricing page, and that stale page would break the build.
- Plan numbers live in `src/data/earlyAccessPlan.ts`; keep them in step with the dashboard (`src/lib/plan.ts` in the AI Workspace app).
- (Superseded in v7.9: the owner set real prices, see the pricing section below.)
- Image generation (5 a day) is shown as "Opens soon" until the dashboard connects an image service.

## AI Workspace header (website v7.3)
- On `/ai-workspace` the header swaps its normal links for the page's sections (Why, Features, Compare, How it works, Pricing, FAQ) and the button becomes "Join Early Access". A link click smooth-scrolls to its section, and the link of the section being read is highlighted (`aria-current="location"`). The list is in `src/data/aiWorkspaceNav.ts` (keep it in the page's section order); the logic is in `src/components/Header.tsx`.
- The "Early Access plan" pill beside the breadcrumb was removed.

## Plans section (website v7.4)
- The plans section on `/ai-workspace` (anchor `#pricing`, header link "Pricing") is its own component, `src/components/ai-workspace/Plans.tsx`: one large Early Access plan card (price, audience, buttons, allowances as a short tree, turnaround line, checklist with what is not included) and three quiet "announced at launch" cards for the paid plans. No prices are shown for paid plans.
- The plan text lives in `src/data/earlyAccessPlan.ts`. The pop-up card (`EarlyAccessPlan.tsx`) is still used by the FAQ and the sign-up section.

## Pricing section redesign (website v7.5)
The Pricing section on /ai-workspace now follows the layout of the reference page the owner chose: a short line, a Monthly / Quarterly / Yearly toggle ("Save up to X%" is calculated from the prices), four plan cards side by side (badge, struck-through price, button, allowances, turnaround, checklist with crosses), then "Not sure which plan fits?" and "Need more?".
- **Early Access is the only final plan** (Free). **Starter, Pro and Team now show the owner's real monthly prices** (v7.11: $18, $80, $180) in `src/data/pricing.ts`; the quarterly (15%) and yearly (30%) discounts and the revision counts (2/3/5) are assumptions, and nothing can be bought. The page says so under the cards. Replace the numbers in that one file when the plans are decided; the dashboard keeps a copy in `src/lib/pricing.ts` of the AI Workspace app, keep the two in step.
- The paid cards' buttons say "Try C&M" and go to the sign-up page (no payment exists).
- v7.9: Compare.tsx, FreelancerCompare.tsx, FullStack.tsx, the FAQ and the plan card now quote the real prices as provisional. Remove "provisional" wording when payments open.

## Pricing cards made compact (website v7.6)
Layout only; no prices, limits or wording of the plans changed.
- The four cards are about half as tall as before (about 520px instead of about 1,060px), so the toggle and all four plans fit on one screen on a normal desktop window. They sit four across from 1024px wide, two across below that, one on a phone.
- The cards share their rows (a CSS subgrid), so name, price, button, limits and checklist line up across all four. The "popular" card is no longer raised, to keep the row even.
- The six studios (Raw video to Shorts & Reels, Website audit, Ad creative, Code generation, Home page design, Product research) are the same on every plan, so they are listed once in a strip under the cards instead of four times inside them. The "See every Early Access limit" link moved into that strip. The number of each studio per 10 days stays on each card.
- Files: `src/components/ai-workspace/PricingGrid.tsx`, spacing in `Plans.tsx`.

## The six section pages (added in version 7.14)
`/ai-workspace/why-code-and-motions`, `/features`, `/compare`, `/how-it-works`, `/pricing` and `/faq` are indexable and in the sitemap
from the start. They do **not** follow the rule above: their own switch is `aiWorkspaceSubpagesIndexable` in
`src/data/aiWorkspacePages.ts`. Their text uses only statements that are already confirmed (no yellow markers). If a statement on the
main page changes (plan numbers, support hours, launch date), check the matching line on these pages too; the plan prices, the
discounts and the C&M Team task counts are read from `src/data/pricing.ts` and the support hours, launch date and Pakistan payment
methods from `src/data/aiWorkspace.ts`, so they change by themselves.

## Plans show no features (added in version 7.15)
- A plan card shows only the plan name, the price, the billing line and one button. No plan, and not Free, lists features, tasks, limits or deliverables anywhere on the website. Do not add them back to `src/data/pricing.ts`, `src/data/earlyAccessPlan.ts` or `src/data/aiWorkspace.ts`.
- Prices stay Starter $18, Pro $80, Team $180 a month (provisional until payments open).
- The Free plan pop-up and its links are retired; `/pricing` redirects to `/ai-workspace#pricing`.
- The tags "At early access" and "On request" are not printed. Earlier notes in this file that describe them, the pop-up, the plan checklists or the strip of six studios under the cards are history.

