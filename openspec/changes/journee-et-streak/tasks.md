# Tasks

Chaque tâche suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

À la fin de chaque groupe, toute la suite de tests passe.

## 1. Les règles de la streak

- [ ] 1.1 Créer `front/src/app/core/learning/streak.ts` avec `streakAfterReading`, `currentStreak`, `validatesDay` et `daysInARow` (design.md, décisions 1 et 5). Vérifié par `streak.spec.ts` :
  - `streakAfterReading` :
    - même jour, la streak est inchangée ;
    - lendemain, `current + 1` ;
    - après une absence, `1` ;
    - sans dernier jour, `1` ;
    - du 2026-12-31 au 2027-01-01, `current + 1` ;
    - dans tous les cas, `lastReadingDay` vaut le jour donné ;
  - `currentStreak` :
    - `current` si le dernier jour est aujourd'hui ou la veille ;
    - `0` pour l'avant-veille ;
    - `0` sans dernier jour ;
  - `validatesDay` : vrai si le dernier jour n'est pas aujourd'hui, faux sinon ;
  - `daysInARow(1)` vaut « 1 jour d'affilée », `daysInARow(5)` « 5 jours d'affilée ».

## 2. L'enregistrement et les valeurs affichées

- [ ] 2.1 Dans `LearningLoopService` (design.md, décisions 2 et 3) :
  - `record()` met à jour la streak avec `streakAfterReading` avant de garder la progression ;
  - exposer `streak` et `dayToValidate`.

  Vérifié par `learning-loop.service.spec.ts`, avec `TODAY` fixé :
  - après un `record()`, la progression gardée a une streak à 1 et le jour fixé, en partant d'une progression sans jour ;
  - partant d'une streak de 4 la veille, la streak gardée vaut 5 ;
  - un deuxième `record()` le même jour ne la change pas ;
  - `streak()` vaut 0 avant tout bilan, puis 1 ;
  - `dayToValidate()` vaut 1 avant le premier bilan du jour, puis `null`.

## 3. L'écran de fin

- [ ] 3.1 Ajouter l'entrée `validatedStreak` à `EndScreen` et son annonce sous le titre (design.md, décision 4). `ReadingPage` lui passe `dayToValidate()`. Vérifié :
  - `end-screen.spec.ts` : « Journée validée · 5 jours d'affilée » sous le titre avec 5, et aucun `.day-validated` avec `null` ;
  - `reading-page.spec.ts` : l'écran de fin du premier texte annonce « Journée validée · 1 jour d'affilée ». Après « Texte suivant », l'écran de fin du deuxième texte n'a pas d'annonce.

## 4. Le compteur sur la carte

- [ ] 4.1 Afficher le compteur `.streak` dans `MapPage`, avec ses styles (design.md, décision 5). Vérifié par `map-page.spec.ts` :
  - après une lecture et « Revenir à la carte », le compteur dit « 1 jour d'affilée » ;
  - aucun compteur pendant la lecture, ni dans le lieu Kana ;
  - aucun compteur sur la carte de navigation pour une progression dont le dernier jour est l'avant-veille, avant tout nouveau bilan. Le test ouvre la carte par le palier sans texte, ou par un autre chemin qui n'enregistre pas de bilan.

## 5. Documentation et vérifications

- [ ] 5.1 Mettre à jour `front/README.md` : la journée validée par un texte lu, la streak et son compteur, l'annonce de l'écran de fin, la streak perdue après un jour sans texte. Vérifié : le README décrit ces quatre points, et dit qu'il n'y a pas de points pour l'instant.
- [ ] 5.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate journee-et-streak --strict` réussit depuis la racine du dépôt.
- [ ] 5.3 Vérifier dans le navigateur, par la session principale :
  - un nouveau compte : l'écran de fin du premier texte annonce « Journée validée · 1 jour d'affilée », pas celui du deuxième ;
  - le compteur « 1 jour d'affilée » dans le coin bas gauche de la carte de navigation, sans chevaucher « Se déconnecter » ;
  - une streak de la veille, préparée dans le stockage du navigateur, qui passe à la valeur suivante ;
  - aucune erreur dans la console.

## Workflow follow-up

- Archiver le change une fois la vérification dans le navigateur faite avec la personne.
- Barrer « Daily et streak » dans la phase 4 de ROADMAP.md.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
