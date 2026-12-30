import { parse } from "@retorquere/bibtex-parser";
import { getBibtexSource } from "./content";

export type PubType = "journal" | "conference" | "chapter" | "preprint" | "poster";
export const PUB_TYPE_ORDER: PubType[] = ["journal", "conference", "chapter", "preprint", "poster"];

export type Publication = {
  key: string;
  type: PubType;
  title: string;
  authors: { name: string; isOwner: boolean }[];
  venue: string;
  year: string;
  details: string; // volume, numéro, pages
  doi?: string;
  pdf?: string;
  code?: string;
  slides?: string;
  bibtex: string; // entrée BibTeX brute (bouton « Citer »)
};

// Type de publication : champ facultatif `pubtype = {preprint|poster|chapter|…}` ou déduit du type BibTeX.
function typeOf(entryType: string, forced?: string): PubType {
  if (forced && (PUB_TYPE_ORDER as string[]).includes(forced)) return forced as PubType;
  switch (entryType) {
    case "article":
      return "journal";
    case "inproceedings":
    case "conference":
    case "proceedings":
      return "conference";
    case "incollection":
    case "inbook":
    case "book":
      return "chapter";
    case "unpublished":
      return "preprint";
    default:
      return "preprint";
  }
}

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export function getPublications(bibtexName: string): Publication[] {
  const [ownerLast = "", ownerFirst = ""] = bibtexName.split(",").map((s) => norm(s));
  const { entries } = parse(getBibtexSource());
  return entries
    .map((e): Publication => {
      const f = e.fields as Record<string, unknown>;
      const str = (k: string) => (typeof f[k] === "string" ? (f[k] as string) : "");
      const authors = ((f.author as { firstName?: string; lastName?: string }[]) ?? []).map((a) => ({
        name: [a.firstName, a.lastName].filter(Boolean).join(" "),
        isOwner: norm(a.lastName ?? "") === ownerLast && norm(a.firstName ?? "") === ownerFirst,
      }));
      const details = [
        str("volume") && `vol. ${str("volume")}`,
        str("number") && `n° ${str("number")}`,
        str("pages") && `pp. ${str("pages")}`,
      ]
        .filter(Boolean)
        .join(", ");
      return {
        key: e.key,
        type: typeOf(e.type, str("pubtype")),
        title: str("title"),
        authors,
        venue: str("journal") || str("booktitle") || str("publisher") || str("howpublished"),
        year: str("year"),
        details,
        doi: str("doi") || undefined,
        pdf: str("url_pdf") || undefined,
        code: str("url_code") || undefined,
        slides: str("url_slides") || undefined,
        bibtex: e.input,
      };
    })
    .sort((a, b) => b.year.localeCompare(a.year));
}
