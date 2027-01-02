import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { contactInfo } from "@/data/contactInfo";
import { aiServiceHref } from "@/data/aiServices";
import { ArrowRight } from "lucide-react";
import { showAiWorkspaceLinks } from "@/data/aiWorkspace";
import SocialIcon, { type SocialNetwork } from "./SocialIcon";

// Short labels for the AI pages; the last one is the AI-assisted planning software page.
const aiLinks = [
  ...(showAiWorkspaceLinks
    ? [
        { label: "AI Workspace", href: "/ai-workspace" },
        { label: "AI Workspace sign-up", href: "/ai-workspace/signup" },
      ]
    : []),
  { label: "AI Agents", href: aiServiceHref("ai-agent-development") },
  { label: "AI Chatbots", href: aiServiceHref("ai-chatbot-development") },
  { label: "AI Automation", href: aiServiceHref("ai-workflow-automation") },
  { label: "Voice Agents", href: aiServiceHref("ai-voice-agent-development") },
  { label: "AI Software & SaaS", href: aiServiceHref("ai-saas-development") },
  { label: "AI Business Planning", href: "/services/ai-development/ai-business-planning-software" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Software", href: "/software" },
  { label: "Tools", href: "/tools" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Refund & Cancellation", href: "/refund-cancellation" },
];

// Countries shown under the logo. Flag artwork: flag-icons (MIT), 4:3 tiles in
// /public/images/flags. Order: Australia, USA, Pakistan.
const regions = [
  { code: "au", name: "Australia" },
  { code: "us", name: "USA" },
  { code: "pk", name: "Pakistan" },
];

// Only profiles that are really ours. Add a network here once its URL is confirmed.
const social: { label: string; href: string; network: SocialNetwork }[] = [
  { label: "Instagram", href: contactInfo.instagramUrl, network: "instagram" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-(--color-line) bg-(--color-surface)">
      {showAiWorkspaceLinks && (
      <div className="mx-auto max-w-7xl px-6 pt-14 lg:px-10">
          <div
            className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0a0e1a] px-7 py-8 text-white sm:px-10 sm:py-9"
            style={{
              backgroundImage:
                "radial-gradient(60% 140% at 0% 0%, rgba(218,85,252,0.4), transparent 62%), radial-gradient(55% 140% at 100% 100%, rgba(0,146,253,0.34), transparent 62%)",
            }}
          >
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white/90">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#00CEFD]" />
                  New · Early access
                </p>
                <h2 className="mt-4 text-[26px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[30px]">
                  Code&nbsp;&amp;&nbsp;Motions AI Workspace
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-white/75">
                  Content writing, SEO audits, ad creative, video and animation, coding, Shopify and website development, and product
                  research in one private workspace. AI experts handle the everyday jobs, and our human professionals take on the bigger
                  work and join you on WhatsApp when the AI isn&rsquo;t enough.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  href="/ai-workspace/signup"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-(--color-ink) transition-colors hover:bg-[#f1efff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Join early access
                  <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/ai-workspace"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  See how it works
                </Link>
              </div>
            </div>
          </div>
      </div>
      )}
      <div className={`mx-auto max-w-7xl px-6 pb-16 lg:px-10 ${showAiWorkspaceLinks ? "pt-14" : "pt-16"}`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_0.9fr_0.9fr_0.8fr_1.1fr]">
          <div className="max-w-xs">
            <Image
              src="/images/logo-full-v2.png"
              alt="Code & Motions — AI Agency"
              width={1262}
              height={696}
              className="h-16 w-auto"
            />
            <p className="mt-5 text-[14.5px] leading-relaxed text-(--color-ink-soft)">
              An AI agency and software development company. AI agents,
              automation, software, Shopify and web for businesses in the
              USA, UK, Europe and Australia.
            </p>

            <div className="mt-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-(--color-ink-soft)">
                Where we work
              </p>
              <ul className="mt-3 grid max-w-[17rem] grid-cols-3 gap-x-3">
                {regions.map(({ code, name }) => (
                  <li key={code} className="flex flex-col items-start gap-2 text-[13px] font-medium leading-none text-(--color-ink)">
                    <Image
                      src={`/images/flags/${code}.svg`}
                      alt=""
                      aria-hidden="true"
                      width={28}
                      height={21}
                      unoptimized
                      className="block h-[21px] w-7 shrink-0 rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(10,14,26,0.14)]"
                    />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-(--color-ink)">
              <Link href="/services/ai-development" className="transition-colors hover:text-(--color-blue)">
                AI Services
              </Link>
            </h3>
            <ul className="mt-4 space-y-3">
              {aiLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14.5px] text-(--color-ink-soft) transition-colors hover:text-(--color-ink)"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-(--color-ink)">Services</h3>
            <ul className="mt-4 space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-[14.5px] text-(--color-ink-soft) transition-colors hover:text-(--color-ink)"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-(--color-ink)">Company</h3>
            <ul className="mt-4 space-y-3">
              {company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[14.5px] text-(--color-ink-soft) transition-colors hover:text-(--color-ink)"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-(--color-ink)">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-[14.5px] text-(--color-ink-soft)">
              <li>
                <Link href="mailto:codeandmotions@gmail.com" className="hover:text-(--color-ink)">
                  codeandmotions@gmail.com
                </Link>
              </li>
              <li>
                <Link href={contactInfo.phoneTel} className="hover:text-(--color-ink)">
                  {contactInfo.phoneDisplay}
                </Link>
              </li>
              <li>
                {contactInfo.addressDisplay}
                <br />
                Sydney, Australia
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              {social.map(({ label, href, network }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-(--color-line) text-(--color-ink-soft) transition-colors hover:border-(--color-ink) hover:text-(--color-ink)"
                >
                  <SocialIcon network={network} size={17} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-6 border-t border-(--color-line) pt-8 text-[13.5px] text-(--color-ink-soft) lg:flex-row lg:justify-between lg:gap-4">
          <p>© {year} Code & Motions. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-(--color-ink)">
                {item.label}
              </Link>
            ))}
          </nav>
          <p>Design, Develop, Grow.</p>
        </div>
      </div>
    </footer>
  );
}
