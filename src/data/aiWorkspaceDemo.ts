import type { LucideIcon } from "lucide-react";
import { Clapperboard, Code2, Megaphone, PackageSearch, SearchCheck, Store } from "lucide-react";

/**
 * Scripts for the animated "type a request, get a result" window on the homepage and on /ai-workspace.
 * Every script is SAMPLE content. It never shows a score, a statistic, a price or a time other than the
 * existing 5-minute first-reply target. "studio" scripts are done by an AI studio at early access;
 * "team" scripts show the AI drafting a brief that is handed to the Code & Motions team (work done on request).
 */

export type DemoFinding = { level: "High" | "Medium" | "Low"; title: string; fix: string };

export type DemoResult =
  | { kind: "findings"; name: string; items: DemoFinding[]; cta: string }
  | { kind: "ad"; name: string; headline: string; sizes: string[]; variants: string[]; cta: string }
  | { kind: "brief"; name: string; items: string[] };

export type DemoScenario = {
  id: string;
  /** Short name shown in the list of services. */
  label: string;
  Icon: LucideIcon;
  gradient: string;
  who: "studio" | "team";
  /** What the visitor "types". Keep it under about 62 characters so it fits on two lines. */
  prompt: string;
  /** Status lines shown while the workspace "works". */
  working: string[];
  result: DemoResult;
};

export const demoScenarios: DemoScenario[] = [
  {
    id: "coding",
    label: "Coding & software",
    Icon: Code2,
    gradient: "linear-gradient(135deg,#0B1C4D,#1547E0)",
    who: "team",
    prompt: "Build an automation that sends every new order to a sheet.",
    working: ["Reading your request…", "Writing the brief…", "Passing it to our team…"],
    result: {
      kind: "brief",
      name: "Software team brief",
      items: ["Goal: new orders land in a sheet", "Scope: orders, one sheet, no copy-paste", "Next: a developer confirms the details"],
    },
  },
  {
    id: "shopify",
    label: "Shopify & Website Development",
    Icon: Store,
    gradient: "linear-gradient(135deg,#1547E0,#00CEFD)",
    who: "team",
    prompt: "Set up my Shopify store with a clean layout and product pages.",
    working: ["Reading your request…", "Writing the brief…", "Passing it to our team…"],
    result: {
      kind: "brief",
      name: "Shopify team brief",
      items: ["Goal: a clean store, ready to sell", "Scope: layout, product pages, setup", "Next: our team confirms the details"],
    },
  },
  {
    id: "product-research",
    label: "Product research",
    Icon: PackageSearch,
    gradient: "linear-gradient(135deg,#8731FA,#DA55FC)",
    who: "team",
    prompt: "Find a winning product angle for pet owners who travel.",
    working: ["Reading your request…", "Writing the brief…", "Passing it to our team…"],
    result: {
      kind: "brief",
      name: "Research team brief",
      items: ["Audience: pet owners who travel", "Output: market angles and an offer", "Next: our team starts the research"],
    },
  },
  {
    id: "seo",
    label: "Full SEO suite",
    Icon: SearchCheck,
    gradient: "linear-gradient(135deg,#493DF5,#256FFD)",
    who: "studio",
    prompt: "Audit my pricing page and give me the fixes.",
    working: ["Reading your page…", "Checking titles, tags and links…", "Ranking the fixes…"],
    result: {
      kind: "findings",
      name: "SEO Audit & Fix Pack",
      items: [
        { level: "High", title: "No canonical tag", fix: "Add one line to the page head." },
        { level: "Medium", title: "Title is too long", fix: "Shorten it to fit search results." },
        { level: "Low", title: "Images have no text", fix: "Add a short description to each." },
      ],
      cta: "Open the Fix Pack",
    },
  },
  {
    id: "video",
    label: "Video & animation",
    Icon: Clapperboard,
    gradient: "linear-gradient(135deg,#256FFD,#00CEFD)",
    who: "team",
    prompt: "Make a 60-second explainer video for our new app.",
    working: ["Reading your request…", "Writing the brief…", "Passing it to our team…"],
    result: {
      kind: "brief",
      name: "Video team brief",
      items: ["Format: explainer, about 60 seconds", "Draft: script and scene outline", "Next: our video team takes it on"],
    },
  },
  {
    id: "marketing",
    label: "Marketing & visuals",
    Icon: Megaphone,
    gradient: "linear-gradient(135deg,#DA55FC,#493DF5)",
    who: "studio",
    prompt: "Create a square ad for our summer sale in our brand colors.",
    working: ["Reading your brief…", "Using your brand profile…", "Sizing it for every channel…"],
    result: {
      kind: "ad",
      name: "Image & Ad Creative",
      headline: "Summer sale",
      sizes: ["Square", "Story", "Banner"],
      variants: ["Summer is here. Time to refresh."],
      cta: "Download the set",
    },
  },
];
