# redaction-bibliotheque Specification

## Purpose

Faire grandir la bibliothèque de textes avec deux agents, un rédacteur et un relecteur, qui travaillent par lots directement dans le dépôt : des commandes vérifient chaque lot, mesurent la couverture des kanji et assemblent les lots acceptés pour le front.

## Requirements

### Requirement: Catalogue N5 complet
Le catalogue des kanji SHALL compter les 123 kanji N5 de la première version de KanjiSpell, chacun avec ses sens en français et en anglais. Les 30 kanji déjà présents SHALL garder leurs lectures et leurs sens en français, et gagner leurs sens en anglais.

#### Scenario: Kanji importé
- **WHEN** le catalogue est chargé
- **THEN** il contient 三, qui n'y était pas, avec サン en on'yomi, みっ.つ en kun'yomi, « trois » en français et « three » en anglais

#### Scenario: Kanji déjà présent
- **WHEN** le catalogue est chargé
- **THEN** 生 garde les kun'yomi い.きる, う.まれる et なま, et gagne ses sens en anglais

### Requirement: Lots de textes
La bibliothèque SHALL être rangée par niveau, en lots : un fichier par lot, qui porte son niveau, son état et ses textes. L'état SHALL être `exemple`, `brouillon`, `accepte` ou `relu-humain`. Un identifiant de texte SHALL être unique dans toute la bibliothèque.

#### Scenario: Textes d'exemple
- **WHEN** la bibliothèque est mise en place
- **THEN** les 15 textes d'exemple forment le lot N5 numéro 00, dans l'état `exemple`

#### Scenario: Nouveau lot
- **WHEN** le rédacteur écrit un lot
- **THEN** le lot est dans l'état `brouillon`

### Requirement: Vérification d'un lot
Une commande SHALL vérifier un lot et lister ses problèmes en nommant chaque texte fautif. Elle SHALL appliquer les règles de format des textes face au catalogue, celles que contrôlent déjà les données du front. Elle SHALL aussi exiger une traduction en français et en anglais, des textes du niveau du lot, et des identifiants absents des autres lots. Elle SHALL réussir quand le lot ne pose aucun problème, et échouer sinon.

#### Scenario: Lot correct
- **WHEN** un lot respecte toutes les règles
- **THEN** la commande ne liste rien et réussit

#### Scenario: Traduction manquante
- **WHEN** un texte du lot n'a qu'une traduction en français
- **THEN** la commande nomme ce texte, signale la traduction anglaise manquante, et échoue

#### Scenario: Kanji hors catalogue
- **WHEN** un texte du lot contient un kanji absent du catalogue
- **THEN** la commande nomme ce texte et ce kanji, et échoue

#### Scenario: Identifiant déjà pris
- **WHEN** un texte du lot reprend l'identifiant d'un texte d'un autre lot
- **THEN** la commande nomme cet identifiant, et échoue

### Requirement: Couverture d'un niveau
Une commande SHALL lister, pour un niveau, chaque kanji du catalogue de ce niveau avec le nombre de textes qui le contiennent, du moins couvert au plus couvert. Elle SHALL aussi compter les textes par thème. Elle SHALL compter les lots `exemple`, `accepte` et `relu-humain`, et pas les brouillons.

#### Scenario: Kanji jamais utilisé
- **WHEN** le kanji 九 n'apparaît dans aucun texte compté
- **THEN** la couverture le liste parmi les premiers, avec 0 texte

### Requirement: Assemblage pour le front
Une commande SHALL écrire le fichier des textes du front à partir des lots `exemple`, `accepte` et `relu-humain`, rangés par identifiant. Les lots `brouillon` SHALL en être exclus.

#### Scenario: Lot accepté
- **WHEN** un lot passe à l'état `accepte` et que la commande d'assemblage est lancée
- **THEN** ses textes rejoignent le fichier des textes du front

#### Scenario: Brouillon
- **WHEN** un lot est dans l'état `brouillon`
- **THEN** ses textes n'apparaissent pas dans le fichier des textes du front

### Requirement: Écriture et relecture séparées
Chaque lot SHALL être écrit par l'agent rédacteur, puis relu par l'agent relecteur, qui ne voit que le lot, le catalogue et les règles. Le relecteur SHALL écrire, dans un fichier à part, un verdict pour chaque texte : « bon », « à corriger » ou « rejeté », avec ses raisons. Il SHALL ne pas modifier le lot. Un lot SHALL passer à l'état `accepte` seulement quand la dernière relecture juge tous ses textes bons, et que la commande de vérification réussit.

#### Scenario: Texte à corriger
- **WHEN** la relecture juge un texte « à corriger »
- **THEN** le rédacteur le corrige, la vérification réussit, et le relecteur le relit avant que le lot soit accepté

#### Scenario: Texte rejeté
- **WHEN** la relecture juge un texte « rejeté »
- **THEN** le texte est retiré du lot ou remplacé par un nouveau texte, qui passe à son tour en relecture
