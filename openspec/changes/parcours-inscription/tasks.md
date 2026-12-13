# Tasks

Chaque tâche suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

À la fin de chaque groupe, toute la suite de tests passe.

## 1. Le niveau de départ

- [x] 1.1 Créer `front/src/app/core/learning/start-level.ts` avec `KANJI_COUNT_CHOICES`, `startLevelFor` et `startingProgress` (design.md, décision 1). Vérifié par `start-level.spec.ts` :
  - 0, 10, 30 et 50 donnent `N5` ; 100 donne `N4` ; 300 donne `N3` ;
  - `KANJI_COUNT_CHOICES` vaut `[10, 30, 50, 100, 300]` ;
  - `startingProgress('N4')` a `N4` en niveau et en départ, aucun kanji, une streak à 0 sans dernier jour, et `validateProgressFormat` n'y trouve rien.

## 2. La progression sans fichier mocké

- [x] 2.1 Retirer de `ProgressService` la lecture de `progress.json` (design.md, décision 6) : `get()` rejette quand le navigateur ne garde pas de progression lisible. Retirer `HttpClient` du service et `DATA_PATHS.progress` de `data-source.ts`. Mettre à jour le commentaire du modèle `Progress`. Vérifié par `progress.service.spec.ts` :
  - sans progression gardée, `get()` rejette, sans requête HTTP ;
  - avec une progression illisible, `get()` rejette et avertit dans la console ;
  - les tests de lecture et d'écriture d'une progression gardée passent toujours ;
  - `mock-data.spec.ts` contrôle toujours `progress.json`.

## 3. L'écran voilé

- [x] 3.1 Créer `views/veiled-screen` et y déplacer l'écran de `LoginPage` : la carte en vue d'ensemble, le voile et le bloc, avec son contenu projeté (design.md, décision 2). `LoginPage` y projette le logo et le formulaire. Vérifié :
  - `veiled-screen.spec.ts` : la carte en vue d'ensemble, le voile, et le contenu projeté dans le bloc ;
  - tous les tests de `login-page.spec.ts` passent, sans changer ce qu'ils vérifient.

## 4. L'inscription

- [x] 4.1 Créer `views/sign-up/sign-up-page` avec ses trois étapes (design.md, décision 3). Les textes suivent la spec `inscription`. Vérifié par `sign-up-page.spec.ts`, avec un faux `ProgressService` :
  - la première étape parle des hiragana et des katakana, nomme Hokkaido et la section Kana, et « Continuer » mène à la question ;
  - la deuxième étape demande « Est-ce que tu connais des kanji ? » avec « Oui » et « Non », et ne contient aucun des mots N5, N4, N3, N2, N1 ou JLPT ;
  - « Oui » affiche « Combien, à peu près ? » et les boutons 10, 30, 50, 100 et 300 ;
  - « Non », ou un nombre, mène à l'explication de la révélation, qui propose « Commencer » ;
  - « Commencer » écrit `startingProgress('N5')` après « Non », `startingProgress('N4')` après 100, `startingProgress('N3')` après 300, puis émet `done` ;
  - `save` n'est jamais appelé avant « Commencer ».
- [x] 4.2 Faire choisir `HomePage` entre la connexion, l'inscription et la carte (design.md, décision 4). Vérifié par `home-page.spec.ts` :
  - un nouveau compte voit l'inscription après « Entrer », sans carte d'accueil ;
  - à la fin de l'inscription, la carte de navigation et la carte d'accueil s'affichent ;
  - un compte avec une progression gardée va directement à la carte d'accueil ;
  - après une déconnexion, un autre nouveau compte voit de nouveau l'inscription ;
  - les tests existants passent, avec un faux `ProgressService` qui garde une progression.

## 5. Bienvenue et palier sans texte

- [x] 5.1 Faire venir « Bienvenue » de l'inscription (design.md, décision 5) : l'entrée `firstVisit` passe de `HomePage` à `MapPage`, puis à `ReadingPage`, qui la donne à `WelcomeCard`. `LearningLoopService` n'appelle plus `hasSavedProgress()`, et `Welcome` perd `returning`. Vérifié :
  - `reading-page.spec.ts` : « Bienvenue » avec `firstVisit` vrai, « Re-bienvenue » sinon ;
  - `home-page.spec.ts` : « Bienvenue » juste après l'inscription, « Re-bienvenue » pour un compte déjà inscrit ;
  - `learning-loop.service.spec.ts` : les tests qui visaient `returning` sont retirés ou adaptés.
- [x] 5.2 Ajouter « Revenir à la carte » sous l'annonce du palier sans texte (design.md, décision 7). Vérifié :
  - `reading-page.spec.ts` : le bouton est présent sous l'annonce et émet `leave` vers `overview` ;
  - `map-page.spec.ts` : sans texte au niveau de la personne, le bouton mène à la carte de navigation avec « Lecture », « Kana » et « Kanji-dex ».

## 6. Documentation et vérifications

- [x] 6.1 Mettre à jour `front/README.md` :
  - l'inscription et ses trois étapes, avec les seuils du niveau de départ ;
  - la progression d'un nouveau compte, créée par l'inscription ;
  - `progress.json`, exemple du format qui n'est plus lu par le front ;
  - le palier sans texte et son bouton.

  Vérifié : le README ne dit plus qu'un nouveau compte part de `progress.json`.
- [x] 6.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate parcours-inscription --strict` réussit depuis la racine du dépôt.
- [x] 6.3 Vérifier dans le navigateur, par la session principale :
  - un nouveau compte : les trois étapes dans le bloc voilé, puis « Bienvenue » ;
  - un départ au N4 : l'annonce sans texte, « Revenir à la carte », et le kanji-dex avec les kanji N5 acquis ;
  - un rechargement au milieu de l'inscription, qui reprend à la première étape ;
  - un compte déjà inscrit : « Re-bienvenue », sans inscription ;
  - aucune erreur dans la console.

## Workflow follow-up

- Archiver le change une fois la vérification dans le navigateur faite avec la personne.
- Barrer « Inscription » dans la phase 4 de ROADMAP.md.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
