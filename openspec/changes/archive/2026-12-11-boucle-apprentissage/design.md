# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans les specs `apprentissage-par-palier`, `paquet-textes`, `kanji-du-jour`, et dans les deltas de `progression-apprenant`, `ecran-fin-lecture` et `bibliotheque-textes`.

État du front après la phase 1 (change archivé `lire-un-texte`) :
- **La page de lecture.** `ReadingPage` charge les textes et le catalogue en parallèle (`Promise.allSettled`). Un index avance dans la bibliothèque, et revient à 0 après le dernier texte. Le bilan reçu de l'écran de fin est ignoré : un commentaire marque l'endroit où brancher la phase 2.
- **La logique d'une lecture.** `views/reading/reading-session.ts` est en fonctions pures : révélation, notes de départ, notation, bilan. Les types `KanjiRating` et `ReadingResult` sont dans `core/models/reading.ts`.
- **La progression.** `ProgressService.get()` lit `mock/progress.json`, en lecture seule. Le modèle `Progress` donne un statut (`learning`, `toReview`, `acquired`) et un compteur par kanji. `data-validation.ts` vérifie ce format, et `mock-data.spec.ts` contrôle les mocks à chaque `npm test`.
- **Les mocks.** 30 kanji N5 et 5 textes N5, de 7 à 9 kanji chacun.

Les règles de la boucle ont été tranchées avec la personne avant ce change, et inscrites dans concept.md :
- un kanji est acquis tout de suite ;
- seul le palier en cours est stocké ;
- les paliers passés sont verrouillés, et le passage de niveau suit une règle stricte ;
- le niveau d'un texte est celui de son kanji le plus difficile ;
- le tirage est pondéré, sans historique des textes lus ;
- les paquets s'enchaînent sans bilan de session ;
- les mocks comptent 15 textes N5, et le passage de niveau n'est testé que par les tests unitaires.

## Goals / Non-Goals

**Goals:**
- **Une logique d'apprentissage en fonctions pures, sans Angular.** Elle doit être testable avec un hasard et une date injectés, et pouvoir partir telle quelle côté backend en phase 5.
- **Une progression dans le format que servira le backend :** une ligne par kanji du palier en cours.
- **Un passage de niveau entièrement couvert par les tests unitaires.**

**Non-Goals:**
- **Garder le paquet en cours au rechargement.** Recharger la page tire un nouveau paquet et remontre la carte d'accueil.
- **Une annonce du passage de niveau.** Le paquet suivant vient simplement du nouveau palier.
- **Faire avancer la streak** (phase 4).
- **Plusieurs onglets ou plusieurs appareils :** la dernière écriture gagne.

## Decisions

### 1. Un module pur `core/learning/`

La logique de la boucle vit dans `front/src/app/core/learning/`, en fonctions pures, sans Angular ni accès au navigateur :
- `levels.ts` : rang d'un niveau (N5 = 0 … N1 = 4), comparaison, niveau suivant ;
- `kanji-state.ts` : état déduit d'un kanji (`acquired`, `toReview`, `new`) et kanji nouveaux du palier ;
- `record-reading.ts` : enregistrer un bilan, puis passer au palier suivant si besoin ;
- `draw-pack.ts` : tirer un paquet ;
- `daily-kanji.ts` : choisir le kanji du jour.

Le hasard est un paramètre `random: () => number`, au même contrat que `Math.random`. La date du jour est un paramètre `today: string` (AAAA-MM-JJ, en heure locale).
- Raison : la roadmap prévoit que cette logique parte côté backend en phase 5. Sans dépendance, elle se déplace sans réécriture, et les tests restent déterministes.
- L'emplacement est `core/` et non `views/reading/`, car ce n'est pas une logique d'affichage : la page de lecture, le futur kanji-dex et le backend s'en serviront.
- Alternative : mettre cette logique dans `ProgressService`. Rejetée : elle dépendrait d'Angular et du stockage.

### 2. Le nouveau format de la progression

```ts
type KanjiProgress =
  | { status: 'acquired' }
  | { status: 'toReview'; lastRating: 'medium' | 'unknown' };

interface Progress {
  level: JlptLevel;
  startLevel: JlptLevel;
  /** Kanji du palier en cours déjà rencontrés, par caractère. */
  kanji: Record<string, KanjiProgress>;
  streak: Streak;
}
```

`lastRating` reprend les valeurs de `KanjiRating`. Le statut `learning` et `ACQUISITION_COUNT` disparaissent.
- Raison : c'est la forme de la future table du backend, une ligne par kanji du palier (personne, kanji, statut, dernière note). Le front et le backend partageront le même format.
- Alternative : une liste séparée de kanji à revoir avec leurs notes. Rejetée, car elle ferait deux sources pour un même kanji.

La vérification des données (`data-validation.ts`) contrôle :
- les deux statuts ;
- la présence de la dernière note si et seulement si le kanji est à revoir ;
- un niveau actuel au moins égal au niveau de départ ;
- pour chaque kanji, sa présence au catalogue et son niveau, qui doit être celui de la personne.

