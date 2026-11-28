/**
 * Every English word on Geldi's page (funfit.ai/geldi). copy/fr.ts has the same shape, so TypeScript
 * flags any line that exists in one language but not the other. DRAFT: VERIFY lines need Geldi's and
 * his manager's OK. Shared facts (links, codes, prices) are in ../shared.ts.
 */
import { code, partners, plan as planFacts, site } from "../shared";

const planName = "The Blueprint";
const off = (percent: number) => `${percent}% off`;

export const en = {
  lang: "en",
  /** For prices and numbers. */
  numberLocale: "en-US",
  ogLocale: "en_US",
  /** Stripe Checkout's language. */
  stripeLocale: "en" as "en" | "fr",
  /** Hidden hint on links that open a new tab. */
  newTab: " (opens in new tab)",
  off,
  /** "USD" next to prices. */
  currency: "USD",

  meta: {
    title: planFacts.ready ? `${site.name} — ${planName} on FunFit` : `${site.name} on FunFit — workout plan coming soon`,
    description: `${site.name}, 16-year-old Albanian bodybuilder based in France and coach on the FunFit app. His workout plan is coming soon. Code ${code.value} saves ${partners.youngla.percent}% at YoungLA and ${partners.funfit.percent}% on FunFit.`,
    keywords: ["Geldi Zhara", "geldizhara", "workout plan", "bodybuilding", "FunFit", "code GELDI"],
    ogAlt: `${site.name} on FunFit: workout plan, journey & code ${code.value}`,
  },

  location: "Albanian · based in France",

  langSwitch: { label: "FR", name: "Français", aria: "Lire cette page en français" },

  nav: {
    skip: "Skip to content",
    backToTop: `${site.name}, back to top`,
    onFunfit: "on FunFit",
    primary: "Primary",
    mobile: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    links: [
      { label: "The plan", href: "#plan" },
      { label: "Journey", href: "#journey" },
      { label: "Gallery", href: "#gallery" },
      { label: `Code ${code.value}`, href: "#partners" },
    ],
  },

  /** The page's main call to action: the plan once it's on sale, the waitlist until then. */
  mainCta: planFacts.ready ? { label: `Get ${planName}`, href: "#plan" } : { label: "Get notified", href: "#waitlist" },

  hero: {
    // Three short lines; a longer outline line wraps to a fourth on desktop.
    headline: ["Road", "to pro."],
    headlineOutline: "At 16.",
    sub: "I'm Geldi Zhara: 16, Albanian, training in France. I started lifting about two years ago with one goal, turning pro, and I've posted the whole journey since. Now I'm putting the way I train into one plan you can follow.",
    secondaryCta: { label: "Read my journey", href: "#journey" },
    /** Pill on the photo's top-left corner. */
    pill: `Code ${code.value} · ${off(code.younglaPercent)} YoungLA`,
    /** Card on the photo's bottom-right corner. */
    card: { label: "On the FunFit app", value: "Train with me" }, // VERIFY: Geldi's coach profile is live in FunFit
    photoAlt: "Geldi Zhara in a black tank top, mid-session in the gym",
    photoPlaceholder: "Hero photo coming soon",
  },

  statsLabel: "Key stats",
  stats: [
    { value: "180K+", label: "Followers on Instagram, TikTok & YouTube" }, // 88.6K + 90.7K + 4.6K, Nov 2026
    { value: "5.5M+", label: "Likes on TikTok" },
    { value: "16", label: "Years old" },
    { value: "FunFit", label: "Coach on the app" },
  ],

  marquee: {
    items: [
      planFacts.ready ? `${planName} · out now` : "Workout plan · coming soon",
      `Code ${code.value} · ${off(code.younglaPercent)} YoungLA`,
      `Code ${code.value} · ${off(partners.funfit.percent)} FunFit`,
      "Road to pro",
      "180K+ followers",
      "No days off",
      "FunFit coach",
    ],
    play: "Play ticker",
    pause: "Pause ticker",
  },

  plan: {
    name: planName,
    tagline: "My complete guide",
    /** Under the section title while the plan is on sale. */
    lead: "My 5-day split, how I eat and how I recover, written down so you can follow it from day one.",
    subtitle: "Everything I've learned after 2 years in the gym: my 5-day split, food and recovery.",
    coverAlt: `${planName} by ${site.name}, cover`,
    /** What's inside, taken from the PDF (29 pages). */
    highlights: [
      "My full 5-day split: every exercise, with sets and reps",
      "How I eat: the basics and how to build a plate, no calorie counting",
      "Recovery, rest days and the daily stomach vacuum",
      "Where it started, my dad, and the road to pro",
    ] as string[],
    /** The book's 15 chapters (its contents page), grouped in 4 for the page. */
    parts: [
      { number: "01", title: "The Start", chapters: ["Where it started", "My dad", "Then & now"] },
      { number: "02", title: "The Foundation", chapters: ["The foundation", "Nutrition", "Recovery", "Before you train"] },
      { number: "03", title: "The Split", chapters: ["My weekly split", "Pull days", "Leg days", "Push day"] },
      { number: "04", title: "The Rest", chapters: ["The weekend", "Abs & vacuum", "The road to pro", "Thank you"] },
    ] as Array<{ number: string; title: string; chapters: string[] }>,
    previews: [
      { src: "/geldi/plan/preview-contents.webp", label: "Contents" },
      { src: "/geldi/plan/preview-build-your-plate.webp", label: "Build your plate" },
      { src: "/geldi/plan/preview-weekly-split.webp", label: "My weekly split" },
      { src: "/geldi/plan/preview-pull-day.webp", label: "Pull 1 · Monday" },
    ] as Array<{ src: string; label: string }>,
    /** "Where to start" on the order page: page reference + one line each. */
    startHere: [
      { page: "p. 13", text: "Read Before you train first. It's one page, and it matters." },
      { page: "p. 14", text: "See the week at a glance. New to the gym? Same exercises, fewer sets, light weights." },
      { page: "p. 08", text: "Read the nutrition pages, then start with Pull 1 on page 16." },
    ] as Array<{ page: string; text: string }>,
    /**
     * Required tick box above every buy button. EU buyers keep a 14-day right to cancel a digital
     * download unless they expressly ask for immediate delivery and acknowledge losing that right.
     * The exact wording is saved on each Stripe payment as proof, so keep it accurate if edited.
     */
    withdrawalWaiver:
      "I want my download straight away and understand I lose my 14-day right to cancel once it's delivered.",
    finePrint:
      "Digital PDF, delivered instantly after payment. You confirm at checkout that you want it straight away, so the 14-day right to cancel ends on delivery; faulty files are always put right (see Terms). Educational content, not medical advice. Under 18? Train with a parent or guardian in the loop.",
    comingSoon: {
      badge: "Coming soon",
      teaser:
        "How I actually train, written down so you can follow it from day one. It isn't out yet, but you can be first in line.",
      eyebrow: "Not out yet",
      title: "Get it first.",
      body: `Leave your email and you'll hear the moment it's out. Until then, train with me on FunFit and follow the sessions on ${site.handle}.`,
      cta: "Get notified",
    },
    offerEyebrow: "The offer",
    outNow: "Out now",
    inside: "Inside the plan",
    partsPages: (parts: number, pages: number) => `${parts} parts · ${pages} pages`,
    previewAlt: (label: string) => `${planName} preview: ${label}`,
    buy: (price: string) => `Get ${planName} · ${price}`,
    regularPrice: "Regular price ",
    saveToday: (amount: string) => `Save ${amount} USD today`,
    checkoutNote: "Secure checkout by Stripe · Instant download",
    orPlanOnly: (price: string) => `or the plan only, ${price}`,
  },

  bundle: {
    name: `${planName} + FunFit Premium`,
    badge: "Best value",
    lead: "My plan plus a full year of FunFit, the app I coach on.",
    highlights: [
      `${planName}: the full PDF, instant download`,
      "1 year of FunFit Premium: AI food scanner, workout tracking, AI coach and body scan",
      "The plan also sits in your FunFit account, on my profile", // VERIFY with the FunFit team
      "One payment. No subscription, nothing renews",
    ],
    /** Same purpose as plan.withdrawalWaiver, covering the app access too. Saved on each payment. */
    withdrawalWaiver:
      "I want my download and FunFit Premium straight away and understand I lose my 14-day right to cancel once they're delivered.",
    finePrint:
      "FunFit Premium runs for 1 year from the day it unlocks in the FunFit app: sign in with the email you pay with. One payment, no renewal.",
    buy: (price: string) => `Get the bundle · ${price}`,
    separately: "separately",
    boughtSeparately: "Bought separately ",
    save: (amount: string) => `Save ${amount} USD`,
    checkoutNote: "Secure checkout by Stripe · ",
  },

  offer: {
    choose: "Choose what to get",
    bundleToggle: "Plan + FunFit app",
    bundleEyebrow: "The plan + 1 year of the app",
    planToggle: "Plan only",
    appIconAlt: "FunFit app icon",
    premiumYear: "1 year Premium",
    parts: (n: number) => `${n} parts`,
    pages: (n: number) => `${n} pages`,
    plusApp: "+ FunFit app",
    secure: "Secure checkout by Stripe",
    instant: "Instant download",
    phones: "iPhone and Android",
    pagesFormat: (pages: number, format: string) => `${pages}-page ${format}`,
  },

  buy: {
    unavailable: "Checkout couldn't start. Please try again in a minute.",
    consentNeeded: "Tick the box above to confirm you want your download straight away.",
    timeout: "That took too long. Check your connection and try again.",
    opening: "Opening secure checkout",
    terms: "Terms",
  },

  journey: {
    eyebrow: "The story",
    title: "My journey",
    photoAlt: "Geldi Zhara training",
    /** Draft from his channels. VERIFY every line with Geldi and his manager, especially the years. */
    story: [
      "I'm Albanian, based in France. About two years ago I started lifting with no coach and no plan, only a goal I've said out loud since day one: turn pro.",
      "So I filmed everything. Every session went up on TikTok, Instagram and YouTube, the good days and the hard ones, and people started following along. Today more than 180,000 of you watch the journey.",
      "Along the way I've trained on camera with ImTarzan and Nassim Sahili, and joined FunFit as a coach so you can train with me in the app. Same routine as day one: show up, train hard, post the proof.",
    ],
    quote: "Two years ago I had no plan. Now I'm writing yours.",
    timeline: [
      { year: "2024", title: "Day one", body: "Starts lifting with no coach and no plan, and opens his YouTube channel to film it." },
      {
        year: "2024–25",
        title: "Every session online",
        body: "Every workout goes up on TikTok and Instagram. 5.5 million TikTok likes later, the community is still growing.",
      },
      {
        year: "2025",
        title: "On camera with the big names",
        body: "Trains on camera with ImTarzan and Nassim Sahili, two of the biggest names in French fitness.",
      },
      { year: "2026", title: "FunFit coach", body: "Joins FunFit, the app for tracking food and training, as a coach you can train with." },
      { year: "Now", title: "The plan", body: "16 years old and writing down exactly how he trains, so you can follow it too." },
      { year: "Next", title: "Turn pro", body: "The goal hasn't changed since day one." },
    ],
  },

  gallery: {
    eyebrow: "On camera",
    title: "Gallery",
    lead: "Shoots, gym days and the in-between. The feed, without the algorithm.",
    more: "More on Instagram",
    follow: `Follow ${site.firstName}`,
    photoAlt: (i: number) => `${site.name}, photo ${i}`,
    /** Alt text for the photos in shared.ts images.gallery, same order. */
    captions: [] as string[],
  },

  partners: {
    eyebrow: `Code ${code.value}`,
    title: "Partners & discounts",
    lead: "The brands I actually use, and FunFit, the app I coach on. My codes save you money on all three.",
    useCode: "Use code",
    onInstagram: " on Instagram",
    youngla: {
      tagline: "Apparel",
      logoAlt: "YoungLA logo",
      blurb: "What I train in, on and off camera. Use my code at checkout on every order.",
      finePrint: "One code per order. Not valid during sitewide sales.",
      shop: "Shop YoungLA",
    },
    funfit: {
      tagline: "Health & fitness app",
      role: `${site.firstName} coaches on FunFit`,
      iconAlt: "FunFit app icon",
      blurb:
        "The app I coach on. Snap a photo of your meal for the macros, log every session and train with me inside the app. Free to download; Premium unlocks the full toolkit.",
      features: ["AI food scanner", `Train with ${site.firstName}`, "Workout tracking", "Body scan & daily challenges"],
      instagramTitle: "FunFit on Instagram",
      freeLead: "Free to download. Code",
      freeTail: (discount: string) => `takes ${discount} inside the app.`,
    },
    extra: {
      line: (codeValue: string, discount: string) => `Elbow wraps: code ${codeValue} for ${discount}`,
      shop: (name: string) => `Shop ${name}`,
    },
  },

  copyCode: {
    copy: "Copy code",
    copied: "Copied",
    selectAndCopy: (value: string) => `Select & copy ${value}`,
    copiedStatus: (value: string) => `Code ${value} copied to clipboard`,
    failedStatus: "Copy failed, select the code manually",
  },

  waitlist: {
    eyebrow: "Stay in the loop",
    title: planFacts.ready ? "Be first for the next drop." : "Be first when the plan drops.",
    sub: planFacts.ready
      ? "New programs and the occasional update from me. No spam, ever."
      : "Join the list and you'll hear first when my workout plan is out, plus the odd update from me. No spam, ever.",
    name: "Your name",
    email: "Your email",
    submit: "Get on the list",
    sending: "Sending",
    done: "You're on the list. Watch your inbox.",
    note: "No spam — only drops worth your time · 15+ to join, or with a parent's OK",
    tooMany: "Too many tries. Give it a minute.",
    tooLong: "That's too much text. Keep it short.",
    generic: "Something went wrong. Try again in a moment.",
    timeout: "That took too long. Check your connection and try again.",
  },

  footer: {
    role: "Coach on FunFit",
    business: "Business inquiries:",
    privacy: "Privacy",
    terms: "Terms",
    legal: "Legal notice",
    nav: "Footer",
    rights: "All rights reserved.",
    partOf: "Part of",
    trademarks: "YoungLA and Trenzone are trademarks of their respective owners.",
  },

  legal: {
    back: "Back home",
    updated: (date: string) => `Last updated ${date}`,
    date: "November 2026",
    termsTitle: "Terms of Service",
    termsDescription: `Terms for buying and using ${planName} by ${site.name}.`,
    privacyTitle: "Privacy Policy",
    privacyDescription: `How ${site.name}'s page on FunFit handles waitlist and purchase data.`,
  },

  /** The order page (/thank-you) after Stripe. */
  order: {
    title: "Your order",
    back: "Back home",
    problems: {
      invalid: {
        title: "We couldn't find that order.",
        body: "This link doesn't include a valid order. Use the link you were sent to right after paying, or email us the address you paid with and we'll send you your copy.",
      },
      unpaid: {
        title: "Your payment is still processing.",
        body: "Your bank is still confirming the payment. Refresh this page in a minute and your download will be here.",
      },
      refunded: {
        title: "This order was refunded.",
        body: "The download is no longer available for this order. If that's a mistake, email us and we'll sort it out.",
      },
      unavailable: {
        title: "Downloads are temporarily unavailable.",
        body: "Your purchase is safe. Try again in a few minutes, or email us the address you paid with.",
      },
    },
    refresh: "Refresh",
    see: (product: string) => `See ${product}`,
    emailUs: "Email us",
    emailSubject: (product: string) => `${product} order`,
    confirmed: "Order confirmed",
    test: "Test purchase",
    youreIn: (firstName: string | null) => `You're in${firstName ? `, ${firstName}` : ""}.`,
    ready: `Your copy of ${planName} is ready. Download it now and keep it on your phone so it's with you in the gym.`,
    download: `Download ${planName} (PDF)`,
    keepLink: "Bookmark this page: this link is your copy, so keep it somewhere safe and please don't share it. Lost it? Email",
    keepLinkTail: "from the address you paid with.",
    waiverDone:
      "You asked for immediate access at checkout, so the 14-day right to cancel ended when your download became available. A faulty file is always put right (see",
    terms: "Terms",
    whereToStart: "Where to start",
    partnerBox: (funfitDiscount: string, younglaDiscount: string) =>
      `Train with me and track every set and meal in FunFit, and gear up at YoungLA. Code ${code.value} takes ${funfitDiscount} on FunFit and ${younglaDiscount} at YoungLA.`,
    bundle: {
      intro: "Two things to grab: your plan right now, and your year of FunFit Premium in the app.",
      step: (n: number) => `Step ${n}`,
      planTitle: "Your plan",
      planNote: `Bookmark this page: this link is your copy, so please don't share it. The plan is also waiting in your FunFit account, on ${site.firstName}'s profile.`,
      appTitle: "Your year of FunFit Premium",
      appLead: "Download FunFit and sign in with",
      appEmailFallback: "the email you paid with",
      appTail: ". Premium unlocks by itself, and your year starts that day.",
      otherEmail:
        "Signed in with Apple and hid your email, or already use FunFit with another email? Open this page on that phone, with FunFit installed and signed in, and tap:",
      unlock: "Unlock FunFit on this phone",
      footer:
        "One payment, nothing renews. You asked for immediate access at checkout, so the 14-day right to cancel ended once your download and FunFit Premium became available. Anything not working? Email",
      footerTail: "from the address you paid with (see",
    },
  },

  /** Messages the API routes send back (the visitor sees them). */
  api: {
    tooMany: "Too many tries. Give it a minute.",
    notOut: "The plan isn't out yet. Join the list to hear first.",
    consent: "Tick the box to confirm you want your download straight away.",
    bundleClosed: "The bundle isn't on sale yet.",
    notConnected: "Checkout isn't connected yet. Please try again soon.",
    checkoutDown: "Checkout is unavailable right now. Try again in a minute.",
    stripeSubmit:
      "Instant PDF download right after payment. As you confirmed, the 14-day right to cancel ends once your download is available. Faulty file? We'll put it right.",
    stripeSubmitBundle:
      "Instant PDF download right after payment. Then sign in to the FunFit app with this email and your year of Premium unlocks. One payment, nothing renews. As you confirmed, the 14-day right to cancel ends once both are available.",
    tooManyDownloads: "Too many downloads. Try again in a minute.",
    downloadsDown: "Downloads are temporarily unavailable. Try again in a minute.",
    fileMissing: "The download is temporarily unavailable. Email us and we will send it.",
    invalidRequest: "Invalid request",
    tooLarge: "Request too large",
    badEmail: "Enter a valid email",
    busy: "Lots of signups right now. Try again in a minute.",
    saveFailed: "Could not save that. Try again in a moment.",
    listNotOpen: `The list opens soon. Follow ${site.handle} for the drop.`,
    listDown: "Temporarily unavailable. Try again later.",
  },
};

export type Copy = typeof en;
