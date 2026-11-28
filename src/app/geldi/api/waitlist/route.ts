import { NextResponse } from "next/server";
import { clientIp, isCrossSite, rateLimited } from "@/geldi/lib/rate-limit";
import { getCopy, toLang, type Copy } from "@/geldi/lib/content";

export const runtime = "nodejs";
export const maxDuration = 15;

/**
 * Waitlist capture.
 * - Validates shape and size, strips control characters, honeypot + timing check.
 * - Best-effort per-IP rate limit (in-memory; instances are reused on Fluid Compute).
 * - Saves to FunFit's Supabase list (public.site_waitlist, site 'geldi', see FunFit's
 *   supabase_site_waitlist.sql) through the add-only function join_site_waitlist, when
 *   GELDI_WAITLIST_SUPABASE_URL + GELDI_WAITLIST_SUPABASE_KEY (the project's public anon key) are set.
 *   VERIFY with the FunFit team that join_site_waitlist accepts the site 'geldi'.
 * - Otherwise forwards to GELDI_WAITLIST_WEBHOOK_URL (https only, 8s timeout). With neither configured,
 *   production refuses with a friendly 503 instead of silently losing signups.
 */

const SITE_LIST = "geldi";

/** null = saved; otherwise the message for the visitor. Throws on network trouble. */
async function saveToSupabase(t: Copy["api"], url: string, key: string, email: string, name: string): Promise<{ status: number; error: string } | null> {
  const res = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/rpc/join_site_waitlist`, {
    method: "POST",
    headers: { "content-type": "application/json", apikey: key, authorization: `Bearer ${key}` },
    body: JSON.stringify({ p_site: SITE_LIST, p_email: email, p_name: name || null }),
    signal: AbortSignal.timeout(8_000),
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean; error?: string } | null;
  if (!res.ok || !data) throw new Error(`supabase responded ${res.status}`);
  if (data.success) return null;
  if (data.error === "bad_email") return { status: 400, error: t.badEmail };
  if (data.error === "busy") return { status: 503, error: t.busy };
  throw new Error(`supabase refused: ${data.error ?? "unknown"}`);
}

const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

function redact(email: string) {
  const [user, domain] = email.split("@");
  return `${user.slice(0, 1)}***@${domain}`;
}

export async function POST(req: Request) {
  // Only accept browser-originated JSON from this site (curl/CSRF noise gets a 403).
  if (isCrossSite(req)) return bad("Forbidden", 403);
  const en = getCopy("en").api;
  if (!req.headers.get("content-type")?.includes("application/json")) return bad(en.invalidRequest);

  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > 10_000) return bad(en.tooLarge, 413);

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return bad(en.invalidRequest);
  }
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return bad(en.invalidRequest);
  const body = raw as { name?: unknown; email?: unknown; website?: unknown; elapsedMs?: unknown; lang?: unknown };
  // The form sends its page's language (en/fr) so the replies match it.
  const lang = toLang(body.lang);
  const t = getCopy(lang).api;

  if (rateLimited(`waitlist:${clientIp(req)}`, 8)) return bad(t.tooMany, 429);

  // Honeypot: bots fill the hidden field. Pretend success so they move on.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }
  // Timing: the form reports how long it was open; a submit under 1.5s is not a human.
  // (Elapsed time, not a timestamp, so device clock skew can never misclassify a person.)
  if (typeof body.elapsedMs === "number" && body.elapsedMs >= 0 && body.elapsedMs < 1_500) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const name =
    typeof body.name === "string"
      ? body.name.replace(/[\p{Cc}\p{Cf}]/gu, "").trim().slice(0, 80)
      : "";

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return bad(t.badEmail);
  }

  const supabaseUrl = process.env.GELDI_WAITLIST_SUPABASE_URL?.trim();
  const supabaseKey = process.env.GELDI_WAITLIST_SUPABASE_KEY?.trim();
  if (supabaseUrl && supabaseKey) {
    try {
      const refused = await saveToSupabase(t, supabaseUrl, supabaseKey, email, name);
      if (refused) return bad(refused.error, refused.status);
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[waitlist] supabase failed:", err instanceof Error ? `${err.name}: ${err.message}` : "unknown");
      return bad(t.saveFailed, 502);
    }
  }

  const payload = { name, email, lang, source: "funfit-geldi", at: new Date().toISOString() };
  const webhook = process.env.GELDI_WAITLIST_WEBHOOK_URL;

  if (!webhook) {
    if (process.env.NODE_ENV === "production") {
      console.error("[waitlist] GELDI_WAITLIST_WEBHOOK_URL is not set; refusing signup");
      return bad(t.listNotOpen, 503);
    }
    console.log("[waitlist] dev-only, not stored:", { name, email: redact(email) });
    return NextResponse.json({ ok: true });
  }

  if (!/^https:\/\//.test(webhook)) {
    console.error("[waitlist] GELDI_WAITLIST_WEBHOOK_URL must start with https://");
    return bad(t.listDown, 503);
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8_000),
    });
    await res.arrayBuffer().catch(() => undefined); // drain
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  } catch (err) {
    console.error("[waitlist] webhook failed:", err instanceof Error ? `${err.name}: ${err.message}` : "unknown");
    return bad(t.saveFailed, 502);
  }

  return NextResponse.json({ ok: true });
}
