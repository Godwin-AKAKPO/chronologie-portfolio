"use client";

import { useState } from "react";
import CiteButton from "./CiteButton";
import Entry from "./Entry";
import type { Publication, PubType } from "@/lib/bibtex";
import type { Messages } from "@/lib/i18n";
import { btnQuiet, btnSecondary } from "@/lib/ui";

const ORDER: PubType[] = ["journal", "conference", "chapter", "preprint", "poster"];
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const field = "h-12 w-full border border-line bg-page px-3 text-base text-ink focus:border-accent";

export default function PublicationList({ items, labels }: { items: Publication[]; labels: Messages["publications"] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [year, setYear] = useState("all");
  const years = [...new Set(items.map((p) => p.year))].sort((a, b) => b.localeCompare(a));
  const words = fold(query).split(/\s+/).filter(Boolean);
  const shown = items.filter((p) => {
    const text = fold([p.title, p.venue, p.year, ...p.authors.map((a) => a.name)].join(" "));
    return (type === "all" || p.type === type) && (year === "all" || p.year === year) && words.every((w) => text.includes(w));
  });

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_13rem_11rem]">
        <input type="search" className={field} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={labels.search} aria-label={labels.search} />
        <select className={field} value={type} onChange={(e) => setType(e.target.value)} aria-label={labels.type}>
          <option value="all">{labels.allTypes}</option>
          {ORDER.filter((k) => items.some((p) => p.type === k)).map((k) => (
            <option key={k} value={k}>
              {labels.types[k]}
            </option>
          ))}
        </select>
        <select className={field} value={year} onChange={(e) => setYear(e.target.value)} aria-label={labels.filterYear}>
          <option value="all">{labels.allYears}</option>
          {years.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </div>
      <p className="mt-4 mb-8 text-soft" role="status">
        {shown.length > 0 ? `${shown.length} ${shown.length > 1 ? labels.resultMany : labels.resultOne}` : labels.none}
      </p>
      {shown.length === 0 && (
        <button
          type="button"
          className={`${btnSecondary} cursor-pointer`}
          onClick={() => {
            setQuery("");
            setType("all");
            setYear("all");
          }}
        >
          {labels.reset}
        </button>
      )}
      <ul>
        {shown.map((p) => (
          <Entry key={p.key} id={p.key} title={p.title} mark={`${labels.typeOne[p.type]}, ${p.year}`}>
            <p>
              {p.authors.map((a, i) => (
                <span key={i}>
                  {i > 0 && ", "}
                  {a.isOwner ? <strong>{a.name}</strong> : a.name}
                </span>
              ))}
            </p>
            <p className="text-soft">
              <em>{p.venue}</em>
              {p.details && `, ${p.details}`}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {(
                [
                  [p.pdf, labels.pdf],
                  [p.code, labels.code],
                  [p.slides, labels.slides],
                  [p.doi && `https://doi.org/${p.doi}`, "DOI"],
                ] as const
              ).map(
                ([href, label]) =>
                  href && (
                    <a key={label} className={btnQuiet} href={href}>
                      {label}
                    </a>
                  ),
              )}
              <CiteButton bibtex={p.bibtex} labels={labels} />
            </div>
          </Entry>
        ))}
      </ul>
    </>
  );
}
