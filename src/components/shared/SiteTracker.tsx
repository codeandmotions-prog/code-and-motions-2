"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * A small, privacy-friendly visitor counter (version 7.8). It tells our own server "this browser opened this page", and the server passes it to the
 * Code & Motions admin (Visitors). What is sent: a random code kept in this browser, a visit code (new after 30 quiet minutes), the page path,
 * the website the visitor came from (name only), campaign tags from the link, and whether the screen is a phone, tablet or computer.
 * Nothing else: no name, no email, no cookies, no ad IDs. It stays silent when the visitor's browser says "Do Not Track" or "Global Privacy Control",
 * for automated browsers, and for the team: open any page once with ?notrack=1 to stop counting your own browser (?notrack=0 turns it back on).
 */

const VID = "cm_vid";
const SID = "cm_sid";
const LAST = "cm_last";
const OFF = "cm_notrack";
const IDLE_MS = 30 * 60 * 1000;
const PING_MS = 60 * 1000;
const MAX_PINGS_PER_PAGE = 20;
const ENDPOINT = "/api/t";

const read = (k: string) => {
  try {
    return window.localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    window.localStorage.setItem(k, v);
  } catch {
    /* private mode or blocked storage: the counter simply sees a new visitor each time */
  }
};
const code = () => {
  const b = new Uint8Array(12);
  window.crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
};

function allowed(): boolean {
  const nav = window.navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.webdriver) return false;
  if (nav.doNotTrack === "1" || (window as unknown as { doNotTrack?: string }).doNotTrack === "1") return false;
  if (nav.globalPrivacyControl === true) return false;
  const q = new URLSearchParams(window.location.search).get("notrack");
  if (q === "1") write(OFF, "1");
  if (q === "0") write(OFF, "0");
  return read(OFF) !== "1";
}

function send(payload: Record<string, string>) {
  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }))) return;
  } catch {
    /* fall through to fetch */
  }
  void fetch(ENDPOINT, { method: "POST", body, headers: { "content-type": "text/plain" }, keepalive: true }).catch(() => undefined);
}

function ids(): { vid: string; sid: string; fresh: boolean } {
  let vid = read(VID) ?? "";
  if (!/^[a-f0-9]{24}$/.test(vid)) {
    vid = code();
    write(VID, vid);
  }
  const now = Date.now();
  let sid = read(SID) ?? "";
  const last = Number(read(LAST) ?? 0);
  const fresh = !/^[a-f0-9]{24}$/.test(sid) || now - last > IDLE_MS;
  if (fresh) {
    sid = code();
    write(SID, sid);
  }
  write(LAST, String(now));
  return { vid, sid, fresh };
}

const device = () => {
  const w = window.screen?.width || window.innerWidth;
  return w < 600 ? "mobile" : w < 1024 ? "tablet" : "desktop";
};

function referrerHost(): string {
  try {
    const h = new URL(document.referrer).hostname;
    return h && h !== window.location.hostname ? h : "";
  } catch {
    return "";
  }
}

export default function SiteTracker() {
  const pathname = usePathname();

  // One page view for every page the visitor opens (including moves between pages without a reload).
  useEffect(() => {
    if (!allowed()) return;
    const { vid, sid, fresh } = ids();
    const p = new URLSearchParams(window.location.search);
    send({
      kind: "hit",
      vid,
      sid,
      path: pathname || "/",
      device: device(),
      // Where the visit came from only matters for its first page.
      ...(fresh ? { ref: referrerHost(), utmSource: p.get("utm_source") ?? "", utmMedium: p.get("utm_medium") ?? "", utmCampaign: p.get("utm_campaign") ?? "" } : {}),
    });
  }, [pathname]);

  // "Still here" once a minute while the page is on screen, so "on the website now" is honest. A few dozen at most per page.
  useEffect(() => {
    if (!allowed()) return;
    let pings = 0;
    let lastSent = Date.now();
    const ping = () => {
      if (document.visibilityState !== "visible" || pings >= MAX_PINGS_PER_PAGE || Date.now() - lastSent < PING_MS - 2000) return;
      const { vid, sid } = ids();
      pings += 1;
      lastSent = Date.now();
      send({ kind: "ping", vid, sid });
    };
    const timer = window.setInterval(ping, PING_MS);
    document.addEventListener("visibilitychange", ping);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", ping);
    };
  }, []);

  return null;
}
