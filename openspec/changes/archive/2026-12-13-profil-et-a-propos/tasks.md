# Tasks

Chaque tâche suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

À la fin de chaque groupe, toute la suite de tests passe.

## 1. Les lieux

- [x] 1.1 Ajouter `profile` et `about` à `Place` et à `PLACES`, avec les points de design.md, et déclarer `MAIN_PLACES` pour `otherPlaces` (design.md, décision 1). Tant que les tâches 4 et 5 ne sont pas faites, `MapPage` montre pour ces deux lieux une feuille vide. Vérifié :
  - `places.spec.ts` :
    - cinq lieux, avec les étiquettes « Profil » et « À propos » ;
    - `otherPlaces('kana')` vaut `['reading', 'kanji-dex']` ;
    - `otherPlaces('profile')` et `otherPlaces('about')` valent `['reading', 'kana', 'kanji-dex']` ;
  - `map-page.spec.ts` :
    - cinq étiquettes sur la carte de navigation ;
    - « Profil » et « À propos » ouvrent une feuille à leur titre, avec la caméra sur leur région ;
    - la feuille Profil propose « Lecture », « Kana » et « Kanji-dex » ;
    - la feuille Kana ne propose ni « Profil » ni « À propos ».

## 2. L'avatar

- [x] 2.1 Copier les dix JPEG d'avatar d'EvenSpell dans `front/public/avatars/`, avec les mêmes noms, et créer `views/avatar/avatars.ts` avec `AVATARS` et `avatarById` (design.md, décision 2). Vérifié par `avatars.spec.ts` :
  - dix avatars, d'identifiants 1 à 10, dans l'ordre bird1, bird2, cat1, cat2, dog1, dog2, fish1, fish2, insect1, insect2 ;
  - des libellés tous différents ;
  - `avatarById(3)` a pour libellé « Chat 1 » ;
  - `avatarById(11)` et `avatarById(null)` valent `null`.

  Les dix fichiers sont présents dans `front/public/avatars/`.
- [x] 2.2 Créer le composant `views/avatar/avatar` (design.md, décision 2). Vérifié par `avatar.spec.ts` :
  - une image ronde, de texte alternatif « Chat 1 », pour l'identifiant 3 ;
  - un cercle vide, avec la classe `empty` et sans image, pour `null` et pour 11.
- [x] 2.3 Créer `core/avatar.service.ts` (design.md, décision 2). Vérifié par `avatar.service.spec.ts` :
  - `avatarId()` vaut `null` sans avatar gardé ;
  - `choose(3)` écrit 3 sous `kanjispell.avatar.<compte>` et met `avatarId()` à 3 ;
  - après une connexion à un autre compte, `avatarId()` vaut l'avatar de ce compte ;
  - une valeur gardée qui n'est pas un entier donne `null`.

## 3. Les kanji du palier

- [x] 3.1 Ajouter `levelSummary` à `core/learning/kanji-state.ts` (design.md, décision 3). Vérifié par `kanji-state.spec.ts` : avec un catalogue N5 de six kanji, deux acquis et un à revoir, `levelSummary` vaut `{ acquired: 2, toReview: 1, fresh: 3 }`.

## 4. Le profil

- [x] 4.1 Créer `views/profile/profile-page` et le placer dans la feuille du lieu `profile`. Retirer de `MapPage` le bouton `.logout` et ses styles (design.md, décision 4). Vérifié :
  - `profile-page.spec.ts` :
    - le pseudo ;
    - le cercle vide, puis l'avatar après un clic dans la grille, avec `selected` et `aria-pressed` sur lui seul ;
    - « Niveau N4, commencé au N5 » et « Niveau N5 » ;
    - « 5 jours d'affilée » à 5 et aucune streak à 0 ;
    - « 2 acquis · 2 à revoir · 26 nouveaux » sur le cas de la spec ;
    - « Se déconnecter » appelle `logout` ;
  - `map-page.spec.ts` : aucun `.logout` sur la carte de navigation, et la feuille Profil montre le pseudo et la grille des avatars ;
  - `home-page.spec.ts` : la déconnexion passe par le profil, et les tests qui cliquaient sur `button.logout` ouvrent d'abord le profil.

## 5. L'à-propos

- [x] 5.1 Copier `about1.png` à `about4.png` de 72kou dans `front/public/about/`. Créer `views/about/about-page` avec l'introduction et les quatre cartes de design.md, et le placer dans la feuille du lieu `about` (design.md, décision 5). Vérifié :
  - `about-page.spec.ts` :
    - l'introduction ;
    - quatre cartes dans l'ordre 読む, 仕組み, 開発中 et 謝辞, avec よむ, しくみ, かいはつちゅう et しゃじ, et les noms « La méthode », « Le fonctionnement », « Le projet » et « Les crédits » ;
    - la carte du projet parle des textes d'exemple non relus ;
    - la carte des crédits nomme Blue Lavender Software et Noto Serif JP ;
    - chaque carte a son aquarelle `about/aboutN.png` en `background-image` ;
  - `map-page.spec.ts` : la feuille À propos montre les quatre cartes.

## 6. Documentation et vérifications

- [x] 6.1 Mettre à jour `front/README.md` :
  - les cinq lieux ;
  - le profil et le choix de l'avatar, sous `kanjispell.avatar.<compte>` ;
  - la déconnexion depuis le profil ;
  - l'à-propos ;
  - la provenance des avatars et des aquarelles.

  Vérifié : le README ne place plus « Se déconnecter » sur la carte de navigation.
- [x] 6.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate profil-et-a-propos --strict` réussit depuis la racine du dépôt.
- [x] 6.3 Vérifier dans le navigateur, par la session principale, en 1024 × 768 :
  - les cinq étiquettes lisibles, sans chevauchement. Ajuster les points du Kansai et de Shikoku au besoin ;
  - le profil : l'identité, le niveau, la streak, les kanji du palier, le choix d'un avatar gardé après rechargement, la déconnexion ;
  - l'à-propos : les quatre cartes lisibles sur leurs aquarelles ;
  - les raccourcis des feuilles ;
  - aucune erreur dans la console.

## Workflow follow-up

- Archiver le change une fois la vérification dans le navigateur faite avec la personne. L'archivage applique deux renommages d'exigences (`navigation-carte` et `carte-japon`).
- Barrer « Profil et à propos » dans la phase 4 de ROADMAP.md, puis la phase 4 entière.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
