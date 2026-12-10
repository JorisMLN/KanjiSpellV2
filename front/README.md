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

## Données mockées

Tant qu'il n'y a pas de backend, le front lit trois fichiers JSON servis en statique. Chacun a la forme de la future réponse de l'API :

| Fichier | Future route de l'API | Contenu |
|---|---|---|
| [`public/mock/kanji.json`](public/mock/kanji.json) | `GET /kanji` | catalogue des kanji |
| [`public/mock/texts.json`](public/mock/texts.json) | `GET /texts` | bibliothèque de textes |
| [`public/mock/progress.json`](public/mock/progress.json) | `GET /me/progress` | progression de la personne |

- **Où changer la source** : l'URL de base et les chemins sont définis dans [`src/app/core/data-source.ts`](src/app/core/data-source.ts), et nulle part ailleurs.
- **Le format** : les types sont dans [`src/app/core/models/`](src/app/core/models/). Le format et ses choix sont expliqués dans le `design.md` du change OpenSpec `socle-front-donnees-mockees`, et les règles dans les specs `catalogue-kanji`, `bibliotheque-textes` et `progression-apprenant`.
- **Le découpage des textes** : un texte a 3 lignes au plus, découpées en segments. Un segment à kanji ne contient que les kanji du mot, avec leur lecture en contexte : `今日` lu `きょう`, ou `行` lu `い`. Les okurigana (`きます`) vont dans le segment en kana qui suit.
- **La vérification** : [`src/app/core/mock-data.spec.ts`](src/app/core/mock-data.spec.ts) contrôle la cohérence des trois fichiers à chaque `npm test`. Après une modification des mocks, lancer les tests.

Les mocks contiennent 30 kanji N5 et 5 textes N5, sur les thèmes transport, quotidien, école, météo et courses.

> ⚠️ Les textes d'exemple ont été écrits pour le développement. Ils n'ont **pas** été relus par des Japonais et ne font pas partie de la bibliothèque réelle.
