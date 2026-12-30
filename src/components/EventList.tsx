import type { EventItem } from "@/lib/content";
import { formatDate, getMessages, pick } from "@/lib/i18n";
import { textLink } from "@/lib/ui";
import type { Locale } from "@/lib/site";
import Entry from "./Entry";

export default function EventList({ locale, items }: { locale: Locale; items: EventItem[] }) {
  const t = getMessages(locale);
  return (
    <ul>
      {items.map((e) => (
        <Entry
          key={e.date}
          title={pick(e.title, locale)}
          mark={<time dateTime={e.date}>{formatDate(locale, e.date)}</time>}
          meta={`${t.publications.talkTypes[e.type]}, ${pick(e.event, locale)}, ${e.location}`}
        >
          {pick(e.summary, locale)}
          {e.slides && (
            <a className={`mt-2 block w-fit ${textLink}`} href={e.slides}>
              {t.publications.slides}
            </a>
          )}
        </Entry>
      ))}
    </ul>
  );
}
