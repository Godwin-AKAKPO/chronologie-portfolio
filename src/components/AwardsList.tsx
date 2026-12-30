import type { Author } from "@/lib/content";
import { formatDate } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import Entry from "./Entry";

export default function AwardsList({ locale, items }: { locale: Locale; items: Author["awards"] }) {
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <ul>
      {sorted.map((a) => (
        <Entry key={a.title} title={a.title} mark={formatDate(locale, a.date, { year: "numeric", month: "long" })} meta={a.awarder}>
          {a.summary}
        </Entry>
      ))}
    </ul>
  );
}
