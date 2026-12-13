# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans la spec `redaction-bibliotheque`.

État du dépôt :
- **`front/public/mock/kanji.json`** : 30 kanji N5, au format `KanjiEntry` (`character`, `onyomi[]`, `kunyomi[]` avec les okurigana après un point, `meanings` par langue, `jlpt`). Les sens ne sont qu'en français.
- **`front/public/mock/texts.json`** : 15 textes N5 d'exemple, au format `ReadingText`, d'identifiants `n5-0001` à `n5-0015`, avec une traduction en français seulement. Les thèmes : transport, quotidien, école, météo, courses, nature, repas, lecture, ville, boissons, sortie.
- **`front/src/app/core/data-validation.ts`** :
  - `validateData({ kanji, texts, progress })` rend la liste des incohérences, chacune avec sa source, l'élément fautif et un message. Pour les textes, il contrôle l'identifiant unique, le niveau, le thème, les 1 à 3 lignes, les segments, la liste des kanji, le catalogue et la règle du niveau d'un texte ;
  - `mock-data.spec.ts` lance `validateData` sur les mocks. Il exige aussi que chaque kanji du catalogue apparaisse dans au moins 2 textes, et qu'il y ait 15 textes N5.
- **`front/README.md`** décrit le découpage des textes. Un segment à kanji ne contient que le mot, avec sa lecture en contexte, et les okurigana vont dans le segment en kana qui suit.
- **`front/node_modules/esbuild`** (0.28) est installé avec Angular : un script Node peut s'en servir pour transpiler du TypeScript sans nouvelle dépendance.
- **`D:\.BlueLavenderSoftware\KanjiSpell\data\n5.json`**, la première version, contient 123 kanji N5. Chacun a :
  - `character` ;
  - `on_yomi`, en chaîne : « イチ、イツ » ;
  - `kun_yomi`, en chaîne, vide pour 14 kanji : « ひと(つ) », « い(きる)、う(まれる) » ;
  - `translation_fr` et `translation_en`, en chaînes séparées par des virgules : « vie, naître », « life, birth ».

  Il couvre les 30 kanji actuels.
- **`.claude/agents/dev.md`** décrit l'agent développeur. La session principale le lance avec `general-purpose` et un modèle, en lui demandant de lire ce fichier : le type d'agent personnalisé n'est pas chargé dans ses sessions.

## Goals / Non-Goals

**Goals:**
- **Les règles de format ne sont écrites qu'une fois** : la commande de vérification réutilise `data-validation.ts`.
- **Personne ne transporte de contenu** : les agents lisent et écrivent dans le dépôt, et on ne leur passe qu'un nom de lot.
- **Un lot reste petit** : 10 textes, pour qu'un agent le lise en entier sans charger toute la bibliothèque.

**Non-Goals:**
- **Une interface pour la relecture humaine.** Elle se fera sur les fichiers, et un lot relu passera à `relu-humain` à la main.
- **Les catalogues N4 à N1.**

## Decisions

### 1. Le catalogue N5 : une conversion unique

Le développeur convertit `KanjiSpell/data/n5.json` une fois, par un script jetable qui n'est pas gardé dans le dépôt, et remplace `front/public/mock/kanji.json`. La conversion :
- `onyomi` : `on_yomi` découpé sur « 、 », sans les vides ;
- `kunyomi` : `kun_yomi` découpé sur « 、 », où chaque « (…) » devient un point suivi des okurigana, par exemple `い(きる)` donne `い.きる`. Un `kun_yomi` vide donne `[]` ;
- `meanings` : `{ fr, en }`, chacun découpé sur « , » ;
- `jlpt` : `N5` ;
- l'ordre du fichier de la première version.

Pour les 30 kanji déjà présents, `onyomi`, `kunyomi` et `meanings.fr` restent ceux de V2 : les textes et les tests s'appuient dessus. Seul `meanings.en` vient de V1.

Alternative : une commande d'import gardée dans les outils. Rejetée pour l'instant (YAGNI) : les catalogues N4 à N1 sont hors périmètre. La règle de conversion reste écrite ici et dans le README.

