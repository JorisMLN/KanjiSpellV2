# catalogue-kanji Specification

## Purpose

Décrire chaque kanji que l'application peut présenter (caractère, lectures, sens, niveau JLPT) et le mettre à disposition du front, dans un format que le futur backend servira à l'identique.

## Requirements

### Requirement: Fiche d'un kanji
Chaque kanji du catalogue SHALL être décrit par son caractère, la liste de ses on'yomi, la liste de ses kun'yomi, ses sens et son niveau JLPT, parmi N5, N4, N3, N2 et N1. Le caractère SHALL servir d'identifiant.

#### Scenario: Fiche complète
- **WHEN** le catalogue contient le kanji 車
- **THEN** sa fiche donne le caractère 車, l'on'yomi シャ, le kun'yomi くるま, au moins un sens, et le niveau N5

#### Scenario: Niveau inconnu
- **WHEN** une fiche indique un niveau qui n'est pas N5, N4, N3, N2 ou N1
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Écriture des lectures
Les on'yomi SHALL être écrits en katakana et les kun'yomi en hiragana. Quand un kun'yomi a des okurigana, ils SHALL être séparés du radical par un point.

#### Scenario: Kun'yomi avec okurigana
- **WHEN** le catalogue contient le kanji 食
- **THEN** son kun'yomi « たべる » est écrit た.べる

#### Scenario: On'yomi en hiragana
- **WHEN** une fiche donne un on'yomi écrit en hiragana
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Au moins une lecture et un sens
Chaque kanji SHALL avoir au moins une lecture, on'yomi ou kun'yomi, et au moins un sens. L'une des deux listes de lectures peut être vide.

#### Scenario: Kanji sans kun'yomi
- **WHEN** une fiche a des on'yomi et une liste de kun'yomi vide
- **THEN** la fiche est valide

#### Scenario: Kanji sans lecture
- **WHEN** une fiche n'a ni on'yomi ni kun'yomi
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Sens par langue
Les sens d'un kanji SHALL être rangés par code de langue, pour qu'ajouter une langue ne change pas le format. Au moins une langue SHALL être renseignée.

#### Scenario: Une seule langue
- **WHEN** une fiche ne donne ses sens qu'en français
- **THEN** la fiche est valide

#### Scenario: Aucune langue
- **WHEN** une fiche ne donne aucun sens
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Kanji unique
Un même caractère SHALL apparaître une seule fois dans le catalogue.

#### Scenario: Doublon
- **WHEN** le catalogue contient deux fiches pour le caractère 日
- **THEN** la vérification des données échoue en nommant 日

### Requirement: Catalogue disponible pour le front
Le front SHALL obtenir le catalogue complet depuis la source de données du projet. Pendant la phase mockée, cette source est un fichier JSON servi en statique. Le format reçu SHALL être celui que le futur backend servira.

#### Scenario: Chargement réussi
- **WHEN** le front demande le catalogue
- **THEN** il reçoit la liste de toutes les fiches de kanji

#### Scenario: Source indisponible
- **WHEN** le fichier du catalogue ne peut pas être chargé
- **THEN** le front reçoit une erreur, et non un catalogue vide présenté comme valide
