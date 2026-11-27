/**
 * Best-effort per-key rate limiting and request helpers for route handlers.
 * In-memory: Fluid Compute reuses instances, so this blunts bursts without extra infrastructure.
 */
const buckets = new Map<string, number[]>();

export function rateLimited(key: string, max: number, windowMs = 60_000) {
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 5000) buckets.clear(); // keep memory bounded
  return recent.length > max;
}

export function clientIp(req: Request) {
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

/** True for browser requests coming from another site (CSRF-style posts). */
export function isCrossSite(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  return Boolean(site && site !== "same-origin" && site !== "none");
}
