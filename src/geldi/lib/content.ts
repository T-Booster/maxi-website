/**
 * Entry point for Geldi Zhara's page at funfit.ai/geldi (English) and funfit.ai/geldi/fr (French).
 * - Facts shared by both languages (links, codes, prices, Stripe ids, seller): ./shared.ts
 * - The words on the page: ./copy/en.ts and ./copy/fr.ts (same shape, checked by TypeScript)
 * Components take a `lang` prop and read their words with getCopy(lang).
 */
import { en, type Copy } from "./copy/en";
import { fr } from "./copy/fr";
import { type Lang, pagePath } from "./i18n";
import { images, origin, plan, site, socials } from "./shared";

export * from "./shared";
export * from "./i18n";
export type { Copy };

const copies: Record<Lang, Copy> = { en, fr };

/** All the words for one language. */
export const getCopy = (lang: Lang): Copy => copies[lang];

const priceFormats: Record<Lang, Intl.NumberFormat> = {
  en: new Intl.NumberFormat(en.numberLocale, { style: "currency", currency: "USD", currencyDisplay: "narrowSymbol" }),
  fr: new Intl.NumberFormat(fr.numberLocale, { style: "currency", currency: "USD", currencyDisplay: "narrowSymbol" }),
};
/** "$29.99" in English, "29,99 $" in French (the amount is in USD either way). */
export const formatPrice = (lang: Lang, amount: number) => priceFormats[lang].format(amount);

/** Menu links, without Gallery while there are no gallery photos. */
export const navLinks = (lang: Lang) =>
  getCopy(lang).nav.links.filter((l) => l.href !== "#gallery" || images.gallery.some(Boolean));

/** Structured data so search engines connect the page to Geldi's social profiles. */
export function jsonLd(lang: Lang) {
  const t = getCopy(lang);
  const url = `${origin}${pagePath(lang)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#geldi`,
        name: site.name,
        url,
        image: `${origin}${pagePath(lang, "/opengraph-image")}`,
        jobTitle: lang === "fr" ? "Bodybuilder et créateur de contenu" : "Bodybuilder and content creator",
        nationality: "Albanian",
        homeLocation: "France",
        knowsAbout: ["Bodybuilding", "Fitness"],
        sameAs: socials.map((s) => s.href),
      },
      ...(plan.ready
        ? [
            {
              "@type": "Product",
              name: `${t.plan.name} by ${site.name}`,
              description: t.plan.subtitle,
              inLanguage: lang,
              image: `${origin}${plan.stripeImage}`,
              brand: { "@id": `${site.url}/#geldi` },
              offers: {
                "@type": "Offer",
                price: plan.price.toFixed(2),
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                url: `${url}#plan`,
              },
            },
          ]
        : []),
    ],
  };
}
