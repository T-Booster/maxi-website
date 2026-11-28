import type { Metadata } from "next";
import { getCopy, languageAlternates, pagePath, type Lang } from "@/geldi/lib/content";

/** Home page metadata for one language, with hreflang links to the other. */
export function homeMetadata(lang: Lang): Metadata {
  const t = getCopy(lang);
  return {
    title: { absolute: t.meta.title },
    description: t.meta.description,
    keywords: t.meta.keywords,
    alternates: { canonical: pagePath(lang), languages: languageAlternates() },
    openGraph: {
      type: "website",
      siteName: "FunFit",
      locale: t.ogLocale,
      alternateLocale: lang === "fr" ? ["en_US"] : ["fr_FR"],
      title: t.meta.title,
      description: t.meta.description,
      url: pagePath(lang),
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
  };
}

/** Metadata for a legal page (/terms or /privacy) in one language. */
export function legalMetadata(lang: Lang, page: "terms" | "privacy"): Metadata {
  const t = getCopy(lang).legal;
  const path = `/${page}`;
  return {
    title: page === "terms" ? t.termsTitle : t.privacyTitle,
    description: page === "terms" ? t.termsDescription : t.privacyDescription,
    alternates: { canonical: pagePath(lang, path), languages: languageAlternates(path) },
    robots: { index: false, follow: true },
  };
}

/** The order page: never indexed, and the URL (the buyer's download key) never sent to other sites. */
export function orderMetadata(lang: Lang): Metadata {
  return {
    title: getCopy(lang).order.title,
    robots: { index: false, follow: false },
    referrer: "no-referrer",
  };
}
