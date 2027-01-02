# Code & Motions — Homepage

A from-scratch homepage for the Code & Motions digital agency, built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.

## Version 7.17 (content updates)

**Prices and billing discounts are unchanged** (Free $0, Starter $18, Pro $80, Team $180; quarterly 15% off, yearly 30% off).

- **Why C&M > Built by:** "Code & Motions, an AI agency with a team in Australia (Sydney), USA, and Pakistan (Sargodha)". The same sentence is updated in the other two places it appears on that page (the "An agency stands behind the AI" reason and the "Who is behind" quick answer). The AI Workspace home page (`Hero.tsx`, `Trust.tsx`) still says "Sydney and Sargodha".
- **AI Workspace block above the footer (every page):** new description in `src/components/Footer.tsx` covering the whole offering.
- **Bottom band on the AI Workspace pages:** `CtaBand` (in `src/components/ai-workspace/pages/blocks.tsx`) now has one heading and one text, used by every page (the per-page titles on Experts, FAQ and Pricing are removed).
- **Features page:** fuller descriptions of Content Studio, SEO Audit & Fix Pack and Image & Ad Creative in the hero "At a glance" box and the "Every feature" table.
- **Pricing:** the plan descriptions are back. Plan cards list each plan's description (`lead` and `bullets` in `src/data/pricing.ts`, the Free checklist in `src/data/earlyAccessPlan.ts`), with the usage footnote and the "All AI services on every plan" strip under the cards; the Pricing page has its "four plans side by side" table and "Which plan fits" section again. The plan cards are one component, so the AI Workspace home page shows the same cards. "Website & Shopify" reads "Shopify & Website Development" there. The "See everything in the Free plan" pop-up and the link to the removed usage-limits section are not brought back (the Free card lists it all).
- **Checked by `tsc` only.** No test was run.

## Version 7.16 (C&M Experts page, Shopify & Website Development)

**Prices are unchanged.** No plan text was touched.

- **New page: `/ai-workspace/experts`** ("C&M Experts: AI Plus Human Specialists"), the seventh AI Workspace page. One section for each AI assistant: the full name with animated motion lines beside it, the main service title, grouped sub-services (linked to the existing service pages where one exists), what the AI expert does and what the human experts do, plus a short FAQ, links to the other AI Workspace pages and the sign-up and WhatsApp buttons. Page file: `src/app/ai-workspace/experts/page.tsx`. Its structured data lists the services (no Person data: the experts are AI assistants).
- **Content file:** `src/data/aiWorkspaceExperts.ts`. The dashboard has the same content in `src/data/expertsCatalog.ts`: keep the names, the order, the main service titles and the sub-services in step. The number of experts is never written in the text, so one can be added without editing sentences.
- **Motion lines:** `.ex-lines` at the end of `src/app/globals.css` (switched off for people who ask for less motion).
- **Page list:** the page is in `src/data/aiWorkspacePages.ts` (key `experts`), so the header menu, the sitemap and the "Explore more" block pick it up by themselves. `public/llms.txt` lists it too.
- **Renamed: "Shopify & Website Development"** (was "Website & Shopify") in the FAQ service areas, the home page AI Workspace block, the features page (team-work table and facts), the stack data, the demo data and the sign-up screen text.
- **Checked by `tsc` only.** No test, screenshot or dev server was run. The page's text, meta title (38 characters) and meta description (156 characters) are written to the page-list limits.

## Version 7.15 (plans show no features, limits or deliverables)

**Prices are unchanged:** Free $0, Starter $18, Pro $80, Team $180 a month; quarterly 15% off and yearly 30% off. Paid prices stay provisional and nothing can be bought.

