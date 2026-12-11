# Tasks

Chaque tâche suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

À la fin de chaque groupe, toute la suite de tests passe.

## 1. Les fondations

- [x] 1.1 Créer `front/src/app/views/map/places.ts` (design.md, décision 1) :
  - les types `Place` et `View` ;
  - `PLACES`, avec les étiquettes, les points visés, les zooms et les ancres du tableau du design ;
  - `OVERVIEW` ;
  - `otherPlaces(place)`.

  Vérifié par `places.spec.ts` : `otherPlaces('reading')` donne `['kana', 'kanji-dex']`, et `otherPlaces('kana')` donne `['reading', 'kanji-dex']`.
- [x] 1.2 Ajouter le jeton `REDUCED_MOTION` à `front/src/app/core/tokens.ts` (design.md, décision 7). Vérifié par `tokens.spec.ts` : sa valeur par défaut vaut faux quand `matchMedia` n'existe pas, comme dans jsdom.
- [x] 1.3 Extraire le style de la feuille de papier de `reading-page.scss` en un mixin `sheet` dans `front/src/styles/_theme.scss`, et l'utiliser dans `reading-page.scss` (design.md, décision 6). Vérifié : `npx ng build` réussit, et la suite de tests passe sans modification.

## 2. La boucle d'apprentissage dans un service

- [x] 2.1 Créer `front/src/app/core/learning-loop.service.ts` (design.md, décision 3). Il reprend de `ReadingPage` :
  - le chargement ;
  - la carte d'accueil, avec `welcome` et `dismissWelcome()` ;
  - le paquet et la position ;
  - `currentText` et `record(result)` ;
  - le signal calculé `reading`.

  `ReadingPage` lit le service au lieu de porter cet état. Elle garde, pour l'instant, la carte et la pause, avec un `mapMode` calculé à partir de `reading`. Vérifié : tous les tests de `reading-page.spec.ts` passent sans modification.
- [x] 2.2 Écrire le test de `reading` dans `learning-loop.service.spec.ts`, avec les doublures de `reading-page.spec.ts`. `reading` vaut :
  - faux pendant le chargement ;
  - faux pendant la carte d'accueil ;
  - vrai une fois la carte d'accueil partie ;
  - faux quand le palier n'a aucun texte.

  Vérifié : le test passe.

## 3. La carte de navigation

- [x] 3.1 Dans `views/map/japan-map`, remplacer l'entrée `mode` par `view: View` (design.md, décision 2) :
  - la caméra vise `OVERVIEW` ou le lieu de `PLACES` ;
  - la classe d'hôte `zoomed`, avec le flou, est posée dans tout lieu ;
  - `CAMERA_MOVE_MS = 900` est exporté et exposé en `--camera-move`, que `japan-map.scss` utilise pour la transition et le délai d'apparition ;
  - `VIEWS`, `TOKYO` et `<ng-content>` sont retirés.

  `ReadingPage` passe `[view]` au lieu de `[mode]`. Sans `<ng-content>`, son bouton de reprise disparaît : ses tests de pause échouent jusqu'à la tâche 3.3, qui les retire. Vérifié par `japan-map.spec.ts`, en 1024 × 768 :
  - `overview` donne `translate(-128px) scale(0.75)` ;
  - `reading` donne `translate(-3650.5px, -1956px) scale(4.5)` ;
  - `kana` donne `translate(-4330px, -813px) scale(4.5)` ;
  - `kanji-dex` donne `translate(-2084.5px, -2379px) scale(4.5)` ;
  - `zoomed` est présente dans les trois lieux et absente en `overview` ;
  - le recadrage au redimensionnement est inchangé.
- [x] 3.2 Ajouter à `JapanMap` l'entrée `labels` et la sortie `open` (design.md, décision 2). Vérifié par `japan-map.spec.ts` :
  - avec `labels` vrai, en `overview` en 1024 × 768, les boutons sont posés aux ancres projetées : « Lecture » à left 563.5px et top 396px, « Kana » à 679px et 199.5px, « Kanji-dex » à 304.75px et 460.5px ;
  - un clic sur « Kana » émet `'kana'` ;
  - avec `labels` faux, aucun bouton n'est affiché.
- [x] 3.3 Retirer de `ReadingPage` la carte, `paused`, `resume()` et `mapMode`. Ajouter la sortie `leave = output<View>()`. Pour l'instant, la sortie `backToMap` de l'écran de fin enregistre le bilan, ferme l'écran de fin, puis émet `leave('overview')` (design.md, décision 4).
  - Dans `reading-page.spec.ts`, les tests « carte et conteneur » qui parlent de la carte, du bouton de reprise ou du palier sans texte sur la carte partent dans la tâche 3.4. Le test du conteneur reste.
  - Un test vérifie que « Revenir à la carte » enregistre le bilan puis émet `leave` avec `'overview'`.

  Vérifié : `reading-page.spec.ts` passe.
