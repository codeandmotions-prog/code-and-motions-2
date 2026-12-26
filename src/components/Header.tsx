"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowLeft, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { showAiWorkspaceLinks } from "@/data/aiWorkspace";
import { AW_PATH, awCta, awNav, awSpyExtras } from "@/data/aiWorkspaceNav";

type NavLink = { label: string; href: string; badge?: string };

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "AI Services", href: "/services/ai-development" },
  ...(showAiWorkspaceLinks ? [{ label: "AI Workspace", href: "/ai-workspace", badge: "New" }] : []),
  { label: "Services", href: "/services" },
  { label: "Software", href: "/software" },
  { label: "Tools", href: "/tools" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

/** Small gradient tag shown next to a new section in the menu. */
function Badge({ children }: { children: string }) {
  return (
    <span className="ml-2 inline-flex translate-y-[-1px] items-center rounded-full bg-linear-to-r from-[#DA55FC] via-[#8731FA] to-[#256FFD] px-2 py-[3px] text-[10px] font-bold uppercase leading-none tracking-[0.06em] text-white">
      {children}
    </span>
  );
}

/** A section is "being read" once its top has passed this line (just under the sticky header). */
const SPY_LINE = 140;

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // scroll-mt-24 on every section leaves room for the sticky header.
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  window.history.replaceState(null, "", `${AW_PATH}#${id}`);
  // Keyboard and screen-reader users land in the section, as a normal anchor jump would do.
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

const awLinkClass =
  "relative inline-flex items-center whitespace-nowrap py-2 text-[14.5px] font-medium text-(--color-ink-soft) transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-aw-indigo after:transition-transform after:duration-300 hover:text-(--color-ink) aria-[current=location]:text-(--color-ink) aria-[current=location]:after:scale-x-100 xl:text-[15px]";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  // On the homepage the button jumps to the enquiry form at the end of the page;
  // everywhere else it opens the Contact page, which has its own form.
  const startHref = pathname === "/" ? "#start-a-project" : "/contact";
  // On the AI Workspace page the middle links jump to that page's sections, and the link of the section being read is lit.
  const isAi = pathname === AW_PATH;
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const onSectionClick = (id: string, closeMenu = false) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (closeMenu) {
      setIsMenuOpen(false);
      // Wait for the menu to fold up before scrolling, so the header is back to its normal height.
      window.setTimeout(() => scrollToSection(id), 320);
    } else {
      scrollToSection(id);
    }
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isAi) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      let best = -Infinity;
      let key: string | null = null;
      for (const item of [...awNav, ...awSpyExtras]) {
        for (const id of item.ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= SPY_LINE && top > best) {
            best = top;
            key = item.key;
          }
        }
      }
      setActiveKey(key);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [isAi]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur transition-shadow duration-300 ${
        isScrolled ? "shadow-[0_1px_0_0_rgba(15,20,40,0.06),0_8px_24px_-16px_rgba(15,20,40,0.25)]" : ""
      }`}
    >
      <div
        className={`border-b border-(--color-line) transition-colors duration-300 ${
          isScrolled ? "border-transparent" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 transition-[height] duration-300 lg:px-10 h-20 lg:h-24">
          <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Code & Motions home">
            <Image
              src="/images/logo-header-v2.png"
              alt="Code & Motions"
              width={1262}
              height={610}
              priority
              className="h-9 w-auto lg:h-11"
            />
          </Link>
          {isAi && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              aria-label="AI Workspace: back to the top of the page"
              className="inline-flex shrink-0 items-center rounded-full bg-aw-indigo/10 px-3 py-1 font-label text-[11.5px] font-medium uppercase tracking-[0.1em] text-aw-indigo transition-colors hover:bg-aw-indigo/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aw-indigo"
            >
              AI Workspace
            </button>
          )}
          </div>

          {isAi ? (
            <nav className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-8" aria-label="AI Workspace sections">
              {awNav.map((item) => (
                <a
                  key={item.key}
                  href={`${AW_PATH}#${item.ids[0]}`}
                  onClick={onSectionClick(item.ids[0])}
                  aria-current={activeKey === item.key ? "location" : undefined}
                  className={awLinkClass}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : (
          <nav className="hidden lg:flex lg:items-center lg:gap-4 xl:gap-7 2xl:gap-9" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="inline-flex items-center whitespace-nowrap text-[14.5px] font-medium text-(--color-ink-soft) transition-colors hover:text-(--color-ink) aria-[current=page]:text-(--color-ink) xl:text-[15px]"
              >
                {link.label}
                {link.badge && <Badge>{link.badge}</Badge>}
              </Link>
            ))}
          </nav>
          )}

          <div className="hidden lg:block">
            {isAi ? (
              <a
                href={`${AW_PATH}#${awCta.id}`}
                onClick={onSectionClick(awCta.id)}
                className="inline-flex items-center rounded-full bg-(--color-ink) px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-aw-indigo"
              >
                {awCta.label}
              </a>
            ) : (
              <Link
                href={startHref}
                className="inline-flex items-center rounded-full bg-(--color-ink) px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-(--color-blue)"
              >
                Get Started
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-full p-2 text-(--color-ink) lg:hidden"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-(--color-line) bg-white lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-4" aria-label="Mobile">
              {isAi ? (
                <>
                  {awNav.map((item) => (
                    <a
                      key={item.key}
                      href={`${AW_PATH}#${item.ids[0]}`}
                      onClick={onSectionClick(item.ids[0], true)}
                      aria-current={activeKey === item.key ? "location" : undefined}
                      className="flex items-center rounded-xl px-3 py-3 text-[17px] font-medium text-(--color-ink-soft) transition-colors hover:bg-(--color-surface) hover:text-(--color-ink) aria-[current=location]:bg-aw-indigo/10 aria-[current=location]:text-aw-indigo"
                    >
                      {item.label}
                    </a>
                  ))}
                  <a
                    href={`${AW_PATH}#${awCta.id}`}
                    onClick={onSectionClick(awCta.id, true)}
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-(--color-ink) px-6 py-3.5 text-[16px] font-semibold text-white"
                  >
                    {awCta.label}
                  </a>
                  <Link
                    href="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-[15px] font-medium text-(--color-ink-soft) hover:text-(--color-ink)"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    Main site
                  </Link>
                </>
              ) : (
                <>
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center rounded-xl px-3 py-3 text-[17px] font-medium text-(--color-ink-soft) transition-colors hover:bg-(--color-surface) hover:text-(--color-ink)"
                >
                  {link.label}
                  {link.badge && <Badge>{link.badge}</Badge>}
                </Link>
              ))}
              <Link
                href={startHref}
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-(--color-ink) px-6 py-3.5 text-[16px] font-semibold text-white"
              >
                Get Started
              </Link>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
