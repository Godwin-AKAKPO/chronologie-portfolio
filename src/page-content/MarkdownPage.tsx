import Shell from "@/components/Shell";
import Markdown from "@/components/Markdown";
import Section from "@/components/Section";
import { getPage } from "@/lib/content";
import { outline } from "@/lib/outline";
import type { PageKey } from "@/lib/routes";
import type { Locale } from "@/lib/site";

// Enseignement et Encadrement : ## devient le titre de marge, ### (année) un sous-titre.
export default function MarkdownPage({ locale, pageKey, file }: { locale: Locale; pageKey: PageKey; file: string }) {
  const page = getPage(locale, file);
  const { intro, groups } = outline(page.body);
  return (
    <Shell locale={locale} current={pageKey} title={String(page.data.title)} lead={intro}>
      <div className="entries">
        {groups.map((group) => (
          <Section key={group.title} title={group.title}>
            {group.body && <Markdown>{group.body}</Markdown>}
            {group.children.map((child) => (
              <div key={child.title} className="mt-10 first:mt-0">
                <h3 className="mb-4 text-lg font-semibold text-accent tabular-nums">{child.title}</h3>
                <Markdown>{child.body}</Markdown>
              </div>
            ))}
          </Section>
        ))}
      </div>
    </Shell>
  );
}
