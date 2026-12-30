import Shell from "@/components/Shell";
import Markdown from "@/components/Markdown";
import ProfileLinks from "@/components/ProfileLinks";
import Section from "@/components/Section";
import { getAuthor, getPage } from "@/lib/content";
import { getMessages } from "@/lib/i18n";
import { textLink } from "@/lib/ui";
import type { Locale } from "@/lib/site";

// 12. Contact : coordonnées + e-mail (pas de formulaire : aucun service tiers).
export default function ContactPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const page = getPage(locale, "contact");
  const address = (page.data.address as string[]) ?? [];
  const email = String(page.data.email ?? "");
  return (
    <Shell locale={locale} current="contact" title={String(page.data.title)}>
      <Section title={t.contact.email}>
        <a className={`text-xl font-semibold break-words sm:text-3xl ${textLink}`} href={`mailto:${email}`}>
          {email}
        </a>
        <div className="mt-3 text-soft">
          <Markdown>{page.body}</Markdown>
        </div>
      </Section>
      <Section title={t.contact.lab}>
        <address className="text-lg not-italic">
          {address.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </address>
      </Section>
      <Section title={t.ui.profiles}>
        <ProfileLinks links={getAuthor(locale).links.filter((l) => l.type !== "email")} />
      </Section>
    </Shell>
  );
}
