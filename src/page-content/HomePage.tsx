import Link from "next/link";
import Shell, { container } from "@/components/Shell";
import Entry from "@/components/Entry";
import Markdown from "@/components/Markdown";
import NewsList from "@/components/NewsList";
import Portrait from "@/components/Portrait";
import Section from "@/components/Section";
import Timeline from "@/components/Timeline";
import { getAuthor, getEvents, getNews, getThesis } from "@/lib/content";
import { getPublications } from "@/lib/bibtex";
import { getMessages } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";
import { buildTimeline } from "@/lib/timeline";
import { textLink } from "@/lib/ui";
import type { Locale } from "@/lib/site";

export default function HomePage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const author = getAuthor(locale);
  const thesis = getThesis(locale);
  const publicationsPath = pathFor(locale, "publications");
  const publications = getPublications(author.bibtexName);
  const timeline = buildTimeline(locale, author, publications, getEvents(), t);
  const education = [...author.education].sort((a, b) => b.start.localeCompare(a.start));

  const hero = (
    <div className={`${container} pt-12 pb-8 lg:pt-16`}>
      <div className="grid items-end gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <div>
          {author.photo && <Portrait author={author} className="mb-6 h-32 w-32" />}
          <h1 className="wide text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">{author.name}</h1>
          <p className="mt-6 text-xl font-semibold">{author.role}</p>
          <p className="text-white/80">{author.affiliations.map((a) => a.name).join(", ")}</p>
        </div>
        <div>
          <p className="text-xl leading-snug text-pretty">{author.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { lang: "fr", label: t.home.cvFr },
              { lang: "en", label: t.home.cvEn },
            ].map(({ lang, label }) => (
              <a
                key={lang}
                href={`/uploads/cv-${lang}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center border border-white px-4 font-semibold transition-colors ${
                  lang === locale ? "bg-white text-[#14235c] hover:bg-white/85" : "hover:bg-white/15"
                }`}
              >
                {label}
              </a>
            ))}
          </div>
          <p className="mt-3 text-white/80">
            {t.home.cvUpdated} {author.cvUpdated}
          </p>
        </div>
      </div>
      <div className="mt-12 lg:mt-14">
        <Timeline years={timeline.years} marks={timeline.marks} labels={t.timeline} />
      </div>
    </div>
  );

  return (
    <Shell locale={locale} current="home" hero={hero}>
      <Section
        title={t.home.researchTeaser}
        intro={
          <Link className={textLink} href={pathFor(locale, "research")}>
            {t.home.readResearch}
          </Link>
        }
      >
        <p className="max-w-[30ch] text-3xl leading-tight font-semibold tracking-tight text-balance">{thesis.title}</p>
        <p className="mt-5 max-w-[62ch] text-lg">{thesis.question}</p>
      </Section>
      <Section
        title={t.home.selectedPublications}
        intro={
          <Link className={textLink} href={publicationsPath}>
            {t.home.seeAll}
          </Link>
        }
      >
        <ul>
          {publications.slice(0, 3).map((p) => (
            <Entry
              key={p.key}
              mark={p.year}
              meta={p.venue}
              title={
                <Link href={`${publicationsPath}#${p.key}`} className="transition-colors hover:text-accent hover:underline">
                  {p.title}
                </Link>
              }
            />
          ))}
        </ul>
      </Section>
      <Section title={t.home.about}>
        <div className="max-w-[66ch]">
          <Markdown>{author.bio}</Markdown>
        </div>
      </Section>
      <Section title={t.home.latestNews}>
        <NewsList locale={locale} items={getNews(locale).slice(0, 3)} />
      </Section>
      <Section id="education" title={t.home.education}>
        <ul>
          {education.map((e) => (
            <Entry key={e.degree} title={e.degree} mark={`${e.start} – ${e.end}`} meta={e.institution}>
              {e.summary}
              {e.url && (
                <a href={e.url} className={`mt-1 block w-fit ${textLink}`}>
                  {t.home.memoir}
                </a>
              )}
            </Entry>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}
