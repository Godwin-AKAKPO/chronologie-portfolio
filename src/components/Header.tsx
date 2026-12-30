import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { getAuthor } from "@/lib/content";
import { PAGE_KEYS, pathFor, otherLocale, type PageKey } from "@/lib/routes";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

export default function Header({ locale, current }: { locale: Locale; current: PageKey }) {
  const t = getMessages(locale);
  const other = otherLocale(locale);
  const links = (className: (active: boolean) => string) =>
    PAGE_KEYS.map((key) => (
      <li key={key}>
        <Link href={pathFor(locale, key)} aria-current={key === current ? "page" : undefined} className={className(key === current)}>
          {t.nav[key]}
        </Link>
      </li>
    ));
  return (
    <header className="on-deep sticky top-0 z-30 border-b border-white/20 bg-deep text-white">
      <div className="mx-auto flex h-16 max-w-[75rem] items-center justify-between gap-6 px-5 lg:px-8">
        <Link href={pathFor(locale, "home")} className="wide text-lg font-bold min-w-0 truncate">
          {getAuthor(locale).name}
        </Link>
        <nav aria-label={t.ui.menu} className="hidden h-full lg:block">
          <ul className="flex h-full gap-6">
            {links(
              (active) =>
                `flex h-full items-center border-y-4 border-t-transparent transition-colors ${
                  active ? "border-b-mark font-semibold" : "border-b-transparent text-white/80 hover:text-white"
                }`,
            )}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <Link
            href={pathFor(other, current)}
            hrefLang={other}
            lang={other}
            className="inline-flex h-10 items-center px-2 text-white/80 transition-colors hover:text-white"
          >
            <span className="sm:hidden" aria-label={t.ui.otherLanguage}>
              {other.toUpperCase()}
            </span>
            <span className="hidden sm:inline">{t.ui.otherLanguage}</span>
          </Link>
          <ThemeToggle label={t.ui.theme} className="text-white/80 hover:text-white" />
          <details className="lg:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center border border-white/50 px-3 font-semibold [&::-webkit-details-marker]:hidden">
              {t.ui.menu}
            </summary>
            <nav aria-label={t.ui.menu} className="absolute inset-x-0 top-full border-b border-white/20 bg-deep px-5 py-3">
              <ul>
                {links((active) => `block border-l-4 py-2.5 pl-4 text-lg ${active ? "border-mark font-semibold" : "border-transparent"}`)}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
