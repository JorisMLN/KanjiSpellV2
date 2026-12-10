# Design

## Context

Le dépôt `KanjiSpellV2` ne contient encore aucun code : seulement `concept.md`, `ROADMAP.md`, la configuration OpenSpec et un dossier `MapAssets/` ignoré par git. La motivation est dans proposal.md, section « Why ».

Contraintes observées sur la machine et dans les projets voisins :
- le CLI Angular installé globalement est en version 19.0.7, et il signale que Node 24.16 n'est pas supporté ;
- la dernière version d'Angular est la 22.3.1 ;
- `72kou/solstice` est un projet de la même personne, en Angular 22 avec SCSS, Vitest (builder `@angular/build:unit-test`), services dans `core/`, signaux, `HttpClient`, et l'URL du backend centralisée dans un seul fichier (`core/api.ts`) ;
- les projets voisins suivent le TDD (voir `72kou/CLAUDE.md`).

## Goals / Non-Goals

**Goals:**
- Un projet Angular qui démarre, compile et lance ses tests, avec une page vide à la place de la page d'accueil par défaut.
- Un format de données unique, partagé par les mocks, la future bibliothèque de textes et le futur backend.
- Une couche d'accès aux données qu'on pourra rebrancher sur l'API sans toucher aux composants.
- Une vérification automatique de la cohérence des données, réutilisable plus tard pour contrôler la bibliothèque générée par IA.

**Non-Goals:**
- Mettre en cache les données, ou les charger en différé.
- Écrire dans la progression.
- Fixer l'apparence de quoi que ce soit.

## Decisions

### 1. Le front vit dans `front/`

Le projet Angular est créé dans un sous-dossier `front/`, et non à la racine du dépôt. Le backend de la phase 5 pourra ainsi vivre à côté, comme `solstice` et `equinoxe` dans 72kou.
- Alternative : le projet à la racine. Rejetée, car le backend se mélangerait au front.

### 2. Angular 22, créé avec `npx @angular/cli@22`

Le projet est créé avec la version 22 du CLI, appelée par `npx` : le CLI global en 19 est trop ancien et ne supporte pas Node 24. Les options reprennent celles de 72kou :
- composants standalone (valeur par défaut) ;
- SCSS ;
- Vitest pour les tests ;
- routing activé, pour les sections à venir ;
- pas de SSR, puisque le site est statique et sans serveur.

Alternative : mettre à jour le CLI global. Rejetée, car ça toucherait les autres projets de la machine.

### 3. Les mocks imitent les futures réponses de l'API

Les fichiers JSON sont placés dans `front/public/mock/` et chargés par HTTP, exactement comme l'API le sera :

| Fichier mocké | Future route de l'API | Contenu |
|---|---|---|
| `mock/kanji.json` | `GET /kanji` | liste des fiches de kanji |
| `mock/texts.json` | `GET /texts` | liste des textes |
| `mock/progress.json` | `GET /me/progress` | progression de la personne |

L'URL de base et les chemins sont définis à un seul endroit, comme `core/api.ts` dans 72kou. En phase 5, on change l'URL et les chemins, sans toucher aux types ni aux composants.
- Alternative : importer les JSON dans le code TypeScript. Rejetée : le chargement ne serait plus asynchrone et ne pourrait pas échouer, contrairement à une vraie API, et le passage au backend demanderait de réécrire les appels.

### 4. Noms de champs en anglais

Les champs JSON et les types sont nommés en anglais, comme le code de 72kou. La documentation et les commentaires restent en français.
- Alternative : des champs en français. Rejetée, car ils détonneraient au milieu des identifiants Angular et TypeScript.

### 5. Le format

Les exigences sont dans les specs. Voici la forme concrète.

**Catalogue des kanji** (`kanji.json`) :

```json
[
  {
    "character": "車",
    "onyomi": ["シャ"],
    "kunyomi": ["くるま"],
    "meanings": { "fr": ["voiture", "véhicule"] },
    "jlpt": "N5"
  }
]
```

**Bibliothèque de textes** (`texts.json`) :

```json
[
  {
    "id": "n5-0001",
    "jlpt": "N5",
    "theme": "transport",
    "kanji": ["今", "日", "車"],
    "lines": [
      [
        { "text": "今日", "reading": "きょう", "kanji": ["今", "日"] },
        { "text": "は" },
        { "text": "車", "reading": "くるま", "kanji": ["車"] },
        { "text": "で…" }
      ]
    ],
    "translation": { "fr": "Aujourd'hui, en voiture…" }
  }
]
```