### 2. Les lots : `bibliotheque/<niveau>/lot-NN.json`

Un lot est un fichier JSON :

```json
{ "niveau": "N5", "etat": "brouillon", "textes": [ /* ReadingText */ ] }
```

- **Les états** :
  - `exemple` : les textes de développement ;
  - `brouillon` : écrit, pas encore accepté ;
  - `accepte` : relu par l'agent et jugé bon ;
  - `relu-humain` : relu ensuite par des Japonais.
- **Les identifiants** suivent ceux d'aujourd'hui, `n5-0001`. Un nouveau texte prend le premier numéro libre de son niveau.
- **La relecture d'un lot** est dans `lot-NN.relecture.md`, à côté du lot.
- **`n5/lot-00.json`** reprend les 15 textes actuels tels quels, dans l'état `exemple`. Ils n'ont qu'une traduction en français, et la règle des deux langues ne s'applique qu'aux lots que l'on vérifie (décision 3). Ils passeront par le circuit le jour où on les révisera.

Un `bibliotheque/README.md` décrit les lots, les états, le circuit et les commandes, pour les agents comme pour les humains.

### 3. Les commandes : `front/scripts/bibliotheque.mjs`

Un script Node, sans dépendance nouvelle, lancé depuis `front/` par `npm run bibliotheque -- <commande> …`. Il charge `src/app/core/data-validation.ts` en le transpilant avec esbuild (`bundle`, `platform: 'node'`, `format: 'esm'`, `write: false`), puis l'importe depuis le code produit. Les commandes :

- **`verifier <niveau>/lot-NN`** :
  1. lit le catalogue, `front/public/mock/progress.json` et tous les lots ;
  2. appelle `validateData` sur le catalogue, sur les textes de tous les lots, quel que soit leur état, et sur la progression d'exemple ;
  3. garde les incohérences des textes du lot vérifié, et celles des identifiants en double qui le touchent ;
  4. ajoute les règles de la bibliothèque : une traduction non vide en `fr` et en `en`, et un `jlpt` égal au `niveau` du lot ;
  5. affiche une ligne par problème, en nommant le texte ou l'identifiant. Il sort avec le code 1 s'il y a un problème, 0 sinon.
- **`couverture <niveau>`** :
  1. compte, dans les lots `exemple`, `accepte` et `relu-humain` du niveau, les textes de chaque kanji du catalogue de ce niveau ;
  2. affiche les kanji du moins couvert au plus couvert, puis le nombre de textes par thème ;
  3. affiche enfin le premier identifiant libre du niveau, en comptant aussi les brouillons.
- **`assembler`** : écrit `front/public/mock/texts.json` avec les textes des lots `exemple`, `accepte` et `relu-humain`, de tous les niveaux, rangés par identifiant et indentés comme aujourd'hui.

Les fonctions de calcul (règles de la bibliothèque, couverture, choix des textes à assembler) sont exportées par un module à part, `front/scripts/bibliotheque-regles.mjs`. Elles prennent des données et rendent des données. Le script n'est que l'entrée en ligne de commande, qui lit et écrit les fichiers.

Alternative : réécrire les contrôles en JavaScript dans le script. Rejetée : les règles des textes vivraient à deux endroits (règle DRY de CLAUDE.md).

### 4. Les contrôles des mocks

`mock-data.spec.ts` change sur deux points :
- **le test « chaque kanji du catalogue dans au moins 2 textes » est retiré.** Avec 123 kanji et 15 textes, il ne peut pas tenir tant que la bibliothèque grandit. La couverture devient un objectif, suivi par la commande `couverture` ;
- **le test « 15 textes N5 » devient « tous les textes sont N5 »**, puisque leur nombre va changer.

Le reste ne change pas : `validateData` contrôle toujours le catalogue et les textes assemblés.

### 5. Les tests des commandes

