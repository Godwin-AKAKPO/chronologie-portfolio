import Shell from "@/components/Shell";
import Entry from "@/components/Entry";
import Section from "@/components/Section";
import { getProjects, getThesis } from "@/lib/content";
import { getMessages, pick } from "@/lib/i18n";
import { textLink } from "@/lib/ui";
import type { Locale } from "@/lib/site";

const FIELDS = ["supervisors", "laboratory", "doctoralSchool", "cotutelle", "progress"] as const;

export default function ResearchPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const thesis = getThesis(locale);
  return (
    <Shell locale={locale} current="research" title={thesis.pageTitle}>
      <Section title={t.research.thesis}>
        <p className="max-w-[30ch] text-3xl leading-tight font-semibold tracking-tight text-balance">{thesis.title}</p>
        <p className="mt-5 max-w-[62ch] text-lg">{thesis.question}</p>
        <dl className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
          {FIELDS.map((key) => (
            <div key={key} className="border-t border-line pt-3 last:sm:col-span-2">
              <dt className="text-soft">{t.research.fields[key]}</dt>
              <dd className="font-medium">{thesis[key]}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title={t.research.areas}>
        <ul className="grid gap-x-12 text-xl font-semibold sm:grid-cols-2">
          {thesis.keywords.map((k) => (
            <li key={k} className="border-b border-line py-3">
              {k}
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t.research.projects}>
        <ul>
          {getProjects().map((p) => (
            <Entry key={pick(p.title, locale)} title={pick(p.title, locale)}>
              {pick(p.summary, locale)}
              {p.url && (
                <a className={`mt-1 block w-fit ${textLink}`} href={p.url}>
                  {t.research.visit}
                </a>
              )}
            </Entry>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}
