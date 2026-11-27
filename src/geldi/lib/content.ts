/**
 * Single source of truth for Geldi Zhara's page at funfit.ai/geldi.
 * Edit copy, links, prices and images here. No component changes needed.
 *
 * Ported 2026-11-28 from Eric English's site (same layout, FunFit colors). Items marked VERIFY
 * still carry Eric's placeholder copy or need Geldi's own facts from the owner.
 */

/** Everything on this page lives under funfit.ai/geldi. Internal links and API calls use this. */
export const base = "/geldi";
/** `${base}${path}` for an internal path such as "/terms" or "/api/checkout". */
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
  handle: "@geldizhara",
  /** This page's own URL (origin + base). Image files are absolute from `origin`. */
  url: `${origin}${base}`,
  launchYear: 2026,
  description:
    "Eric English, 16-year-old bodybuilder from Fredericton, Canada, YoungLA athlete since 13 and co-founder of the FunFit app. Get The Blueprint, his complete training and nutrition guide, plus code ERIC for YoungLA, Prozis and FunFit.",
  location: "Fredericton, Canada → Arizona, USA",
  businessEmail: "collab@influogen.com",
};

/**
 * The business that legally sells The Blueprint: the owner of the live Stripe account (a French
 * company). French law (LCEN) requires these details on the site. The "Seller and legal notice"
 * section on /terms, the footer "Legal notice" link and the operator line in /privacy only
 * appear once legalName is filled in. Empty fields are simply left out.
 */
// From the French company register (Pappers, SIREN 939 602 215), 2026-10-17.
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

/**
 * The company that SELLS the products on this site: the owner of the Stripe account in STRIPE_SECRET_KEY.
 * 2026-10-21: back on the "Eric English" Stripe account (acct_1URUVlAtsU5wqFZv), which belongs to the French
 * company in `seller` above (2026-10-18 → 10-21 it was Influogen LLC, whose account never took a payment).
 * If the key moves to another company's account, change this (Terms + Privacy print it).
 */
export const merchant = {
  legalName: seller.legalName,
  address: seller.address,
  email: site.businessEmail,
};

/** The one code that works everywhere, and the percentages shown next to it. */
export const code = {
  value: "ERIC",
  younglaPercent: "10% off", // VERIFY with YoungLA: Eric's own link.me page says 15%.
};

export const navLinks = [
  { label: "The Blueprint", href: "#plan" },
  { label: "Journey", href: "#journey" },
  { label: "Gallery", href: "#gallery" },
  { label: "Code ERIC", href: "#partners" },
];

export type SocialIcon = "instagram" | "tiktok" | "youtube" | "threads" | "snapchat";
export type Social = {
  label: string;
  handle: string;
  href: string;
  icon: SocialIcon;
};

export const socials: Social[] = [
  {
    label: "Instagram",
    handle: "@ericenglishofficial",
    href: "https://www.instagram.com/ericenglishofficial/",
    icon: "instagram",
  },
  {
    label: "TikTok",
    handle: "@ericthgt",
    href: "https://www.tiktok.com/@ericthgt",
    icon: "tiktok",
  },
  {
    label: "YouTube",
    handle: "@ericenglishofficial",
    href: "https://www.youtube.com/@ericenglishofficial",
    icon: "youtube",
  },
  {
    label: "Threads",
    handle: "@ericthgt",
    href: "https://www.threads.com/@ericthgt",
    icon: "threads",
  },
  {
    label: "Snapchat",
    handle: "@ericenglish2023",
    href: "https://www.snapchat.com/@ericenglish2023",
    icon: "snapchat",
  },
];

/**
 * Photos. Drop files into /public/images and point to them here.
 * `null` renders a designed placeholder until the real photo is added.
 */
export const images = {
  // Portrait 4:5. The YoungLA signing announcement.
  hero: "/crew/geldi.jpg" as string | null, // VERIFY: the FunFit crew photo until the owner sends hero shots
  heroAlt: "Eric English at 13 in a YoungLA athlete jacket, the youngest athlete the brand had signed",
  // Landscape 16:10 slot; portrait photos are cropped from the top so the face stays in frame.
  journey: "/images/journey-dusk.webp" as string | null,
  journeyAlt: "Eric English shirtless at dusk, looking over his shoulder",
  // Gallery photos in order; slot 0 is the large tile. Gallery picks its layout from how many there
  // are (up to 4 = one big + three, no empty tiles; 5 to 7 = the full 7-tile grid). Photos 2-4 added
  // 2026-10-17 from the owner's "more photos" folder (no metadata in the originals).
  gallery: [
    "/images/gallery-locker-room.webp",
    "/images/gallery/eric-1.webp",
    "/images/gallery/eric-2.webp",
    "/images/gallery/eric-3.webp",
  ] as Array<string | null>,
};

