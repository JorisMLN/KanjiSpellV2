# Spec Delta

## ADDED Requirements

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
