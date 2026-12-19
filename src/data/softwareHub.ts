import type { ServiceFAQ } from "@/data/serviceDetails";
import { contactInfo } from "@/data/contactInfo";

/**
 * Copy for the /software hub page. Every statement here is either already
 * published elsewhere on the site (product page, service pages, contact info)
 * or is a plain description of what the page links to. Do not add trial,
 * pricing, review, customer-count or "AI-powered" claims until they are true:
 * add them to the product record in softwareProducts.ts, and the hub will show
 * them from there.
 */

export const hubHeading = "Software and AI Solutions That Automate Real Business Work";

export const hubIntro =
  "Code & Motions builds software that takes repetitive work off your team. Choose a ready-made product, starting with LabNova for laboratories, or work with us on AI agents, workflow automation and custom software. We work with businesses and teams in any country.";

export const hubProductsIntro =
  "Code & Motions publishes ready-made software, each product built for one job and one kind of user. Our first product is LabNova, laboratory management software for Windows. New products are added to this page when they are ready.";

export type HubServiceLink = {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export const hubServiceLinks: HubServiceLink[] = [
  {
    title: "Custom software development",
    description:
      "Software designed around your workflow: internal systems that replace spreadsheets, integrations between the tools you already use, and planning and analytics software.",
    primary: {
      label: "Custom software development services",
      href: "/services/software-development",
    },
  },
  {
    title: "AI agents and workflow automation",
    description:
      "Custom AI agents for support, operations and sales, plus automation that connects the steps of a process, scoped to the work your team actually does.",
    primary: {
      label: "AI agent development",
      href: "/services/ai-development/ai-agent-development",
    },
    secondary: {
      label: "AI workflow automation",
      href: "/services/ai-development/ai-workflow-automation",
    },
  },
  {
    title: "SaaS product development",
    description:
      "Planning your own software product? See how we build AI-enabled SaaS applications, and get a cost and timeline range from our free SaaS MVP estimator.",
    primary: {
      label: "AI SaaS development",
      href: "/services/ai-development/ai-saas-development",
    },
    secondary: {
      label: "SaaS MVP cost estimator",
      href: "/tools/saas-mvp-cost-estimator",
    },
  },
];

export type HubReason = { title: string; description: string };

export const hubReasons: HubReason[] = [
  {
    title: "Software and services from one team",
    description:
      "If a product is close but not exact, the team that built it can customize it or build something new for you.",
  },
  {
    title: "Downloads you can verify",
    description:
      "The LabNova installer page lists the file size and a SHA-256 checksum, so you can confirm your copy is the official, unchanged file.",
  },
  {
    title: "People you can reach",
    description: `Contact the team by form, email or WhatsApp. Support hours are ${contactInfo.hoursDisplay}.`,
  },
  {
    title: "Based in Pakistan, working worldwide",
    description: `Our team is in ${contactInfo.addressDisplay} and works with customers in any country.`,
  },
];

export const hubFaqs: ServiceFAQ[] = [
  {
    question: "What is Code & Motions?",
    answer: `Code & Motions is a software and AI company based in ${contactInfo.addressDisplay}. We publish ready-made software, starting with LabNova, and we build custom software, AI agents and workflow automation for clients in any country.`,
  },
  {
    question: "What software does Code & Motions offer?",
    answer:
      "Our first product is LabNova, Windows desktop software that manages patients, doctors, test results, reports and patient notifications for laboratories. New products are listed on this page when they are ready.",
  },
  {
    question: "Who is LabNova for?",
    answer:
      "LabNova is built for diagnostic and pathology labs, clinical laboratories, and any lab moving from manual or spreadsheet-based processes to a dedicated lab management system.",
  },
  {
    question: "Is LabNova desktop software or cloud software?",
    answer:
      "LabNova is a native Windows desktop application. Patient and test data is backed by a secure, cloud-hosted Supabase database.",
  },
  {
    question: "How do I download LabNova safely?",
    answer:
      "Download it only from the LabNova page on codeandmotions.com. The page shows the installer's file size and SHA-256 checksum, so you can confirm that your copy is the official, unchanged file.",
  },
  {
    question: "Can you customize a product or build something new?",
    answer:
      "Yes. Tell us what you need and we will tell you whether an existing product fits or a custom build makes more sense. You can book a free call from the contact page.",
  },
  {
    question: "Do you build AI agents and business automation?",
    answer:
      "Yes. We build AI agents, chatbots, voice agents and workflow automation that connect to the tools you already use. Each is scoped to a specific task in your business. See our AI development services for details.",
  },
  {
    question: "Do you work with customers outside Pakistan?",
    answer: `Yes. We work with businesses and teams in the USA, UK, Europe, Australia and other regions. Our support hours are ${contactInfo.hoursDisplay}.`,
  },
];
