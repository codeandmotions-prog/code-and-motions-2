# Code & Motions — Homepage

A from-scratch homepage for the Code & Motions digital agency, built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.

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
