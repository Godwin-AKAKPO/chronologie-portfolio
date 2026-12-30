# Prompt de design : template 3, « Chronologie »

## Rôle
Tu es directeur artistique et développeur front-end. Tu conçois le site d'une enseignante-chercheuse en intelligence artificielle, pour une université.

## Public et objectif
Trois lecteurs, chacun avec une question :
1. un membre de comité ou un recruteur : « Quel est son parcours, qu'a-t-elle publié ? » ;
2. un chercheur : « Où est cet article, comment le citer ? » ;
3. un étudiant : « Qu'enseigne-t-elle, quels sujets encadre-t-elle, comment la joindre ? ».
Chacun doit trouver sa réponse en moins de deux clics.

## Idée directrice
Une carrière de recherche est une ligne de temps. La page d'accueil s'ouvre sur une **frise du parcours** : années en colonnes ; formation, publications, communications et distinctions en lignes. Elle est calculée à partir des fichiers de contenu, jamais dessinée à la main. Survoler, toucher ou atteindre un repère au clavier affiche son intitulé ; cliquer ouvre l'élément. C'est le seul effet spectaculaire du site : le reste est calme.

## Direction visuelle
- **Couleurs** : bleu profond `#14235c` en aplat pour l'ouverture, blanc pour la lecture, gris-bleu `#eef1f8` pour les surfaces, corail `#ff7a59` réservé aux repères de la frise et à l'état actif. Mode sombre complet.
- **Typographie** : une seule famille, Archivo, dont on exploite la largeur variable : titres larges et denses, texte courant normal. Aucun autre caractère.
- **Grille** : 12 colonnes, contenu de 1200 px au plus ; titres de section dans la marge gauche, contenu à droite.
- **Formes** : angles droits, filets fins, pas d'ombre, pas de dégradé, pas de cartes en série.

## Structure
Les 7 pages existantes, en français et en anglais : Accueil, Recherche, Publications, Enseignement, Encadrement, Activités, Contact. Toutes les rubriques du modèle d'origine sont conservées.
- **Accueil** : nom, fonction, accroche, CV, frise ; puis recherche, publications récentes, biographie, actualités, formation.
- **Publications** : recherche dans le texte (titre, auteurs, support), filtres par type et par année, nombre de résultats, message clair si rien ne correspond, bouton « Citer ».

## Contraintes
- Réutiliser la couche de données (`content/`, `src/lib/`) : remplacer les fichiers suffit à mettre le site à jour.
- Ne rien inventer : aucun chiffre ni titre absent des fichiers de contenu.
- Site statique, sans compte ni service tiers ; polices incluses dans le projet.
- Accessibilité : contraste AA, navigation au clavier, focus visible, `prefers-reduced-motion` respecté, cibles tactiles d'au moins 40 px pour les commandes principales.
- Mobile à partir de 360 px, sans défilement horizontal.

## Vérification
`pnpm lint`, `pnpm typecheck` et `pnpm build` sans erreur ; contrôle visuel sur ordinateur et mobile, en clair et en sombre, dans les deux langues.
