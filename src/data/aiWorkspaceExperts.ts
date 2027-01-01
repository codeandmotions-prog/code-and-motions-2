/**
 * The C&M Experts page (/ai-workspace/experts), version 7.16.
 *
 * The six experts are the six AI assistants of the AI Workspace dashboard (src/data/agents.ts in the dashboard project). The names,
 * the order and the main service titles must stay the same in both projects. Every expert is an AI assistant, backed by the human
 * professionals of Code & Motions, and the page says so. There is no photo, biography or credential for any of them.
 *
 * `groups` is the list of sub-services each expert manages. An item with an `href` links to a page that already exists on this site.
 * `ai` says what the AI expert does inside the workspace; `human` says what the human experts do. Nothing here promises a price,
 * a turnaround time, a ranking or a result, and nothing here is tied to a plan.
 *
 * The number of experts is never written as a word or a digit in the text customers read, so an expert can be added without editing sentences.
 */

export type ExpertItem = { label: string; href?: string };
export type ExpertGroup = { title: string; items: ExpertItem[] };

export type Expert = {
  /** The jump-link address on the page. */
  id: string;
  num: string;
  name: string;
  firstName: string;
  /** The main service title. */
  service: string;
  /** A dark enough colour for text on white, and the two colours of the motion lines and dots. */
  ink: string;
  c1: string;
  c2: string;
  summary: string;
  groups: ExpertGroup[];
  ai: string[];
  human: string[];
  /** Pages on this site about the same work. */
  learn: { label: string; href: string }[];
};

