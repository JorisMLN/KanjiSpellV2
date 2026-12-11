# Tasks

## 1. Textes mockés

- [x] 1.1 Ajouter à `front/public/mock/texts.json` trois ou quatre textes N5 sur d'autres thèmes que les deux premiers, de 2 ou 3 lignes, segmentés comme en phase 0 (la partie en kanji d'un mot seule, les okurigana dans le segment en kana qui suit), dont au moins un autre mot de plusieurs kanji, avec leur traduction en français. Ajouter à `kanji.json` les kanji N5 qui manquent. Vérifier que le test de cohérence des mocks (`mock-data.spec.ts`) passe.
- [x] 1.2 Mettre à jour la section « Données mockées » de `front/README.md` (nombre de textes, toujours signalés comme non relus). Vérifier que les chemins cités existent.

## 2. Logique de lecture

- [x] 2.1 Écrire les types `KanjiRating` et `ReadingResult` dans `core/models/reading.ts` (design.md, décision 3) et les exporter depuis `core/models/index.ts`. Vérifier que `npx ng build` réussit.
- [x] 2.2 Écrire les tests de `views/reading/reading-session.ts` : révéler un segment ajoute sa position et ses kanji ; révéler 毎日 rend 毎 et 日 révélés sans révéler la position de 今日 ; notes de départ (« je le connais » pour un kanji non révélé, aucune note pour un kanji révélé) ; changer une note n'en garde qu'une ; tous notés ou non ; bilan dans l'ordre de la liste `kanji` du texte, avec note et révélation. Vérifier qu'ils échouent avant l'implémentation.
- [x] 2.3 Implémenter `reading-session.ts` en fonctions pures, sans Angular. Vérifier que les tests de 2.2 passent.
- [x] 2.4 Écrire les tests, puis les fonctions d'affichage : la langue affichée (`fr`, sinon la première langue disponible), et le découpage d'un kun'yomi en radical et okurigana (た.べる donne た et べる, くるま donne くるま sans okurigana). Vérifier que leurs tests passent.

## 3. Révélation en tenant une seconde

- [x] 3.1 Écrire les tests de la directive de révélation avec les faux minuteurs de Vitest : l'entrée du pointeur passe le segment en « survol en cours » ; une sortie à 0,5 s arrête le survol sans révélation ; 1 s de survol émet une seule révélation et arrête le survol ; 0,6 s, sortie, puis 0,6 s ne révèle rien ; un segment déjà révélé ne relance pas de minuteur. Vérifier qu'ils échouent avant l'implémentation.
- [x] 3.2 Implémenter la directive (`mouseenter`, `mouseleave`, minuteur de `REVEAL_HOLD_MS` = 1 000 ms, état « survol en cours » en signal). Vérifier que les tests de 3.1 passent.

## 4. Composant de lecture

- [x] 4.1 Écrire les tests du composant qui affiche un texte : lignes et segments dans l'ordre ; segments à kanji en `<ruby>` avec la lecture masquée ; segments en kana sans directive ; aucune traduction dans le DOM ; une révélation affiche la lecture et les fiches de tous les kanji du mot (今日 : fiches de 今 et de 日) ; sur un mot révélé, la fiche s'affiche aussitôt au survol et se masque à la sortie, et la lecture reste visible ; révéler 毎日 laisse la lecture de 今日 masquée ; « Terminer la lecture » transmet les kanji révélés, y compris quand il n'y en a aucun. Vérifier qu'ils échouent avant l'implémentation.
- [x] 4.2 Implémenter le composant avec la directive de 3.2 et la logique de 2.3. Vérifier que les tests de 4.1 passent.
- [x] 4.3 Écrire les styles provisoires (design.md, décisions 5, 6, 10 et 11) : place de la lecture réservée par `visibility: hidden`, fiche en position absolue, kun'yomi avec okurigana en plus clair, vibration en CSS, repère immobile sous `prefers-reduced-motion: reduce`, police mincho du système, papier blanc et encre indigo, réglages typographiques regroupés en variables SCSS. Vérifier que `npx ng build` réussit sans avertissement de budget.
- [x] 4.4 Ajouter Noto Serif JP, hébergée avec le front (`@fontsource-variable/noto-serif-jp`), en tête des polices du japonais (design.md, décision 11). Vérifier que `npx ng build` réussit sans avertissement de budget, que les tests passent, et que dans le navigateur le texte s'affiche en Noto Serif JP sans erreur dans la console.

## 5. Écran de fin

- [x] 5.1 Écrire les tests de l'écran de fin : chaque kanji du texte une seule fois (日 de 毎日 et de 今日), avec sa fiche ; un kanji non révélé déjà noté « je le connais », note modifiable ; un kanji révélé signalé et sans note, toutes les notes permises ; une seule note par kanji ; la traduction affichée ; « Texte suivant » désactivé tant qu'un kanji n'a pas de note ; le clic transmet le bilan attendu. Vérifier qu'ils échouent avant l'implémentation.
- [x] 5.2 Implémenter l'écran de fin, avec des boutons radio natifs pour les notes et ses styles provisoires. Vérifier que les tests de 5.1 passent.

## 6. Page de lecture

- [x] 6.1 Écrire les tests de la page, avec des doubles des services : le premier texte s'affiche après le chargement ; un message s'affiche si les textes ne se chargent pas, si le catalogue ne se charge pas, ou si la bibliothèque est vide ; « Terminer la lecture » ouvre l'écran de fin avec les kanji révélés ; « Texte suivant » affiche le texte suivant sans mot révélé, puis le premier après le dernier ; le service de progression n'est jamais appelé. Vérifier qu'ils échouent avant l'implémentation.
- [x] 6.2 Implémenter la page dans `views/reading/` et la brancher sur la route par défaut (`''`). Vérifier que les tests de 6.1 passent, et que le test du composant racine passe toujours.
- [x] 6.3 Décrire dans `front/README.md` comment essayer la lecture : survol de 1 seconde à la souris, écran de fin, « Texte suivant » provisoire, tactile hors périmètre. Vérifier que les commandes citées fonctionnent telles qu'écrites.

## 7. Vérification d'ensemble

- [x] 7.1 Lancer `npx ng build` et `npx ng test --watch=false` dans `front/`, puis `openspec validate lire-un-texte --strict` à la racine. Vérifier que tout passe.
- [x] 7.2 Lancer `npm start` et vérifier dans le navigateur, sans erreur dans la console : un survol de 0,5 s ne révèle rien ; 1 s révèle la lecture et la fiche sans déplacer les lignes ; 今日 se révèle d'un bloc ; « Terminer la lecture » ouvre l'écran de fin avec les bonnes notes de départ et la traduction ; « Texte suivant » parcourt tous les textes puis revient au premier ; avec le mouvement réduit émulé, le mot ne vibre pas mais un repère s'affiche.

## Workflow follow-up

- Archiver le change une fois le résultat relu.
