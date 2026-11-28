import "server-only";
import { randomBytes } from "node:crypto";
import type Stripe from "stripe";
import { bundle, getCopy, plan, site } from "./content";
import { publicBase } from "./plan-store";
import { getStripe, isStripeError, stripeMode } from "./stripe";

/** Price in cents, straight from lib/content.ts so the site and Stripe can never disagree. */
export const BUNDLE_AMOUNT = Math.round(bundle.price * 100);

/**
 * The bundle is on sale only once the plan is (plan.ready) and GELDI_BUNDLE_SALES_OPEN=1 (Vercel env,
 * then redeploy). Keep it off until FunFit's server handles payments from Geldi's Stripe account.
 */
export function bundleSalesOpen() {
  return plan.ready && process.env.GELDI_BUNDLE_SALES_OPEN?.trim() === "1";
}

/**
 * The secret in the order page's "Unlock FunFit on this phone" button (maxiai://unlock/<token>).
 * Kept in the Checkout Session metadata; FunFit's server only ever stores its SHA-256.
 */
export function newUnlockToken() {
  return randomBytes(32).toString("base64url"); // 43 url-safe characters
}

const PRODUCT_TTL_MS = 60 * 60_000;
let productReady: { mode: string; image: string | undefined; at: number } | null = null;

/** Same job as ensurePlanProduct(), for the bundle product (same Stripe account). */
export async function ensureBundleProduct(stripe: Stripe, origin: string) {
  const mode = stripeMode();
  const base = publicBase(origin);
  const image = base ? `${base}${plan.stripeImage}` : undefined;
  if (productReady && productReady.mode === mode && productReady.image === image && Date.now() - productReady.at < PRODUCT_TTL_MS) {
    return;
  }

  const en = getCopy("en");
  const fields = {
    name: `${en.bundle.name} (1 year)`,
    description: `${en.plan.name} by ${site.name} (${plan.pages}-page PDF) and 1 year of FunFit Premium. One payment, no renewal.`,
    metadata: { slug: bundle.slug, funfit_product: bundle.funfitProduct, site: "funfit-geldi" },
  };

  try {
    const product = await stripe.products.retrieve(bundle.stripeProductId);
    const imageChanged = Boolean(image) && product.images[0] !== image;
    if (!product.active || imageChanged) {
      await stripe.products.update(bundle.stripeProductId, {
        active: true,
        ...(imageChanged ? { images: [image as string] } : {}),
      });
    }
  } catch (err) {
    if (!isStripeError(err, "resource_missing")) throw err;
    try {
      await stripe.products.create({ id: bundle.stripeProductId, ...fields, ...(image ? { images: [image] } : {}) });
    } catch (createErr) {
      if (!isStripeError(createErr, "resource_already_exists")) throw createErr;
    }
  }
  productReady = { mode, image, at: Date.now() };
}

export type BundlePurchase =
  | { ok: true; firstName: string | null; email: string | null; unlockToken: string | null; livemode: boolean }
  | { ok: false; reason: "invalid" | "unpaid" | "refunded" | "unavailable" };

const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]{10,250}$/;
const TOKEN = /^[A-Za-z0-9_-]{20,100}$/;

/**
 * Confirms with Stripe that a Checkout Session bought the bundle and is paid and
 * not refunded. The session id is the buyer's private key to this order. Throws only on Stripe errors.
 */
export async function verifyBundlePurchase(sessionId: string | null | undefined): Promise<BundlePurchase> {
  if (!sessionId || !SESSION_ID.test(sessionId)) return { ok: false, reason: "invalid" };
  const stripe = getStripe();
  if (!stripe) return { ok: false, reason: "unavailable" };

  let session: Stripe.Checkout.Session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["payment_intent.latest_charge"] });
  } catch (err) {
    if (isStripeError(err, "resource_missing")) return { ok: false, reason: "invalid" };
    throw err;
  }

  if (session.metadata?.product !== bundle.slug) return { ok: false, reason: "invalid" };
  if (!session.livemode && process.env.VERCEL_ENV === "production") return { ok: false, reason: "invalid" };
  if (session.status !== "complete" || session.payment_status !== "paid") return { ok: false, reason: "unpaid" };

  const intent = session.payment_intent;
  if (intent && typeof intent === "object") {
    const charge = intent.latest_charge;
    if (charge && typeof charge === "object" && charge.refunded) return { ok: false, reason: "refunded" };
  }

  const name = session.customer_details?.name?.trim() ?? "";
  const token = session.metadata?.unlock_token ?? "";
  return {
    ok: true,
    firstName: name ? name.split(/\s+/)[0] : null,
    email: session.customer_details?.email?.trim() || null,
    unlockToken: TOKEN.test(token) ? token : null,
    livemode: session.livemode,
  };
}
