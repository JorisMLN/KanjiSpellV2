# Tasks

## 1. Format de la progression

- [ ] 1.1 Écrire les tests de la vérification de la progression au nouveau format (design.md, décision 2) :
  - seuls les statuts « acquis » et « à revoir » sont acceptés, et l'ancien `learning` est refusé en nommant le kanji ;
  - un kanji à revoir sans dernière note est refusé, de même qu'un kanji acquis avec une note ;
  - un kanji d'un autre niveau que celui de la personne est refusé en nommant ce kanji ;
  - un niveau actuel inférieur au niveau de départ est refusé ;
  - `validateProgressFormat` fait ces contrôles sans le catalogue.

  Vérifier qu'ils échouent avant l'implémentation.
- [ ] 1.2 Passer `core/models/progress.ts` au nouveau format, sans `learning` ni `ACQUISITION_COUNT`, et adapter `data-validation.ts`. Passer `public/mock/progress.json` au nouveau format : 日 à revoir avec `unknown`, 車 à revoir avec `medium`, 人 et 今 acquis. Adapter `mock-data.spec.ts`, qui doit vérifier les deux statuts et les deux dernières notes. Vérifier que les tests de 1.1 et des mocks passent, et que `npx ng build` réussit.

## 2. Niveau des textes et textes mockés

- [ ] 2.1 Écrire les tests de la règle de niveau d'un texte (delta `bibliotheque-textes`) :
  - un texte N5 qui n'a que des kanji N5 est valide ;
  - un texte N4 avec 会 et des kanji N5 est valide ;
  - un texte N5 avec un kanji N4 est refusé ;
  - un texte N4 sans kanji N4 est refusé.

  Vérifier qu'ils échouent, puis implémenter la règle dans `data-validation.ts`, et vérifier qu'ils passent.
- [ ] 2.2 Ajouter à `public/mock/texts.json` dix textes N5, de `n5-0006` à `n5-0015` (design.md, décision 10) :
  - uniquement les 30 kanji du catalogue, de 2 à 5 kanji par texte ;
  - de 1 à 3 lignes, sur des thèmes variés ;
  - segmentés comme en phase 0, avec leur traduction en français.

  Ajouter au test des mocks : chaque kanji du catalogue apparaît dans au moins 2 textes. Vérifier que `mock-data.spec.ts` passe.
- [ ] 2.3 Mettre à jour la section « Données mockées » de `front/README.md` : 15 textes N5, toujours signalés comme non relus, et le nouveau format de la progression. Vérifier que les chemins cités existent.

## 3. Logique d'apprentissage, en fonctions pures

- [ ] 3.1 Écrire les tests de `core/learning/levels.ts` et de `core/learning/kanji-state.ts` (design.md, décisions 1 et 3) :
  - le rang des niveaux et leur comparaison ;
  - le niveau suivant, avec N1 qui reste N1 ;
  - l'état déduit d'un kanji : un kanji N5 est acquis pour une personne N4, un kanji du palier sans ligne est nouveau, un kanji du palier avec une ligne prend son statut, un kanji d'un niveau supérieur est nouveau ;
  - les kanji nouveaux du palier ;
  - la liste des kanji à revoir avec leur dernière note (delta `progression-apprenant`).

  Vérifier qu'ils échouent, puis implémenter, et vérifier qu'ils passent.
- [ ] 3.2 Écrire les tests de `core/learning/record-reading.ts`, d'après les scénarios de la spec `apprentissage-par-palier` :
  - acquisition immédiate, avec ou sans révélation ;
  - « moyen » et « je ne le connais pas » donnent un kanji à revoir qui garde sa dernière note ;
  - un kanji acquis oublié repasse à revoir ;
  - un kanji d'un palier passé n'est pas enregistré ;
  - le passage au N4 vide la progression ;
  - le niveau ne bouge pas tant qu'un kanji est à revoir ou jamais rencontré ;
  - une personne N1 reste N1 et garde ses kanji ;
  - la progression reçue n'est pas modifiée, et la streak ne change pas.

  Utiliser un catalogue réduit construit dans le test. Vérifier qu'ils échouent, puis implémenter, et vérifier qu'ils passent.
- [ ] 3.3 Écrire un générateur à graine dans `core/learning/testing/seeded-random.ts`, puis les tests de `core/learning/draw-pack.ts`, d'après les scénarios de la spec `paquet-textes` :
  - 3 textes distincts, ou tous les textes d'un palier qui en compte moins ;
  - seulement des textes du palier ;
  - les règles des textes qui conviennent, avec ou sans kanji à revoir ;
  - la fin de palier ;
  - le complément quand un seul texte convient ;
  - un texte déjà lu peut revenir ;
  - un paquet vide quand le palier n'a aucun texte ;
  - la pondération : sur 10 000 tirages d'un seul texte, le texte au kanji « je ne le connais pas » sort plus souvent que celui au kanji « moyen ».

  Vérifier qu'ils échouent, puis implémenter avec `REVIEW_WEIGHTS` (design.md, décision 5), et vérifier qu'ils passent.
- [ ] 3.4 Écrire les tests de `core/learning/daily-kanji.ts`, d'après la spec `kanji-du-jour` :
  - seul un kanji nouveau du palier est tiré ;
  - le même jour et au même niveau, le kanji gardé revient ;
  - le lendemain, ou après un changement de niveau, un nouveau tirage a lieu ;
  - `null` quand il ne reste aucun kanji nouveau.

  Vérifier qu'ils échouent, puis implémenter, et vérifier qu'ils passent.

