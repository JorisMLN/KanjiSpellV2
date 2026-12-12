# Tasks

Chaque tâche suit le TDD de CLAUDE.md : le test d'abord, vu en échec, puis le code. Les commandes se lancent depuis `front/` :
- `npx ng test --watch=false`, avec `--include` pour un seul fichier ;
- `npx ng build`.

À la fin de chaque groupe, toute la suite de tests passe.

## 1. Le compte

- [x] 1.1 Créer `front/src/app/core/account.service.ts` (design.md, décision 1) :
  - le signal `id` ;
  - `login(pseudo)` et `logout()` ;
  - la clé `kanjispell.account` ;
  - `storageKey(base)`.

  Vérifié par `account.service.spec.ts`, sur un stockage vidé avant chaque test :
  - `id` vaut `null` sans clé gardée ;
  - `login('  Kenji ')` garde `kenji` et met `id` à `'kenji'` ;
  - un compte gardé est relu à la création du service ;
  - une valeur gardée qui n'est pas une chaîne non vide est ignorée, avec un avertissement ;
  - `logout()` retire `kanjispell.account` et laisse `kanjispell.progress.kenji` en place ;
  - `storageKey('kanjispell.progress')` donne `'kanjispell.progress.kenji'`, et lève une erreur sans compte.

  `logout()` efface la clé par `removeStored` de `browser-storage.ts`, qui avertit au lieu de lever une erreur quand le navigateur refuse le stockage, comme `readJson` et `writeJson`. Vérifié par `browser-storage.spec.ts`.
- [x] 1.2 Faire lire et écrire à `ProgressService` la clé du compte connecté (design.md, décision 2). Dans `progress.service.spec.ts`, les tests existants connectent un compte avant chaque test et lisent la clé du compte. Vérifié par les tests existants et par trois nouveaux tests :
  - la progression gardée sous l'ancienne clé `kanjispell.progress` n'est pas lue : la source de données est demandée ;
  - la progression de `kenji` n'est pas lue pour `aiko` ;
  - `hasSavedProgress()` est vrai pour `kenji` et faux pour `aiko`.
- [x] 1.3 Faire de même pour `DailyKanjiService`. Vérifié par `daily-kanji.service.spec.ts` :
  - le kanji du jour est gardé sous `kanjispell.daily.kenji` ;
  - celui de `kenji` n'est pas lu pour `aiko` ;
  - l'ancienne clé `kanjispell.daily` n'est pas lue.

## 2. Une boucle d'apprentissage par session

- [x] 2.1 Retirer `providedIn: 'root'` de `LearningLoopService` et le déclarer dans les `providers` de `MapPage` (design.md, décision 3). `reading-page.spec.ts` et `learning-loop.service.spec.ts` ajoutent `LearningLoopService` à leurs `providers`. Vérifié : toute la suite passe, sans autre changement dans ces tests.

## 3. Le logo

- [x] 3.1 Copier `Assets/logo_full_1024.png` dans `front/public/brand/logo-full.png` (design.md, décision 4). Vérifié : `npx ng build` copie l'image dans `dist/front/browser/brand/`.
- [x] 3.2 Retirer de `JapanMap` l'entrée `pin`, son contenu projeté et ses tests, et le point `HONSHU` de `places.ts`. Une première version posait le formulaire sur Honshu ; depuis que le bloc de connexion est centré, plus rien ne s'en sert (règle YAGNI de CLAUDE.md). Vérifié : `japan-map.spec.ts` passe, avec ses tests des étiquettes.

## 4. La page de connexion

- [x] 4.1 Créer `views/login/login-page` (design.md, décision 5). Vérifié par `login-page.spec.ts` :
  - le voile couvre la fenêtre, au-dessus de la carte ;
  - le bloc de connexion montre le logo, avec le texte de remplacement « KanjiSpell » et la source `brand/logo-full.png`, puis le champ et le bouton ;
  - le libellé « Ton pseudo » est relié au champ ;
  - « Entrer » est indisponible avec un champ vide ou fait d'espaces, et disponible avec « Kenji » ;
  - un clic sur « Entrer » avec « Kenji » connecte le compte `kenji` ;
  - la soumission par Entrée dans le champ connecte aussi le compte ;
  - la carte est en vue d'ensemble, sans la classe `zoomed`, et sans étiquette.

## 5. La page d'accueil et la déconnexion

- [x] 5.1 Ajouter à `MapPage` le bouton « Se déconnecter », affiché quand `labels()` est vrai et fixé dans le coin bas droit (design.md, décision 6). Vérifié par `map-page.spec.ts` :
  - le bouton est absent pendant la carte d'accueil et la lecture ;
  - il est présent après « Revenir à la carte » ;
  - il est absent dans le lieu Kana ;
  - un clic appelle `logout()`.
- [x] 5.2 Créer `views/home-page`, et faire pointer la route par défaut de `app.routes.ts` vers elle (design.md, décision 3). Vérifié par `home-page.spec.ts`, avec les doublures de données de `map-page.spec.ts` et un vrai `AccountService` sur un stockage vidé :
  - sans compte, le champ de connexion s'affiche, sans carte d'accueil ;
  - après la connexion de « Kenji », la carte d'accueil s'affiche ;
  - avec `kanjispell.account` déjà gardé, la carte d'accueil s'affiche directement, sans champ ;
  - après la carte d'accueil, la lecture, « Revenir à la carte » puis « Se déconnecter », le champ de connexion revient.

## 6. Documentation et vérifications

- [x] 6.1 Mettre à jour `front/README.md` :
  - la connexion par pseudo, dans le bloc centré sur la carte voilée ;
  - la session gardée et le bouton « Se déconnecter » ;
  - les clés par compte, `kanjispell.account`, `kanjispell.progress.<compte>` et `kanjispell.daily.<compte>` ;
  - la commande pour repartir de zéro, qui efface toutes les clés commençant par `kanjispell.`.

  Vérifié : le README ne donne plus `kanjispell.progress` ni `kanjispell.daily` comme clés à effacer. La commande elle-même est essayée en 6.3.
- [x] 6.2 Lancer les vérifications d'ensemble. Vérifié : `npx ng build` réussit sans avertissement de budget, toute la suite de tests passe, et `openspec validate connexion-simulee --strict` réussit depuis la racine du dépôt.
- [x] 6.3 Vérifier dans le navigateur, par la session principale :
  - le voile flou et nacré sur toute la carte ;
  - le bloc vertical centré dans la fenêtre, avec le logo ;
  - la connexion, puis la carte d'accueil « Bienvenue » ;
  - la session gardée au rechargement ;
  - « Se déconnecter » dans le coin, sur la carte de navigation seulement ;
  - deux pseudos avec deux progressions ;
  - la commande du README, qui ne laisse aucune clé `kanjispell.` ;
  - aucune erreur dans la console.

## Workflow follow-up

- Archiver le change une fois la vérification dans le navigateur faite avec la personne.
- Barrer dans ROADMAP.md la connexion simulée, puis le titre de la phase 3, qui sera alors entièrement faite.
- Commiter sur `a0.0.0` quand la personne le demande, sans push.
