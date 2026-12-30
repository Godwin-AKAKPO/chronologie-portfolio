import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import type { Locale } from "./site";
import type { Localized } from "./i18n";

const ROOT = path.join(process.cwd(), "content");
const read = (...p: string[]) => fs.readFileSync(path.join(ROOT, ...p), "utf8");

// gray-matter (js-yaml) transforme les dates en objets Date : on les remet en texte ISO.
const isoDate = (v: unknown): string =>
  v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? "");

export type Author = {
  name: string;
  photo?: string; // ex. /images/me.jpg ; sans photo, les initiales sont affichées
  role: string;
  tagline: string;
  affiliations: { name: string; url?: string }[];
  links: { type: string; label: string; url: string }[];
  bio: string;
  education: { degree: string; institution: string; start: string; end: string; summary?: string; url?: string }[];
  awards: { title: string; awarder: string; date: string; summary?: string }[];
  cvUpdated: string;
  bibtexName: string; // « Nom, Prénom » tel qu'écrit dans publications.bib (pour la mise en gras)
};

export function getAuthor(locale: Locale): Author {
  return YAML.parse(read("author", `${locale}.yaml`)) as Author;
}

export type PageDoc = { data: Record<string, unknown>; body: string };

export function getPage(locale: Locale, name: string): PageDoc {
  const { data, content } = matter(read("pages", locale, `${name}.md`));
  return { data, body: content };
}

export type Thesis = {
  pageTitle: string;
  title: string;
  question: string;
  supervisors: string;
  laboratory: string;
  doctoralSchool: string;
  cotutelle: string;
  progress: string;
  keywords: string[];
};

export function getThesis(locale: Locale): Thesis {
  const { data } = getPage(locale, "research");
  const str = (key: string) => String(data[key] ?? "");
  return {
    pageTitle: str("title"),
    title: str("thesisTitle"),
    question: str("question"),
    supervisors: str("supervisors"),
    laboratory: str("laboratory"),
    doctoralSchool: str("doctoralSchool"),
    cotutelle: str("cotutelle"),
    progress: str("progress"),
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
  };
}

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string;
  publication?: string;
};

export function getNews(locale: Locale): NewsItem[] {
  const dir = path.join(ROOT, "news", locale);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.title ?? ""),
        date: isoDate(data.date),
        summary: String(data.summary ?? ""),
        body: content.trim(),
        publication: data.publication ? String(data.publication) : undefined,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export type EventItem = {
  title: Localized;
  date: string;
  event: Localized;
  location: string;
  type: "oral" | "poster" | "seminar" | "school";
  summary?: Localized;
  slides?: string;
};
export type ProjectItem = { title: Localized; summary: Localized; url?: string };

const sharedYaml = <T,>(file: string): T => YAML.parse(read("shared", file)) as T;

export const getEvents = (): EventItem[] =>
  sharedYaml<EventItem[]>("events.yaml")
    .map((e) => ({ ...e, date: isoDate(e.date) }))
    .sort((a, b) => b.date.localeCompare(a.date));

export const getProjects = (): ProjectItem[] => sharedYaml<ProjectItem[]>("projects.yaml");

export const getBibtexSource = () => read("shared", "publications.bib");
