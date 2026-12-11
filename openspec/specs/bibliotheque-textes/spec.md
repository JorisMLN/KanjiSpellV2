# bibliotheque-textes Specification

## Purpose

Décrire les courts textes japonais que la personne lit (découpage, lectures en contexte, kanji contenus, niveau, thème, traduction) et les mettre à disposition du front, dans le format que produira la bibliothèque et que servira le futur backend.

## Requirements

### Requirement: Étiquettes d'un texte
Chaque texte SHALL avoir un identifiant unique, un niveau JLPT parmi N5, N4, N3, N2 et N1, un thème, et la liste des kanji qu'il contient.

#### Scenario: Texte étiqueté
- **WHEN** la bibliothèque contient un texte N5 sur le thème des transports
- **THEN** ce texte donne son identifiant, le niveau N5, le thème, et la liste de ses kanji

#### Scenario: Identifiant en double
- **WHEN** deux textes ont le même identifiant
- **THEN** la vérification des données échoue en nommant cet identifiant

### Requirement: Trois lignes au plus
Un texte SHALL être composé de 1 à 3 lignes, et chaque ligne SHALL contenir au moins un segment.

#### Scenario: Texte de trois lignes
- **WHEN** un texte a 3 lignes
- **THEN** le texte est valide

#### Scenario: Texte trop long
- **WHEN** un texte a 4 lignes
- **THEN** la vérification des données échoue en nommant ce texte

### Requirement: Segments et lecture en contexte
Chaque ligne SHALL être découpée en segments. Un segment qui contient au moins un kanji SHALL donner sa lecture dans ce contexte, en hiragana, et la liste de ses kanji. Un segment sans kanji SHALL n'avoir ni lecture ni kanji.

#### Scenario: Mot d'un seul kanji
- **WHEN** un texte contient le mot 車 lu くるま
- **THEN** ce mot forme un segment de texte 車, de lecture くるま, qui contient le kanji 車

#### Scenario: Mot de plusieurs kanji à lecture globale
- **WHEN** un texte contient le mot 今日 lu きょう
- **THEN** ce mot forme un seul segment de lecture きょう, qui contient les kanji 今 et 日

#### Scenario: Segment en kana
- **WHEN** un texte contient la particule は
- **THEN** elle forme un segment sans lecture et sans kanji

#### Scenario: Kanji sans lecture
- **WHEN** un segment contient un kanji mais ne donne pas de lecture
- **THEN** la vérification des données échoue en nommant ce texte

### Requirement: Kanji du texte cohérents
La liste des kanji d'un texte SHALL correspondre exactement à l'ensemble des kanji présents dans ses segments. Chacun de ces kanji SHALL exister dans le catalogue des kanji.

#### Scenario: Kanji absent du catalogue
- **WHEN** un texte contient un kanji qui n'a pas de fiche dans le catalogue
- **THEN** la vérification des données échoue en nommant ce texte et ce kanji

#### Scenario: Kanji listé mais absent du texte
- **WHEN** la liste des kanji d'un texte contient un kanji qu'aucun segment ne contient
- **THEN** la vérification des données échoue en nommant ce texte et ce kanji

### Requirement: Traduction par langue
Chaque texte SHALL avoir une traduction, rangée par code de langue pour qu'ajouter une langue ne change pas le format. Au moins une langue SHALL être renseignée.

#### Scenario: Traduction en une langue
- **WHEN** un texte n'a qu'une traduction en français
- **THEN** le texte est valide

#### Scenario: Texte sans traduction
- **WHEN** un texte n'a aucune traduction
- **THEN** la vérification des données échoue en nommant ce texte

### Requirement: Textes disponibles pour le front
Le front SHALL obtenir les textes depuis la source de données du projet. Pendant la phase mockée, cette source est un fichier JSON servi en statique. Le format reçu SHALL être celui que le futur backend servira.

#### Scenario: Chargement réussi
- **WHEN** le front demande les textes
- **THEN** il reçoit la liste des textes de la bibliothèque

#### Scenario: Source indisponible
- **WHEN** le fichier des textes ne peut pas être chargé
- **THEN** le front reçoit une erreur, et non une liste vide présentée comme valide

### Requirement: Niveau d'un texte
Le niveau d'un texte SHALL être celui de son kanji le plus difficile : le texte SHALL contenir au moins un kanji de son niveau, et aucun kanji d'un niveau supérieur. Il peut contenir des kanji des niveaux inférieurs.

#### Scenario: Texte N5
- **WHEN** un texte N5 ne contient que des kanji N5
- **THEN** le texte est valide

#### Scenario: Texte N4 avec des kanji N5
- **WHEN** un texte N4 contient le kanji N4 会 et des kanji N5
- **THEN** le texte est valide

#### Scenario: Kanji trop difficile
- **WHEN** un texte N5 contient le kanji N4 会
- **THEN** la vérification des données échoue en nommant ce texte

#### Scenario: Aucun kanji du niveau du texte
- **WHEN** un texte N4 ne contient que des kanji N5
- **THEN** la vérification des données échoue en nommant ce texte
