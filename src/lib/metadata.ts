import type { Metadata } from "next";
import { getAuthor } from "./content";
import { getMessages } from "./i18n";
import { PATHS, type PageKey } from "./routes";
import { SITE_URL, type Locale } from "./site";

// Titre, URL canonique et alternates hreflang d'une page.
export function pageMetadata(locale: Locale, key: PageKey): Metadata {
  const name = getAuthor(locale).name;
  const t = getMessages(locale);
  return {
    title: key === "home" ? `${name} — ${t.siteTitleSuffix}` : `${t.nav[key]} | ${name}`,
    alternates: {
      canonical: PATHS[locale][key],
      languages: { fr: PATHS.fr[key], en: PATHS.en[key], "x-default": PATHS.fr[key] },
    },
  };
}

export const baseMetadata: Metadata = { metadataBase: new URL(SITE_URL) };