- **Plan cards** (`PricingGrid.tsx`, data in `src/data/pricing.ts` and `src/data/earlyAccessPlan.ts`) show only the plan name, the price, the billing line and one "Try C&M" button. The Free card reads Free, $0, "No credit card needed.". The feature lists, "Everything in ... plus:", the Free checklist and summary, the usage footnote, the "All AI services on every plan" strip and the badges "Most popular" and "Best value" are gone.
- **The Free plan pop-up is retired.** `EarlyAccessPlan.tsx` is now an empty file kept on purpose (an overlay deploy never deletes old files, and the old file would break the build). `/pricing` now redirects to `/ai-workspace#pricing`.
- **Sign-up box:** one line, "Free to join. No credit card needed."
- **Main page:** the FAQ lost the entries on the Free plan's contents, the 6-hour and 10-day resets, the usage limit, the 2-hour video delivery and the Free audit; "How much does it cost?" keeps the prices. The tags "At early access" and "On request" no longer print anywhere (`Status` in `ai-workspace/ui.tsx` prints only "Coming next"). Everything else on the main page is unchanged.
- **Six pages:** Features (no status column, no usage, task or Free-plan rows, no roadmap rows), Pricing (prices and billing only, no "which plan fits"), Compare, How It Works (no usage-limits section), Why and FAQs (no limits or task questions; a "Pricing" group instead).
- **Search text:** page descriptions, blurbs, the Free offer description in the structured data and `public/llms.txt` no longer mention limits or tasks.
- **`src/data/aiWorkspace.ts`:** the internal plan list keeps only a name and a price.
- No dashboard, database or setting change. Version 31 of the dashboard matches it.

## Version 7.14 (six AI Workspace section pages)

The AI Workspace header menu now opens six pages of its own instead of scrolling the main page: **Why C&M** (`/ai-workspace/why-code-and-motions`), **Features** (`/ai-workspace/features`), **Compare** (`/ai-workspace/compare`), **How It Works** (`/ai-workspace/how-it-works`), **Pricing** (`/ai-workspace/pricing`) and **FAQs** (`/ai-workspace/faq`). The main `/ai-workspace` page and all of its sections are unchanged; only the shared header (`src/components/Header.tsx`, `src/data/aiWorkspaceNav.ts`) changed, so its six links go to the new pages (on the main page the "Join Early Access" button still scrolls to its sign-up section; on the six pages it opens `/ai-workspace/signup`).

