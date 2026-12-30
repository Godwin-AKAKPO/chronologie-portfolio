import Link from "next/link";
import type { NewsItem } from "@/lib/content";
import { formatDate } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";
import { textLink } from "@/lib/ui";
import type { Locale } from "@/lib/site";
import Entry from "./Entry";

export default function NewsList({ locale, items }: { locale: Locale; items: NewsItem[] }) {
  const publications = pathFor(locale, "publications");
  return (
    <ul>
      {items.map((n) => (
        <Entry
          key={n.slug}
          mark={<time dateTime={n.date}>{formatDate(locale, n.date)}</time>}
          title={
            n.publication ? (
              <Link href={`${publications}#${n.publication}`} className={textLink}>
                {n.title}
              </Link>
            ) : (
              n.title
            )
          }
        >
          {n.summary}
        </Entry>
      ))}
    </ul>
  );
}
