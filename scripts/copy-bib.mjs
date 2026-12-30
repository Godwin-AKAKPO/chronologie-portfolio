// Copie content/shared/publications.bib vers public/uploads/ (fichier téléchargeable sur le site).
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("public/uploads", { recursive: true });
copyFileSync("content/shared/publications.bib", "public/uploads/publications.bib");
