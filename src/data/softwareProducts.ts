import type { LucideIcon } from "lucide-react";
import {
  LayoutGrid,
  Users,
  Stethoscope,
  FlaskConical,
  FileText,
  Printer,
  History,
  AlertTriangle,
  MessageCircle,
  Palette,
  ShieldCheck,
  BarChart3,
  Monitor,
  Database,
  Settings2,
  TrendingUp,
  Microscope,
  Building2,
  Sparkles,
} from "lucide-react";

export type ProductFeature = {
  id: string;
  title: string;
  /** Optional short, genuine one-line description shown under the feature title. */
  description?: string;
  icon: LucideIcon;
};

export type ProductAudience = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ProductFAQ = {
  question: string;
  answer: string;
};

export type ProductWorkflowStep = {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ProductTech = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

/** A real installer hosted under /public/downloads. Only add this once the file exists there. */
export type ProductDownload = {
  platform: string;
  version: string;
  /** File name as saved by the browser. */
  fileName: string;
  /** Site-relative URL of the installer (served from /public). */
  href: string;
  sizeBytes: number;
  /** Human-readable size, matching what Windows Explorer shows. */
  sizeLabel: string;
  /** SHA-256 of the exact file in /public/downloads, so people can verify their copy. */
  sha256: string;
  publisher: string;
};

export type SoftwareProduct = {
  /** URL slug — the product's detail page lives at /software/{slug} */
  slug: string;
  name: string;
  /** Short product tagline, e.g. "Smart Laboratory Management System" */
  tagline: string;
  /** Secondary hero line, e.g. "Complete. Secure. Simple." */
  heroTagline: string;
  /**
   * Plain-words product category shown on the /software hub and used in image
   * alt text, e.g. "Laboratory management software". Name what the product is,
   * and only call it "AI-powered" if it really has AI features.
   */
  category: string;
  /** One factual sentence: what the product does. Used in the hub "at a glance" table. */
  whatItDoes: string;
  /** Short "who it is for" line for the hub card and table. */
  bestFor: string;
  /** Three or four genuine capabilities shown on the hub card (must exist in `features`). */
  highlights: string[];
  /** Plain-words platform line for the hub table, e.g. "Windows desktop". */
  platformLabel: string;
  /**
   * Optional commercial facts for the hub. Leave undefined until they are
   * confirmed: the hub only shows a trial or pricing row when these are set,
   * so nothing is promised before it is true. Example: "7-day free trial, no card".
   */
  trialSummary?: string;
  /** Example: "From $X per month". Same rule as `trialSummary`. */
  pricingSummary?: string;
  /** One or two sentences used in hero / cards / homepage feature spot */
  shortDescription: string;
  /** Longer paragraph used in the "About" section of the detail page */
  description: string;
  logoIcon: string;
  logoMark: string;
  logoFull: string;
  /** Brand accent color for this product, as a hex string */
  accentColor: string;
  features: ProductFeature[];
  featuresHeading: string;
  featuresIntro: string;
  workflow: ProductWorkflowStep[];
  tech: ProductTech[];
  /** "Who this product is for" cards shown on the detail page. */
  audiences: ProductAudience[];
  audiencesHeading: string;
  audiencesIntro: string;
  /** Genuine, visible FAQs — also used to generate FAQPage structured data. */
  faqs: ProductFAQ[];
  closingHeadline: string;
  closingSubtext: string;
  /** SEO: <title> tag content (the global "%s | Code & Motions" template appends the suffix). */
  seoTitle: string;
  /** SEO: meta description, kept accurate to the real product — no invented claims. */
  metaDescription: string;
  /** SEO: natural-use keyword list for this product's detail page. */
  keywords: string[];
  /** schema.org SoftwareApplication applicationCategory value. */
  applicationCategory: string;
  /** schema.org SoftwareApplication operatingSystem value. */
  operatingSystem: string;
  /** Installer for this product, when one is published. */
  download?: ProductDownload;
  /** Optional real, internal cross-link to a related service page. */
  relatedServiceLink?: {
    label: string;
    href: string;
    description: string;
  };
};

const labnova: SoftwareProduct = {
  slug: "labnova",
  name: "LabNova",
  tagline: "Smart Laboratory Management System",
  heroTagline: "Complete. Secure. Simple.",
  category: "Laboratory management software",
  whatItDoes:
    "Manages patients, doctors, test results and printed reports for a laboratory in one system.",
  bestFor: "Diagnostic, pathology and clinical laboratories",
  highlights: [
    "Patient, doctor and technician management",
    "Test and result entry with critical-result alerts",
    "Professional report generation and direct printing",
    "SMS and WhatsApp notifications when reports are ready",
  ],
  platformLabel: "Windows desktop",
  shortDescription:
    "LabNova is a Windows desktop laboratory management software built to simplify and automate laboratory operations.",
  description:
    "LabNova is a Windows desktop laboratory management software built to simplify and automate laboratory operations — from patient management and test result entry to report generation and delivery. It gives labs a single lab management system for handling day-to-day operations, so staff spend less time on paperwork and more time on patients.",
  logoIcon: "/images/labnova-icon.png",
  logoMark: "/images/labnova-mark.png",
  logoFull: "/images/labnova-full.png",
  accentColor: "#0070FE",
  features: [
    {
      id: "lab-management",
      title: "Complete Laboratory Management",
      description: "One lab management system for patients, tests, results and reports — instead of juggling spreadsheets.",
      icon: LayoutGrid,
    },
    {
      id: "patient-management",
      title: "Patient Management",
      description: "Register patients and keep their details organized and easy to find.",
      icon: Users,
    },
    {
      id: "doctor-technician",
      title: "Doctor & Technician Management",
      description: "Keep track of referring doctors and the technicians handling each test.",
      icon: Stethoscope,
    },
    {
      id: "test-result-entry",
      title: "Test & Result Entry",
      description: "Enter and update laboratory test results quickly and accurately.",
      icon: FlaskConical,
    },
    {
      id: "report-generation",
      title: "Professional Report Generation",
      description: "Generate clean, professional lab reports straight from your test data.",
      icon: FileText,
    },
    {
      id: "report-printing",
      title: "Direct Report Printing",
      description: "Print reports directly from LabNova — no extra software or exports needed.",
      icon: Printer,
    },
    {
      id: "patient-history",
      title: "Patient History",
      description: "Look up a patient's past visits and test history in seconds.",
      icon: History,
    },
    {
      id: "critical-alerts",
      title: "Critical Result Alerts",
      description: "Get flagged when a result falls outside the normal range, so it isn't missed.",
      icon: AlertTriangle,
    },
    {
      id: "sms-whatsapp",
      title: "SMS & WhatsApp Notifications",
      description: "Notify patients when their reports are ready, by SMS or WhatsApp.",
      icon: MessageCircle,
    },
    {
      id: "branding-reports",
      title: "Lab Branding & Custom Reports",
      description: "Add your lab's branding to reports so every printout looks professional.",
      icon: Palette,
    },
    {
      id: "secure-data",
      title: "Secure Lab-wise Data",
      description: "Each lab's data is kept separate and secure within the system.",
      icon: ShieldCheck,
    },
    {
      id: "dashboard-analytics",
      title: "Dashboard & Analytics",
      description: "See a clear overview of daily activity across your laboratory operations.",
      icon: BarChart3,
    },
    {
      id: "windows-desktop",
      title: "Windows Desktop Software",
      description: "Runs natively on Windows, built for speed on everyday lab hardware.",
      icon: Monitor,
    },
    {
      id: "supabase-cloud",
      title: "Supabase Cloud Database",
      description: "Your lab's records are backed by a secure, cloud-hosted database.",
      icon: Database,
    },
  ],
  featuresHeading: "Key Laboratory Software Features",
  featuresIntro:
    "Everything a modern laboratory needs, built into one lab management system.",
  workflow: [
    {
      id: "setup",
      step: "01",
      title: "Setup",
      description: "Install and configure LabNova for your lab.",
      icon: Settings2,
    },
    {
      id: "manage",
      step: "02",
      title: "Manage",
      description: "Add patients, doctors, tests and manage daily operations.",
      icon: Users,
    },
    {
      id: "process",
      step: "03",
      title: "Process",
      description: "Generate and print professional reports.",
      icon: Printer,
    },
    {
      id: "grow",
      step: "04",
      title: "Grow",
      description: "Save time, reduce errors and deliver better service.",
      icon: TrendingUp,
    },
  ],
  tech: [
    {
      id: "windows-desktop",
      title: "Windows Desktop Software",
      description:
        "A native Windows application built for speed and reliability, so your lab runs smoothly even on modest hardware.",
      icon: Monitor,
    },
    {
      id: "supabase-cloud",
      title: "Supabase Cloud Database",
      description:
        "Patient and test data is backed by a secure, cloud-hosted Supabase database, keeping your records safe and accessible.",
      icon: Database,
    },
  ],
  audiences: [
    {
      id: "diagnostic-labs",
      title: "Diagnostic & Pathology Labs",
      description:
        "Labs that need to manage patients, tests and reports in one place instead of juggling spreadsheets or paper registers.",
      icon: Microscope,
    },
    {
      id: "clinical-labs",
      title: "Clinical & Medical Laboratories",
      description:
        "Laboratories running day-to-day operations who want a single lab management system for test entry, results and report generation.",
      icon: Building2,
    },
    {
      id: "growing-labs",
      title: "Labs Ready to Digitize",
      description:
        "Labs moving on from manual, paper-based or spreadsheet processes to dedicated laboratory management software.",
      icon: Sparkles,
    },
  ],
  audiencesHeading: "Who LabNova Is For",
  audiencesIntro:
    "LabNova is built for labs that want to run their laboratory operations from one system.",
  faqs: [
    {
      question: "What is LabNova?",
      answer:
        "LabNova is a Windows desktop laboratory management software built to simplify and automate laboratory operations — covering patient management, test and result entry, and professional report generation and printing.",
    },
    {
      question: "Who is LabNova for?",
      answer:
        "LabNova is built for diagnostic and pathology labs, clinical laboratories, and any lab looking to move from manual or spreadsheet-based processes to a dedicated lab management system.",
    },
    {
      question: "Is LabNova cloud-based or desktop software?",
      answer:
        "LabNova is a native Windows desktop application, with patient and test data backed by a secure, cloud-hosted Supabase database — so your records stay safe and accessible.",
    },
    {
      question: "What features does LabNova include?",
      answer:
        "LabNova includes patient management, doctor and technician management, test and result entry, report generation and direct printing, patient history, critical result alerts, SMS and WhatsApp notifications, lab branding on reports, and a dashboard with analytics.",
    },
    {
      question: "Can I customize LabNova's reports with my lab's branding?",
      answer:
        "Yes. LabNova supports lab branding and custom report layouts, so reports you print or send carry your laboratory's own identity.",
    },
    {
      question: "How do I get started with LabNova?",
      answer:
        "Download the Windows installer from the download section on this page and run it. If you need help setting LabNova up for your lab, or want laboratory workflow software customized beyond LabNova's current features, contact the Code & Motions team through our contact page.",
    },
    {
      question: "How do I download and install LabNova?",
      answer:
        "Use the Download for Windows button on this page to save the installer, open the downloaded file and follow the setup wizard. Download LabNova only from this page so you know the file is the official one. The page also shows the file's SHA-256 checksum so you can confirm your copy is unchanged.",
    },
  ],
  closingHeadline: "Ready to Transform Your Laboratory?",
  closingSubtext:
    "Download LabNova for Windows today and experience a smarter way to manage your lab.",
  seoTitle: "LabNova — Laboratory Management Software",
  metaDescription:
    "LabNova is a Windows desktop laboratory management software that simplifies and automates lab operations — patient management, test results and report generation.",
  keywords: [
    "lab management software",
    "laboratory management software",
    "lab software",
    "laboratory software",
    "LabNova software",
    "LabNova laboratory software",
    "lab management system",
    "laboratory workflow software",
    "lab automation software",
  ],
  applicationCategory: "BusinessApplication",
  operatingSystem: "Windows",
  download: {
    platform: "Windows",
    version: "1.1.0",
    fileName: "LabNova-Setup-1.1.0.exe",
    href: "/downloads/LabNova-Setup-1.1.0.exe",
    sizeBytes: 16004917,
    sizeLabel: "15.3 MB",
    sha256: "1df7c54cc9974de41babaf63834b218cd1bdd4933080f6b894acbc311ea08abf",
    publisher: "Code & Motions",
  },
  relatedServiceLink: {
    label: "AI Agents for Healthcare, Laboratories & Schools",
    href: "/services/ai-development/ai-agents",
    description:
      "Looking for AI-driven automation on top of a system like LabNova? Our AI Agents service builds domain-specific agents for laboratory, healthcare and school workflows.",
  },
};

/**
 * All software products shown on /software and /software/{slug}.
 * To add a future product, add another object here — the listing
 * page, product cards, and detail page all render from this array,
 * no other files need to change.
 */
export const softwareProducts: SoftwareProduct[] = [labnova];

export function getSoftwareProduct(slug: string): SoftwareProduct | undefined {
  return softwareProducts.find((product) => product.slug === slug);
}
