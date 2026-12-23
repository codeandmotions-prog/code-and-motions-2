import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { contactInfo } from "@/data/contactInfo";
import { aiServiceHref } from "@/data/aiServices";
import SocialIcon, { type SocialNetwork } from "./SocialIcon";

// Short labels for the AI pages; the last one is the AI-assisted planning software page.
const aiLinks = [
  { label: "AI Workspace", href: "/ai-workspace" },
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
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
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