export const experts: Expert[] = [
  {
    id: "alex-morgan",
    num: "01",
    name: "Alex Morgan",
    firstName: "Alex",
    service: "Ads & Creative",
    ink: "#a21fc4",
    c1: "#DA55FC",
    c2: "#493DF5",
    summary:
      "Turns your product, audience and goal into ads and social content people stop for. The AI expert plans and creates, and our human experts run the campaigns.",
    groups: [
      { title: "Paid ads", items: [{ label: "Facebook & Instagram Ads" }, { label: "Google Ads" }, { label: "Campaign Management" }] },
      { title: "Creative and content", items: [{ label: "Ad Creatives", href: "/ai-workspace/features#studios" }, { label: "Content Strategy" }] },
      { title: "Social", items: [{ label: "Social Media Marketing" }] },
    ],
    ai: [
      "Writes ad copy, headlines and calls to action",
      "Creates concepts and ad images in your brand colors",
      "Finds audiences and angles, and reviews your existing ads",
      "Plans social posts, content themes and campaign ideas",
    ],
    human: [
      "Set up and manage Facebook, Instagram and Google campaigns",
      "Run your social media marketing",
      "Produce finished ad creatives for your approval",
      "Report on what worked and what to change next",
    ],
    learn: [
      { label: "Graphic design services", href: "/services/graphic-design" },
      { label: "AI Workspace studios", href: "/ai-workspace/features#studios" },
    ],
  },
  {
    id: "daniel-carter",
    num: "02",
    name: "Daniel Carter",
    firstName: "Daniel",
    service: "SEO",
    ink: "#493df5",
    c1: "#493DF5",
    c2: "#256FFD",
    summary:
      "Finds what you should rank for, what holds your site back and how to earn authority. No ranking promises, just clear work in the right order.",
    groups: [
      { title: "Research and audits", items: [{ label: "Keyword Research" }, { label: "SEO Audits", href: "/ai-workspace/features#seo-audit-fix-pack" }, { label: "Technical SEO" }] },
      { title: "On your site", items: [{ label: "On-Page SEO" }, { label: "Content SEO" }] },
      { title: "Authority and local", items: [{ label: "Off-Page SEO" }, { label: "Local SEO" }] },
    ],
    ai: [
      "Researches keywords and compares you with competitors",
      "Audits a page and returns ranked fixes with ready-to-paste text",
      "Rewrites titles, descriptions and headings",
      "Writes and optimizes SEO content",
    ],
    human: [
      "Implement technical fixes on your site",
      "Build links and citations for off-page SEO",
      "Set up and manage Local SEO and Google Business Profile",
      "Review results and plan the next round",
    ],
    learn: [{ label: "SEO services", href: "/services/seo" }],
  },
  {
    id: "ryan-parker",
    num: "03",
    name: "Ryan Parker",
    firstName: "Ryan",
    service: "Video & Animations",
    ink: "#0b6bb5",
    c1: "#256FFD",
    c2: "#00CEFD",
    summary:
      "Plans the story, the script and the edit. The AI expert prepares everything, and our human video team animates, models and edits.",
    groups: [
      {
        title: "Animation",
        items: [
          { label: "Whiteboard Animation", href: "/services/video-animation/whiteboard-animation-services" },
          { label: "2D/3D Animation", href: "/services/video-animation/3d-animation-services" },
          { label: "Explainer Videos", href: "/services/video-animation/explainer-videos" },
        ],
      },
      {
        title: "Motion and 3D",
        items: [{ label: "Motion Graphics", href: "/services/video-animation/motion-graphics" }, { label: "3D Modelling" }, { label: "Rendering" }],
      },
      { title: "Editing", items: [{ label: "Video Editing" }] },
    ],
    ai: [
      "Writes hooks, scripts and voice-over text",
      "Plans storyboards and animation scenes",
      "Prepares edit briefs and checks your footage link",
      "Reviews reference videos",
    ],
    human: [
      "Animate whiteboard, 2D and 3D videos",
      "Model and render 3D scenes and products",
      "Edit your footage into finished videos and Reels",
      "Create motion graphics and explainer videos",
    ],
    learn: [
      { label: "Video and animation services", href: "/services/video-animation" },
      { label: "2D animated explainer videos", href: "/services/video-animation/2d-animated-explainer-videos" },
    ],
  },
  {
    id: "ethan-brooks",
    num: "04",
    name: "Ethan Brooks",
    firstName: "Ethan",
    service: "Coding",
    ink: "#1547e0",
    c1: "#0B1C4D",
    c2: "#1547E0",
    summary: "Clean, secure code from idea to handover. The AI expert writes, explains and reviews, and our developers build and ship.",
    groups: [
      { title: "Build", items: [{ label: "Custom Development" }, { label: "Web Applications" }, { label: "Frontend & Backend Development" }] },
      { title: "Connect and fix", items: [{ label: "API Integration" }, { label: "Bug Fixing" }] },
    ],
    ai: [
      "Writes and explains code, scripts and automations",
      "Finds and fixes bugs",
      "Reviews code for security, speed and readability",
      "Checks packages and syntax as it goes",
    ],
    human: [
      "Build custom software and web applications",
      "Develop the frontend and the backend",
      "Integrate the APIs and tools you already use",
      "Fix production issues and hand over clean code",
    ],
    learn: [{ label: "Software development services", href: "/services/software-development" }],
  },
  {
    id: "khan",
    num: "05",
    name: "Khan",
    firstName: "Khan",
    service: "Shopify & Website Development",
    ink: "#0a7a8f",
    c1: "#1547E0",
    c2: "#00CEFD",
    summary: "Stores and websites that look right and sell. The AI expert audits and plans, and our Shopify and web developers build.",
    groups: [
      {
        title: "Shopify",
        items: [
          { label: "Shopify Store Development", href: "/services/shopify-development/shopify-store-development" },
          { label: "Automated Shopify Stores" },
          { label: "Dropshipping Stores", href: "/services/shopify-development/dropshipping-store-development" },
          { label: "Product Research" },
          { label: "Shopify Ads" },
        ],
      },
      {
        title: "Websites",
        items: [
          { label: "Custom Websites", href: "/services/website-development/custom-websites" },
          { label: "WordPress Websites", href: "/services/website-development/wordpress-websites" },
          { label: "WooCommerce", href: "/services/website-development/woocommerce-websites" },
          { label: "Elementor Development", href: "/services/website-development/elementor-websites" },
        ],
      },
    ],
    ai: [
      "Audits your site or store and lists the fixes",
      "Plans home page, product and collection pages",
      "Fixes theme, Liquid and CSS issues",
      "Checks speed, mobile and conversion details",
    ],
    human: [
      "Build and launch Shopify stores, including dropshipping stores",
      "Develop custom, WordPress, WooCommerce and Elementor websites",
      "Set up and run Shopify ads",
      "Hand over a store you can manage yourself",
    ],
    learn: [
      { label: "Shopify development services", href: "/services/shopify-development" },
      { label: "Website development services", href: "/services/website-development" },
    ],
  },
  {
    id: "ryan-mitchell",
    num: "06",
    name: "Ryan Mitchell",
    firstName: "Ryan",
    service: "Product Research",
    ink: "#8731fa",
    c1: "#8731FA",
    c2: "#DA55FC",
    summary: "Checks demand, competition and margins before you spend money. The AI expert finds and tests ideas, and our researchers go deeper.",
    groups: [
      { title: "Find", items: [{ label: "Winning Product Research" }, { label: "Market Research" }] },
      { title: "Analyze", items: [{ label: "Competitor Analysis" }, { label: "E-commerce Product Analysis" }] },
    ],
    ai: [
      "Finds product ideas for Amazon and Shopify",
      "Validates one product: demand signs, competition and risks",
      "Checks pricing, margins and break-even",
      "Compares competitor stores",
    ],
    human: [
      "Run deeper market and competitor research for your niche",
      "Write product analysis reports for your store",
      "Help you decide which products to test first",
      "Hand the findings to the store and ads experts",
    ],
    learn: [
      { label: "Shopify development services", href: "/services/shopify-development" },
      { label: "Work done by our team", href: "/ai-workspace/features#team-work" },
    ],
  },
];
