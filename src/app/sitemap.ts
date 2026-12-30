import type { MetadataRoute } from "next";
import { PATHS, PAGE_KEYS } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Plan du site : chaque page avec ses équivalents FR/EN (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_KEYS.flatMap((key) =>
    (["fr", "en"] as const).map((locale) => ({
      url: SITE_URL + PATHS[locale][key],
      alternates: {
        languages: { fr: SITE_URL + PATHS.fr[key], en: SITE_URL + PATHS.en[key] },
      },
    })),
  );
}
