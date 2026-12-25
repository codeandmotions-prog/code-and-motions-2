"use client";

import { useEffect, useState } from "react";
import { whatsappHref } from "@/data/aiWorkspace";
import { WhatsAppIcon } from "./ui";

/**
 * "Need a human? WhatsApp us" pill that sits next to the site's round WhatsApp button
 * on larger screens. Same destination, extra label that carries the 5-minute promise.
 *
 * It stays out of the way while the hero is on screen (the hero already has the same button, and
 * the pill would sit on top of the demo window), then fades in once the visitor scrolls down.
 */
export default function StickyHelp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => setShow(window.scrollY > 560);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={show ? 0 : -1}
      aria-hidden={show ? undefined : true}
      className={`fixed bottom-10 right-[6.5rem] z-40 hidden items-center gap-2.5 rounded-full bg-aw-green py-2.5 pl-4 pr-2.5 font-display text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(11,122,62,0.7)] ring-2 ring-white/90 transition-[opacity,transform,background-color] duration-300 hover:bg-[#096a35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aw-green md:inline-flex ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-[18px] w-[18px]" />
      Need a human? WhatsApp us
      <span className="rounded-full bg-white/20 px-2 py-0.5 font-label text-[11px] font-semibold tracking-[0.08em]">5 MIN</span>
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
