import { base } from "./shared";

/** English lives at /geldi, French at /geldi/fr. The API routes under /geldi/api serve both. */
export const langs = ["en", "fr"] as const;
export type Lang = (typeof langs)[number];

export const isLang = (value: unknown): value is Lang => value === "en" || value === "fr";
/** A request's language from a form field or query value; anything unknown is English. */
export const toLang = (value: unknown): Lang => (isLang(value) ? value : "en");
export const otherLang = (lang: Lang): Lang => (lang === "fr" ? "en" : "fr");

/** A page's path in a language: pagePath("fr", "/terms") → "/geldi/fr/terms"; pagePath("en") → "/geldi". */
export const pagePath = (lang: Lang, path = "") => `${base}${lang === "fr" ? "/fr" : ""}${path}`;

/** hreflang alternates for a page path, for `metadata.alternates.languages`. */
export const languageAlternates = (path = "") => ({
  en: pagePath("en", path),
  fr: pagePath("fr", path),
  "x-default": pagePath("en", path),
});