**Progression** (`progress.json`) :

```json
{
  "level": "N5",
  "startLevel": "N5",
  "kanji": {
    "車": { "status": "learning", "count": 1 },
    "日": { "status": "toReview", "count": 0 },
    "人": { "status": "acquired", "count": 3 }
  },
  "streak": { "current": 4, "lastReadingDay": "2026-12-10" }
}
```

Statuts : `learning` correspond à « en cours », `toReview` à « à revoir », `acquired` à « acquis ».

### 6. Un segment par mot, avec sa lecture en contexte

Un texte est découpé en lignes, puis en segments au niveau du mot. Chaque segment qui contient des kanji porte sa lecture dans ce contexte.
- Raison : la lecture d'un kanji dépend du mot (日 dans 今日 ou dans 日本), et certains mots se lisent d'un bloc sans se découper kanji par kanji (今日, きょう).
- Alternative : une lecture par kanji. Rejetée, car elle ne fonctionne pas pour ces lectures d'un bloc.
- Précision apportée à l'implémentation : un segment à kanji ne contient que la partie en kanji du mot. Les okurigana vont dans le segment en kana qui suit (行, lu い, puis きます). La lecture se place ainsi au-dessus des seuls kanji, comme un furigana.
- Conséquence pour la phase 1 : révéler un kanji dans un mot composé affichera la lecture du mot et la fiche du kanji. Le détail de l'affichage sera tranché en phase 1.

### 7. La table des kanji à revoir est déduite du statut

Il n'y a pas de liste séparée des kanji à revoir : la table est l'ensemble des kanji au statut `toReview`. Le service de progression expose directement cette liste.
- Raison : une seule source de vérité, donc aucun risque qu'une liste et les statuts se contredisent.
- Alternative : une liste `toReview` à part. Rejetée pour ce risque de désynchronisation. Le backend pourra toujours indexer ce statut.

### 8. Les langues restent ouvertes

`meanings` et `translation` sont rangés par code de langue (`fr`, `en`…). La langue du produit reste un point ouvert de concept.md : le format ne la tranche pas. Les mocks ne remplissent que `fr`, par commodité.

### 9. Une vérification pure, lancée par les tests

Une fonction de vérification reçoit le catalogue, les textes et la progression, puis renvoie la liste des incohérences. Chaque incohérence nomme l'élément fautif.
- Un test unitaire l'exécute sur les fichiers mockés : toute incohérence fait échouer les tests.
- La même fonction servira à contrôler la bibliothèque générée par IA.
- Le katakana et l'hiragana sont vérifiés par plages Unicode. Pour les kun'yomi, le point des okurigana est autorisé.

### 10. Trois services d'accès

Trois services dans `core/` : un pour le catalogue, un pour les textes, un pour la progression.
- Chacun charge son fichier par `HttpClient` et renvoie une promesse, comme dans 72kou.
- Une erreur de chargement est propagée telle quelle, jamais remplacée par une liste vide.
- Le service de progression expose aussi la liste des kanji à revoir.

### 11. Tests d'abord

Chaque service et la vérification sont écrits en TDD, comme dans les autres projets.

## Risks / Trade-offs

- **[Angular 22 et Node 24 incompatibles]** → Vérifier `ng version` juste après la création. En cas de refus, utiliser une version de Node supportée par Angular 22.
- **[Le format est remis en cause en phase 1]**, par exemple par l'affichage des mots composés → Les données ne sont que des mocks : un nouveau change ajuste le format à faible coût, tant qu'il n'y a ni backend ni bibliothèque réelle.
- **[Les textes d'exemple ne sont pas relus par des Japonais]** → Ils servent seulement au développement et sont signalés comme non relus. La vraie bibliothèque passe par la relecture humaine.
- **[La liste des kanji d'un texte double l'information des segments]** → La vérification contrôle qu'elles correspondent exactement. La liste reste utile pour choisir les textes sans parcourir les segments.

## Migration Plan

Aucune : le projet part de zéro. En phase 5, le passage au backend se fait en changeant l'URL et les chemins de la source de données.

## Open Questions

- Que montre exactement la révélation d'un kanji dans un mot composé ? Ce sera tranché en phase 1, sans changer le format.
- Les kanji des niveaux inférieurs, acquis d'emblée, seront-ils écrits dans la progression ou déduits du niveau de départ ? Ce sera tranché en phase 2.
- Le kanji du jour et les points du daily auront leurs champs dans la progression quand leurs phases les traiteront.