export const hero = {
  eyebrow: ["YoungLA athlete", "FunFit co-founder", "Fredericton → Arizona"],
  headline: ["Built", "different."],
  headlineOutline: "Since 13.",
  sub: "I'm Eric English. 16 years old, born in Fredericton, Canada, training out of Arizona. I started with a push-up challenge and a home gym, became the youngest athlete YoungLA ever signed at 13, and co-founded the FunFit app. Everything I've learned is now in one guide: The Blueprint.",
  primaryCta: { label: "Get The Blueprint", href: "#plan" },
  secondaryCta: { label: "Read my journey", href: "#journey" },
};

export const stats = [
  { value: "25M+", label: "Views on one transformation video" },
  { value: "1.4M+", label: "Followers built, 2023 to 2026" },
  { value: "13", label: "Age signed by YoungLA" },
  { value: "Co-founder", label: "FunFit app" },
];

export const marqueeItems = [
  "The Blueprint · out now",
  `Code ${code.value} · ${code.younglaPercent} YoungLA`,
  "FunFit co-founder",
  "Fredericton → Arizona",
  "Youngest YoungLA athlete",
  "25M+ views",
  "Here to inspire",
];

/** The offer: Eric's 43-page guide, sold through Stripe Checkout and delivered as a private PDF. */
export const plan = {
  /** Stable identifiers used by Stripe. Changing these creates a new product in Stripe. */
  slug: "geldi-plan",
  stripeProductId: "funfit-geldi-zhara-plan",
  /** File name buyers get. VERIFY once the plan has its name. */
  downloadName: "Geldi-Zhara-Workout-Plan.pdf",

  name: "The Blueprint",
  tagline: "My complete guide",
  subtitle:
    "Everything I've learned in 3 years, from push-ups in my bedroom to the youngest athlete YoungLA has ever signed. This is everything I'd tell you if we trained together.",
  /** Price in USD. Edit here and Stripe picks up the new price on the next checkout. */
  price: 29.99,
  comparePrice: 57.99,
  pages: 43,
  format: "PDF",
  cover: "/images/plan/cover.webp",
  coverAlt: "The Blueprint by Eric English, book cover",
  /** Public JPG used as the product image on the Stripe checkout page (must be https in production). */
  stripeImage: "/images/plan/cover.jpg",
  highlights: [
    "Start at home: the no-equipment routine I began with",
    "Your first gym program: full body, 3 days a week",
    "My exact weekly split: push, pull, legs and arms, exercise by exercise",
    "How to bulk right: the calorie formula, a full day of eating and a budget shopping list",
    "Progressive overload and effort (RIR), explained simply",
    "Training as a teen: the safety rules nobody told me",
    "Your first 30 days: a checklist to start today",
  ],
  parts: [
    {
      number: "01",
      title: "The Start",
      chapters: ["Who I Am", "How It All Started", "Going Big", "My Transformation", "How to Be Next"],
    },
    {
      number: "02",
      title: "Fuel",
      chapters: [
        "The Foundation",
        "Nutrition",
        "What I Actually Do",
        "How to Bulk Right",
        "A Full Day of Eating",
        "Eating on a Budget",
        "Quick Summary",
        "Supplements",
        "Recovery",
      ],
    },
    {
      number: "03",
      title: "Training",
      chapters: [
        "Training as a Teen",
        "Starting at Home",
        "Your First Gym Program",
        "Progressive Overload",
        "Road to 500",
        "How Hard Is Hard?",
        "My Weekly Split",
        "Push, Pull, Arms & Legs Days",
        "Abs Routine",
      ],
    },
    {
      number: "04",
      title: "The Long Game",
      chapters: [
        "Tracking Progress",
        "How I Track Everything",
        "Mistakes to Avoid",
        "The Mindset",
        "Your First 30 Days",
        "YoungLA",
        "Final Words",
      ],
    },
  ],
  previews: [
    { src: "/images/plan/preview-contents.webp", label: "Contents" },
    { src: "/images/plan/preview-full-day-of-eating.webp", label: "A full day of eating" },
    { src: "/images/plan/preview-push-day.webp", label: "Push day" },
    { src: "/images/plan/preview-first-30-days.webp", label: "Your first 30 days" },
  ],
  /**
   * Required tick box above every buy button. EU buyers keep a 14-day right to cancel a digital
   * download unless they expressly ask for immediate delivery and acknowledge losing that right.
   * The exact wording is saved on each Stripe payment as proof, so keep it accurate if edited.
   */
  withdrawalWaiver:
    "I want my download straight away and understand I lose my 14-day right to cancel once it's delivered.",
  finePrint:
    "Digital PDF, delivered instantly after payment. You confirm at checkout that you want it straight away, so the 14-day right to cancel ends on delivery; faulty files are always put right (see Terms). Educational content, not medical advice. Under 18? Train with a parent or guardian in the loop.",
};

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
/** "$29.99" style formatting for any USD amount. */
export const formatUsd = (amount: number) => usd.format(amount);
/** Savings shown next to the price, computed in cents to avoid float drift. */
export const planSavings =
  (Math.round(plan.comparePrice * 100) - Math.round(plan.price * 100)) / 100;

