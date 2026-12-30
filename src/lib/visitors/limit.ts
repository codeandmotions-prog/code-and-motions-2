/**
 * Small in-memory limiter for the visitor counter: at most 120 reports per connection per minute (a normal visitor sends one per page and one
 * per minute). Resets when the server restarts; enough to stop a script from flooding the counter, not a hardened distributed limiter.
 */
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 120;
const hits = new Map<string, number[]>();

export function isVisitLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}
