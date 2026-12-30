import fr from "../../messages/fr.json";
import en from "../../messages/en.json";
import type { Locale } from "./site";

export type Messages = typeof fr;
const dictionaries: Record<Locale, Messages> = { fr, en };

export const getMessages = (locale: Locale): Messages => dictionaries[locale];

export const dateLocale = (locale: Locale) => (locale === "fr" ? "fr-FR" : "en-US");

export function formatDate(locale: Locale, iso: string, opts?: Intl.DateTimeFormatOptions) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(dateLocale(locale), opts ?? { dateStyle: "long" }).format(d);
}

// Un texte peut être une chaîne (identique dans les 2 langues) ou { fr, en }.
export type Localized = string | { fr: string; en: string };
export const pick = (value: Localized | undefined, locale: Locale): string =>
  value === undefined ? "" : typeof value === "string" ? value : value[locale];
