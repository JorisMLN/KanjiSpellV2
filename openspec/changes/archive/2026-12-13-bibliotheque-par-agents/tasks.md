# Tasks

Chaque tâche de code suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

Les tâches 1 à 4 reviennent à l'agent dev. La tâche 5 revient à la session principale. À la fin de chaque groupe, toute la suite de tests passe.

## 1. Le catalogue N5

- [x] 1.1 Convertir `D:\.BlueLavenderSoftware\KanjiSpell\data\n5.json` en `front/public/mock/kanji.json`, selon design.md, décision 1, par un script jetable hors du dépôt. Les 30 kanji actuels gardent `onyomi`, `kunyomi` et `meanings.fr`, et gagnent `meanings.en`. Adapter `mock-data.spec.ts` (design.md, décision 4) : retirer le test de couverture « au moins 2 textes », et remplacer « 15 textes N5 » par « tous les textes sont N5 ». Vérifié par `mock-data.spec.ts`, avec de nouveaux tests écrits d'abord :
  - 123 kanji, tous N5, sans doublon ;
  - chaque kanji a des sens en `fr` et en `en` ;
  - 三, importé, a `["サン"]`, `["みっ.つ"]`, `fr: ["trois"]` et `en: ["three"]` ;
  - 一 garde `["ひと", "ひと.つ"]` et gagne `en: ["one"]` ; 生 garde `["い.きる", "う.まれる", "なま"]` ;
  - `validateData` ne trouve rien sur les mocks.

  Toute la suite passe. Les tests qui dépendaient de l'ordre ou du nombre des kanji des mocks sont signalés dans le compte rendu.

## 2. Les lots

- [x] 2.1 Créer `bibliotheque/n5/lot-00.json`, avec les 15 textes actuels dans l'état `exemple` (design.md, décision 2). Vérifié : le lot contient les 15 textes de `texts.json`, identiques.

## 3. Les commandes

- [x] 3.1 Créer `front/scripts/bibliotheque-regles.mjs`, avec ses fonctions pures (design.md, décisions 3 et 5) :
  - les règles de la bibliothèque ;
  - le filtrage des incohérences du lot ;
  - la couverture ;
  - le premier identifiant libre ;
  - le choix et l'ordre des textes à assembler.

  Vérifié par `src/app/core/bibliotheque-regles.spec.ts` :
  - une traduction anglaise manquante et un écart de niveau sont signalés, en nommant le texte ;
  - un identifiant en double entre deux lots est signalé ;
  - la couverture d'un petit catalogue liste les kanji à 0 en premier, puis par nombre croissant, et compte les thèmes ;
  - les brouillons ne comptent pas dans la couverture ;
  - le premier identifiant libre suit le plus grand, brouillons compris ;
  - l'assemblage garde `exemple`, `accepte` et `relu-humain`, exclut `brouillon`, et range par identifiant.

  Si l'import du `.mjs` hors de `src/` échoue dans le builder de tests, appliquer le repli de la décision 5 et le dire.
- [x] 3.2 Créer `front/scripts/bibliotheque.mjs`, avec les commandes `verifier`, `couverture` et `assembler`, et le script npm `bibliotheque` (design.md, décision 3). Vérifié à la main, sorties copiées dans le compte rendu :
  - `npm run bibliotheque -- verifier n5/lot-00` signale seulement les 15 traductions anglaises manquantes, et sort en code 1 ;
  - un lot cassé exprès, avec un kanji hors catalogue et un identifiant pris, est signalé texte par texte, puis supprimé ;
  - `npm run bibliotheque -- couverture N5` liste les 123 kanji, 九 parmi ceux à 0, et donne `n5-0016` comme premier identifiant libre ;
  - `npm run bibliotheque -- assembler` réécrit `texts.json` à l'identique : `git diff` sur le fichier est vide ;
  - toute la suite de tests passe.

## 4. Documentation

- [x] 4.1 Mettre à jour `front/README.md` :
  - le catalogue de 123 kanji, sa provenance et sa règle de conversion ;
  - `texts.json` produit par `assembler` ;
  - les trois commandes ;
  - le retrait de la règle « au moins 2 textes ».

  Créer `bibliotheque/README.md` : les lots, les états, le circuit de rédaction et de relecture, et les commandes. Vérifié : le README du front ne dit plus « 30 kanji N5 », et celui de la bibliothèque nomme les quatre états.
- [x] 4.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate bibliotheque-par-agents --strict` réussit depuis la racine du dépôt.

## 5. Les agents, par la session principale

- [x] 5.1 Écrire `.claude/agents/redacteur.md` (modèle `sonnet`) et `.claude/agents/relecteur.md` (modèle `opus`), selon design.md, décision 6. Vérifié : chacun dit ce qu'il lit, ce qu'il écrit, ce qu'il ne touche pas, et comment il termine, avec son compte rendu.
- [x] 5.2 Vérifier que l'application tourne avec le nouveau catalogue, dans le navigateur : une lecture, le kanji-dex et le profil, sans erreur dans la console.

## Workflow follow-up

- Archiver le change, puis noter dans ROADMAP.md que le circuit de la bibliothèque est en place.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
- Lancer le premier lot N5 (`n5/lot-01`) avec le rédacteur puis le relecteur, quand la personne le demande.
