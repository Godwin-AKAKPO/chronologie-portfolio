import ProfileLinks from "./ProfileLinks";
import { container } from "./Shell";
import { getAuthor } from "@/lib/content";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

export default function Footer({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const author = getAuthor(locale);
  return (
    <footer className="mt-10 bg-panel">
      <div className={`${container} grid gap-8 py-12 lg:grid-cols-[1fr_2fr]`}>
        <div>
          <p className="wide text-lg font-bold">{author.name}</p>
          <p className="text-soft">{author.affiliations.map((a) => a.name).join(", ")}</p>
        </div>
        <ProfileLinks links={author.links} />
        <p className="text-soft lg:col-span-2">
          © {new Date().getFullYear()} {author.name}. {t.ui.footer}
        </p>
      </div>
    </footer>
  );
}
