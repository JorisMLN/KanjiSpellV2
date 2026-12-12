# Tasks

Chaque tâche suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

À la fin de chaque groupe, toute la suite de tests passe.

## 1. Les données des kana

- [x] 1.1 Créer `front/src/app/views/kana/kana-data.ts` avec `KanaCell`, `KanaSection` et `KANA_SECTIONS` (design.md, décision 1). Vérifié par `kana-data.spec.ts` :
  - les parties s'appellent « Base », « Dakuten et handakuten » et « Combinaisons » ;
  - elles ont 46, 25 et 33 cases pleines, sur 5, 5 et 3 colonnes ;
  - chaque ligne a autant de cases que la partie a de colonnes ;
  - aucun hiragana et aucun katakana n'apparaît deux fois. Les seuls romaji partagés sont « ji » (じ, ぢ) et « zu » (ず, づ), comme le veut le Hepburn ;
  - la base commence par あ い う え お, puis か き く け こ, et finit par ん ;
  - し, ち, つ, ふ, を, ん et しゃ ont pour romaji shi, chi, tsu, fu, wo, n et sha ;
  - chaque case pleine a un hiragana, un katakana et un romaji non vides.

## 2. La feuille de lieu

- [x] 2.1 Renommer `ComingSoon` en `PlaceSheet` (`views/map/place-sheet`). Remplacer la mention « Bientôt » par un contenu projeté, et donner à la feuille sa taille fixe, avec un contenu qui défile seul (design.md, décision 2). Dans `MapPage`, le lieu `kanji-dex` passe « Bientôt » comme contenu. Le lieu `kana` affiche pour l'instant une feuille vide, que la tâche 3.2 remplit. Vérifié :
  - `place-sheet.spec.ts` reprend les tests de `coming-soon.spec.ts`, et ajoute que le contenu projeté est entre le titre et les actions ;
  - les tests de `map-page.spec.ts` qui visaient `app-coming-soon` visent `app-place-sheet` ;
  - « Kanji-dex » affiche toujours « Kanji-dex » et « Bientôt » ;
  - `coming-soon.*` n'existe plus.

## 3. La section Kana

- [x] 3.1 Créer `views/kana/kana-tables` (design.md, décision 3). Vérifié par `kana-tables.spec.ts` :
  - deux onglets « Hiragana » et « Katakana », avec `role="tab"`. « Hiragana » a `aria-selected="true"` à l'ouverture ;
  - à l'ouverture, les premières cases des trois parties montrent あ, が et きゃ ;
  - après un clic sur « Katakana », cet onglet est actif, et les mêmes cases montrent ア, ガ et キャ ;
  - les titres des trois parties sont affichés ;
  - chaque kana a son romaji, par exemple « shi » sous し, et « shi » sous シ.
- [x] 3.2 Afficher `KanaTables` dans la feuille du lieu `kana`, dans `MapPage`. Vérifié par `map-page.spec.ts` : après un clic sur « Kana », la feuille affiche le titre « Kana », les onglets et あ, sans « Bientôt ».

## 4. Documentation et vérifications

- [x] 4.1 Mettre à jour `front/README.md` : le point sur Kana et Kanji-dex décrit la section Kana, et le kanji-dex reste « Bientôt ». Vérifié : le README ne dit plus que la feuille Kana affiche « Bientôt ».
- [x] 4.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate page-kana --strict` réussit depuis la racine du dépôt.
- [x] 4.3 Vérifier dans le navigateur, par la session principale :
  - les trois parties lisibles, avec la feuille et ses actions visibles ;
  - le passage d'un onglet à l'autre ;
  - le retour à la carte par le bouton, par le clic autour et par Échap ;
  - le kanji-dex toujours « Bientôt » ;
  - aucune erreur dans la console.

## Workflow follow-up

- Archiver le change une fois la vérification dans le navigateur faite avec la personne. L'archivage applique deux renommages d'exigences de `navigation-carte`.
- Barrer « Kana » dans la phase 4 de ROADMAP.md.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
