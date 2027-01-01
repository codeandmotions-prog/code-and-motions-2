import type { NextConfig } from "next";

/**
 * Real dashboard (the separate "workspace app" project). Leave NEXT_PUBLIC_AW_APP_URL empty and the sign-up,
 * sign-in and reset pages stay an early-access list. Set it to the app's address (for example
 * https://app.codeandmotions.com) and those three pages hand visitors straight to the real sign-up, sign-in and
 * password-reset screens of the app. Only https addresses are accepted (http only for localhost).
 */
function dashboardOrigin(): string | null {
  const raw = process.env.NEXT_PUBLIC_AW_APP_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (url.protocol !== "https:" && !(local && url.protocol === "http:")) return null;
    return url.origin;
  } catch {
    return null;
  }
}
const dashboard = dashboardOrigin();

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...(dashboard
        ? [
            // Temporary (307) on purpose: these pages go back to the early-access list the moment the variable is removed.
            { source: "/ai-workspace/signup", destination: `${dashboard}/signup`, permanent: false },
            { source: "/ai-workspace/signin", destination: `${dashboard}/signin`, permanent: false },
            { source: "/ai-workspace/forgot-password", destination: `${dashboard}/forgot-password`, permanent: false },
          ]
        : []),
      {
        // www -> apex. Matches only the exact host www.codeandmotions.com, so the
        // apex, localhost and any preview host are never redirected (no loop).
        // The destination is a literal absolute URL: no internal port can leak
        // into the Location header. 308 = permanent; path and query are preserved.
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.codeandmotions.com" }],
        destination: "https://codeandmotions.com/:path*",
        permanent: true,
      },
      {
        // There is no separate pricing page: the Free plan lives on the AI Workspace page.
        // Temporary (307) so a real pricing page can come back later. #pricing is the Pricing section.
        source: "/pricing",
        destination: "/ai-workspace#pricing",
        permanent: false,
      },
      {
        // AI-Powered Business Planning moved from Software Development to the
        // AI Services section. Permanent (308) so search engines follow it.
        source: "/services/software-development/ai-business-planning-software",
        destination: "/services/ai-development/ai-business-planning-software",
        permanent: true,
      },
      {
        // The Short/Reels/TikTok page was folded into Social Media Videos.
        // Permanent (308) so search engines move to the new address.
        source: "/services/video-animation/short-reels-tiktok-videos",
        destination: "/services/video-animation/social-media-videos",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Installers in /public/downloads: always saved as a file, never sniffed or indexed.
        source: "/downloads/:path*",
        headers: [
          { key: "Content-Disposition", value: "attachment" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },
};

export default nextConfig;
