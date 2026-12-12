# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans la spec `kanji-dex` et dans le delta de `navigation-carte`.

État du front :
- **`MapPage`** affiche le contenu du lieu où l'on est. Pour `kanji-dex`, c'est `<app-place-sheet place="kanji-dex">` avec un paragraphe « Bientôt », stylé par la classe `.soon` de `map-page.scss`.
- **`PlaceSheet`** porte le cadre d'un lieu : titre, contenu projeté qui défile seul, « Revenir à la carte », raccourcis, Échap et clic autour de la feuille. Sa taille est fixe.
- **`LearningLoopService`** est fourni par `MapPage`, une instance par session. Il expose en signaux :
  - `library()` : les textes et le catalogue, en `Map` par caractère ;
  - `progress()` : la progression, remplacée à chaque lecture enregistrée par `record()` ;
  - `error()` : le message d'erreur si les textes, le catalogue ou la progression n'ont pas pu être chargés.
- **La progression** ne garde que le palier en cours. Un kanji d'un palier passé y est absent, mais acquis définitivement : `isPastLevel` (`core/learning/levels.ts`) le dit. Un kanji du palier en cours absent de la progression n'a jamais été rencontré.
- **`KanjiCard`** (`views/reading/kanji-card`) affiche une fiche complète : caractère, on'yomi, kun'yomi et sens.
- **Les builders de test** (`core/learning/testing/builders.ts`) fabriquent des kanji, des catalogues et des progressions : `kanji`, `catalogueOf`, `progressOf`, `ACQUIRED`, `MEDIUM`, `UNKNOWN`.

## Goals / Non-Goals

**Goals:**
- **La règle de la collection est une fonction pure**, testée sans composant : quels kanji, dans quel ordre, avec quel statut.
- **Le kanji-dex lit la même progression que la lecture** : il suit chaque lecture enregistrée, sans recharger les données.

**Non-Goals:**
- **Une source de données propre au kanji-dex.** Il n'a rien à charger ni à enregistrer.
- **Des couleurs définitives.** Les trois couleurs servent à distinguer les groupes. La direction artistique viendra plus tard.

## Decisions

### 1. La collection : `core/learning/kanji-dex.ts`

`kanji-dex.ts` déclare :
- **`KanjiStanding`** : `ReviewRating | 'acquired'`, soit `'unknown'`, `'medium'` ou `'acquired'`. Les deux premiers reprennent la dernière note d'un kanji à revoir ;
- **`KanjiDexEntry`** : `{ entry: KanjiEntry; standing: KanjiStanding }` ;
- **`kanjiDex(progress, catalogue): KanjiDexEntry[]`**.

`kanjiDex` parcourt le catalogue dans son ordre. Pour chaque fiche :
- d'un palier passé (`isPastLevel(entry.jlpt, progress.level)`) : `acquired` ;
- présente dans la progression : `acquired` si elle est acquise, sinon sa dernière note ;
- sinon, jamais rencontrée ou d'un palier plus difficile : écartée.

Puis la liste est triée par groupe, de façon stable : `unknown`, `medium`, `acquired`. Le tri stable garde l'ordre du catalogue dans chaque groupe.

Pourquoi dans `core/learning/` : c'est une règle métier, voisine de `kanji-state.ts`, et la comparaison des niveaux reste dans `levels.ts`. Alternative : calculer la liste dans le composant. Rejetée : la logique métier ne vit pas dans un composant d'affichage (SRP, CLAUDE.md).

### 2. Les données : celles de la boucle d'apprentissage

Le composant du kanji-dex injecte `LearningLoopService` et calcule la collection à partir de `library()` et de `progress()`. Comme la boucle remplace sa progression à chaque lecture enregistrée, le kanji-dex suit la dernière lecture sans rien recharger.

Ce qu'il affiche selon l'état de la boucle :
- **`error()`** : le message, dans un `role="alert"` ;
- **`library()` ou `progress()` encore nuls** : « Chargement… » ;
- **une collection vide** : « Tu n'as encore rencontré aucun kanji. » ;
- **sinon** : la légende, la grille et la place de la fiche.

Alternative : injecter `KanjiCatalogService` et `ProgressService`. Rejetée : le catalogue et la progression seraient chargés une seconde fois, avec une seconde gestion d'erreur, et la progression lue serait celle du navigateur, pas celle que tient la boucle.

