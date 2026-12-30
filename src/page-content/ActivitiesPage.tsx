import Shell from "@/components/Shell";
import Section from "@/components/Section";
import Markdown from "@/components/Markdown";
import NewsList from "@/components/NewsList";
import AwardsList from "@/components/AwardsList";
import { getAuthor, getNews, getPage } from "@/lib/content";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

export default function ActivitiesPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const page = getPage(locale, "activities");
  const author = getAuthor(locale);
  return (
    <Shell locale={locale} current="activities" title={String(page.data.title)}>
      {/* 10. Actualités (fil complet) */}
      <Section title={t.activities.news}>
        <NewsList locale={locale} items={getNews(locale)} />
      </Section>
      {/* 11. Services à la communauté */}
      <Section title={t.activities.services}>
        <Markdown>{page.body}</Markdown>
      </Section>
      {/* 11. Distinctions */}
      <Section id="awards" title={t.activities.awards}>
        <AwardsList locale={locale} items={author.awards} />
      </Section>
    </Shell>
  );
}