- [x] 3.4 Créer `views/map/map-page` (design.md, décision 7), sans le trajet pour l'instant : `goTo` change toujours `place` directement. Faire pointer la route par défaut de `app.routes.ts` vers `MapPage`, et retirer la mention « provisoire ». Vérifié par `map-page.spec.ts`, avec les doublures de `reading-page.spec.ts` :
  - à l'arrivée, tout le Japon pendant le chargement et la carte d'accueil, sans étiquette ;
  - un clic sur la carte d'accueil zoome sur le Kantō, sans étiquette ;
  - le zoom sur le Kantō reste sur l'écran de fin ;
  - « Revenir à la carte » enregistre le bilan et montre tout le Japon avec les trois étiquettes ;
  - « Lecture » zoome sur le Kantō et affiche le texte suivant, sans carte d'accueil ;
  - tout le Japon quand le palier n'a plus de texte ;
  - « Kana » met la carte en vue `kana`.

## 4. Les lieux à venir

- [x] 4.1 Créer `views/map/coming-soon` (design.md, décision 6), avec le mixin `sheet`. Vérifié par `coming-soon.spec.ts`, pour `place = 'kana'` :
  - le titre « Kana » et « Bientôt » ;
  - les boutons « Revenir à la carte », « Lecture » et « Kanji-dex » ;
  - `leave` émet `'overview'` au bouton « Revenir à la carte », au clic sur l'hôte et à Échap ;
  - `leave` émet `'kanji-dex'` au bouton « Kanji-dex » ;
  - un clic dans la feuille, hors des boutons, n'émet rien.
- [x] 4.2 Afficher `ComingSoon` dans `MapPage` pour les lieux `kana` et `kanji-dex`. Vérifié par `map-page.spec.ts` :
  - « Kana » affiche la feuille Kana, sans étiquette ;
  - Échap revient à tout le Japon, avec les étiquettes.
- [x] 4.3 Ajouter le trajet à `goTo`, avec `CAMERA_MOVE_MS` et `REDUCED_MOTION` (design.md, décision 7). Vérifié par `map-page.spec.ts`, avec des minuteurs simulés :
  - de Kana, un clic sur « Kanji-dex » met la carte en `overview`, sans feuille ni étiquette ;
  - après `CAMERA_MOVE_MS`, la carte est en `kanji-dex` et la feuille Kanji-dex est affichée ;
  - avec `REDUCED_MOTION` vrai, la feuille Kanji-dex s'affiche tout de suite, en vue `kanji-dex` ;
  - de Kanji-dex, « Lecture » mène, après le trajet, au texte suivant zoomé sur le Kantō ;
  - le minuteur est annulé à la destruction de la page.

## 5. Les raccourcis de l'écran de fin

- [x] 5.1 Dans `EndScreen`, remplacer `backToMap` par `leave = output<Departure>()`. Ajouter les boutons de `otherPlaces('reading')` entre « Revenir à la carte » et « Texte suivant » (design.md, décision 5). Vérifié par `end-screen.spec.ts` :
  - les actions sont, dans l'ordre, « Revenir à la carte », « Kana », « Kanji-dex » et « Texte suivant » ;
  - « Kana » et « Kanji-dex » sont indisponibles tant que 車 révélé n'a pas de note ;
  - « Kana » émet `leave` avec le bilan et `'kana'` ;
  - « Revenir à la carte » émet `leave` avec le bilan et `'overview'`.
- [x] 5.2 Dans `ReadingPage`, écouter `leave` de l'écran de fin : enregistrer le bilan, fermer l'écran de fin, puis émettre `leave` avec la destination. Vérifié par `reading-page.spec.ts` : après avoir noté 車 « moyen », « Kana » enregistre 車 « à revoir » avec « moyen » et émet `'kana'`.
- [x] 5.3 Vérifié par `map-page.spec.ts`, avec des minuteurs simulés : depuis l'écran de fin, « Kana » enregistre le bilan, passe par `overview`, puis affiche la feuille Kana en vue `kana`.

## 6. Documentation et vérifications

- [x] 6.1 Mettre à jour la section « Essayer la lecture » de `front/README.md` :
  - les étiquettes de la carte de navigation ;
  - les lieux Kana et Kanji-dex ;
  - les trois façons d'en revenir ;
  - les raccourcis.

  Vérifié : le README ne parle plus de « Reprendre la lecture ».
- [x] 6.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate navigation-par-la-carte --strict` réussit depuis la racine du dépôt.
- [x] 6.3 Vérifier dans le navigateur, par la session principale :
  - les étiquettes bien posées sur leurs îles, et leur fondu ;
  - le flou dans chaque lieu ;
  - le trajet par la carte entière ;
  - le retour par le bouton, par le clic autour de la feuille et par Échap ;
  - aucune erreur dans la console.

## Workflow follow-up

- Archiver le change une fois la vérification dans le navigateur faite avec la personne.
- Barrer dans ROADMAP.md ce que ce change termine en phase 3 : la carte comme navigation, les sections, les mouvements de caméra, le retour à la carte après la lecture.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
