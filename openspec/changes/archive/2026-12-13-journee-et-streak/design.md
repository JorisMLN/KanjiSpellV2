# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans la spec `journee-et-streak`.

État du front :
- **La progression** porte déjà `streak: { current, lastReadingDay }`. `lastReadingDay` est un jour `AAAA-MM-JJ`, ou `null`. `validateProgressFormat` contrôle ce champ. L'inscription le crée à `{ current: 0, lastReadingDay: null }`. Rien ne le met à jour ensuite.
- **`recordReading`** (`core/learning/record-reading.ts`) applique un bilan aux kanji, et fait passer le niveau. Il recopie la streak sans la toucher.
- **`LearningLoopService.record()`** :
  1. applique `recordReading` ;
  2. garde la progression par `ProgressService.save()` ;
  3. avance dans le paquet.

  Le service injecte déjà `TODAY`, qui donne le jour local en `AAAA-MM-JJ`.
- **`ReadingPage`** montre `EndScreen` après un texte. Le bilan est enregistré quand on quitte l'écran de fin, par « Texte suivant », « Revenir à la carte » ou un raccourci.
- **`MapPage`** montre les étiquettes des sections, et le bouton « Se déconnecter » dans le coin bas droit, quand `labels()` est vrai.

## Goals / Non-Goals

**Goals:**
- **Les règles de la streak sont des fonctions pures**, testées sans composant ni date réelle.
- **La streak s'enregistre au même endroit que le bilan**, en une seule écriture de la progression.

**Non-Goals:**
- **Recompter la streak à partir d'un historique**, comme EvenSpell. La progression ne garde pas d'historique des lectures, et le compteur stocké suffit tant que les bilans passent tous par `record()`.
- **Changer le format de la progression.**

## Decisions

### 1. La streak : `core/learning/streak.ts`

`streak.ts` déclare trois fonctions pures, sur des jours `AAAA-MM-JJ` :
- **`streakAfterReading(streak: Streak, today: string): Streak`** :
  - si `lastReadingDay` vaut `today`, la streak est rendue telle quelle ;
  - si `lastReadingDay` est la veille de `today`, `current + 1` ;
  - sinon `1`.

  `lastReadingDay` devient `today` ;
- **`currentStreak(streak: Streak, today: string): number`** : `current` si `lastReadingDay` est `today` ou la veille, sinon `0` ;
- **`validatesDay(streak: Streak, today: string): boolean`** : `lastReadingDay !== today`. Un bilan enregistré aujourd'hui validerait la journée.

La veille se calcule par une fonction interne, `previousDay(day)` :
1. lire le jour comme une date UTC à minuit ;
2. retirer un jour ;
3. rendre `AAAA-MM-JJ`.

Les jours sont déjà locaux. Le calcul en UTC évite seulement les décalages de l'heure d'été.

Alternative : mettre la streak dans `recordReading`. Rejetée : `recordReading` ne connaît pas la date, et la règle des kanji n'a pas à changer quand celle des jours change (SRP).

### 2. L'enregistrement : dans `LearningLoopService.record()`

`record()` applique `recordReading`, puis remplace la streak du résultat par `streakAfterReading(progress.streak, this.today())`. Elle garde ensuite la progression, comme aujourd'hui. Le passage de niveau garde la streak.

### 3. Ce qu'affichent la carte et l'écran de fin

`LearningLoopService` expose deux signaux calculés à partir de `progress()` et de `today()` :
- **`streak`** : `currentStreak(progress.streak, today)`, ou `0` sans progression ;
- **`dayToValidate`** : la streak que donnera le prochain bilan, `streakAfterReading(progress.streak, today).current`, si `validatesDay` ; sinon `null`.

`today()` n'est pas un signal : les deux valeurs se recalculent quand la progression change. Une page ouverte au passage de minuit garde la valeur de la veille jusqu'au bilan suivant. C'est acceptable.

### 4. L'annonce sur l'écran de fin

`EndScreen` reçoit une entrée **`validatedStreak: number | null`**. Quand elle n'est pas nulle, un paragraphe `.day-validated` sous le titre « Fin de la lecture » dit « Journée validée · N jours d'affilée ». Au singulier, il dit « 1 jour d'affilée ».

`ReadingPage` lui passe `dayToValidate()` de la boucle. La valeur est lue à l'affichage de l'écran de fin, avant le bilan. Elle annonce donc ce que le bilan va enregistrer.

### 5. Le compteur sur la carte

`MapPage` affiche, quand `labels()` est vrai et que `loop.streak()` est supérieur à 0, un élément `.streak` :
- placé en `position: fixed` dans le coin bas gauche, en miroir de « Se déconnecter » ;
- sur fond papier ;
- qui dit « N jours d'affilée », ou « 1 jour d'affilée ».

Ce n'est pas un bouton : rien ne se passe au clic.

Le libellé « N jours d'affilée » sert à la carte et à l'écran de fin. Il est écrit une seule fois, dans une fonction `daysInARow(n)` de `streak.ts` (règle DRY de CLAUDE.md).

### 6. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord.

**`core/learning/streak.spec.ts`** :
- `streakAfterReading` :
  - même jour, inchangée ;
  - lendemain, `current + 1` ;
  - après une absence, `1` ;
  - sans dernier jour, `1` ;
  - passage de mois et d'année : du 2026-12-31 au 2027-01-01, `current + 1` ;
- `currentStreak` : aujourd'hui, veille, avant-veille (`0`), sans dernier jour (`0`) ;
- `validatesDay` : vrai sans lecture aujourd'hui, faux sinon ;
- `daysInARow` : « 1 jour d'affilée », « 5 jours d'affilée ».

**`core/learning-loop.service.spec.ts`**, avec `TODAY` fixé :
- `record()` garde une progression dont la streak a avancé ;
- un deuxième `record()` le même jour ne change pas la streak ;
- `streak()` et `dayToValidate()` suivent la progression.

**`views/reading/end-screen.spec.ts`** :
- l'annonce avec `validatedStreak` à 5 ;
- rien avec `null`.

**`views/reading/reading-page.spec.ts`** :
- le premier texte du jour annonce la journée validée ;
- le texte suivant ne l'annonce pas.

**`views/map/map-page.spec.ts`** :
- le compteur sur la carte de navigation après une lecture : « 1 jour d'affilée » pour une progression qui n'avait aucun jour ;
- aucun compteur pendant la lecture et dans un lieu ;
- aucun compteur pour une streak perdue.

La mise en page du compteur se vérifie dans le navigateur, par la session principale.

## Risks / Trade-offs

- **[Le bilan n'est enregistré qu'en quittant l'écran de fin]** → Une personne qui ferme l'onglet sur l'écran de fin ne valide pas sa journée, bien que l'écran l'ait annoncée. C'est rare, et ça garde une seule écriture de la progression.
- **[Le compteur stocké pourrait dériver]** → Tous les bilans passent par `record()`, et la règle est testée. Le backend pourra recompter à partir d'un historique, s'il en garde un.
- **[Le changement d'heure ou un voyage décale le jour local]** → Le jour est celui du navigateur, comme pour le kanji du jour. C'est suffisant pour un compteur sans pénalité.
