import Header from "./Header";
import Footer from "./Footer";
import { getMessages } from "@/lib/i18n";
import type { PageKey } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export const container = "mx-auto w-full max-w-[75rem] px-5 lg:px-8";

// Cadre commun : en-tête, ouverture en aplat bleu (titre ou `hero`), contenu, pied de page.
export default function Shell({
  locale,
  current,
  title,
  lead,
  hero,
  children,
}: {
  locale: Locale;
  current: PageKey;
  title?: string;
  lead?: React.ReactNode;
  hero?: React.ReactNode;
  children: React.ReactNode;
}) {
  const t = getMessages(locale);
  return (
    <>
      <a href="#contenu" className="sr-only z-50 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:bg-page focus:p-3">
        {t.ui.skip}
      </a>
      <Header locale={locale} current={current} />
      <main id="contenu" className="flex-1">
        <div className="on-deep bg-deep text-white">
          {hero ?? (
            <div className={`${container} pt-16 pb-12 lg:pt-24`}>
              <h1 className="wide text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
              {lead && <div className="mt-5 max-w-[60ch] text-lg text-white/80">{lead}</div>}
            </div>
          )}
        </div>
        <div className={`${container} py-6 lg:py-10`}>{children}</div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
