# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans les specs `profil` et `a-propos`, et dans les deltas de `navigation-carte`, `carte-japon` et `connexion`.

État du front :
- **`views/map/places.ts`** déclare :
  - `Place = 'reading' | 'kana' | 'kanji-dex'` ;
  - `PLACES`, avec pour chaque lieu son étiquette, son point de mire, son zoom et le point de l'étiquette, en pixels de l'image 1536 × 1024 ;
  - `otherPlaces(place)`, qui donne les autres lieux dans l'ordre de `PLACES`.

  `JapanMap` pose une étiquette par entrée de `PLACES`. `PlaceSheet` et `EndScreen` tirent leurs raccourcis de `otherPlaces`.
- **`MapPage`** :
  - place chaque lieu dans sa feuille, `PlaceSheet` ;
  - affiche sur la carte de navigation le compteur de streak (coin bas gauche) et le bouton provisoire « Se déconnecter » (coin bas droit) ;
  - fournit `LearningLoopService`.
- **`AccountService`** donne l'identifiant du compte, c'est-à-dire le pseudo en minuscules, sans espaces autour. Il donne aussi `storageKey(base)` pour les clés par compte, et `logout()`. `browser-storage.ts` lit et écrit le stockage sans lever d'erreur.
- **`core/learning/kanji-state.ts`** déclare `newKanjiOfLevel` et `kanjiToReview`. `streak.ts` déclare `daysInARow`. La boucle expose `progress()`, `library()` et `streak()`.
- **EvenSpell** a dix avatars, en JPEG ré-encodés, dans `D:\.BlueLavenderSoftware\EvenSpell\mobile\shared\src\commonMain\composeResources\drawable\avatar_*.jpg` (313 Ko au total).
  - Ils sont numérotés de 1 à 10 dans l'ordre alphabétique : bird1, bird2, cat1, cat2, dog1, dog2, fish1, fish2, insect1, insect2.
  - Un identifiant inconnu donne un cercle vide.
  - Le choix s'enregistre au clic, et un cerclage marque l'avatar choisi.
