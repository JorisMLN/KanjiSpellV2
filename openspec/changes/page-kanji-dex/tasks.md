# Tasks

Chaque tâche suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

À la fin de chaque groupe, toute la suite de tests passe.

## 1. La collection

- [ ] 1.1 Créer `front/src/app/core/learning/kanji-dex.ts` avec `KanjiStanding`, `KanjiDexEntry` et `kanjiDex(progress, catalogue)` (design.md, décision 1). Vérifié par `kanji-dex.spec.ts`, avec les builders de `core/learning/testing/builders.ts` :
  - avec 日 `UNKNOWN`, 車 `MEDIUM`, 人 et 今 `ACQUIRED`, et le catalogue 今日車山行人, la liste vaut 日, 車, 今, 人, avec les statuts `unknown`, `medium`, `acquired`, `acquired` ;
  - un kanji du palier en cours absent de la progression est écarté ;
  - au N4, un kanji N5 absent de la progression est `acquired` ;
  - au N5, un kanji N4 est écarté ;
  - une progression N5 vide donne une liste vide.

## 2. La vue du kanji-dex

- [ ] 2.1 Créer `views/kanji-dex/kanji-dex` : les états, la légende et la grille (design.md, décisions 2 et 3). Le composant injecte `LearningLoopService`. Vérifié par `kanji-dex.spec.ts`, avec un faux `LearningLoopService` fait de signaux (`library`, `progress`, `error`) :
  - « Chargement… » tant que `library()` ou `progress()` est nul ;
  - le message de `error()` dans un `role="alert"`, sans grille ;
  - « Tu n'as encore rencontré aucun kanji. » pour une collection vide, sans grille ni légende ;
  - la légende montre « Je ne le connais pas », « Moyen » et « Acquis » ;
  - les cases suivent l'ordre de `kanjiDex`, chacune avec `lang="ja"`, la classe de son statut et un `aria-label` comme « 日, je ne le connais pas » ;
  - quand le signal `progress` change, la grille suit.
- [ ] 2.2 Ajouter la fiche au clic (design.md, décision 3). Vérifié par `kanji-dex.spec.ts` :
  - avant tout choix, la place de la fiche dit « Choisis un kanji pour voir sa fiche. » ;
  - un clic sur 車 affiche `app-kanji-card` avec 車, シャ et くるま, et donne à la case de 車 la classe `selected` et `aria-pressed="true"` ;
  - un clic sur 日 ensuite affiche la fiche de 日, et seule la case de 日 a la classe `selected`.

## 3. La page de carte

- [ ] 3.1 Afficher `KanjiDex` dans la feuille du lieu `kanji-dex`, dans `MapPage`, et retirer la classe `.soon` de `map-page.scss` (design.md, décision 4). Vérifié par `map-page.spec.ts` :
  - le test « « Kanji-dex » affiche la feuille Kanji-dex et « Bientôt » » devient : la feuille affiche le titre « Kanji-dex » et la grille, sans « Bientôt » ;
  - après une lecture terminée sans révélation, le raccourci « Kanji-dex » de l'écran de fin mène, après le trajet, à une grille où 山 a la classe `acquired` ;
  - ouvrir le kanji-dex et cliquer sur deux kanji n'appelle pas `save` de `ProgressService`.

## 4. Documentation et vérifications

- [ ] 4.1 Mettre à jour `front/README.md` : le point sur le kanji-dex décrit la collection, son rangement, ses couleurs et la fiche au clic. Vérifié : le README ne dit plus que la feuille Kanji-dex affiche « Bientôt ».
- [ ] 4.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate page-kanji-dex --strict` réussit depuis la racine du dépôt.
- [ ] 4.3 Vérifier dans le navigateur, par la session principale :
  - la progression de départ : 日 en bordeaux, 車 en orange, 今 et 人 en vert, dans cet ordre, avec la légende ;
  - la fiche au clic, à côté de la grille, et le kanji choisi mis en évidence ;
  - après une lecture, les nouveaux statuts dans le kanji-dex ;
  - le retour à la carte par le bouton, par le clic autour et par Échap ;
  - aucune erreur dans la console.

## Workflow follow-up

- Archiver le change une fois la vérification dans le navigateur faite avec la personne.
- Barrer « Kanji-dex » dans la phase 4 de ROADMAP.md.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
