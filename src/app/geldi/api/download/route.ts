import { NextResponse, type NextRequest } from "next/server";
import { verifyPurchase } from "@/geldi/lib/plan-store";
import { verifyBundlePurchase } from "@/geldi/lib/bundle-store";
import { clientIp, rateLimited } from "@/geldi/lib/rate-limit";
import { getCopy, pagePath, plan, toLang } from "@/geldi/lib/content";
import { readPlanPdf } from "@/geldi/lib/plan-file";

export const maxDuration = 20;


/**
 * Streams the PDF only for a paid, non-refunded Checkout Session. Anything else goes back to /thank-you.
 * kind=bundle checks a bundle order instead (the bundle includes the same plan).
 */
export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("session_id");
  const isBundle = req.nextUrl.searchParams.get("kind") === "bundle";
  // The order page passes its language so errors and the way back match it.
  const lang = toLang(req.nextUrl.searchParams.get("lang"));
  const t = getCopy(lang).api;
  const text = { "Content-Type": "text/plain; charset=utf-8" };
  if (rateLimited(`download:${clientIp(req)}`, 20)) {
    return new Response(t.tooManyDownloads, { status: 429, headers: text });
  }

  let purchase;
  try {
    purchase = isBundle ? await verifyBundlePurchase(sessionId) : await verifyPurchase(sessionId);
  } catch (err) {
    console.error("[download] verification failed:", err instanceof Error ? `${err.name}: ${err.message}` : err);
    return new Response(t.downloadsDown, { status: 503, headers: text });
  }

  if (!purchase.ok) {
    const back = new URL(pagePath(lang, "/thank-you"), req.url);
    if (isBundle) back.searchParams.set("kind", "bundle");
    if (sessionId) back.searchParams.set("session_id", sessionId);
    return NextResponse.redirect(back, 303);
  }

  let file: Buffer | null;
  try {
    file = await readPlanPdf();
  } catch (err) {
    console.error("[download] could not decrypt the plan:", err instanceof Error ? `${err.name}: ${err.message}` : err);
    file = null;
  }
  if (!file) {
    console.error("[download] plan file or GELDI_PDF_KEY missing for this deployment");
    return new Response(t.fileMissing, { status: 503, headers: text });
  }

  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(file.byteLength),
      "Content-Disposition": `attachment; filename="${plan.downloadName}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    },
  });
}
