// Adresse publique du site : NEXT_PUBLIC_SITE_URL si elle est définie, sinon le domaine
// de production fourni par Vercel pendant le build, sinon une adresse provisoire.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "https://example.com")
).replace(/\/$/, "");

export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";
