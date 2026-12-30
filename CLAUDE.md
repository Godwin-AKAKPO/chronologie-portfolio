@AGENTS.md

# CLAUDE.md : portfolio académique (Next.js)

Site portfolio d'une enseignante-chercheuse en IA, FR (défaut) / EN. Structure validée : `../portfolio-tikpon/docs/structure-portfolio.md` (12 sections, 7 pages).
Où mettre le contenu réel : `docs/GUIDE-CONTENU.md`. Contenu actuel = **factice** (`[À compléter : …]`) ; ne jamais inventer de contenu réel.
Une première version Hugo existe dans `../portfolio-tikpon/` (référence, non maintenue).

## Environnement
- Node 22 (`.nvmrc`, via nvm), pnpm 10, Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4 (+ typography).
- `pnpm dev` (aperçu), `pnpm build` (export statique dans `out/`), `pnpm lint`, `pnpm typecheck`. Le build doit passer sans erreur ni avertissement.
- Le registre npm peut être très lent ici : `pnpm install` a pris ~10 min la première fois (lancer en arrière-plan).
- Le port 3000 est parfois pris : utiliser `pnpm dev --port 3100`.
- **Lire la doc embarquée `node_modules/next/dist/docs/` avant d'écrire du code Next** (voir `AGENTS.md`).

## Architecture et décisions
- **Site 100 % statique** (`output: 'export'`, `trailingSlash`, images non optimisées). Donc pas de middleware/proxy, pas de route dynamique serveur.
- **FR à la racine, EN sous `/en/` sans middleware** : deux layouts racine (`src/app/(fr)/layout.tsx` et `src/app/en/layout.tsx`, chacun avec son `<html lang>`), et des `page.tsx` minces qui appellent des composants partagés de `src/page-content/` avec `locale="fr|en"`. URLs FR : `/recherche`, `/enseignement`, `/encadrement`, `/activites` ; EN : `/en/research`, `/teaching`, `/supervision`, `/activities`. Table des chemins : `src/lib/routes.ts` (sert au menu et au sélecteur de langue).
- **i18n sans bibliothèque** (approche du guide officiel Next.js) : dictionnaires `messages/{fr,en}.json`, `getMessages(locale)` dans `src/lib/i18n.ts`. `next-intl` a été écarté (mal adapté à l'export statique avec FR sans préfixe).
- **Contenu en fichiers** (aucune base de données) lus au build par `src/lib/content.ts` (yaml, gray-matter) : `content/author/{fr,en}.yaml` (un fichier d'auteur par langue, même structure), `content/pages/{fr,en}/*.md`, `content/news/{fr,en}/*.md`, `content/shared/{publications.bib,events.yaml,projects.yaml}` (une seule copie pour les 2 langues ; titres `string` ou `{fr,en}`).
- **Publications** : `publications.bib` lu avec `@retorquere/bibtex-parser` (`src/lib/bibtex.ts`) ; liste unique avec recherche et filtres type / année, nom de l'auteure en gras via `bibtexName`, bouton « Citer » (BibTeX brut). `scripts/copy-bib.mjs` (prebuild/predev) copie le `.bib` vers `public/uploads/`.
- **Contact** : mailto + coordonnées, pas de formulaire (aucun service tiers).
- Métadonnées : `src/lib/metadata.ts` (titre, canonical, hreflang), `src/app/sitemap.ts`, `src/app/robots.ts`.
- Thème clair/sombre : classe `dark` sur `<html>` (script inline `ThemeScript` + `ThemeToggle`).
- Police incluse via `@fontsource-variable/archivo` : aucun téléchargement réseau au build.
- Direction artistique : `docs/PROMPT-DESIGN.md`. Frise de l'accueil : données dans `src/lib/timeline.ts`, affichage dans `src/components/Timeline.tsx`.

## Contraintes du projet
- Aucune fonctionnalité payante, aucun service externe nécessitant un compte.
- `NEXT_PUBLIC_SITE_URL` facultatif : sinon domaine Vercel, sinon `https://example.com` (voir `.env.example`).
- **Ne rien commiter sans demande explicite de l'utilisatrice/utilisateur** ; messages de commit en français.

## Reste à faire (hors squelette)
Contenu réel, design final, remplacement de la photo et des PDF de CV, `NEXT_PUBLIC_SITE_URL` et déploiement, pages de détail (publications / actualités) si souhaité.
