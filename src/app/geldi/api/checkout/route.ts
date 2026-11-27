import { NextResponse, type NextRequest } from "next/server";
import { base, plan, bundle, site } from "@/geldi/lib/content";
import { PLAN_AMOUNT, ensurePlanProduct } from "@/geldi/lib/plan-store";
import { BUNDLE_AMOUNT, bundleSalesOpen, ensureBundleProduct, newUnlockToken } from "@/geldi/lib/bundle-store";
import { getStripe } from "@/geldi/lib/stripe";
import { clientIp, isCrossSite, rateLimited } from "@/geldi/lib/rate-limit";

export const maxDuration = 20;

/**
 * Bank debits and vouchers settle days later, which breaks the instant download, so they are
 * excluded. Cards, wallets (Apple Pay, Google Pay, Link) and instant methods stay available.
 */
const DELAYED_METHODS = [
  "us_bank_account",
  "customer_balance",
  "sepa_debit",
  "bacs_debit",
  "au_becs_debit",
  "acss_debit",
  "nz_bank_account",
  "payto",
  "boleto",
  "oxxo",
  "konbini",
  "multibanco",
  "sofort",
];

/**
 * The bundle (the plan + 1 year of FunFit Premium), on the same Stripe account as the plan. The buyer's
 * email is what unlocks their FunFit account; the unlock token is the order page's fallback button.
 * FunFit's server learns about the payment from Stripe's webhook (metadata.funfit_product).
 */
async function createBundleSession(pageUrl: string, requestOrigin: string, consent: Record<string, string>) {
  const stripe = getStripe();
  if (!stripe) return null;
  await ensureBundleProduct(stripe, requestOrigin);
  const tax = process.env.GELDI_BUNDLE_AUTOMATIC_TAX?.trim() === "1";
  const shared = { product: bundle.slug, funfit_product: bundle.funfitProduct, ...consent };
  return stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: BUNDLE_AMOUNT,
          product: bundle.stripeProductId,
          // With Stripe Tax on, the advertised price stays the total the buyer pays.
          ...(tax ? { tax_behavior: "inclusive" as const } : {}),
        },
      },
    ],
    ...(tax ? { automatic_tax: { enabled: true } } : {}),
    success_url: `${pageUrl}/thank-you?kind=bundle&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${pageUrl}#bundle`,
    customer_creation: "always",
    billing_address_collection: "auto",
    excluded_payment_method_types: DELAYED_METHODS,
    metadata: { ...shared, unlock_token: newUnlockToken() },
    payment_intent_data: {
      description: `${bundle.name} (1 year) via ${site.name}`,
      metadata: shared,
    },
    custom_text: {
      submit: {
        message:
          "Instant PDF download right after payment. Then sign in to the FunFit app with this email and your year of Premium unlocks. One payment, nothing renews. As you confirmed, the 14-day right to cancel ends once both are available.",
      },
    },
    branding_settings: {
      display_name: site.name,
      background_color: "#ffffff",
      button_color: "#09090f",
      border_style: "rounded",
      font_family: "inter",
    },
  });
}

/**
 * Starts a Stripe Checkout Session for Geldi's plan, or for the bundle when product=bundle.
 * - fetch() with `accept: application/json` → { ok, url } (the buy button redirects itself)
 * - plain form post (no JavaScript) → 303 redirect straight to Stripe
 * Both send the buy button's required tick box (consent=withdrawal-waiver); without it no session starts.
 */
export async function POST(req: NextRequest) {
  const wantsJson = req.headers.get("accept")?.includes("application/json") ?? false;
  const fail = (error: string, status: number, reason = "unavailable") =>
    wantsJson
      ? NextResponse.json({ ok: false, error }, { status })
      : NextResponse.redirect(new URL(`${base}?checkout=${reason}#plan`, req.url), 303);

  if (isCrossSite(req)) return fail("Forbidden", 403);
  if (rateLimited(`checkout:${clientIp(req)}`, 10)) return fail("Too many tries. Give it a minute.", 429);

  // The buyer's express request for immediate delivery, which ends the EU 14-day right to cancel.
  const form = await req.formData().catch(() => null);
  const isBundle = form?.get("product") === "bundle";
  if (form?.get("consent") !== "withdrawal-waiver") {
    return fail("Tick the box to confirm you want your download straight away.", 400, "consent");
  }
  const consent = {
    withdrawal_waiver: isBundle ? bundle.withdrawalWaiver : plan.withdrawalWaiver,
    withdrawal_waiver_at: new Date().toISOString(),
  };

  // Production always sends buyers back to funfit.ai/geldi; previews and local dev use their own host.
  const requestOrigin = req.nextUrl.origin;
  const pageUrl =
    process.env.VERCEL_ENV === "production" && site.url.startsWith("https://") ? site.url : `${requestOrigin}${base}`;

  if (isBundle) {
    if (!bundleSalesOpen()) return fail("The bundle isn't on sale yet.", 404);
    try {
      const session = await createBundleSession(pageUrl, requestOrigin, consent);
      if (!session) {
        console.error("[checkout] Stripe is not configured for this deployment");
        return fail("Checkout isn't connected yet. Please try again soon.", 503);
      }
      if (!session.url) throw new Error("Checkout Session returned no URL");
      return wantsJson ? NextResponse.json({ ok: true, url: session.url }) : NextResponse.redirect(session.url, 303);
    } catch (err) {
      console.error("[checkout] bundle failed:", err instanceof Error ? `${err.name}: ${err.message}` : err);
      return fail("Checkout is unavailable right now. Try again in a minute.", 502);
    }
  }

  const stripe = getStripe();
  if (!stripe) {
    console.error("[checkout] Stripe is not configured for this deployment");
    return fail("Checkout isn't connected yet. Please try again soon.", 503);
  }

  try {
    await ensurePlanProduct(stripe, requestOrigin);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: { currency: "usd", unit_amount: PLAN_AMOUNT, product: plan.stripeProductId },
        },
      ],
      success_url: `${pageUrl}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${pageUrl}#plan`,
      customer_creation: "always",
      billing_address_collection: "auto",
      excluded_payment_method_types: DELAYED_METHODS,
      // The consent wording and time are kept on the payment as proof of the request for immediate delivery.
      metadata: { product: plan.slug, ...consent },
      payment_intent_data: {
        description: `${plan.name} by ${site.name} (digital PDF)`,
        metadata: { product: plan.slug, ...consent },
      },
      custom_text: {
        submit: {
          message:
            "Instant PDF download right after payment. As you confirmed, the 14-day right to cancel ends once your download is available. Faulty file? We'll put it right.",
        },
      },
      // Checkout shows "Geldi Zhara" at the top instead of the Stripe account name, in FunFit's colors.
      branding_settings: {
        display_name: site.name,
        background_color: "#ffffff",
        button_color: "#09090f",
        border_style: "rounded",
        font_family: "inter",
      },
    });
    if (!session.url) throw new Error("Checkout Session returned no URL");
    return wantsJson ? NextResponse.json({ ok: true, url: session.url }) : NextResponse.redirect(session.url, 303);
  } catch (err) {
    console.error("[checkout] failed:", err instanceof Error ? `${err.name}: ${err.message}` : err);
    return fail("Checkout is unavailable right now. Try again in a minute.", 502);
  }
}
