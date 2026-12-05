"use client";

import { useEffect } from "react";
import { trackClick } from "@/lib/enquiry/client";

/**
 * One delegated click listener for the homepage. Any link inside an element
 * marked data-track-section="…" reports a GA4 event with the section name and
 * the link's destination (never any personal data). This is how clicks on the
 * hero buttons and the AI cards are measured without touching each component.
 */
export default function TrackClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!link) return;
      const section = link.closest("[data-track-section]")?.getAttribute("data-track-section");
      if (!section) return;
      trackClick(section, link.getAttribute("href") ?? "");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
