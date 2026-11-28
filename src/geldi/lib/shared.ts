/**
 * Facts about Geldi Zhara's page that are the same in every language: paths, links, codes, prices,
 * Stripe identifiers, the seller. The words on the page live in copy/en.ts and copy/fr.ts.
 *
 * Copy written 2026-11-28 from Geldi's own public channels (Instagram @geldizhara, TikTok
 * @geldizhara_off, YouTube @geldi_zhara). It is a DRAFT: Geldi and his manager approve it before
 * launch. Items marked VERIFY need their confirmation. Geldi is 16, so the copy deliberately leaves
 * out: body measurements and lift numbers, natural/enhanced talk, "biggest 16-year-old" claims, his
 * gym, school and family.
 */

/** Everything on this page lives under funfit.ai/geldi (French: /geldi/fr). API routes are shared. */
export const base = "/geldi";
/** `${base}${path}` for a shared path such as "/api/checkout". Pages use pagePath() in i18n.ts. */
export const withBase = (path: string) => `${base}${path}`;

/**
 * funfit.ai's origin, from the environment so share cards, canonical and Stripe return links point at
 * the live host. On Vercel the project's production domain (www.funfit.ai) is exposed automatically.
 */
export const origin = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const site = {
  name: "Geldi Zhara",
  firstName: "Geldi",
  handle: "@geldizhara",
  /** The English page's URL (origin + base). Image files are absolute from `origin`. */
  url: `${origin}${base}`,
  launchYear: 2026,
  /** From his Instagram bio. */
  businessEmail: "geldi@influogen.com",
};

/**
 * The business that legally sells the plan: the owner of the "Geldi Zhara" Stripe account (the
 * account in GELDI_STRIPE_SECRET_KEY). French law (LCEN) requires these details on the site. The
 * "Seller and legal notice" section on /terms, the footer "Legal notice" link and the operator line
 * in /privacy only appear once legalName is filled in. Empty fields are simply left out.
 */
// From the French company register (Pappers, SIREN 939 602 215), 2026-10-17.
// VERIFY: the Geldi Zhara Stripe account must be opened under this same company.
export const seller = {
  legalName: "Influogen SAS",
  legalForm: "société par actions simplifiée",
  shareCapital: "€1.00",
  address: "5 rue Élisa Lemonnier, 75012 Paris, France", // registered office
  registration: "RCS Paris 939 602 215 (SIRET 939 602 215 00013)",
  vat: "FR43939602215",
  publicationDirector: "Alexandre Racoceanu-Valembois, Président", // the company's legal representative
  email: site.businessEmail,
  host: "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States",
};

/** The company that SELLS the products on this page (Terms + Privacy print it). */
export const merchant = {
  legalName: seller.legalName,
  address: seller.address,
  email: site.businessEmail,
};

/** Geldi's main code, shown in the hero and the ticker. Each partner's own code is in `partners`. */
export const code = {
  value: "GELDI",
  younglaPercent: 15, // from his captions; VERIFY with YoungLA
};

export type SocialIcon = "instagram" | "tiktok" | "youtube" | "threads" | "snapchat";
export type Social = {
  label: string;
  handle: string;
  href: string;
  icon: SocialIcon;
};

export const socials: Social[] = [
  { label: "Instagram", handle: "@geldizhara", href: "https://www.instagram.com/geldizhara/", icon: "instagram" },
  { label: "TikTok", handle: "@geldizhara_off", href: "https://www.tiktok.com/@geldizhara_off", icon: "tiktok" },
  { label: "YouTube", handle: "@geldi_zhara", href: "https://www.youtube.com/@geldi_zhara", icon: "youtube" },
];

/**
 * Photos. Put Geldi's files in /public/geldi/images and point to them here (alt text: copy files).
 * The journey photo is left out while it is null; the gallery hides until it has a photo.
 */
export const images = {
  // Portrait 4:5 slot; this square crew photo is cropped at the sides. VERIFY: swap for a hero shot.
  hero: "/crew/geldi.jpg" as string | null,
  // Landscape 16:10 slot; portrait photos are cropped from the top so the face stays in frame.
  journey: null as string | null,
  // Gallery photos in order; slot 0 is the large tile. Up to 4 = one big + three; 5 to 7 = the full grid.
  gallery: [] as Array<string | null>,
};