## 4. Stockage dans le navigateur

- [ ] 4.1 Écrire les tests de `core/browser-storage.ts` :
  - lecture et écriture en JSON ;
  - une valeur illisible donne « rien de gardé » et un `console.warn` ;
  - un stockage qui lève une erreur, en lecture comme en écriture, ne fait pas planter.

  Vérifier qu'ils échouent, puis implémenter (design.md, décision 6), et vérifier qu'ils passent.
- [ ] 4.2 Écrire les tests de `ProgressService` (delta `progression-apprenant`) :
  - sans progression gardée, `get()` lit le mock ;
  - une progression gardée valide est rendue sans lire le mock ;
  - une progression gardée invalide est ignorée avec un `console.warn`, et le mock est lu ;
  - `save()` écrit la progression ;
  - `hasSavedProgress()` dit si une progression est gardée ;
  - un mock indisponible, sans rien de gardé, donne une erreur.

  Vérifier qu'ils échouent, puis implémenter, et vérifier qu'ils passent.
- [ ] 4.3 Écrire les tests de `DailyKanjiService` : il lit et écrit `{ day, level, character }` sous la clé `kanjispell.daily`. Vérifier qu'ils échouent, puis implémenter, et vérifier qu'ils passent.

## 5. Écran de fin

- [ ] 5.1 Adapter les tests de `views/reading/reading-session.ts` :
  - les notes de départ ne portent que sur les kanji notés reçus ;
  - le bilan suit l'ordre du texte en ne gardant que ces kanji.

  Vérifier qu'ils échouent, puis adapter les fonctions (design.md, décision 9), et vérifier qu'ils passent.
- [ ] 5.2 Écrire les tests de l'écran de fin avec le niveau de la personne :
  - pour une personne N4, un kanji N5 apparaît en plus petit, avec sa fiche et « acquis N5 », sans bouton radio et hors du bilan ;
  - « Texte suivant » n'attend que les kanji notés ;
  - les tests de la phase 1 passent toujours.

  Vérifier qu'ils échouent, puis implémenter avec les styles provisoires, et vérifier qu'ils passent.

## 6. Carte d'accueil

- [ ] 6.1 Écrire les tests de `views/reading/welcome-card` :
  - « Bienvenue » ou « Re-bienvenue » selon l'entrée reçue ;
  - la fiche du kanji du jour, par `KanjiCard` ;
  - un clic, Entrée ou Espace émettent la fermeture ;
  - `role="button"` et `tabindex="0"`.

  Vérifier qu'ils échouent, puis implémenter avec des styles provisoires (design.md, décision 7), et vérifier qu'ils passent.

## 7. Page de lecture

- [ ] 7.1 Écrire les tests de la page, avec des doubles des services et des jetons `RANDOM` et `TODAY` (design.md, décision 8) :
  - un message s'affiche si la progression ne se charge pas ;
  - à la première visite, la carte dit « Bienvenue » et présente un kanji nouveau du palier ;
  - un clic sur la carte affiche le premier texte du paquet, qui est un texte du palier ;
  - sans kanji nouveau, il n'y a pas de carte et le premier texte s'affiche directement ;
  - « Texte suivant » enregistre le bilan, appelle `save()` avec la progression à jour, et affiche le texte suivant du paquet ;
  - après le 3ᵉ texte, le premier texte d'un nouveau paquet s'affiche, tiré avec la progression à jour ;
  - le message « La bibliothèque n'a pas encore de texte pour ton niveau. » s'affiche pour un palier sans texte ;
  - les erreurs de chargement de la phase 1 sont toujours gérées.

  Vérifier qu'ils échouent avant l'implémentation.
- [ ] 7.2 Implémenter la page et les jetons `RANDOM` et `TODAY` dans `core/`. Vérifier que les tests de 7.1 passent, et que le test du composant racine passe toujours.
- [ ] 7.3 Mettre à jour « Essayer la lecture » dans `front/README.md` :
  - le paquet de 3 textes et le kanji du jour ;
  - la progression gardée dans le navigateur ;
  - comment repartir de zéro, en effaçant les clés `kanjispell.progress` et `kanjispell.daily` ;
  - le passage de niveau, vérifié par les tests unitaires seulement.

  Vérifier que les commandes citées fonctionnent telles qu'écrites.

## 8. Vérification d'ensemble

- [ ] 8.1 Lancer `npx ng build` et `npx ng test --watch=false` dans `front/`, puis `openspec validate boucle-apprentissage --strict` à la racine. Vérifier que tout passe, sans avertissement de budget.
- [ ] 8.2 Lancer `npm start`, effacer le stockage local, et vérifier dans le navigateur, sans erreur dans la console :
  - la carte dit « Bienvenue » avec un kanji du jour, et un clic affiche le premier texte ;
  - un texte lu sans révélation rend ses kanji acquis dans `kanjispell.progress` ;
  - un kanji révélé puis noté « moyen » y devient à revoir avec `medium` ;
  - après 3 textes, un nouveau paquet commence ;
  - après un rechargement, la carte dit « Re-bienvenue » avec le même kanji du jour, et la progression est conservée.

## Workflow follow-up

- Archiver le change une fois le résultat relu.
- Après l'archivage, mettre à jour le Purpose de la spec principale `progression-apprenant`, qui parle encore de « statut et compteur ».
