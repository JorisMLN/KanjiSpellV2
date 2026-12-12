# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans le delta de `lecture-texte`.

État du front :
- **`ReadingPage`** pose la vue du texte, puis l'écran de fin, dans une `<section class="sheet">`. Le mixin `sheet` donne :
  - une largeur qui suit le contenu ;
  - une hauteur maximale de `100vh - 3rem` ;
  - `overflow: auto`.
- **`TextView`** :
  - affiche les lignes, chaque mot à kanji dans un `<ruby>` dont la lecture est réservée mais masquée ;
  - garde le mot survolé dans un signal `hovered` ;
  - affiche les fiches de ce mot dans un `.cards` placé en `absolute` sous le mot, tant que le mot est révélé et survolé.
- **Ce qui déplace la page** : comme la feuille défile, la fiche en `absolute` qui déborde agrandit la zone de défilement. Les barres apparaissent, la largeur disponible rétrécit, et le texte se recoupe.
- **`reading-session.ts`** garde l'état d'une lecture, en fonctions pures. Dans `ReadingState`, deux ensembles gardent l'ordre de révélation :
  - `revealedSegments`, en clés `ligne:segment` ;
  - `revealedKanji`.
- **`KanjiCard`** a une variante `compact`, sans cadre, en `em`, qui sert dans les tuiles de l'écran de fin.

## Goals / Non-Goals

**Goals:**
- **Rien ne bouge pendant la lecture** : ni la feuille, ni les lignes, quoi qu'on révèle.
- **L'ordre et le dédoublonnage des fiches sont une règle pure**, testée sans Angular, dans `reading-session.ts`.

**Non-Goals:**
- Mettre en valeur la fiche du mot survolé.
- Changer l'écran de fin ou la feuille qui le porte.
- Les petits écrans.

## Decisions

### 1. Les kanji des fiches : `recentKanji(state, text)`

`reading-session.ts` gagne `recentKanji(state: ReadingState, text: ReadingText): string[]` :
- elle parcourt `revealedSegments` du plus récent au plus ancien ;
- pour chaque segment, elle prend ses kanji dans l'ordre du mot ;
- elle ne garde que la première apparition de chaque kanji.

Exemples :
- révéler 車, puis 今日, donne `['今', '日', '車']` ;
- révéler 日, puis 今日, donne `['今', '日']`.

Pourquoi : l'ordre de révélation est déjà gardé par l'ensemble des segments. On n'ajoute aucun état, et la règle se teste à part.

### 2. La vue du texte porte sa feuille et ses fiches

`TextView` affiche, de haut en bas, dans une colonne centrée :
- **la rangée de fiches**, `.revealed-cards`, d'une hauteur réservée de 10rem :
  - les fiches sont alignées sur le bas de la rangée, centrées, et passent à la ligne si besoin ;
  - chaque fiche est une petite carte : un `<app-kanji-card [compact]="true">` dans un cadre papier, en taille de texte réduite. Une fiche fait environ 11rem de large, et 4 tiennent par ligne : deux lignes, soit 8 fiches, tiennent dans les 10rem ;
  - au-delà, la rangée déborde vers le haut sans pousser la feuille ;
- **la feuille**, `.sheet`, avec le mixin `sheet` et une taille fixe :
  - largeur `min(56rem, 100vw - 6rem)` ;
  - hauteur `min(30rem, 100vh - 14rem)`. Mesure faite dans le navigateur : un texte de 3 lignes, avec la place de leur lecture, demande 333 px. Une première hauteur de 24rem n'en laissait que 246, et le texte défilait ;
  - à l'intérieur, les lignes occupent la place disponible, centrées, et défilent seules si le texte ne tient pas. « Terminer la lecture » reste en bas de la feuille.

La rangée et la feuille ont des tailles fixes. Le groupe est centré dans la fenêtre, et rien ne bouge quand des fiches apparaissent.

Ce qui est retiré :
- le signal `hovered`, avec ses écouteurs `mouseenter` et `mouseleave` sur les mots ;
- le `.cards` sous le mot.

Le survol ne sert plus qu'à la révélation, dans la directive `RevealHold`, qui ne change pas.

Pourquoi la rangée est hors de la feuille, et non dedans : la feuille défile quand le texte est trop long. Une rangée à l'intérieur défilerait avec lui, et ses débordements recréeraient le problème.

Alternative : placer la rangée en `position: fixed` depuis l'intérieur de la feuille. Rejetée : il faudrait recalculer la position de la feuille, alors qu'une colonne de deux blocs de taille fixe donne le même résultat sans calcul.

### 3. `ReadingPage` ne pose plus la vue du texte dans sa feuille

Pendant la lecture, `ReadingPage` affiche `<app-text-view>` sans `<section class="sheet">`, puisque la vue porte maintenant sa feuille. L'écran de fin reste dans `<section class="sheet">`.

### 4. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord.

**`reading-session.spec.ts`**, pour `recentKanji` :
- aucun mot révélé ;
- deux mots révélés, le plus récent en premier, dans l'ordre du mot ;
- un kanji révélé dans deux mots, une seule fois.

**`text-view.spec.ts`** :
- aucune fiche avant toute révélation ;
- la fiche de 車 dans `.revealed-cards` après la révélation ;
- la fiche qui reste après le départ du pointeur ;
- le retour sur 車, sans vibration et sans doublon ;
- l'ordre de 車 puis 今日 ;
- aucune fiche après un changement de texte ;
- aucune fiche sous les mots ;
- le texte et « Terminer la lecture » dans `.sheet`, et la rangée hors de `.sheet`.

Les tests existants qui parlent de la fiche sous le mot, de son masquage ou de `.cards` sont réécrits selon la spec révisée.

**`reading-page.spec.ts`** :
- la vue du texte porte sa feuille ;
- l'écran de fin est dans la feuille de la page.

La taille fixe, l'absence de barres de défilement et la tenue de 7 fiches se vérifient dans le navigateur, par la session principale : jsdom ne calcule pas de mise en page.

## Risks / Trade-offs

- **[Plus de 8 fiches débordent vers le haut]** → Un texte de 3 lignes a rarement plus de 8 kanji différents révélés. La feuille ne bouge pas, et les fiches de trop passent sur la carte floutée. Ce serait à revoir avec la direction artistique.
- **[La hauteur fixe de la feuille fait défiler un texte très long]** → Les textes font 3 lignes au plus, et la feuille est prévue pour elles. Le défilement reste un secours, limité au texte.
- **[La fiche n'est plus près du mot]** → La lecture, elle, reste au-dessus du mot. La fiche complète est un complément, consultable à tout moment.
