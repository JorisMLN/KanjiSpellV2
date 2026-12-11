# progression-apprenant Specification

## Purpose

Décrire où en est une personne dans son apprentissage (niveau, statut et compteur de chaque kanji, kanji à revoir, streak) et permettre au front de le lire, dans le format que servira le futur backend.

## Requirements

### Requirement: Niveau de la personne
La progression SHALL indiquer le niveau actuel de la personne et son niveau de départ, chacun parmi N5, N4, N3, N2 et N1.

#### Scenario: Personne partie du N5
- **WHEN** une personne a commencé au N5 et y est encore
- **THEN** sa progression indique N5 comme niveau actuel et comme niveau de départ

#### Scenario: Niveau inconnu
- **WHEN** la progression indique un niveau qui n'est pas N5, N4, N3, N2 ou N1
- **THEN** la vérification des données échoue

### Requirement: Statut et compteur de chaque kanji
Pour chaque kanji déjà présenté, la progression SHALL donner un statut, « en cours », « à revoir » ou « acquis », et un compteur de présentations sans révélation. Un kanji jamais présenté SHALL être absent de la progression.

#### Scenario: Kanji jamais présenté
- **WHEN** le kanji 川 n'a jamais été présenté à la personne
- **THEN** sa progression ne contient pas 川

#### Scenario: Kanji en cours
- **WHEN** le kanji 車 a été lu une fois sans révélation et laissé « je le connais »
- **THEN** sa progression donne pour 車 le statut « en cours » et un compteur de 1

### Requirement: Compteur cohérent avec le statut
Le compteur SHALL valoir 0 pour un kanji « à revoir », entre 0 et 2 pour un kanji « en cours », et 3 pour un kanji « acquis ».

#### Scenario: Kanji acquis
- **WHEN** un kanji a le statut « acquis »
- **THEN** son compteur vaut 3

#### Scenario: Compteur incohérent
- **WHEN** un kanji « à revoir » a un compteur de 2
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Kanji à revoir
La table des kanji à revoir SHALL être exactement l'ensemble des kanji dont le statut est « à revoir ». Le front SHALL pouvoir obtenir cette liste.

#### Scenario: Liste des kanji à revoir
- **WHEN** la progression contient 日 « à revoir », 車 « en cours » et 人 « acquis »
- **THEN** la liste des kanji à revoir contient 日, et seulement 日

### Requirement: Kanji connus du catalogue
Chaque kanji présent dans la progression SHALL exister dans le catalogue des kanji.

#### Scenario: Kanji inconnu
- **WHEN** la progression contient un kanji qui n'a pas de fiche dans le catalogue
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Streak
La progression SHALL indiquer le nombre de jours de lecture consécutifs et la date du dernier jour de lecture.

#### Scenario: Streak en cours
- **WHEN** la personne a lu chaque jour du 7 au 10 décembre 2026
- **THEN** sa progression indique une streak de 4 jours et le 10 décembre 2026 comme dernier jour de lecture

### Requirement: Progression disponible pour le front
Le front SHALL lire la progression de la personne depuis la source de données du projet. Pendant la phase mockée, cette source est un fichier JSON servi en statique, en lecture seule. Le format reçu SHALL être celui que le futur backend servira.

#### Scenario: Chargement réussi
- **WHEN** le front demande la progression
- **THEN** il reçoit le niveau, le statut et le compteur de chaque kanji présenté, et la streak

#### Scenario: Source indisponible
- **WHEN** le fichier de progression ne peut pas être chargé
- **THEN** le front reçoit une erreur, et non une progression vide présentée comme valide
