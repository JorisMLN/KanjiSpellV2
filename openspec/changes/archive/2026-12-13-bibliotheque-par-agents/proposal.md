# Proposal

## Why

La bibliothèque de textes n'a que 15 textes d'exemple, écrits pour le développement, sur un catalogue de 30 kanji N5. La personne veut la faire grandir avec deux agents : un rédacteur (Sonnet) qui écrit les textes, et un relecteur (Opus) qui les relit. Elle ne veut pas avoir à transférer de fichiers volumineux. Les deux agents doivent donc travailler directement dans le dépôt, par lots, et les échanges ne doivent porter que des noms de fichiers. C'est la piste « En parallèle : la bibliothèque de textes » de la roadmap.

## What Changes

- **Le catalogue N5 passe à 123 kanji**, repris de la première version de KanjiSpell (`KanjiSpell/data/n5.json`), avec leurs sens en français et en anglais. Les 30 kanji actuels gardent leurs lectures et leurs sens en français, et gagnent leurs sens en anglais.
- **La bibliothèque vit dans le dépôt, par lots** : `bibliotheque/<niveau>/lot-NN.json`.
  - Chaque lot a un état : `exemple`, `brouillon`, `accepte` ou `relu-humain`.
  - Les 15 textes actuels deviennent le lot `n5/lot-00`, dans l'état `exemple`.
- **Trois commandes** outillent le travail, depuis `front/` :
  - `verifier` contrôle un lot. Il applique les règles de format des données, exige les traductions en français et en anglais, et refuse un identifiant déjà pris dans la bibliothèque ;
  - `couverture` liste, pour un niveau, le nombre de textes de chaque kanji du catalogue (les moins couverts d'abord) et de chaque thème ;
  - `assembler` écrit le fichier des textes du front à partir des lots `exemple`, `accepte` et `relu-humain`.
- **Deux agents, décrits dans `.claude/agents/`** :
  - le **rédacteur** (Sonnet) :
    - il écrit un lot à partir de la couverture, et le vérifie lui-même jusqu'à ce que `verifier` ne trouve plus rien ;
    - il corrige ensuite d'après la relecture ;
  - le **relecteur** (Opus) :
    - il juge chaque texte d'un lot, sans voir le raisonnement du rédacteur : le naturel du japonais, les lectures en contexte, les traductions, le niveau ;
    - il écrit ses verdicts dans `lot-NN.relecture.md`, sans toucher au lot.
- **La session principale mène le circuit**, en ne passant aux agents que des noms de lots. Un lot devient `accepte` quand tous ses textes sont jugés bons, puis il rejoint le front par `assembler`.
- **Le contrôle des mocks s'adapte** : avec 123 kanji au catalogue, la règle « chaque kanji dans au moins 2 textes » devient un objectif suivi par `couverture`, et non plus un test.

Hors périmètre :
- l'écriture des lots eux-mêmes, qui commence une fois le circuit en place ;
- les catalogues N4 à N1 ;
- la relecture par des Japonais, qui fera passer un lot à `relu-humain` ;
- le backend, qui servira un jour la bibliothèque.

## Capabilities

### New Capabilities
- `redaction-bibliotheque` : les lots et leurs états, les commandes `verifier`, `couverture` et `assembler`, le circuit d'écriture et de relecture, et les exigences de la bibliothèque, comme les traductions en français et en anglais.

### Modified Capabilities
<!-- Aucune : les formats du catalogue et des textes ne changent pas. La règle des deux langues est une exigence de la bibliothèque, portée par redaction-bibliotheque. -->

## Impact

- `bibliotheque/` (nouveau) : les lots et leurs relectures.
- `front/scripts/bibliotheque.mjs` (nouveau) : les trois commandes. Elles réutilisent les contrôles de `core/data-validation.ts`, transpilés par l'esbuild du front.
- `front/public/mock/kanji.json` : 123 kanji N5.
- `front/public/mock/texts.json` : désormais produit par `assembler`.
- `front/src/app/core/mock-data.spec.ts` : la règle de couverture et le nombre de textes changent.
- `.claude/agents/redacteur.md` et `.claude/agents/relecteur.md` (nouveaux).
- `front/README.md` : la bibliothèque, les commandes et le circuit.
