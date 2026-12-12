# Tasks

Chaque tâche suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

À la fin de chaque groupe, toute la suite de tests passe.

## 1. L'ordre des fiches

- [x] 1.1 Ajouter `recentKanji(state, text)` à `front/src/app/views/reading/reading-session.ts` (design.md, décision 1). Vérifié par `reading-session.spec.ts`, avec les textes de `testing/fixtures.ts` :
  - aucun mot révélé donne `[]` ;
  - 車, puis 今日, donnent `['今', '日', '車']` ;
  - le mot 日, puis le mot 今日, donnent `['今', '日']`.

## 2. La vue du texte

- [x] 2.1 Dans `TextView`, remplacer les fiches sous le mot par la rangée `.revealed-cards`, au-dessus d'une feuille `.sheet` de taille fixe qui porte les lignes et « Terminer la lecture » (design.md, décision 2). Retirer `hovered` et ses écouteurs. Dans `text-view.spec.ts`, réécrire les tests de la fiche sous le mot selon la spec révisée. Vérifié par `text-view.spec.ts` :
  - aucune fiche avant toute révélation ;
  - après la révélation de 車, sa fiche est dans `.revealed-cards` ;
  - elle y reste après le départ du pointeur ;
  - le retour sur 車 ne fait pas vibrer le mot et n'ajoute pas de seconde fiche ;
  - 車 puis 今日 donnent les fiches 今, 日, 車, dans cet ordre ;
  - après un changement de texte, aucune fiche n'est affichée ;
  - aucun mot ne contient de fiche ;
  - les lignes et « Terminer la lecture » sont dans `.sheet`, et `.revealed-cards` est hors de `.sheet`.
- [x] 2.2 Dans `ReadingPage`, afficher `<app-text-view>` sans la `<section class="sheet">` de la page, et garder l'écran de fin dedans (design.md, décision 3). Vérifié par `reading-page.spec.ts` :
  - pendant la lecture, la feuille est celle de la vue du texte ;
  - l'écran de fin est dans la feuille de la page.

## 3. Documentation et vérifications

- [x] 3.1 Mettre à jour `front/README.md` : la section « Essayer la lecture » décrit les fiches au-dessus de la feuille, qui restent affichées. Vérifié : le README ne dit plus que la fiche s'affiche au survol et se masque.
- [x] 3.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate fiches-au-dessus-de-la-lecture --strict` réussit depuis la racine du dépôt.
- [x] 3.3 Vérifier dans le navigateur, par la session principale :
  - la feuille a la même taille pour un texte court et pour un texte long ;
  - révéler un mot ne fait apparaître aucune barre de défilement et ne recoupe pas le texte ;
  - les fiches sont centrées au-dessus de la feuille, et restent après le départ de la souris ;
  - 7 fiches tiennent sans déplacer la feuille ;
  - aucune erreur dans la console.

## Workflow follow-up

- Archiver le change une fois la vérification dans le navigateur faite avec la personne.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