/**
 * The offer. `ready: false` until the PDF, its name and price arrive: the plan section then shows a
 * "coming soon" card that points to the waitlist, the checkout refuses to start, and the bundle stays
 * closed. Set `ready: true` only once private/geldi/plan.pdf.enc, GELDI_PDF_KEY, GELDI_STRIPE_SECRET_KEY
 * and the plan text in both copy files are all in place.
 */
export const plan = {
  /**
   * The Blueprint arrived 2026-11-28 (29 pages, encrypted in private/geldi/plan.pdf.enc). Until
   * GELDI_STRIPE_SECRET_KEY and GELDI_PDF_KEY are in Vercel, the buy button answers "not connected".
   */
  ready: true,
  /** Stable identifiers used by Stripe. Changing these creates a new product in Stripe. */
  slug: "geldi-plan",
  stripeProductId: "funfit-geldi-zhara-plan",
  /** File name buyers get. */
  downloadName: "The-Blueprint-Geldi-Zhara.pdf",
  /** Price in USD (confirmed $29.99 on 2026-11-28). Edit here and Stripe picks up the new price on the next checkout. */
  price: 29.99,
  comparePrice: 39.99,
  pages: 29,
  format: "PDF",
  /** Page 1 of the PDF (1100x1557); previews are pages 3, 10, 14 and 16 (640x906). */
  cover: "/geldi/plan/cover.webp",
  /** Public JPG used as the product image on the Stripe checkout page (must be https in production). */
  stripeImage: "/geldi/plan/cover.jpg",
};

/** Savings shown next to the price, computed in cents to avoid float drift. */
export const planSavings = (Math.round(plan.comparePrice * 100) - Math.round(plan.price * 100)) / 100;

/**
 * The bundle: the plan + 1 year of FunFit Premium, on the same Stripe account as the plan. After
 * payment, Stripe's webhook on that account notifies FunFit's server and the buyer's FunFit account
 * unlocks when they sign in with the same email. Hidden until the plan is ready AND
 * GELDI_BUNDLE_SALES_OPEN=1. VERIFY with the FunFit team before opening: the webhook on the Geldi
 * Stripe account and a matching row in public.web_products.
 */
export const bundle = {
  /** Stable identifiers. funfitProduct must equal public.web_products.product in Supabase. */
  slug: "geldi-plan-funfit-bundle",
  stripeProductId: "funfit-geldi-zhara-plan-bundle",
  funfitProduct: "geldi_bundle_1y", // VERIFY: needs a matching row in public.web_products
  /** Price in USD. Edit here; Stripe picks it up on the next checkout. VERIFY */
  price: 34.99,
  /** FunFit's yearly plan in the App Store and Google Play, for the "bought separately" line. */
  funfitYearlyPrice: 34.99,
};

/** The plan bought here plus a FunFit year bought in the app, in cents to avoid float drift. */
export const bundleSeparately = (Math.round(plan.price * 100) + Math.round(bundle.funfitYearlyPrice * 100)) / 100;
export const bundleSavings = (Math.round(bundleSeparately * 100) - Math.round(bundle.price * 100)) / 100;

/** Where bundle buyers write about FunFit access (the plan itself: seller.email). */
export const bundleSupportEmail = "support@funfit.ai";

export const gallery = {
  instagramHref: "https://www.instagram.com/geldizhara/",
};

/** Codes from Geldi's own captions (Nov 2026). VERIFY each with the brand before launch. */
export const partners = {
  code: code.value,
  youngla: {
    name: "YoungLA",
    code: "GELDI",
    percent: 15,
    url: "https://www.youngla.com/",
    instagram: "https://www.instagram.com/youngla/",
    logo: "/geldi/brands/youngla.webp",
  },
  funfit: {
    name: "FunFit",
    code: "GELDI",
    percent: 10,
    appStoreUrl: "https://apps.apple.com/us/app/funfit-health-tracker/id6754610107",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.influogen.tboost.ai" as string | null,
    website: "https://www.funfit.ai/",
    instagram: "https://www.instagram.com/funfitapp/",
    logo: "/media/funfit-app-icon-512.png",
  },
  /** The small strip under the two cards. */
  extra: {
    name: "Trenzone",
    code: "GELDI10",
    percent: 15,
    url: null as string | null, // VERIFY: Trenzone's shop link
  },
};
