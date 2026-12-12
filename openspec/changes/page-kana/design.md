# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans la spec `kana` et dans le delta de `navigation-carte`.

État du front :
- **`MapPage`** affiche le contenu du lieu où l'on est. Pour `kana` comme pour `kanji-dex`, c'est `<app-coming-soon [place]>`.
- **`ComingSoon`** (`views/map/coming-soon`) porte tout le cadre d'un lieu :
  - le titre, l'étiquette du lieu prise dans `PLACES` ;
  - la mention « Bientôt » ;
  - « Revenir à la carte », et un bouton par lieu de `otherPlaces(place)` ;
  - le retour par Échap, écouté sur le document, et par un clic sur l'hôte lui-même, hors de la feuille.

  Sa feuille prend la taille de son contenu.
- **Aucune donnée de kana n'existe.** Les mocks JSON portent les kanji, les textes et la progression, que le backend servira plus tard.

## Goals / Non-Goals

**Goals:**
- **Le cadre d'un lieu est écrit une seule fois** : titre, sorties et retour à la carte. La section Kana, et plus tard le kanji-dex, n'apportent que leur contenu.
- **Les tableaux de kana sont des données vérifiées par des tests** : nombre de kana par partie, cases vides, romaji.

**Non-Goals:**
- **Servir les kana par le backend.** C'est un tableau de référence figé, sans rapport avec la personne.
- **Un exercice, un quiz ou un son.** La consultation est passive.

## Decisions

### 1. Les kana en données : `views/kana/kana-data.ts`

`kana-data.ts` déclare :
- **`KanaCell`** : `{ hiragana, katakana, romaji }` ;
- **`KanaSection`** : `{ title, columns, rows }`. `rows` est une liste de lignes, et chaque case vaut une `KanaCell` ou `null`, pour garder les colonnes alignées ;
- **`KANA_SECTIONS`**, dans cet ordre :
  - **« Base »**, 5 colonnes, 11 lignes, de あ à ん. Les lignes や, わ et ん ont des cases vides : や _ ゆ _ よ, わ _ _ _ を, ん _ _ _ _ ;
  - **« Dakuten et handakuten »**, 5 colonnes, 5 lignes : が, ざ, だ, ば, ぱ ;
  - **« Combinaisons »**, 3 colonnes, 11 lignes : きゃ, しゃ, ちゃ, にゃ, ひゃ, みゃ, りゃ, ぎゃ, じゃ, びゃ, ぴゃ.

Le romaji est en Hepburn, comme dans les manuels courants :
- し shi, ち chi, つ tsu, ふ fu, じ et ぢ ji, ず et づ zu, を wo, ん n ;
- しゃ sha, ちゃ cha, じゃ ja.

Pourquoi dans le code, et non dans un mock JSON : les mocks préparent ce que le backend servira. Les kana sont une table de référence qui ne changera pas, et dont l'interface a besoin telle quelle.

### 2. La feuille de lieu : `PlaceSheet`, tirée de `ComingSoon`

`ComingSoon` devient `PlaceSheet` (`views/map/place-sheet`). Il garde ses entrées, ses sorties, ses boutons et ses deux façons de revenir à la carte. Il perd la mention « Bientôt » au profit d'un contenu projeté, `<ng-content />`, placé entre le titre et les actions.

La feuille prend une taille fixe, pour accueillir les tableaux :
- largeur `min(64rem, 100vw - 6rem)` ;
- hauteur `min(44rem, 100vh - 4rem)`.

Le titre et les actions restent visibles. Seul le contenu défile s'il ne tient pas.

`MapPage` affiche :
- pour `kana` : `<app-place-sheet place="kana" (leave)="goTo($event)"><app-kana-tables /></app-place-sheet>` ;
- pour `kanji-dex` : `<app-place-sheet place="kanji-dex" (leave)="goTo($event)">`, avec un paragraphe « Bientôt » comme contenu.

Alternative : garder `ComingSoon` pour le kanji-dex et recopier son cadre dans la section Kana. Rejetée : le titre, les sorties, Échap et le clic autour de la feuille seraient écrits deux fois (règle DRY de CLAUDE.md).

### 3. La section Kana : `views/kana/kana-tables`

`KanaTables` tient le système d'écriture affiché dans un signal, `hiragana` au départ. Il affiche :
- **deux onglets** dans un `role="tablist"` : des boutons `role="tab"`, avec `aria-selected` sur l'onglet actif. Un clic change le système affiché ;
- **les trois parties** de `KANA_SECTIONS`, côte à côte quand la largeur le permet. Chaque partie a :
  - un titre `<h2>` ;
  - une grille CSS de `columns` colonnes, où chaque case montre le kana du système actif, en grand, avec `lang="ja"`, et son romaji dessous, en petit ;
  - des cases vides, qui gardent l'alignement.

Le composant ne lit et n'écrit aucune donnée de la personne. Il ne dépend que de `KANA_SECTIONS`.

### 4. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord.

**`kana-data.spec.ts`** :
- 46, 25 et 33 kana non vides dans les trois parties ;
- 5, 5 et 3 colonnes, avec des lignes de la bonne longueur ;
- aucun kana en double ;
- l'ordre de la base : あいうえお, puis かきくけこ, et ん à la fin ;
- les romaji de し, ち, つ, ふ, を, ん et しゃ ;
- chaque case pleine a un hiragana, un katakana et un romaji.

**`place-sheet.spec.ts`**, repris de `coming-soon.spec.ts` :
- le titre ;
- le contenu projeté entre le titre et les actions ;
- les boutons ;
- `leave` au bouton, au clic sur l'hôte et à Échap ;
- rien au clic dans la feuille.

**`kana-tables.spec.ts`** :
- l'onglet « Hiragana » actif à l'ouverture, avec あ, か et きゃ ;
- le passage aux katakana, avec ア, カ et キャ aux mêmes places ;
- les titres des trois parties ;
- le romaji sous chaque kana.

**`map-page.spec.ts`** :
- « Kana » ouvre la feuille Kana avec les tableaux ;
- « Kanji-dex » ouvre une feuille « Bientôt ».

Les tests existants qui visent `app-coming-soon` sont adaptés à `app-place-sheet`.

La consultation passive est garantie par construction : `KanaTables` n'injecte aucun service. La mise en page se vérifie dans le navigateur, par la session principale.

## Risks / Trade-offs

- **[Les trois parties ne tiennent pas en hauteur dans une fenêtre de 768 px]** → Le contenu de la feuille défile, et le titre, les onglets et les actions restent visibles. La page n'a qu'à être utilisable : la direction artistique viendra plus tard.
- **[La feuille du kanji-dex devient grande pour un seul mot]** → C'est temporaire : le kanji-dex la remplira.
- **[Les données sont saisies à la main]** → Les tests vérifient les nombres, l'absence de doublons et les romaji particuliers.
