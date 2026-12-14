# KanjiSpell V2 — front

Front Angular 22 de KanjiSpell V2. Le concept est décrit dans [`../concept.md`](../concept.md), l'ordre des étapes dans [`../ROADMAP.md`](../ROADMAP.md).

Les commandes ci-dessous passent par les scripts npm, qui utilisent le CLI Angular installé dans le projet (version 22), et non un éventuel CLI global plus ancien. Elles se lancent depuis ce dossier `front/`.

## Installer les dépendances

```bash
npm install
```

## Serveur de développement

```bash
npm start
```

Puis ouvrir `http://localhost:4200/`. La page se recharge à chaque modification des sources.

## Tests

Les tests unitaires tournent avec Vitest.

```bash
npm test -- --watch=false
```

Sans `--watch=false`, les tests restent en veille et se relancent à chaque modification.

## Build

```bash
npm run build
```

Le résultat est écrit dans `dist/front/`.

## Essayer la lecture

Ce sont les phases 2 et 3 de la roadmap : la boucle d'apprentissage, simulée dans le navigateur, et la carte du Japon comme navigation. Lancer `npm start`, puis ouvrir `http://localhost:4200/`.

- **La connexion** est simulée : à l'arrivée, la carte montre tout le Japon sous un voile flou et nacré. Au centre, un bloc vertical porte le logo, un champ « Ton pseudo » et un bouton « Entrer ». Le logo est servi depuis [`public/brand/logo-full.png`](public/brand/logo-full.png), copie de celui du dossier `Assets`, ignoré par git. Toute valeur non vide est acceptée, sans mot de passe ni e-mail. Un compte est reconnu par son pseudo, sans tenir compte des majuscules ni des espaces autour. Pour un compte dont le navigateur garde une progression, la connexion lance le parcours habituel : la carte d'accueil, puis la lecture. Un nouveau compte passe d'abord par l'inscription. La session est gardée : à la visite suivante, on n'a pas à se reconnecter.
- **L'inscription** : un compte sans progression gardée voit trois étapes, dans un bloc centré sur la carte voilée, comme la connexion. 1) Un avertissement : il faut connaître les hiragana et les katakana, dont les tableaux sont sur Hokkaido, dans la section Kana. 2) La question « Est-ce que tu connais des kanji ? » : « Non », ou « Oui » puis « Combien, à peu près ? » avec 10, 30, 50, 100 ou 300. Les niveaux JLPT ne sont pas nommés. 3) L'explication de la révélation, puis « Commencer ». Le niveau de départ se déduit de la réponse : « Non », 10, 30 et 50 donnent le N5, 100 le N4, 300 le N3 (règle dans [`core/learning/start-level.ts`](src/app/core/learning/start-level.ts)). « Commencer » crée et garde la progression de départ : aucun kanji, une streak à 0, les kanji des niveaux inférieurs acquis d'emblée. Rien n'est gardé avant : recharger la page pendant l'inscription la fait reprendre à la première étape.
- **Se déconnecter** : le bouton est dans le profil, au Kansai, et nulle part ailleurs : ni sur la carte de navigation, ni pendant la lecture. Il ramène au champ de connexion. La progression et l'avatar du compte restent gardés.
- **Le kanji du jour** : une carte d'accueil, « Bienvenue » juste après l'inscription, puis « Re-bienvenue », présente un kanji nouveau du palier avec sa fiche. Il reste le même toute la journée. Un clic sur la carte la fait partir, et la lecture commence. Il n'y a rien à répondre.
- **Révéler un mot** : laisser la souris sur un mot à kanji. Il vibre, et au bout d'une seconde sa lecture s'affiche au-dessus du mot. Si la souris part avant, rien n'est révélé. Un mot de plusieurs kanji (`今日`) se révèle d'un bloc.
- **Les fiches** des kanji révélés s'affichent en petites cartes, centrées au-dessus de la feuille de lecture, et y restent jusqu'à la fin de la lecture, même quand la souris quitte le mot. Le mot révélé le plus récent passe en premier, et un kanji n'a qu'une fiche. Au moins 7 fiches tiennent sans déplacer la feuille, qui a la même taille pour tous les textes : seul le texte y défile s'il est trop long.
- **La carte du Japon** est en fond, et c'est la navigation du site. Hors d'un lieu, elle montre tout le Japon. Dans un lieu, la caméra zoome sur son île et floute la carte, et le contenu est posé sur une feuille de papier. Le cadrage est dans [`src/app/views/map/`](src/app/views/map/) : la carte ne laisse jamais de vide dans la fenêtre. Les lieux, avec leurs points visés, sont déclarés dans [`places.ts`](src/app/views/map/places.ts).
- **Terminer la lecture** : le bouton sous le texte ouvre l'écran de fin. Il tient dans la fenêtre : les kanji y sont en grille de tuiles. Chaque kanji du palier y est noté sur 3 niveaux : ceux qui n'ont pas été révélés sont déjà notés « je le connais », et ceux qui l'ont été sont à noter. Les kanji d'un palier passé apparaissent en plus petit, avec la mention « acquis N5 », sans note. La traduction n'apparaît que là.
- **Texte suivant** enregistre le bilan : un kanji noté « je le connais » devient acquis, un kanji noté « moyen » ou « je ne le connais pas » devient à revoir. Puis le texte suivant du paquet s'affiche.
- **Revenir à la carte** enregistre aussi le bilan, puis dézoome sur la carte de navigation. Cinq étiquettes y sont posées sur les îles, et apparaissent en fondu une fois la caméra arrivée : « Lecture » sur Tokyo, « Profil » sur le Kansai, « Kana » sur Hokkaido, « Kanji-dex » sur Kyushu et « À propos » sur Shikoku.
- **La journée et la streak** : un texte lu (son bilan enregistré) valide la journée, en heure locale du navigateur. La streak compte les journées validées d'affilée : elle augmente de 1 si la veille était validée, et repart à 1 après un jour sans texte. Un deuxième texte le même jour ne la change pas. La streak est gardée dans la progression, et c'est un simple témoin : pas de pénalité, et pour l'instant pas de points.
- **Le compteur** « N jours d'affilée » (« 1 jour d'affilée » au singulier) est posé dans le coin bas gauche de la carte de navigation. Il est masqué quand la streak vaut 0, et partout ailleurs que sur la carte de navigation. Ne pas avoir encore lu aujourd'hui ne fait pas perdre la streak de la veille.
- **L'annonce de l'écran de fin** : l'écran de fin du premier texte du jour annonce, sous son titre, « Journée validée · N jours d'affilée », avec la streak que son bilan va enregistrer. Les textes suivants du même jour ne l'annoncent pas.
- **La streak perdue** : si le dernier jour validé est avant la veille, la streak affichée vaut 0, sans message, et le compteur disparaît. Le prochain texte lu la fait repartir à 1.
- **Lecture** : l'étiquette zoome de nouveau sur le Kantō et ouvre le texte suivant. La carte d'accueil ne revient pas.
- **Kana** : l'étiquette zoome sur Hokkaido, floute la carte et pose une feuille avec les tableaux des hiragana et des katakana. Deux onglets montrent un système d'écriture à la fois (hiragana à l'ouverture), en trois parties : les 46 kana de base, les 25 avec dakuten et handakuten, les 33 combinaisons. Le romaji (Hepburn) est affiché sous chaque kana. La consultation est passive : aucune question, rien n'est enregistré. Les tableaux sont des données du code (`views/kana/kana-data.ts`).
- **Kanji-dex** : l'étiquette zoome sur Kyushu, floute la carte et pose une feuille avec la collection des kanji rencontrés : ceux de la progression, plus tous ceux des paliers passés (acquis). Une seule grille les range par statut puis dans l'ordre du catalogue : « je ne le connais pas » en bordeaux, « moyen » en orange, « acquis » en vert, avec une légende. Un clic sur un kanji affiche sa fiche à côté de la grille et le met en évidence. La collection suit la dernière lecture. La consultation est passive : rien n'est noté ni enregistré. La règle de la collection est dans `core/learning/kanji-dex.ts`.
- **Profil** : l'étiquette zoome sur le Kansai et pose une feuille avec l'avatar et le pseudo du compte (sans espaces, en minuscules), le niveau (« Niveau N4, commencé au N5 », ou « Niveau N5 » au niveau de départ), la streak en cours (« N jours d'affilée », absente à 0), les kanji du palier (« 2 acquis · 2 à revoir · 26 nouveaux », règle `levelSummary` dans `core/learning/kanji-state.ts`), la grille des dix avatars et « Se déconnecter ». Un clic sur un avatar le choisit, sans bouton de validation, et un cerclage le marque. Avant le premier choix, l'avatar est un cercle vide. Le choix est gardé par compte, sous la clé `kanjispell.avatar.<compte>` ([`core/avatar.service.ts`](src/app/core/avatar.service.ts)). Les dix avatars (deux oiseaux, deux chats, deux chiens, deux poissons, deux insectes) sont dans [`public/avatars/`](public/avatars/) : ce sont les JPEG d'EvenSpell, copiés tels quels. Le catalogue est dans [`views/avatar/avatars.ts`](src/app/views/avatar/avatars.ts), et un seul composant, `app-avatar`, dessine un avatar.
- **À propos** : l'étiquette zoome sur Shikoku et pose une feuille avec une introduction et quatre cartes côte à côte : la méthode, le fonctionnement, le projet et les crédits. Chaque carte a un titre en kanji vertical avec ses hiragana, son nom et son texte en français, sur une aquarelle. Les aquarelles sont dans [`public/about/`](public/about/) : ce sont `about1.png` à `about4.png` de l'à-propos de 72kou, copiées telles quelles (environ 2,3 Mo en tout, à alléger avec la direction artistique). La consultation est passive : rien n'est enregistré.
- **Revenir à la carte depuis un de ces lieux** : le bouton « Revenir à la carte » de la feuille, un clic sur la carte floutée autour de la feuille, ou la touche Échap.
- **Les raccourcis** ne mènent qu'aux trois lieux principaux, Lecture, Kana et Kanji-dex : la feuille de Kana propose Lecture et Kanji-dex, celle du Kanji-dex propose Lecture et Kana, et celles du profil et de l'à-propos proposent les trois. Aucun ne mène au profil ni à l'à-propos, qui s'ouvrent par leur étiquette. L'écran de fin de lecture propose « Kana » et « Kanji-dex » à côté de « Revenir à la carte », en enregistrant le bilan. Le trajet passe par la carte entière : la caméra dézoome, puis zoome sur le nouveau lieu. Si le système demande de réduire les animations, elle passe directement au lieu.
- **Les paquets** : les textes arrivent par paquets de 3, tirés au hasard parmi les textes du palier. Un texte convient s'il contient un kanji à revoir et un kanji nouveau, et un kanji « je ne le connais pas » revient plus vite qu'un kanji « moyen ». Après le 3ᵉ texte, un nouveau paquet commence aussitôt.
- **La progression est gardée dans le navigateur, par compte**, dans le stockage local : le compte connecté sous la clé `kanjispell.account`, sa progression sous `kanjispell.progress.<compte>`, son avatar sous `kanjispell.avatar.<compte>` et son kanji du jour sous `kanjispell.daily.<compte>`, où `<compte>` est le pseudo sans espaces autour, en minuscules. La progression d'un nouveau compte est créée par l'inscription, jamais par un fichier mocké. Une progression gardée mais illisible n'est pas remplacée : la page affiche « La progression n'a pas pu être chargée. », et la commande ci-dessous permet de repartir de zéro. Recharger la page tire un nouveau paquet, mais garde la session et la progression. Les anciennes clés sans compte ne sont plus lues.
- **Repartir de zéro** : dans les outils de développement du navigateur (onglet Application, puis Local Storage), effacer toutes les clés qui commencent par `kanjispell.`, ou lancer dans la console :

  ```js
  Object.keys(localStorage).filter((key) => key.startsWith('kanjispell.')).forEach((key) => localStorage.removeItem(key));
  ```
- **Le passage de niveau** n'est vérifié que par les tests unitaires : avec le hasard, il serait trop long à provoquer à la main. Si tous les kanji N5 des mocks deviennent acquis, la personne passe au N4, et la page annonce qu'il n'y a pas encore de texte pour ce niveau. Le même palier sans texte se voit directement en s'inscrivant avec 100 ou 300 kanji : un bouton « Revenir à la carte » sous l'annonce mène à la carte de navigation, vers les kana, le kanji-dex, le profil (et sa déconnexion) ou l'à-propos.
- **Souris seulement** : sur écran tactile, rien ne se révèle. Le tactile et le mobile sont traités à part. Le geste est géré à un seul endroit, [`src/app/views/reading/reveal-hold.ts`](src/app/views/reading/reveal-hold.ts).
- **Le style est provisoire** : couleurs, polices et taille du texte sont regroupées dans [`src/styles/_theme.scss`](src/styles/_theme.scss).
- **La police du japonais** est Noto Serif JP, installée par le paquet `@fontsource-variable/noto-serif-jp` et servie avec le front : pas besoin de police japonaise sur la machine. Elle est chargée dans [`src/styles.scss`](src/styles.scss), et le navigateur ne télécharge que les morceaux dont le texte a besoin.

La logique d'apprentissage (bilan, paliers, tirage des paquets, kanji du jour) est dans [`src/app/core/learning/`](src/app/core/learning/), en fonctions pures, prête à partir côté backend. Celle d'une lecture (kanji révélés, notes, bilan) est dans [`src/app/views/reading/reading-session.ts`](src/app/views/reading/reading-session.ts). Les specs sont dans [`../openspec/specs/`](../openspec/specs/), et les changes archivés de chaque phase dans [`../openspec/changes/archive/`](../openspec/changes/archive/).

## Données mockées

Tant qu'il n'y a pas de backend, le front lit deux fichiers JSON servis en statique, et un troisième en donne un exemple. Chacun a la forme de la future réponse de l'API :

| Fichier | Future route de l'API | Contenu |
|---|---|---|
| [`public/mock/kanji.json`](public/mock/kanji.json) | `GET /kanji` | catalogue des kanji |
| [`public/mock/texts.json`](public/mock/texts.json) | `GET /texts` | bibliothèque de textes, produite par `assembler` |
| [`public/mock/progress.json`](public/mock/progress.json) | `GET /me/progress` | exemple du format de la progression, non lu par le front |

- **Où changer la source** : l'URL de base et les chemins sont définis dans [`src/app/core/data-source.ts`](src/app/core/data-source.ts), et nulle part ailleurs.
- **Le format** : les types sont dans [`src/app/core/models/`](src/app/core/models/). Les règles sont dans les specs `catalogue-kanji`, `bibliotheque-textes` et `progression-apprenant`, rangées dans [`../openspec/specs/`](../openspec/specs/).
- **La progression** : elle ne contient que les kanji du palier en cours, c'est-à-dire du niveau de la personne. Chacun est `acquired` (acquis) ou `toReview` (à revoir), et un kanji à revoir garde sa dernière note, `medium` ou `unknown`. Un kanji du palier absent de la progression est nouveau. Les kanji des niveaux inférieurs sont acquis définitivement et n'y figurent pas.
- **Le niveau d'un texte** est celui de son kanji le plus difficile : un texte N5 n'a que des kanji N5, un texte N4 a des kanji N4 et parfois N5.
- **Le découpage des textes** : un texte a 3 lignes au plus, découpées en segments. Un segment à kanji ne contient que les kanji du mot, avec leur lecture en contexte : `今日` lu `きょう`, ou `行` lu `い`. Les okurigana (`きます`) vont dans le segment en kana qui suit.
- **Le catalogue N5** : 123 kanji, repris de la première version de KanjiSpell (`KanjiSpell/data/n5.json`) par une conversion unique. `on_yomi` est découpé sur « 、 » ; dans `kun_yomi`, découpé de même, chaque « (…) » devient un point suivi des okurigana (`い(きる)` donne `い.きる`) ; les sens français et anglais sont découpés sur « , ». Les 30 kanji du début du développement gardent leurs lectures et leurs sens français, et ont gagné leurs sens anglais.
- **La bibliothèque** : les textes ne s'écrivent plus dans `texts.json`, mais dans des lots, `bibliotheque/<niveau>/lot-NN.json`, à la racine du dépôt (voir [`../bibliotheque/README.md`](../bibliotheque/README.md)). `texts.json` est produit par la commande `assembler`, à partir des lots `exemple`, `accepte` et `relu-humain` : ne pas le modifier à la main.
- **Les commandes**, depuis `front/` :
  - `npm run bibliotheque -- verifier <niveau>/lot-NN` contrôle un lot : les règles de format de `core/data-validation.ts`, les traductions en français et en anglais, le niveau du lot, les identifiants uniques. Elle sort avec le code 1 s'il y a un problème ;
  - `npm run bibliotheque -- couverture <niveau>` liste les kanji du niveau, du moins couvert au plus couvert, puis les thèmes, puis le premier identifiant libre ;
  - `npm run bibliotheque -- assembler` réécrit `public/mock/texts.json`.
- **La vérification** : [`src/app/core/mock-data.spec.ts`](src/app/core/mock-data.spec.ts) contrôle la cohérence des trois fichiers à chaque `npm test`. Après une modification des mocks, lancer les tests.

Les mocks contiennent 123 kanji N5 et les textes assemblés de la bibliothèque : 65 textes N5, des lots `n5/lot-00` à `n5/lot-05`, tous acceptés par l'agent relecteur, et chaque kanji N5 dans au moins deux textes. Cette couverture n'est pas un test : c'est un objectif, suivi par la commande `couverture`. `progress.json` est un exemple vérifié du format de `GET /me/progress` (au N5, avec 日 et 車 à revoir, et 人 et 今 acquis) : le front ne le lit pas, mais `mock-data.spec.ts` le contrôle face au catalogue.

> ⚠️ Les textes ont été écrits et relus par des agents IA. Ils n'ont **pas encore** été relus par des Japonais : un lot relu passera à l'état `relu-humain`.
