import Shell from "@/components/Shell";
import Section from "@/components/Section";
import PublicationList from "@/components/PublicationList";
import EventList from "@/components/EventList";
import { getAuthor, getEvents } from "@/lib/content";
import { getPublications } from "@/lib/bibtex";
import { getMessages } from "@/lib/i18n";
import { textLink } from "@/lib/ui";
import type { Locale } from "@/lib/site";

export default function PublicationsPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const author = getAuthor(locale);
  return (
    <Shell locale={locale} current="publications" title={t.nav.publications}>
      <Section
        title={t.home.seeAll}
        intro={
          <a className={textLink} href="/uploads/publications.bib" download>
            {t.publications.downloadBib}
          </a>
        }
      >
        <PublicationList items={getPublications(author.bibtexName)} labels={t.publications} />
      </Section>
      <Section id="talks" title={t.publications.talks} intro={t.publications.talksText}>
        <EventList locale={locale} items={getEvents()} />
      </Section>
    </Shell>
  );
}
