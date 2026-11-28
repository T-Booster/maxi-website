import "server-only";
import Stripe from "stripe";

let client: Stripe | undefined;

const isLiveKey = (key: string) => key.startsWith("sk_live_") || key.startsWith("rk_live_");

/**
 * Stripe client from GELDI_STRIPE_SECRET_KEY (Geldi's own Stripe account, not FunFit's), created lazily so the site still builds and renders
 * when the key is not configured (checkout then reports itself as unavailable).
 */
export function getStripe(): Stripe | null {
  const key = process.env.GELDI_STRIPE_SECRET_KEY?.trim();
  if (!key) return null;
  // Never take real money from a Vercel preview deployment, even if the live key leaks into it.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production" && isLiveKey(key)) {
    console.error("[stripe] live key ignored outside the production deployment");
    return null;
  }
  client ??= new Stripe(key, {
    appInfo: { name: "FunFit Geldi Zhara page" },
    maxNetworkRetries: 2,
    timeout: 15_000,
  });
  return client;
}

/** "live" or "test", from the key prefix. */
export function stripeMode(): "live" | "test" {
  return isLiveKey(process.env.GELDI_STRIPE_SECRET_KEY?.trim() ?? "") ? "live" : "test";
}

export function isStripeError(err: unknown, code: string) {
  return typeof err === "object" && err !== null && (err as { code?: unknown }).code === code;
}
