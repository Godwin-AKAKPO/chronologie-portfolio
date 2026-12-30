# Template 3 : Chronologie

Portfolio académique bilingue (FR à la racine, EN sous `/en/`), en Next.js statique. L'accueil s'ouvre sur une frise du parcours, calculée à partir des fichiers de contenu.
**Le profil et les contenus sont fictifs.** Voir `docs/GUIDE-CONTENU.md` pour les remplacer. Direction artistique : `docs/PROMPT-DESIGN.md`.

```bash
npx pnpm@10.34.6 install
npx pnpm@10.34.6 dev      # http://localhost:3000
npx pnpm@10.34.6 build    # génère out/
```

Vercel : importer le projet, préréglage Next.js. `NEXT_PUBLIC_SITE_URL` n'est utile que pour un domaine personnalisé.
