"use client";
import { useId, useState } from "react";
import { btnQuiet } from "@/lib/ui";

// Affiche l'entrée BibTeX de la publication et permet de la copier.
// À placer dans un conteneur flex-wrap : le bloc BibTeX passe à la ligne sous les boutons.
export default function CiteButton({
  bibtex,
  labels,
}: {
  bibtex: string;
  labels: { cite: string; copy: string; copied: string };
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const id = useId();
  return (
    <>
      <button type="button" className={btnQuiet} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {labels.cite}
      </button>
      <div id={id} hidden={!open} className="w-full min-w-0">
        <pre className="mt-1 overflow-x-auto border border-line bg-panel p-3 text-xs leading-relaxed">{bibtex}</pre>
        <button
          type="button"
          className={`${btnQuiet} mt-2`}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(bibtex);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            } catch {
              /* presse-papiers refusé : le texte reste visible */
            }
          }}
        >
          <span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
        </button>
      </div>
    </>
  );
}
