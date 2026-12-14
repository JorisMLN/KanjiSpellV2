# La bibliothèque de textes

Les textes de lecture de KanjiSpell V2 vivent ici, par niveau et par lot. Un agent rédacteur écrit les lots, un agent relecteur les relit, et la session principale mène le circuit. Les agents travaillent directement dans ces fichiers : on ne leur passe qu'un nom de lot, comme `n5/lot-01`.

## Les lots

Un lot est un fichier `bibliotheque/<niveau>/lot-NN.json` :

```json
{ "niveau": "N5", "etat": "brouillon", "textes": [ /* des ReadingText */ ] }
```

- Un lot compte 10 textes, pour qu'un agent le lise en entier.
- Un texte a le format `ReadingText`, décrit dans la spec `bibliotheque-textes` et dans la section « Le découpage des textes » de [`../front/README.md`](../front/README.md). Il a des traductions en français et en anglais.
- Un identifiant est unique dans toute la bibliothèque : `n5-0001`. Un nouveau texte prend le premier numéro libre du niveau, que donne la commande `couverture`.
- La relecture d'un lot est dans `lot-NN.relecture.md`, à côté du lot.

## Les états

| État | Sens | Servi au front |
|---|---|---|
| `exemple` | textes de développement pas encore passés par le circuit. Aucun aujourd'hui : `n5/lot-00`, les 15 premiers textes, y est passé | oui |
| `brouillon` | écrit par le rédacteur, pas encore accepté | non |
| `accepte` | relu par l'agent relecteur, tous les textes jugés bons | oui |
| `relu-humain` | relu ensuite par des Japonais | oui |

## Le circuit

1. La session principale lance le rédacteur sur un lot. Il écrit un lot `brouillon` en s'appuyant sur la couverture, et le vérifie jusqu'à ce que `verifier` ne trouve plus rien.
2. Elle lance `verifier`.
3. Elle lance le relecteur. Il écrit son verdict pour chaque texte (« bon », « à corriger » ou « rejeté ») dans `lot-NN.relecture.md`, sans toucher au lot.
4. Tant qu'un texte n'est pas « bon », elle relance le rédacteur, qui corrige ou remplace, puis le relecteur, sur les seuls textes à revoir.
5. Quand tous les textes sont jugés bons et que `verifier` réussit, elle passe le lot à `accepte`.
6. Elle lance `assembler`, puis les tests du front.

## Les commandes

Depuis `front/` :

```bash
npm run bibliotheque -- verifier n5/lot-01   # contrôle un lot
npm run bibliotheque -- couverture N5        # kanji et thèmes à couvrir, premier identifiant libre
npm run bibliotheque -- assembler            # écrit front/public/mock/texts.json
```

- `verifier` applique les règles de format des données, exige les traductions en français et en anglais, des textes du niveau du lot, et des identifiants absents des autres lots. Il liste un problème par ligne, en nommant le texte, et sort avec le code 1 s'il y en a.
- `couverture` compte, pour un niveau, les textes de chaque kanji du catalogue (les moins couverts d'abord) et de chaque thème. Les brouillons ne comptent pas. Il donne aussi le premier identifiant libre, brouillons compris.
- `assembler` écrit le fichier des textes du front avec les lots `exemple`, `accepte` et `relu-humain`, rangés par identifiant. Les brouillons en sont exclus.
