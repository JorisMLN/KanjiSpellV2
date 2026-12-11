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

C'est la phase 1 de la roadmap : la page d'accueil affiche un texte à lire. Lancer `npm start`, puis ouvrir `http://localhost:4200/`.

- **Révéler un mot** : laisser la souris sur un mot à kanji. Il vibre, et au bout d'une seconde sa lecture s'affiche au-dessus, avec la fiche de chacun de ses kanji. Si la souris part avant, rien n'est révélé. Un mot de plusieurs kanji (`今日`) se révèle d'un bloc.
- **Terminer la lecture** : le bouton sous le texte ouvre l'écran de fin. Chaque kanji y est noté sur 3 niveaux : ceux qui n'ont pas été révélés sont déjà notés « je le connais », et ceux qui l'ont été sont à noter. La traduction n'apparaît que là.
- **Texte suivant** : une fois tous les kanji notés, ce bouton passe au texte suivant des mocks, puis revient au premier après le dernier. C'est provisoire, en attendant la carte. Les notes ne sont pas encore enregistrées : elles le seront en phase 2.
- **Souris seulement** : sur écran tactile, rien ne se révèle. Le tactile et le mobile sont traités à part. Le geste est géré à un seul endroit, [`src/app/views/reading/reveal-hold.ts`](src/app/views/reading/reveal-hold.ts).
- **Le style est provisoire** : couleurs, polices et taille du texte sont regroupées dans [`src/styles/_theme.scss`](src/styles/_theme.scss).
- **La police du japonais** est Noto Serif JP, installée par le paquet `@fontsource-variable/noto-serif-jp` et servie avec le front : pas besoin de police japonaise sur la machine. Elle est chargée dans [`src/styles.scss`](src/styles.scss), et le navigateur ne télécharge que les morceaux dont le texte a besoin.

La logique de la lecture (kanji révélés, notes, bilan) est dans [`src/app/views/reading/reading-session.ts`](src/app/views/reading/reading-session.ts), en fonctions pures. Les specs sont `lecture-texte` et `ecran-fin-lecture`, dans le change OpenSpec `lire-un-texte`.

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
