import { NextResponse, type NextRequest } from "next/server";
import { verifyPurchase } from "@/geldi/lib/plan-store";
import { verifyBundlePurchase } from "@/geldi/lib/bundle-store";
import { clientIp, rateLimited } from "@/geldi/lib/rate-limit";
import { plan, withBase } from "@/geldi/lib/content";
import { readPlanPdf } from "@/geldi/lib/plan-file";

export const maxDuration = 20;


/**
 * Streams the PDF only for a paid, non-refunded Checkout Session. Anything else goes back to /thank-you.
 * kind=bundle checks a bundle order instead (the bundle includes the same plan).
 */
export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("session_id");
  const isBundle = req.nextUrl.searchParams.get("kind") === "bundle";
  if (rateLimited(`download:${clientIp(req)}`, 20)) {
    return new Response("Too many downloads. Try again in a minute.", { status: 429 });
  }

  let purchase;
  try {
    purchase = isBundle ? await verifyBundlePurchase(sessionId) : await verifyPurchase(sessionId);
  } catch (err) {
    console.error("[download] verification failed:", err instanceof Error ? `${err.name}: ${err.message}` : err);
    return new Response("Downloads are temporarily unavailable. Try again in a minute.", { status: 503 });
  }

  if (!purchase.ok) {
    const back = new URL(withBase("/thank-you"), req.url);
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
    return new Response("The download is temporarily unavailable. Email us and we will send it.", { status: 503 });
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
