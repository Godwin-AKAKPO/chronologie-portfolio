import type { Locale } from "./site";

// Clés de page, dans l'ordre du menu.
export const PAGE_KEYS = [
  "home",
  "research",
  "publications",
  "teaching",
  "supervision",
  "activities",
  "contact",
] as const;
export type PageKey = (typeof PAGE_KEYS)[number];

// Chemin de chaque page selon la langue (FR à la racine, EN sous /en/).
export const PATHS: Record<Locale, Record<PageKey, string>> = {
  fr: {
    home: "/",
    research: "/recherche/",
    publications: "/publications/",
    teaching: "/enseignement/",
    supervision: "/encadrement/",
    activities: "/activites/",
    contact: "/contact/",
  },
  en: {
    home: "/en/",
    research: "/en/research/",
    publications: "/en/publications/",
    teaching: "/en/teaching/",
    supervision: "/en/supervision/",
    activities: "/en/activities/",
    contact: "/en/contact/",
  },
};

export const pathFor = (locale: Locale, key: PageKey) => PATHS[locale][key];
export const otherLocale = (locale: Locale): Locale => (locale === "fr" ? "en" : "fr");
