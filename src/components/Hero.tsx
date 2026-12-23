"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Code2,
  MessageSquare,
  Mic,
  ShoppingBag,
  Sparkles,
  User,
  Workflow,
} from "lucide-react";
import { motion, type Variants } from "framer-motion";
import MotionStreaks from "./MotionStreaks";
import { showAiWorkspaceLinks } from "@/data/aiWorkspace";
import HeroServiceSearch from "./home/HeroServiceSearch";
import type { ServiceSearchItem } from "@/data/serviceSearchIndex";

const easeOut = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

// Each pill is a direct link to a real page, so the hero doubles as navigation
// to the five detailed AI service pages plus the Shopify and web services.
type ServicePill = { label: string; icon: typeof Bot; href: string; badge?: string };

const servicePills: ServicePill[] = [
  ...(showAiWorkspaceLinks ? [{ label: "AI Workspace", icon: Sparkles, href: "/ai-workspace", badge: "New" }] : []),
  { label: "AI Agents", icon: Bot, href: "/services/ai-development/ai-agent-development" },
  { label: "AI Automation", icon: Workflow, href: "/services/ai-development/ai-workflow-automation" },
  { label: "AI Chatbots", icon: MessageSquare, href: "/services/ai-development/ai-chatbot-development" },
  { label: "Voice Agents", icon: Mic, href: "/services/ai-development/ai-voice-agent-development" },
  { label: "AI Software", icon: Code2, href: "/services/ai-development/ai-saas-development" },
  { label: "Shopify & Websites", icon: ShoppingBag, href: "/services/shopify-development" },
];

// Purely decorative — generic silhouettes, never presented as real people.
const avatarTones = ["#1547E0", "#22D3EE", "#0B1C4D", "#2F6BFF", "#7CE6F7"];

export default function Hero({ serviceSearchItems = [] }: { serviceSearchItems?: ServiceSearchItem[] }) {
  return (
    <section data-track-section="hero" className="relative overflow-hidden bg-(--color-navy-deep)">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 55% at 50% 0%, #14245c 0%, #0b1c4d 45%, #060d24 100%)",
        }}
      />
      <MotionStreaks className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 opacity-[0.06] lg:h-[26rem] lg:w-[26rem]" />

      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-16 text-center lg:px-10 lg:pb-32 lg:pt-24">
        {/* service search */}
        <motion.div
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <HeroServiceSearch items={serviceSearchItems} />
        </motion.div>

        {/* trust bar */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] py-2 pl-2 pr-5 backdrop-blur-sm"
          >
            <div className="flex -space-x-2.5">
              {avatarTones.map((tone, i) => (
                <span
                  key={i}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-(--color-navy-deep) text-white"
                  style={{ backgroundColor: tone }}
                  aria-hidden="true"
                >
                  <User size={11} strokeWidth={2.5} />
                </span>
              ))}
            </div>
            <span className="text-left text-[12.5px] leading-snug text-white/75 sm:text-[13px]">
              <span className="font-bold text-white">AI agency</span>
              {" "}and software development company
            </span>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-(--color-cyan)/25 bg-(--color-cyan)/[0.08] px-4 py-2.5 text-[12.5px] font-semibold text-(--color-cyan-soft) sm:text-[13px]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-cyan) opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-(--color-cyan)" />
            </span>
            Available for new projects
          </motion.div>
        </motion.div>

        {/* headline */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.22 }}
          className="mx-auto mt-9 max-w-4xl text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-[46px] sm:leading-[1.08] lg:text-[56px]"
        >
          <span className="block text-balance">An AI Agency That Takes Your Idea</span>
          <span
            className="block text-balance"
            style={{
              background: "linear-gradient(100deg, #22D3EE 15%, #7CE6F7 85%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            to a Complete Digital Solution
          </span>
        </motion.h1>

        {/* description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.34 }}
          className="mx-auto mt-6 max-w-2xl text-balance text-[15.5px] leading-relaxed text-white/70 sm:text-[16.5px]"
        >
          We build AI agents, workflow automation, chatbots, voice agents and AI
          software, plus the websites and Shopify stores around them, for
          businesses in the USA, UK, Europe and Australia.
        </motion.p>

        {/* service pills */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          transition={{ delayChildren: 0.46 }}
          className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-2.5"
        >
          {servicePills.map(({ label, icon: Icon, href, badge }) => (
            <motion.span
              key={label}
              variants={fadeUp}
              className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              <Link
                href={href}
                className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-white/80 transition-colors hover:text-white"
              >
                <Icon size={14} className="text-(--color-cyan-soft)" strokeWidth={1.9} />
                {label}
                {badge && (
                  <span className="rounded-full bg-linear-to-r from-[#DA55FC] via-[#8731FA] to-[#256FFD] px-2 py-[3px] text-[9.5px] font-bold uppercase leading-none tracking-[0.06em] text-white">
                    {badge}
                  </span>
                )}
              </Link>
            </motion.span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.62 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="#start-a-project"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-(--color-blue) px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-(--color-cyan) hover:text-(--color-ink) sm:w-auto"
          >
            Book a Free AI Consultation
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/services/ai-development"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:border-white sm:w-auto"
          >
            <Sparkles size={17} aria-hidden="true" />
            Explore AI Services
          </Link>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.68 }}
          className="mt-5 text-[13px] text-white/60"
        >
          Free consultation. We reply to project enquiries within 24 hours, Monday to Saturday.
        </motion.p>

        {/* subtle brand mark, preserved */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.72 }}
          className="mt-10 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/25"
        >
          Design &middot; Develop &middot; Grow
        </motion.p>
      </div>
    </section>
  );
}