- **72kou** a une page à-propos dans `D:\.BlueLavenderSoftware\72kou\solstice\src\app\views\about\`. Ses cartes ont chacune :
  - un fond aquarelle, `about1.png` à `about7.png`, dans `solstice/public/assets/images/` : des bandes verticales de motif seigaiha avec des vagues indigo en bas ;
  - un titre en kanji vertical (`writing-mode: vertical-rl`), avec ses hiragana à côté ;
  - un halo blanc en `text-shadow` sur le texte.

## Goals / Non-Goals

**Goals:**
- **Un lieu de plus ne demande qu'une entrée dans `PLACES`** et son contenu dans `MapPage`. Les étiquettes, le zoom, le trajet et la feuille suivent.
- **L'avatar est dessiné par un seul composant**, partout où il apparaît. C'est la leçon d'EvenSpell : quand un avatar est dessiné à treize endroits, un réglage finit toujours par en oublier un.
- **Les comptes du palier sont une fonction pure**, à côté des autres règles sur l'état des kanji.

**Non-Goals:**
- **Changer le pseudo.** Le profil montre l'identifiant du compte, tel que la connexion l'a gardé.
- **Ré-encoder les aquarelles.** Les quatre PNG font environ 2,3 Mo, servis en statique hors du bundle. On les allégera avec la direction artistique.

## Decisions

### 1. Deux lieux de plus, et des raccourcis entre les lieux principaux

`Place` devient `'reading' | 'kana' | 'kanji-dex' | 'profile' | 'about'`.

`PLACES` gagne deux entrées, au zoom 6 comme les autres. La caméra vise le centre des terres. Les points d'étiquette ont été ajustés dans le navigateur par la session principale : au centre des terres, « Profil » touchait « Lecture », et « À propos » chevauchait « Kanji-dex » sur la carte entière.

| Lieu | Étiquette | Région | Point de mire | Point d'étiquette |
|---|---|---|---|---|
| `profile` | « Profil » | le Kansai | (780, 568) | (775, 520), au nord du Kansai |
| `about` | « À propos » | Shikoku | (692, 600) | (740, 650), au sud-est de Shikoku |

`places.ts` déclare **`MAIN_PLACES`** : `['reading', 'kana', 'kanji-dex']`, les lieux qui ont des raccourcis, dans l'ordre où ils s'affichent. `otherPlaces(place)` rend `MAIN_PLACES` sans `place`. Ainsi :
- les feuilles Kana et Kanji-dex et l'écran de fin gardent leurs raccourcis ;
- les feuilles Profil et À propos en proposent trois.

Les étiquettes restent tirées de `PLACES` : il y en a cinq.

Alternative : une liste de raccourcis écrite pour chaque lieu. Rejetée : la règle tient en une phrase, « les lieux principaux, sauf soi-même ».

### 2. L'avatar : catalogue, composant et service

**`views/avatar/avatars.ts`** déclare `AVATARS`, la liste des dix avatars. Chacun a :
- `id`, de 1 à 10 dans l'ordre d'EvenSpell ;
- `src`, par exemple `avatars/avatar_bird1.jpg` ;
- `label` : « Oiseau 1 », « Oiseau 2 », « Chat 1 », « Chat 2 », « Chien 1 », « Chien 2 », « Poisson 1 », « Poisson 2 », « Insecte 1 », « Insecte 2 ».

Le fichier déclare aussi `avatarById(id: number | null)`, qui rend l'avatar, ou `null` pour `null` et pour un identifiant inconnu. L'ordre fixe la correspondance avec les identifiants gardés : il ne change plus.

Les dix JPEG sont copiés tels quels d'EvenSpell dans `front/public/avatars/`, avec les mêmes noms de fichier.

**`views/avatar/avatar`** (`app-avatar`) prend une entrée `avatarId: number | null`. Il dessine :
- un cercle, avec l'image de l'avatar recadrée (`object-fit: cover`) ;
- sinon, un cercle vide, avec la classe `empty`.

Sa taille vient de son hôte, que le parent dimensionne.

**`core/avatar.service.ts`** (`AvatarService`, racine) garde l'avatar du compte sous `kanjispell.avatar.<compte>`, par `account.storageKey`. Il expose :
- `avatarId`, un `linkedSignal` recalculé à chaque changement de compte. Il vaut le nombre gardé, ou `null` sans compte, sans avatar gardé, ou si la valeur gardée n'est pas un entier ;
- `choose(id)`, qui écrit dans le navigateur et met le signal à jour.

En phase 5, il passera par l'API du compte.

### 3. Les kanji du palier : `levelSummary` dans `kanji-state.ts`

`levelSummary(progress, catalogue)` rend `{ acquired, toReview, fresh }` :
- `acquired` : les lignes acquises de la progression ;
- `toReview` : la longueur de `kanjiToReview(progress)` ;
- `fresh` : la longueur de `newKanjiOfLevel(progress, catalogue)`.

La progression ne garde que le palier en cours, donc ces trois nombres portent tous sur lui.

### 4. Le profil : `views/profile/profile-page`

`ProfilePage` (`app-profile-page`) injecte `AccountService`, `AvatarService` et `LearningLoopService`. Il affiche, de haut en bas :
1. **L'identité** : `<app-avatar>` en grand (6rem), et le pseudo, `account.id()`.
2. **Où en est la personne**, quand la boucle a sa progression et son catalogue :
   - « Niveau N4, commencé au N5 », ou « Niveau N5 » si les deux niveaux sont égaux ;
   - la streak, en `daysInARow(loop.streak())`, seulement si elle est supérieure à 0 ;
   - « Kanji du palier : 2 acquis · 2 à revoir · 26 nouveaux ».
3. **« Ton avatar »** : une grille des dix avatars. Chaque avatar est un `<button type="button">` qui contient un `<app-avatar>`.
   - Le bouton a un `aria-label` (« Chat 1 ») et `aria-pressed`.
   - L'avatar choisi a la classe `selected`, dessinée en cerclage.
   - Un clic appelle `AvatarService.choose(id)`.
4. **« Se déconnecter »**, qui appelle `account.logout()`.

`MapPage` place le profil dans `<app-place-sheet place="profile">`. Le bouton `.logout` de la carte de navigation et ses styles sont retirés. `MapPage` n'injecte plus `AccountService`, s'il ne lui sert plus.

### 5. L'à-propos : `views/about/about-page`

`AboutPage` (`app-about-page`) tient ses cartes dans une liste du composant. Chaque carte a `kanji`, `hiragana`, `name`, `text` et `image`. La page affiche :
- **L'introduction**, centrée : « KanjiSpell t'apprend les kanji en lisant de courts textes japonais. Pas de flashcards : tu lis, tu hésites parfois, et les kanji s'installent à force de les rencontrer. »
- **Quatre cartes côte à côte**, d'égale largeur, sur le modèle de 72kou :
  - le fond : `background: white bottom / cover no-repeat`, avec l'aquarelle en `background-image` ;
  - un fin bord et des coins arrondis ;
  - en haut, le titre `<h2>` en vertical (`writing-mode: vertical-rl`) : le kanji en grand (`lang="ja"`), les hiragana à côté en petit ;
  - dessous, le nom en français, puis le texte en français, à l'horizontale ;
  - un halo blanc en `text-shadow` sur tout le texte, pour le détacher des vagues.

Les cartes :

| Kanji | Hiragana | Nom | Texte |
|---|---|---|---|
| 読む | よむ | La méthode | Tu lis d'abord sans aide. En cas de doute, garde la souris une seconde sur un mot pour le révéler. Un kanji lu sans aide est acquis ; un kanji révélé reviendra dans un autre texte. |
| 仕組み | しくみ | Le fonctionnement | Les kanji avancent par paliers, du N5 au N1. Les textes arrivent par trois, choisis pour mêler des kanji à revoir et des kanji nouveaux. Un texte lu valide ta journée, et la streak compte les jours d'affilée. |
| 開発中 | かいはつちゅう | Le projet | KanjiSpell est en cours de développement. Les textes actuels sont des exemples écrits pour le développement : ils n'ont pas encore été relus par des Japonais. Ta progression reste dans ce navigateur. |
| 謝辞 | しゃじ | Les crédits | Une application Blue Lavender Software. Les textes japonais s'affichent en Noto Serif JP, sous licence SIL Open Font License. |

Les images `about1.png` à `about4.png` de 72kou sont copiées dans `front/public/about/`, une par carte, dans l'ordre.

Le composant n'injecte aucun service.

### 6. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord.

**`views/map/places.spec.ts`**, déjà existant :
- cinq lieux, dont « Profil » et « À propos » ;
- `otherPlaces('kana')` vaut `['reading', 'kanji-dex']` ;
- `otherPlaces('profile')` et `otherPlaces('about')` valent `['reading', 'kana', 'kanji-dex']`.

**`views/avatar/avatars.spec.ts`** :
- dix avatars, d'identifiants 1 à 10 ;
- l'ordre des fichiers ;
- des libellés tous différents ;
- `avatarById(3)` est « Chat 1 » ;
- `avatarById(11)` et `avatarById(null)` valent `null`.

**`views/avatar/avatar.spec.ts`** :
- l'image et son texte alternatif pour un avatar connu ;
- le cercle vide pour `null` et pour un identifiant inconnu.

**`core/avatar.service.spec.ts`** :
- `null` sans avatar gardé ;
- `choose(3)` écrit sous la clé du compte et met le signal à jour ;
- chaque compte a son avatar ;
- une valeur gardée qui n'est pas un entier donne `null`.

**`core/learning/kanji-state.spec.ts`** : `levelSummary` sur une progression et un catalogue de builders.

**`views/profile/profile-page.spec.ts`**, avec un faux `LearningLoopService` fait de signaux et un `AvatarService` réel sur un compte de test :
- le pseudo ;
- le cercle vide, puis l'avatar après un clic dans la grille ;
- la classe `selected` et `aria-pressed` sur l'avatar choisi ;
- les deux formes du niveau ;
- la streak, présente à 5 et absente à 0 ;
- les comptes du palier ;
- « Se déconnecter » appelle `logout`.

**`views/about/about-page.spec.ts`** :
- l'introduction ;
- quatre cartes dans l'ordre, avec leurs kanji, hiragana et noms ;
- la carte du projet parle des textes d'exemple ;
- la carte des crédits nomme Blue Lavender Software et Noto Serif JP ;
- chaque carte a son aquarelle en `background-image`.

**`views/map/map-page.spec.ts`** et **`views/home-page.spec.ts`** :
- cinq étiquettes sur la carte de navigation ;
- « Profil » et « À propos » ouvrent leur feuille, avec la caméra sur leur région, une transformation calculée comme pour les autres lieux ;
- la feuille Profil propose « Lecture », « Kana » et « Kanji-dex » ;
- la feuille Kana ne propose ni « Profil » ni « À propos » ;
- plus de `.logout` sur la carte de navigation ;
- la déconnexion passe par le profil : les tests de `home-page.spec.ts` qui cliquaient sur `button.logout` ouvrent d'abord le profil.

La position des étiquettes et la mise en page des deux feuilles se vérifient dans le navigateur, par la session principale.

## Risks / Trade-offs

- **[Les étiquettes « Profil » et « Lecture », ou « À propos » et « Kanji-dex », se touchent sur la carte entière]** → La session principale ajuste les deux points dans le navigateur, en 1024 × 768. Une étiquette peut s'écarter un peu du centre de sa région.
- **[Le pseudo s'affiche en minuscules]** → La connexion ne garde que l'identifiant. Garder la casse saisie demanderait de changer la connexion, hors périmètre.
- **[Les aquarelles et les avatars viennent d'autres projets de Blue Lavender Software]** → Ce sont des fichiers de la même personne, copiés à sa demande. La direction artistique pourra les remplacer.
- **[Le texte des crédits ne nomme pas l'auteur de la carte ni des illustrations]** → On ne l'invente pas. La personne le complétera si elle le souhaite.