/**
 * The bundle: The Blueprint + 1 year of FunFit Premium. Sold by `seller` (Influogen SAS) on the SAME
 * Stripe account as the book (owner decision 2026-10-17). After payment, Stripe's webhook on that account
 * notifies FunFit's server (Supabase Edge Function web-purchase-webhook) and the buyer's FunFit account
 * unlocks when they sign in with the same email. The section stays hidden until BUNDLE_SALES_OPEN=1:
 * open it only once the FunFit app versions that understand web purchases are live in both stores, or
 * buyers would pay and still meet the paywall.
 */
export const bundle = {
  /** Stable identifiers. funfitProduct must equal public.web_products.product in Supabase. */
  slug: "geldi-plan-funfit-bundle",
  stripeProductId: "funfit-geldi-zhara-plan-bundle",
  funfitProduct: "geldi_bundle_1y", // VERIFY: needs a matching row in public.web_products before GELDI_BUNDLE_SALES_OPEN

  name: "The Blueprint + FunFit Premium",
  badge: "Best value",
  lead: "My book plus a full year of FunFit, the app I track every set and meal in.",
  /** Price in USD. Edit here; Stripe picks it up on the next checkout. */
  price: 34.99,
  /** FunFit's yearly plan in the App Store and Google Play, for the "bought separately" line. */
  funfitYearlyPrice: 34.99,
  highlights: [
    "The Blueprint: the full 43-page PDF, instant download",
    "1 year of FunFit Premium: AI food scanner, workout tracking, AI coach and body scan",
    "The book also sits in your FunFit account, on my profile",
    "One payment. No subscription, nothing renews",
  ],
  /** Same purpose as plan.withdrawalWaiver, covering the app access too. Saved on each payment. */
  withdrawalWaiver:
    "I want my download and FunFit Premium straight away and understand I lose my 14-day right to cancel once they're delivered.",
  finePrint:
    "FunFit Premium runs for 1 year from the day it unlocks in the FunFit app: sign in with the email you pay with. One payment, no renewal.",
};

/** The book bought here plus a FunFit year bought in the app, in cents to avoid float drift. */
export const bundleSeparately = (Math.round(plan.price * 100) + Math.round(bundle.funfitYearlyPrice * 100)) / 100;
export const bundleSavings = (Math.round(bundleSeparately * 100) - Math.round(bundle.price * 100)) / 100;

/** Where bundle buyers write about FunFit access (the book itself: seller.email). */
export const bundleSupportEmail = "support@funfit.ai";

