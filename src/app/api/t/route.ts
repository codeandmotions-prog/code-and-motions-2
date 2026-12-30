import { after, NextRequest, NextResponse } from "next/server";
import { forwardVisit, trackingTarget } from "@/lib/visitors/forward";
import { isVisitLimited } from "@/lib/visitors/limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The visitor counter's address (version 7.8). The page's small script posts here (same origin, plain text, no cookies). This route checks the
 * report, drops crawlers and visitors who asked not to be tracked, and passes the rest to the AI Workspace admin in the background. It always
 * answers "204 no content" quickly: counting must never slow a page or show an error to a visitor.
 */
const done = () => new NextResponse(null, { status: 204, headers: { "cache-control": "no-store" } });

const BOT = /bot|crawl|spider|slurp|headless|phantom|playwright|puppeteer|selenium|webdriver|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|curl|wget|python|java\/|go-http|okhttp|axios|node-fetch|libwww|httpclient|facebookexternalhit|preview|embed|scanner|checker|validator/i;

const HOST_COUNTRY = ["cf-ipcountry", "x-vercel-ip-country", "cloudfront-viewer-country", "x-country-code", "x-appengine-country", "fastly-geoip-country-code"];

function ipOf(h: Headers): string {
  const pick = (n: string) => (h.get(n) ?? "").split(",")[0].trim();
  return (pick("cf-connecting-ip") || pick("x-real-ip") || pick("x-forwarded-for")).replace(/^\[|\]$/g, "").slice(0, 64);
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

export async function POST(req: NextRequest) {
  if (!trackingTarget()) return done();
  if (Number(req.headers.get("content-length") ?? 0) > 1024) return done();
  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || BOT.test(ua)) return done();
  if (req.headers.get("dnt") === "1" || req.headers.get("sec-gpc") === "1") return done();

  const ip = ipOf(req.headers);
  if (isVisitLimited(ip || "unknown")) return new NextResponse(null, { status: 429 });

  let raw = "";
  try {
    raw = await req.text();
  } catch {
    return done();
  }
  if (raw.length > 1024) return done();
  let o: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return done();
    o = parsed as Record<string, unknown>;
  } catch {
    return done();
  }
  const kind = o.kind === "hit" || o.kind === "ping" ? o.kind : "";
  const vid = str(o.vid, 64);
  const sid = str(o.sid, 64);
  if (!kind || !/^[A-Za-z0-9_-]{12,64}$/.test(vid) || (sid && !/^[A-Za-z0-9_-]{12,64}$/.test(sid))) return done();
  const path = str(o.path, 200);
  if (kind === "hit" && !path.startsWith("/")) return done();

  let country = "";
  for (const name of HOST_COUNTRY) {
    const c = (req.headers.get(name) ?? "").trim().toUpperCase();
    if (/^[A-Z]{2}$/.test(c)) {
      country = c;
      break;
    }
  }

  const report: Record<string, string> = {
    kind,
    vid,
    sid,
    path,
    ref: str(o.ref, 100),
    utmSource: str(o.utmSource, 60),
    utmMedium: str(o.utmMedium, 60),
    utmCampaign: str(o.utmCampaign, 80),
    device: str(o.device, 10),
    // The address is only used by the dashboard to find a country, and is not saved there.
    ip,
    country,
  };
  after(() => forwardVisit(report));
  return done();
}

export function GET() {
  return new NextResponse(null, { status: 405 });
}