- **One place for the list:** `src/data/aiWorkspacePages.ts` holds each page's address, title, description, social text and sitemap settings. The header, the page metadata and the sitemap all read it.
- **SEO on every page:** its own canonical address (the root layout's default canonical is the homepage, so each page sets its own), a 43-character-or-shorter title, a 120 to 160 character description, Open Graph and Twitter cards, one H1, question-style and keyword-led H2s with a direct answer under each, a visible "last updated" date, breadcrumbs, jump links, links to the other five pages and to the matching service pages, and one JSON-LD graph (`src/lib/aiWorkspacePageSeo.ts`): WebPage (FAQPage on `/faq`), BreadcrumbList, the product (same `@id` as the main page), plus an ItemList (Features, Compare), HowTo (How It Works) and Offers (Pricing). Every question and step in the data is also visible on the page.
- **Each page owns one topic** (so they do not compete with each other or with `/ai-workspace`): Why = reasons and who it suits; Features = what each studio takes in and gives back; Compare = "vs" searches, job by job; How It Works = the steps, the hand-off and the usage windows; Pricing = plans and what paying ahead saves (prices and discounts are read from `src/data/pricing.ts`, nothing is typed twice); FAQs = short answers the other pages do not give.
- **Indexing switch:** the six pages are indexable and in `sitemap.xml`. They follow their own switch, `aiWorkspaceSubpagesIndexable` in `src/data/aiWorkspacePages.ts` (set it to `false` for "noindex, nofollow" and no sitemap entries; then also delete the six AI Workspace lines in `public/llms.txt`). The main `/ai-workspace` page keeps its own rule (`isAiWorkspaceReady`) and is not affected.
- **`public/llms.txt`** (new): a plain summary of the site and links to the six pages and the main services, for AI assistants.
- The FAQ and HowTo structured data do not produce Google rich results any more; they are there for AI and answer engines. No statement on these pages depends on an open launch item (no yellow markers appear), and nothing promises rankings, a price for team work, or a turnaround time. `/pricing` still redirects to `/ai-workspace#plan`, as before.
- No setting, database or dashboard change. The dashboard needs no update.

## Version 7.13 (no service count in customer-facing text)

The number of services is no longer written in the text customers read, so a new service can be added without editing sentences. "All six AI services" is now "All AI services" (plan cards, Free popup, Pricing grid, FAQ, sign-up text, comparison and sign-in pages), and "Six Services, One Team" on `/services` is "Our Services, One Team". The service names and titles themselves are unchanged. Code comments and this file's older sections still mention six: they are notes, not customer text. Nothing else changed.

## Version 7.12 (6-hour session, discounts, Free popup, Try C&M buttons)

The AI usage session is now **6 hours** everywhere on the site (plan cards, Free popup, FAQ, sign-up text, launch checklist); the rolling 10-day allowance is unchanged. **Discounts:** quarterly is **15% off** and yearly is **30% off** paying monthly (`discountOff` in `src/data/pricing.ts`; the prices are worked out from it to the cent, so Starter shows $15.30 a month quarterly and $12.60 yearly, and "Save up to 15%" and "Save up to 30%" show on the toggle). **Free plan popup** redesigned: two clean columns, one large "Try C&M" button (to sign-up) with the WhatsApp link as a quiet second choice. **Paid plan cards** now say "Try C&M" and go to the sign-up page (they used to say "Join the waitlist"); paid prices are still provisional and nothing can be bought yet. The dashboard keeps the same cards in `src/lib/pricing.ts` (AI Workspace app, version 28).

## Version 7.11 (plan descriptions and prices)

The four plan cards on `/ai-workspace` (and the Free plan card that opens from `/pricing`) now use the owner's exact plan descriptions: Free $0, Starter $18, Pro $80 and Team $180 a month. Starter, Pro and Team show "Everything in Free, plus:" (and so on) with their own lists (`src/data/pricing.ts`); the Free lines are in `src/data/earlyAccessPlan.ts`. The usage lines end with an asterisk, explained by one line under the cards (`usageFootnote`). The six services are listed once under the cards. The FAQ and the launch checklist list the new prices. The quarterly and yearly discounts were changed in version 7.12. Paid plans are still provisional and cannot be bought yet. The dashboard keeps the same four cards in `src/lib/pricing.ts` (AI Workspace app, version 27).

## Version 7.10 (the Free plan)

The plan that was called "Early Access" is now the **Free plan** everywhere on the website: the plan card that opens from `/pricing` (which redirects to `/ai-workspace#plan`), the Free card in the four-card Pricing grid, the Pricing section text, the FAQ, the comparison tables and the sign-up section. The card reads **Free, Try C&M, $0, For everyone** and shows the six-line checklist (limited AI usage every 6 hours and every 10 days; up to 3 minutes of raw footage into shorts; web search, files and code; upload and analysis of PDFs, documents, spreadsheets and images; tasks with the C&M Team when AI usage is limited; all six services). The wording lives in one place, `src/data/earlyAccessPlan.ts` (the file keeps its old name so every import stays valid). The old "15 AI replies every 24 hours" and "5 AI images a day" lines are gone. "Early access" as the name of the launch stage (the waitlist buttons and badges) is unchanged, and so are the Starter, Pro and Team cards. No setting or database change.

## Version 7.9 (AI Workspace plan prices and copy)

The four plan cards on `/ai-workspace` now show the prices set on 30 December 2026: Early Access free, Starter $18, Pro $52 and Team $120 a month (the page opens on monthly billing; quarterly about 15% off and yearly about 33% off are assumptions in `src/data/pricing.ts`: change them there). Early Access gains one video revision (Starter 2, Pro 3, Team 5), and "AI images a day" is no longer marked "Opens soon" (the dashboard draws pictures since its version 19). The FAQ, the comparison tables and `src/data/earlyAccessPlan.ts` were updated to match. Prices are still described as provisional: nothing can be bought until payments open. `src/data/pricing.ts` is a copy of the dashboard's `src/lib/pricing.ts`: keep the two in step.

## Version 7.8 (visitor counter for the admin)

A small first-party visitor counter (`src/components/shared/SiteTracker.tsx`, `src/app/api/t/route.ts`, `src/lib/visitors/`) reports visits to the AI Workspace admin (Visitors). It reuses the contact form's `DASHBOARD_INBOX_URL` and `DASHBOARD_INBOX_SECRET`, so no new setting is needed; `VISITOR_TRACKING=off` switches it off. It respects "Do Not Track" and "Global Privacy Control" and ignores crawlers. The privacy policy has a short paragraph about it (please have it reviewed before relying on it). Details: `ENQUIRY_SETUP.md`. Google Analytics is unchanged. Needs the dashboard version 18 (migration 0010) to receive the reports.

## Version 7.7 (contact form to the admin inbox)

The homepage and Contact page forms can now send each enquiry straight to the AI Workspace admin's Messages inbox (signed, server to server). Nothing changes on the page itself. Turn it on with `DASHBOARD_INBOX_URL` and `DASHBOARD_INBOX_SECRET` on the host; see `ENQUIRY_SETUP.md`. The older delivery options (email through Resend, a webhook) keep working and can be used together with it.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — start the local dev server
- `npm run build` — production build (also runs the TypeScript check)
- `npm run start` — serve the production build
- `npm run lint` — ESLint

## Project structure

```
src/
  app/
    layout.tsx        Root layout: fonts, SEO metadata
    page.tsx           Homepage composition
    sitemap.ts          Sitemap route
    globals.css         Design tokens (color, font) + base styles
  components/
    Header.tsx           Sticky nav, mobile hamburger menu
    Hero.tsx              Hero section
    MotionStreaks.tsx     Brand signature graphic (reused sparingly)
    ServicesCarousel.tsx  Draggable/scrollable services carousel
    ServiceCard.tsx        Single service card
    CTA.tsx                 Closing "Start a Project" section
    Footer.tsx               Footer
    SocialIcon.tsx            Small in-house social icons
  data/
    services.ts               Service content — edit here to add/change services
  fonts/
    index.ts                   next/font/local setup for Manrope
    manrope/*.ttf                The Manrope font files
public/
  images/
    logo-header-v2.png      Logo mark + wordmark (no tagline), used in the header
    logo-full-v2.png          Full logo lockup with the "AI AGENCY" tagline, used in the footer/OG image
  robots.txt
```

## Notes

- Only the homepage is built. Other nav links (`/about`, `/blog`, `/softwares`, `/contact`) are wired up but the pages don't exist yet — build them next and the header/footer links will resolve automatically.
- The "Get Started" and "Start a Project" buttons currently scroll to the `#start-a-project` section on this page. Once a real contact page or form exists, point them at `/contact`.
- No backend, database or auth — frontend only, as scoped.
- The logo files were rebuilt from the designer's new logo (gradient CM mark with sparkle). The designer's PNG is made for dark backgrounds (white lettering), so the lettering is recoloured to the site ink colour for light pages; the mark's colours and shapes are untouched. The old file names logo-header.png / logo-full.png are kept as copies of the new logo so previously cached links and social previews don't break; the site itself uses the -v2 files (new names also force browsers/CDNs to drop the old cached logo). Canvas sizes are unchanged: logo-header-v2.png 1262x610, logo-full-v2.png 1262x696, icon.png 192x192, apple-icon.png 180x180, favicon.ico 16/32/48.