### 3. La vue : `views/kanji-dex/kanji-dex`

`KanjiDex` (`app-kanji-dex`) tient le caractère choisi dans un signal, `null` au départ. La fiche se déduit de ce caractère et de la collection.

La mise en page a deux colonnes :
- **à gauche, la légende puis la grille** :
  - la légende a trois entrées, chacune avec une pastille de sa couleur : « Je ne le connais pas », « Moyen », « Acquis ». Ces libellés sont écrits une fois, dans le composant, par statut ;
  - la grille est en CSS (`repeat(auto-fill, minmax(4rem, 1fr))`). Chaque kanji est un `<button type="button">` avec `lang="ja"` et la classe de son statut. Le kanji choisi a la classe `selected` et `aria-pressed="true"`. Son `aria-label` donne le caractère et le libellé du statut, par exemple « 日, je ne le connais pas » ;
- **à droite, la place de la fiche**, collante en haut du contenu qui défile : `<app-kanji-card [entry]>` pour le kanji choisi, sinon « Choisis un kanji pour voir sa fiche. »

Les couleurs, en filigrane : chaque case a un fond pâle et une bordure de sa couleur, et le caractère reste à l'encre. Bordeaux pour `unknown`, orange pour `medium`, vert pour `acquired`. Elles sont déclarées dans `kanji-dex.scss`, puisqu'elles ne servent qu'ici.

Les libellés de la légende ressemblent à ceux des notes de l'écran de fin, mais ne portent pas la même règle : l'écran de fin propose des notes, dont « Je le connais », et le kanji-dex nomme des statuts, dont « Acquis ». Ils restent séparés (règle DRY de CLAUDE.md).

### 4. La page de carte

`MapPage` affiche pour `kanji-dex` : `<app-place-sheet place="kanji-dex" (leave)="goTo($event)"><app-kanji-dex /></app-place-sheet>`. La classe `.soon` de `map-page.scss` n'a plus d'usage : elle est retirée (YAGNI).

### 5. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord.

**`core/learning/kanji-dex.spec.ts`**, avec les builders :
- l'ordre par groupe, puis par catalogue : avec 日 `UNKNOWN`, 車 `MEDIUM`, 人 et 今 `ACQUIRED`, et le catalogue 今日車山行人, la liste vaut 日, 車, 今, 人 ;
- le statut de chaque entrée ;
- un kanji du palier en cours absent de la progression est écarté ;
- au N4, un kanji N5 absent de la progression est `acquired` ;
- au N5, un kanji N4 est écarté ;
- une progression N5 vide donne une liste vide.

**`views/kanji-dex/kanji-dex.spec.ts`**, avec un faux `LearningLoopService` fait de signaux :
- « Chargement… », puis le message d'erreur, puis le message de collection vide, chacun dans son état ;
- la légende et ses trois libellés ;
- l'ordre des cases, leur classe de statut et leur `aria-label` ;
- l'invitation avant tout choix ;
- un clic affiche la fiche du kanji et le met en évidence ; un second clic sur un autre kanji la remplace, et seul ce kanji reste en évidence ;
- quand le signal de progression change, la grille suit.

**`map-page.spec.ts`** :
- « Kanji-dex » ouvre la feuille Kanji-dex avec la grille, sans « Bientôt » ;
- après une lecture où 山 reste « je le connais » sans révélation, le raccourci « Kanji-dex » de l'écran de fin montre 山 parmi les acquis ;
- ouvrir le kanji-dex et cliquer sur des kanji n'enregistre pas de progression.

La mise en page et les couleurs se vérifient dans le navigateur, par la session principale.

## Risks / Trade-offs

- **[Les couleurs seules ne disent pas le statut]** → La légende les nomme, et l'`aria-label` de chaque case donne le statut en texte.
- **[La grille s'allonge avec les paliers passés : au N1, tous les kanji des niveaux précédents sont acquis]** → Le contenu de la feuille défile, et la fiche reste collée en haut. Un rangement plus fin pourra venir avec la direction artistique.
- **[Le kanji-dex est ouvert avant la fin du chargement]** → Il affiche « Chargement… », puis la collection dès que la boucle a ses données.
