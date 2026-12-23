/**
 * Answer for sections that were removed on purpose (the old Shop, Apps and CV pages).
 *
 * 410 Gone tells search engines the pages were removed deliberately and will not come back, so
 * they drop the old addresses from the index sooner than they do for an ordinary 404. The pages
 * Google already holds (about 120 of them) are the reason this exists.
 *
 * The response is not cached for long, so it can be lifted later if a section ever returns.
 */
const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "public, max-age=3600",
};

export function goneResponse(): Response {
  return new Response("This page has been removed.", { status: 410, headers });
}