`front/scripts/bibliotheque-regles.mjs` est testé par un spec Vitest, `front/src/app/core/bibliotheque-regles.spec.ts`, qui l'importe comme module, avec de petits lots fabriqués dans le test :
- les deux langues exigées, l'écart de niveau ;
- les identifiants en double entre lots ;
- la couverture triée, avec les kanji à 0, et le premier identifiant libre ;
- l'assemblage, qui exclut les brouillons et range par identifiant.

Si le builder de tests d'Angular refuse d'importer un module `.mjs` hors de `src/`, les fonctions passent dans `src/app/core/bibliotheque-regles.ts`, et le script les transpile avec esbuild, comme `data-validation.ts`. Le développeur le signale dans son compte rendu.

La commande `verifier` est aussi essayée à la main, sur `n5/lot-00` (elle doit seulement signaler les traductions anglaises manquantes) et sur un lot cassé exprès, puis supprimé.

### 6. Les deux agents

Écrits par la session principale, sur le modèle de `dev.md` :

- **`.claude/agents/redacteur.md`** (modèle `sonnet`) :
  - **ce qu'il lit** : la spec `bibliotheque-textes`, la section « Le découpage des textes » du README, `bibliotheque/README.md`, la sortie de `couverture`, et les lots existants seulement pour éviter les redites ;
  - **ce qu'il écrit** : un lot `brouillon` de 10 textes. Ce sont de courts textes qui ont un sens, de 3 lignes au plus, avec des thèmes variés. Ils privilégient les kanji les moins couverts, et contiennent 2 à 6 kanji. Un mot dont le kanji est hors du niveau s'écrit en kana. Chaque texte a ses traductions en français et en anglais ;
  - **comment il s'arrête** : il lance `verifier` jusqu'à ce qu'il réussisse ;
  - **à la correction** : il lit la relecture, corrige les textes « à corriger », remplace ou retire les « rejeté », puis vérifie de nouveau ;
  - **ce qu'il ne touche pas** : l'état du lot et les relectures.
- **`.claude/agents/relecteur.md`** (modèle `opus`) :
  - **ce qu'il lit** : le lot, le catalogue, les mêmes règles, et la relecture précédente s'il y en a une ;
  - **ce qu'il juge**, texte par texte :
    - le naturel et la grammaire ;
    - le sens d'ensemble ;
    - les lectures en contexte de chaque segment ;
    - le découpage et les okurigana ;
    - la fidélité des deux traductions ;
    - le niveau du vocabulaire et de la grammaire pour le palier ;
    - l'absence de contenu déplacé ;
  - **ce qu'il écrit** : `lot-NN.relecture.md`, avec un verdict par texte (« bon », « à corriger » ou « rejeté »), ses raisons et une correction proposée. Il ajoute une section par passe ;
  - **ce qu'il ne touche pas** : le lot.

La session principale mène le circuit :
1. elle lance le rédacteur ;
2. elle lance `verifier` ;
3. elle lance le relecteur ;
4. tant qu'un texte n'est pas « bon », elle relance le rédacteur puis le relecteur, sur les seuls textes à revoir ;
5. elle passe le lot à `accepte` ;
6. elle lance `assembler` et les tests.

Elle passe aux agents le nom du lot, jamais son contenu.

## Risks / Trade-offs

- **[Le relecteur est une IA]** → Il filtre les erreurs, mais ne remplace pas une relecture par des Japonais. L'état `relu-humain` garde la trace de cette étape, qui reste à faire.
- **[123 kanji au catalogue pour une quinzaine de textes]** → En attendant que la bibliothèque les couvre :
  - le kanji du jour peut tomber sur un kanji absent des textes ;
  - le palier N5 ne peut pas être terminé ;
  - le profil compte plus de 100 kanji nouveaux.

  C'est l'état normal d'une bibliothèque en construction, et `couverture` montre ce qui manque.
- **[Le catalogue change d'ordre]** → Le kanji-dex et les listes suivent l'ordre de la première version (一, 二, 三…). Les tests qui s'appuient sur l'ordre utilisent leurs propres fixtures.
- **[Le builder de tests ne lit pas les modules hors de `src/`]** → Le repli est prévu à la décision 5.