Les contrôles qui ne demandent pas le catalogue forment une fonction à part, `validateProgressFormat`. Le service l'utilise pour la progression gardée dans le navigateur (décision 6).

`mock/progress.json` passe au nouveau format : N5, avec 日 à revoir (« je ne le connais pas »), 車 à revoir (« moyen »), 人 et 今 acquis. La streak ne change pas.

### 3. L'état d'un kanji se déduit, il ne se stocke pas

L'état d'un kanji se calcule à partir du rang de son niveau et du rang du niveau de la personne :
- rang inférieur : acquis ;
- même rang : la ligne de la progression, ou nouveau s'il n'y a pas de ligne ;
- rang supérieur : nouveau.

Les « kanji nouveaux du palier » sont les kanji du catalogue du niveau de la personne qui n'ont pas de ligne. Le tirage, le kanji du jour et le passage de niveau s'appuient tous sur cette fonction.

### 4. Enregistrer un bilan

`recordReading(progress, result, catalogue)` renvoie une nouvelle progression, sans modifier celle qu'il reçoit :
- **Filtre.** Il ne garde que les kanji du bilan du niveau de la personne. Les autres sont ignorés : un palier passé est verrouillé, et un palier supérieur n'apparaît pas.
- **Note.** « Je le connais » donne `acquired`. « Moyen » et « je ne le connais pas » donnent `toReview`, avec la note comme `lastRating`.
- **Passage de niveau.** Si tous les kanji du catalogue du niveau sont ensuite `acquired`, et que le niveau n'est pas N1, le niveau passe au suivant et `kanji` est vidé.

La streak n'est pas touchée.
- Le filtre fait aussi tenir la règle quand le niveau change au milieu d'un paquet. Les textes N5 restants du paquet ont alors des kanji d'un palier passé, et rien n'est enregistré pour eux.

### 5. Tirer un paquet

`drawPack(progress, texts, catalogue, random)` renvoie au plus 3 textes distincts :
1. **Textes du palier.** On ne garde que les textes du niveau de la personne. S'il n'y en a aucun, le paquet est vide et la page affiche le message de la spec.
2. **Textes qui conviennent.** On applique les règles de la spec, avec l'exception de fin de palier.
3. **Poids.** Le poids d'un texte qui convient est la somme des poids de ses kanji à revoir : 2 pour « je ne le connais pas », 1 pour « moyen ». Ces valeurs sont dans une seule constante, `REVIEW_WEIGHTS`, que l'usage permettra d'ajuster. Si la personne n'a aucun kanji à revoir, chaque texte qui convient pèse 1.
4. **Tirage sans remise.** On tire un nombre entre 0 et la somme des poids, on prend le texte correspondant et on le retire. On recommence jusqu'à 3 textes, ou jusqu'à épuisement des textes qui conviennent.
5. **Complément.** S'il manque des textes, on complète par un tirage uniforme parmi les autres textes du palier.

- Raison de la somme : un texte qui fait revenir deux kanji à revoir est plus utile qu'un texte qui n'en fait revenir qu'un.
- Alternative : le maximum des poids. Rejetée : il ne distingue pas un texte à un kanji à revoir d'un texte à trois.
- Raison du complément : sans lui, un palier où peu de textes conviennent arrêterait la lecture. La spec `paquet-textes` le demande.

### 6. La progression gardée dans le navigateur

`ProgressService` lit et écrit la progression dans `localStorage`, sous la clé `kanjispell.progress` :
- **`get()`** renvoie la progression du navigateur si elle se lit et passe `validateProgressFormat`. Sinon, il lit `mock/progress.json`. Une progression gardée illisible ou invalide est signalée par `console.warn`, puis ignorée.
- **`save(progress)`** écrit la progression.
- **`hasSavedProgress()`** dit si le navigateur garde une progression. La carte d'accueil en tire « Bienvenue » ou « Re-bienvenue ». La page l'appelle avant tout enregistrement.

L'accès à `localStorage` passe par `core/browser-storage.ts`, qui lit et écrit du JSON. Une erreur du navigateur (stockage refusé, quota dépassé) y devient « rien de gardé », avec `console.warn`, au lieu d'une exception.
- Raison : le stockage local est la façon la plus simple de garder l'état sans backend.
- Phase 5 : `get()` lira `GET /me/progress` et `save()` écrira `PUT /me/progress`. Les fonctions de `core/learning/` ne changent pas.

### 7. Le kanji du jour

`dailyKanji(progress, catalogue, today, saved, random)` :
- reprend le kanji gardé si la date et le niveau gardés sont ceux d'aujourd'hui ;
- sinon, tire uniformément un kanji parmi les kanji nouveaux du palier ;
- renvoie `null` quand il n'en reste aucun.

Le choix du jour est gardé sous la clé `kanjispell.daily`, au format `{ day, level, character }`, par un petit service `DailyKanjiService`.
- Le kanji du jour garde sa place toute la journée, même s'il est acquis entre-temps : la spec demande le même kanji.

