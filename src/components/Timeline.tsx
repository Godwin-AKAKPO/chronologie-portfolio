"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import type { LaneKey, Mark } from "@/lib/timeline";

const LANES: LaneKey[] = ["education", "publications", "talks", "awards"];

type Labels = { label: string; hint: string; lanes: Record<LaneKey, string> };

export default function Timeline({ years, marks, labels }: { years: number[]; marks: Mark[]; labels: Labels }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = marks.find((m) => m.id === activeId);
  const first = years[0];
  const n = years.length;
  const columns = { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` };
  // Au doigt, le premier toucher affiche l'intitulé ; le second ouvre l'élément.
  const previewOnly = useRef(false);
  const on = (id: string) => ({
    onPointerEnter: (e: PointerEvent) => e.pointerType !== "touch" && setActiveId(id),
    onPointerDown: (e: PointerEvent) => {
      previewOnly.current = e.pointerType === "touch" && activeId !== id;
    },
    onFocus: () => setActiveId(id),
    onClick: (e: MouseEvent) => {
      if (previewOnly.current) e.preventDefault();
      previewOnly.current = false;
      setActiveId(id);
    },
  });

  return (
    <section aria-label={labels.label}>
      {/* Longue carrière : la frise défile dans son cadre, sans élargir la page */}
      <div className="overflow-x-auto overflow-y-hidden">
      <div className="relative" style={{ minWidth: `${n * 2.6}rem` }}>
      {/* Filets verticaux : une colonne par année */}
      <div aria-hidden className="absolute inset-y-0 right-0 left-0 grid lg:left-44" style={columns}>
        {years.map((y) => (
          <div key={y} className={`border-l ${active && y >= active.from && y <= active.to ? "border-white/50 bg-white/5" : "border-white/15"}`} />
        ))}
      </div>

      <div className="relative">
        <div aria-hidden className="grid pb-3 text-sm text-white/75 tabular-nums sm:text-base lg:ml-44" style={columns}>
          {years.map((y) => (
            <span key={y} className="pl-1.5">
              <span className="sm:hidden">’{String(y).slice(2)}</span>
              <span className="hidden sm:inline">{y}</span>
            </span>
          ))}
        </div>
        {LANES.map((lane) => {
          const items = marks.filter((m) => m.lane === lane);
          if (items.length === 0) return null;
          return (
            <div key={lane} className="border-t border-white/15 py-2 lg:flex lg:items-center">
              <h2 className="sticky left-0 w-fit pb-1 text-base text-white/85 lg:w-44 lg:shrink-0 lg:pb-0">{labels.lanes[lane]}</h2>
              {lane === "education" ? (
                <ul className="grid flex-1 gap-y-1" style={{ gridTemplateColumns: `repeat(${n * 2}, minmax(0, 1fr))` }}>
                  {items.map((m) => (
                    // Une formation va du milieu de l'année d'entrée au milieu de l'année de sortie.
                    <li key={m.id} className="px-px" style={{ gridRow: m.row, gridColumn: `${(m.from - first) * 2 + 2} / ${m.to === years[n - 1] ? n * 2 + 1 : (m.to - first) * 2 + 2}` }}>
                      <Link
                        href={m.href}
                        aria-label={`${m.title}. ${m.detail}`}
                        {...on(m.id)}
                        className={`flex h-9 items-center overflow-hidden px-2 text-sm font-semibold transition-colors sm:text-base ${
                          activeId === m.id ? "bg-mark text-[#131a33]" : "bg-white/20 hover:bg-white/30"
                        }`}
                      >
                        <span className="truncate">{m.short}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="grid min-h-9 flex-1 items-center" style={columns}>
                  {years.map((y) => {
                    const inYear = items.filter((m) => m.from === y);
                    if (inYear.length === 0) return null;
                    return (
                      <li key={y} style={{ gridColumn: y - first + 1 }}>
                        <ul className="flex flex-wrap pl-0.5">
                          {inYear.map((m) => (
                            <li key={m.id}>
                              <Link href={m.href} aria-label={`${m.title}. ${m.detail}`} {...on(m.id)} className="grid h-8 w-8 place-items-center">
                                <span
                                  className={`h-4 w-4 border-2 border-mark transition-transform ${lane === "talks" ? "rounded-full" : ""} ${
                                    lane === "awards" ? "rotate-45" : ""
                                  } ${activeId === m.id ? "scale-150 bg-white" : lane === "talks" ? "" : "bg-mark"}`}
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
      </div>
      </div>

      <div aria-hidden className="relative min-h-24 border-t border-white/15 bg-deep pt-4 sm:min-h-20 lg:pl-44">
        {active ? (
          <>
            <p className="text-lg leading-snug font-semibold">{active.title}</p>
            <p className="text-white/80">{active.detail}</p>
          </>
        ) : (
          <p className="text-white/80">{labels.hint}</p>
        )}
      </div>
    </section>
  );
}
