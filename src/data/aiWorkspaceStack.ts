import type { LucideIcon } from "lucide-react";
import { Code2, Megaphone, PackageSearch, SearchCheck, Store, Clapperboard } from "lucide-react";

/**
 * The six service areas shown on /ai-workspace (the "full service stack").
 *
 * Each line says what the workspace or the Code & Motions team does for the customer, asked for inside the workspace or on WhatsApp.
 * The "status" value is kept for the data, but no tag is printed for it (see components/ai-workspace/ui.tsx).
 * Nothing here promises a price, a turnaround time or a result. Those are announced at launch (see launchChecks.fullStackDeliveryConfirmed).
 */

export type StackStatus = "now" | "request";

export type StackLine = { text: string; status: StackStatus };

export type StackService = {
  id: string;
  /** Keyword-led heading for the card. */
  title: string;
  Icon: LucideIcon;
  gradient: string;
  /** One sentence under the heading. */
  summary: string;
  /** What the work includes. These match the services listed on the site's service pages. */
  includes: string[];
  /** Short name used in the service-by-service comparison table. */
  tableName: string;
  /** What hiring this on Fiverr or Upwork typically looks like (a general description, not a quote). */
  marketplace: string;
  /** What the same job looks like in the workspace, with the status of each part. */
  workspace: StackLine[];
  /** A real page on this site for the same service area. */
  href: string;
  linkLabel: string;
};

export const stackServices: StackService[] = [
  {
    id: "coding",
    title: "Coding and software development",
    Icon: Code2,
    gradient: "linear-gradient(135deg,#0B1C4D,#1547E0)",
    summary: "Web apps, internal tools and automations, built in modern programming languages by our software team.",
    includes: ["Custom software and SaaS", "Web applications", "API development and integrations", "Automation and internal tools"],
    tableName: "Coding and software development",
    marketplace: "Find and vet a developer, write the brief, manage the work, then manage the handover.",
    workspace: [{ text: "Describe it once. Our software team builds web apps, automations and internal tools.", status: "request" }],
    href: "/services/software-development",
    linkLabel: "Software development services",
  },
  {
    id: "shopify",
    title: "Shopify & Website Development",
    Icon: Store,
    gradient: "linear-gradient(135deg,#1547E0,#00CEFD)",
    summary: "A complete store setup with layouts and product pages, or a business website that is ready to sell.",
    includes: ["Shopify store setup and theme customization", "Dropshipping stores", "Custom, WordPress, WooCommerce and Elementor websites", "Layouts, landing pages and product pages", "WooCommerce to Shopify migration"],
    tableName: "Shopify & Website Development",
    marketplace: "A separate Shopify or web freelancer for the store setup, the layout and each product page.",
    workspace: [{ text: "One request for store setup, layouts and product pages, built by our Shopify and web team.", status: "request" }],
    href: "/services/shopify-development",
    linkLabel: "Shopify development services",
  },
  {
    id: "product-research",
    title: "Winning product research",
    Icon: PackageSearch,
    gradient: "linear-gradient(135deg,#8731FA,#DA55FC)",
    summary: "Market angles and store-ready offers, so you start with a product idea that has been looked at and not guessed at.",
    includes: ["Product and niche ideas worth testing", "Market and audience angles", "A store-ready offer and product page angle"],
    tableName: "Winning product research",
    marketplace: "A research freelancer or a separate tool subscription, and you work out what the results mean.",
    workspace: [{ text: "Market angles and store-ready offers from our team, next to your store work.", status: "request" }],
    href: "/services/shopify-development",
    linkLabel: "Shopify development services",
  },
  {
    id: "seo",
    title: "Complete SEO suite: technical, on-page, off-page and local",
    Icon: SearchCheck,
    gradient: "linear-gradient(135deg,#493DF5,#256FFD)",
    summary: "Audits and fixes for every kind of SEO. The workspace audits your pages itself, and our SEO team handles the rest.",
    includes: ["Technical SEO audit and fixes", "On-page SEO: titles, headings, structured data", "Off-page SEO", "Local SEO"],
    tableName: "Technical, on-page, off-page and local SEO",
    marketplace: "Often a different specialist for each kind of SEO, and a new brief every time.",
    workspace: [
      { text: "Technical and on-page audits with a ranked fix list and a Fix Pack.", status: "now" },
      { text: "Off-page and local SEO by our SEO team.", status: "request" },
    ],
    href: "/services/seo",
    linkLabel: "SEO services",
  },
  {
    id: "video",
    title: "Video and animation",
    Icon: Clapperboard,
    gradient: "linear-gradient(135deg,#256FFD,#00CEFD)",
    summary: "Explainer videos, 3D and product animation, whiteboard animation, and promo and corporate video.",
    includes: ["Explainer videos", "3D and product animation", "Whiteboard animation", "Promo and corporate video"],
    tableName: "Video and animation",
    marketplace: "A separate animator for each format: explainer, 3D or product animation, whiteboard, promo or corporate video.",
    workspace: [{ text: "Explainers, 3D and product animation, whiteboard, promo and corporate video, made by our video team.", status: "request" }],
    href: "/services/video-animation",
    linkLabel: "Video and animation services",
  },
  {
    id: "marketing",
    title: "Digital marketing and visuals",
    Icon: Megaphone,
    gradient: "linear-gradient(135deg,#DA55FC,#493DF5)",
    summary: "Content, ad creatives, social media assets and brand graphics, all in your own brand voice and colors.",
    includes: ["Content creation", "Ad creatives", "Social media assets", "Brand graphics"],
    tableName: "Digital marketing and visuals",
    marketplace: "A copywriter, a designer and a social media manager, each needing their own briefing.",
    workspace: [
      { text: "Content, ad creatives and social media assets from the studios.", status: "now" },
      { text: "Brand graphics and identity by our design team.", status: "request" },
    ],
    href: "/services/graphic-design",
    linkLabel: "Graphic design services",
  },
];

/** Used by the page metadata and structured data. */
export const stackNames = stackServices.map((s) => s.title);