export const journey = {
  story: [
    "I was born in Fredericton, New Brunswick, Canada. No gym background, no coach, no plan. In May 2023 I tried a push-up challenge from YouTube in my bedroom, training with homemade equipment. That was day one.",
    "I was too young for a commercial gym, so I trained at home and posted the progress. At 13, with around 5,000 followers, my manager reached out on Instagram. He landed my first ever deal, then we flew to Los Angeles and I signed with YoungLA at their gym the same day, the youngest athlete they had ever signed.",
    "After that the big names started showing support, and about 18 months after that first message the community had passed a million. One of my transformation videos passed 25 million views, I trained on camera with Larry Wheels, and I co-founded FunFit so you can track food and training the way I do. Same routine as day one: show up, outwork yesterday, post the proof.",
  ],
  quote: "Here to inspire. I started with a push-up challenge in my bedroom. You can start today.",
  timeline: [
    {
      year: "2010",
      title: "Fredericton, Canada",
      body: "Born February 24, 2010 in Fredericton, New Brunswick. A small city with long winters and not much to do but get after it.",
    },
    {
      year: "May 2023",
      title: "The push-up challenge",
      body: "A YouTube push-up challenge and homemade equipment in my bedroom. No gym access yet, so home workouts it was.",
    },
    {
      year: "2023",
      title: "The first message",
      body: "At 13, with about 5,000 followers, a manager reaches out on Instagram and lands my first ever brand deal.",
    },
    {
      year: "2023",
      title: "Signed by YoungLA at 13",
      body: "A trip to Los Angeles and a signing at the YoungLA gym the same day: the youngest athlete they had ever signed.",
    },
    {
      year: "2025",
      title: "25 million views",
      body: "A transformation video goes viral past 25M views. Trains on camera with Larry Wheels and other big names.",
    },
    {
      year: "2026",
      title: "Co-founding FunFit",
      body: "Launches FunFit with his team: AI food scanning, workout tracking and an in-app AI coach modeled on Eric. Partners with Prozis.",
    },
    {
      year: "Now",
      title: "The Blueprint",
      body: "16 years old, based in Arizona, same routine as day one. Everything I've learned is in The Blueprint, out now.",
    },
  ],
};

export const gallery = {
  instagramHref: "https://www.instagram.com/ericenglishofficial/",
  // Alt text for the photos above, same order (only visible on an empty placeholder tile).
  captions: [
    "Post-session pump",
    "Eric English, photo 2",
    "Eric English, photo 3",
    "Eric English, photo 4",
  ],
};

export const partners = {
  code: code.value,
  youngla: {
    name: "YoungLA",
    tagline: "Apparel partner",
    discount: code.younglaPercent,
    url: "https://www.youngla.com/",
    instagram: "https://www.instagram.com/youngla/",
    logo: "/brands/youngla.webp",
    blurb:
      "The brand that signed me at 13, the youngest athlete they'd ever taken on. Everything I train in. Use my code at checkout on every order.",
    finePrint: "One code per order. Not valid during sitewide sales.",
  },
  funfit: {
    name: "FunFit",
    tagline: "Health & fitness app",
    role: "Co-founded by Eric",
    appStoreUrl: "https://apps.apple.com/us/app/funfit-health-tracker/id6754610107",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.influogen.tboost.ai" as string | null,
    website: "https://www.funfit.ai/",
    instagram: "https://www.instagram.com/funfitapp/",
    logo: "/brands/funfit.png",
    blurb:
      "The app I co-founded. Coaches that train you, not just track you: snap a photo of your meal for macros, log every session, and train with an AI coach modeled on me. Free to download; premium unlocks the full toolkit.",
    features: ["AI food scanner", "Eric's AI coach", "Workout tracking", "Body scan & daily challenges"],
  },
  prozis: {
    name: "Prozis",
    url: "https://www.prozis.com/",
    blurb: "Supplements and nutrition, partner since 2026. Code ERIC at checkout.",
  },
};

/** Structured data so search engines connect this site to Eric's social profiles. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#eric`,
      name: site.name,
      url: site.url,
      image: `${site.url}/opengraph-image`,
      jobTitle: "Fitness athlete and content creator",
      birthPlace: "Fredericton, New Brunswick, Canada",
      homeLocation: "Arizona, United States",
      knowsAbout: ["Bodybuilding", "Calisthenics", "Fitness"],
      sameAs: socials.map((s) => s.href),
    },
    {
      "@type": "Product",
      name: `${plan.name} by ${site.name}`,
      description: plan.subtitle,
      image: `${site.url}${plan.stripeImage}`,
      brand: { "@id": `${site.url}/#eric` },
      offers: {
        "@type": "Offer",
        price: plan.price.toFixed(2),
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${site.url}/#plan`,
      },
    },
  ],
};

export const waitlist = {
  eyebrow: "Stay in the loop",
  title: "Be first for the next drop.",
  sub: "New programs, launch pricing and the occasional update from me. No spam, ever.",
};