La carte est un composant `views/reading/welcome-card`. Il affiche la salutation et réutilise `KanjiCard` pour la fiche. Toute la carte réagit au clic. Elle a aussi `role="button"` et `tabindex="0"`, et Entrée ou Espace la ferment, pour le clavier.

### 8. La page de lecture : chargement, paquet, enregistrement

`ReadingPage` charge en parallèle les textes, le catalogue et la progression. Elle note `hasSavedProgress()` avant tout enregistrement, puis :
1. tire le kanji du jour et le garde. S'il y en a un, elle affiche la carte d'accueil ;
2. tire le premier paquet ;
3. à chaque « Texte suivant », enregistre le bilan avec `recordReading`, écrit la progression, puis avance dans le paquet. Après le dernier texte, elle tire un nouveau paquet avec la progression à jour.

Le hasard et la date du jour viennent de deux jetons d'injection, `RANDOM` (par défaut `Math.random`) et `TODAY` (par défaut, la date locale du jour). Les tests de la page les remplacent.

Nouveaux messages :
- « La progression n'a pas pu être chargée. » (erreur, `role="alert"`) ;
- « La bibliothèque n'a pas encore de texte pour ton niveau. »
- Raison : les textes 2 et 3 d'un paquet sont tirés avant la lecture du texte 1, comme quand le backend enverra 3 textes à la connexion (concept.md). La progression à jour ne sert qu'au paquet suivant.

### 9. L'écran de fin et les paliers passés

L'écran de fin reçoit en plus le niveau de la personne. Il sépare les kanji du texte en deux groupes :
- **les kanji notés**, d'un niveau égal ou supérieur à celui de la personne. Ils ont une note, un repère s'ils ont été révélés, et une ligne dans le bilan ;
- **les kanji des paliers passés**, d'un niveau inférieur. Ils sont affichés en plus petit, avec leur fiche et « acquis N5 », sans note et hors du bilan.

Dans `reading-session.ts`, `initialRatings` reçoit la liste des kanji notés au lieu du texte entier. `readingResult` suit l'ordre du texte, en ne gardant que les kanji notés. « Texte suivant » attend que tous les kanji notés aient une note.

### 10. Quinze textes N5 dans les mocks

Dix textes N5 s'ajoutent (`n5-0006` à `n5-0015`). Ils n'utilisent que les 30 kanji du catalogue et comptent de 2 à 5 kanji chacun, comme le concept le prévoit au début. Ils ont de 1 à 3 lignes et des thèmes variés.

`mock-data.spec.ts` vérifie en plus :
- que chaque texte respecte la règle de niveau ;
- que chaque kanji du catalogue apparaît dans au moins 2 textes, pour que le tirage ait toujours le choix.

### 11. Tests d'abord, avec un hasard maîtrisé

Comme dans les phases précédentes, on écrit les tests d'abord, pour le module pur, les services, l'écran de fin, la carte d'accueil et la page.
- Le hasard des tests vient d'une suite de valeurs fixées, pour les cas exacts, ou d'un générateur à graine (`testing/seeded-random.ts`), pour le test de fréquence de la pondération : 10 000 tirages, avec une marge large.
- Le passage de niveau se teste sur un catalogue réduit, construit dans le test.
- `localStorage` est vidé avant chaque test qui l'utilise.

## Risks / Trade-offs

- **[Un texte revient deux fois de suite, d'un paquet à l'autre]** → Accepté : il n'y a pas d'historique, par choix. Le hasard et le nombre de textes rendent ce cas rare.
- **[Un kanji à revoir ne revient pas toujours dans un contexte différent]** → Même cause, même choix. concept.md le décrit comme un but, pas comme une garantie.
- **[Le passage au N4 laisse la personne sans texte dans les mocks]** → La page affiche le message prévu. Le README explique comment repartir de zéro : effacer la clé `kanjispell.progress` du stockage local.
- **[Le stockage local est indisponible]** → La lecture continue, mais la progression est perdue au rechargement. `console.warn` le signale.
- **[Les poids 2 et 1 sont arbitraires]** → Ils tiennent dans une seule constante, que l'usage permettra d'ajuster.
- **[Les nouveaux textes mockés ne sont pas relus par des Japonais]** → Le README les signale comme non relus, comme ceux de la phase 1.

## Migration Plan

- **`mock/progress.json`** passe au nouveau format. Les kanji « en cours » deviennent acquis, comme le prévoit la migration de la spec.
- **Les navigateurs** n'ont encore rien gardé, puisque la phase 1 n'écrivait rien. Une donnée gardée d'un format futur ou cassé est ignorée, et la page repart du mock.
- **Retour arrière :** revenir au commit précédent. La phase 1 ne lit pas `localStorage`, donc les clés gardées sont sans effet.
- **Après l'archivage**, mettre à jour le Purpose de la spec principale `progression-apprenant` : il parle encore de « statut et compteur ».

## Open Questions

- Les valeurs exactes des poids du tirage, à régler à l'usage, sans changer les specs ni l'approche.
