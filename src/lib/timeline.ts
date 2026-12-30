import type { Author, EventItem } from "./content";
import type { Publication } from "./bibtex";
import { pick, type Messages } from "./i18n";
import { pathFor } from "./routes";
import type { Locale } from "./site";

export type LaneKey = "education" | "publications" | "talks" | "awards";
export type Mark = { id: string; lane: LaneKey; from: number; to: number; title: string; detail: string; href: string; short?: string; row?: number };

const yearOf = (s: string) => Number(s.slice(0, 4));

// Frise de l'accueil, calculée à partir des fichiers de contenu : rien n'est saisi à la main.
export function buildTimeline(locale: Locale, author: Author, publications: Publication[], events: EventItem[], t: Messages) {
  const pubPage = pathFor(locale, "publications");
  const dated: Mark[] = [
    ...publications
      .filter((p) => yearOf(p.year))
      .map((p) => ({
        id: p.key,
        lane: "publications" as const,
        from: yearOf(p.year),
        to: yearOf(p.year),
        title: p.title,
        detail: `${t.publications.typeOne[p.type]}, ${p.year}`,
        href: `${pubPage}#${p.key}`,
      })),
    ...events.map((e, i) => ({
      id: `talk-${i}`,
      lane: "talks" as const,
      from: yearOf(e.date),
      to: yearOf(e.date),
      title: pick(e.title, locale),
      detail: `${pick(e.event, locale)}, ${yearOf(e.date)}`,
      href: `${pubPage}#talks`,
    })),
    ...author.awards.map((a, i) => ({
      id: `award-${i}`,
      lane: "awards" as const,
      from: yearOf(a.date),
      to: yearOf(a.date),
      title: a.title,
      detail: `${a.awarder}, ${yearOf(a.date)}`,
      href: `${pathFor(locale, "activities")}#awards`,
    })),
  ];
  const starts = author.education.map((e) => yearOf(e.start));
  const ends = author.education.map((e) => yearOf(e.end) || 0); // « en cours » → 0
  const first = Math.min(...starts, ...dated.map((m) => m.from));
  const last = Math.max(...starts, ...ends, ...dated.map((m) => m.to));
  // Formations menées en parallèle : chacune prend la première ligne libre.
  const rowEnds: number[] = [];
  const freeRow = (from: number, to: number) => {
    const found = rowEnds.findIndex((end) => end <= from);
    const row = found === -1 ? rowEnds.length : found;
    rowEnds[row] = to;
    return row + 1;
  };
  const ordered = [...author.education].sort((a, b) => a.start.localeCompare(b.start));
  const education: Mark[] = ordered.map((e, i) => ({
    id: `edu-${i}`,
    lane: "education",
    from: yearOf(e.start),
    to: yearOf(e.end) || last,
    title: e.degree,
    detail: `${e.institution}, ${e.start} – ${e.end}`,
    row: freeRow(yearOf(e.start), yearOf(e.end) || last + 1),
    href: "#education",
    short: e.degree.split(/[\s,]/)[0],
  }));
  const years = Array.from({ length: last - first + 1 }, (_, i) => first + i);
  return { years, marks: [...education, ...dated] };
}
