import "server-only";
import type Stripe from "stripe";
import { getCopy, origin as siteOrigin, plan, site } from "./content";
import { getStripe, isStripeError, stripeMode } from "./stripe";

/** Price in cents, straight from lib/content.ts so the site and Stripe can never disagree. */
export const PLAN_AMOUNT = Math.round(plan.price * 100);

const PRODUCT_TTL_MS = 60 * 60_000;
let productReady: { mode: string; image: string | undefined; at: number } | null = null;

/** Public https origin for image URLs (image paths already start with /geldi): funfit.ai, else the request. */
export function publicBase(requestOrigin: string) {
  if (siteOrigin.startsWith("https://")) return siteOrigin;
  return requestOrigin.startsWith("https://") ? requestOrigin : undefined;
}

/**
 * Makes sure the Stripe Product for Geldi's plan exists (custom id, so it is found again in both
 * test and live mode) and shows the cover image. Checkout then charges an inline price on it.
 */
export async function ensurePlanProduct(stripe: Stripe, origin: string) {
  const mode = stripeMode();
  const base = publicBase(origin);
  // Stripe can only show product images it can fetch, so only attach one from a public https URL.
  const image = base ? `${base}${plan.stripeImage}` : undefined;
  if (productReady && productReady.mode === mode && productReady.image === image && Date.now() - productReady.at < PRODUCT_TTL_MS) {
    return;
  }

  // The Stripe product (and receipts) use the English name; Checkout itself follows the buyer's language.
  const en = getCopy("en").plan;
  const fields = {
    name: `${en.name} by ${site.name}`,
    description: `${en.tagline}. A ${plan.pages}-page ${plan.format} workout plan.`,
    metadata: { slug: plan.slug, site: "funfit-geldi" },
  };

  try {
    const product = await stripe.products.retrieve(plan.stripeProductId);
    const imageChanged = Boolean(image) && product.images[0] !== image;
    if (!product.active || imageChanged) {
      await stripe.products.update(plan.stripeProductId, {
        active: true,
        ...(imageChanged ? { images: [image as string] } : {}),
      });
    }
  } catch (err) {
    if (!isStripeError(err, "resource_missing")) throw err;
    try {
      await stripe.products.create({ id: plan.stripeProductId, ...fields, ...(image ? { images: [image] } : {}) });
    } catch (createErr) {
      // Another request created it first.
      if (!isStripeError(createErr, "resource_already_exists")) throw createErr;
    }
  }
  productReady = { mode, image, at: Date.now() };
}

export type Purchase =
  | { ok: true; firstName: string | null; livemode: boolean }
  | { ok: false; reason: "invalid" | "unpaid" | "refunded" | "unavailable" };

const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]{10,250}$/;

/**
 * Confirms with Stripe that a Checkout Session bought Geldi's plan and is paid and not refunded.
 * The session id acts as the buyer's private download key. Throws only on Stripe/network errors.
 */
export async function verifyPurchase(sessionId: string | null | undefined): Promise<Purchase> {
  if (!sessionId || !SESSION_ID.test(sessionId)) return { ok: false, reason: "invalid" };
  const stripe = getStripe();
  if (!stripe) return { ok: false, reason: "unavailable" };

  let session: Stripe.Checkout.Session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["payment_intent.latest_charge"] });
  } catch (err) {
    // Unknown id, or a live id checked with a test key (and vice versa).
    if (isStripeError(err, "resource_missing")) return { ok: false, reason: "invalid" };
    throw err;
  }

  if (session.metadata?.product !== plan.slug) return { ok: false, reason: "invalid" };
  // Test purchases never unlock the real file on the production site.
  if (!session.livemode && process.env.VERCEL_ENV === "production") return { ok: false, reason: "invalid" };
  if (session.status !== "complete" || session.payment_status !== "paid") return { ok: false, reason: "unpaid" };

  const intent = session.payment_intent;
  if (intent && typeof intent === "object") {
    const charge = intent.latest_charge;
    if (charge && typeof charge === "object" && charge.refunded) return { ok: false, reason: "refunded" };
  }

  const name = session.customer_details?.name?.trim() ?? "";
  return { ok: true, firstName: name ? name.split(/\s+/)[0] : null, livemode: session.livemode };
}
