# Spec Delta

## ADDED Requirements

### Requirement: Statut des kanji du palier
Pour chaque kanji du palier en cours déjà rencontré, la progression SHALL donner un statut, « acquis » ou « à revoir ». Un kanji jamais rencontré SHALL être absent de la progression.

#### Scenario: Kanji jamais rencontré
- **WHEN** le kanji 川 n'a jamais été rencontré par la personne
- **THEN** sa progression ne contient pas 川

#### Scenario: Kanji acquis
- **WHEN** le kanji 車 a été lu sans révélation et laissé « je le connais »
- **THEN** sa progression donne pour 車 le statut « acquis »

#### Scenario: Statut inconnu
- **WHEN** la progression donne à un kanji un statut qui n'est ni « acquis » ni « à revoir », par exemple l'ancien « en cours »
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Dernière note d'un kanji à revoir
Un kanji « à revoir » SHALL avoir une dernière note, « moyen » ou « je ne le connais pas ». Un kanji « acquis » SHALL ne pas avoir de note.

#### Scenario: Kanji à revoir
- **WHEN** le kanji 日 a été noté « je ne le connais pas » en fin de lecture
- **THEN** sa progression donne pour 日 le statut « à revoir », avec « je ne le connais pas » comme dernière note

#### Scenario: Dernière note manquante
- **WHEN** la progression donne un kanji « à revoir » sans dernière note
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Seulement le palier en cours
Chaque kanji de la progression SHALL être du niveau actuel de la personne. Les kanji des niveaux inférieurs, acquis définitivement, n'y figurent pas.

#### Scenario: Kanji d'un autre niveau
- **WHEN** la progression d'une personne N4 contient un kanji N5
- **THEN** la vérification des données échoue en nommant ce kanji

### Requirement: Niveau jamais inférieur au départ
Le niveau actuel SHALL être le niveau de départ ou un niveau plus difficile, puisque le niveau ne descend jamais.

#### Scenario: Niveau sous le départ
- **WHEN** la progression indique N5 comme niveau actuel et N4 comme niveau de départ
- **THEN** la vérification des données échoue

## MODIFIED Requirements

### Requirement: Kanji à revoir
La liste des kanji à revoir SHALL être exactement l'ensemble des kanji dont le statut est « à revoir », chacun avec sa dernière note. Le front SHALL pouvoir obtenir cette liste.

#### Scenario: Liste des kanji à revoir
- **WHEN** la progression contient 日 « à revoir » avec « je ne le connais pas », 車 « à revoir » avec « moyen » et 人 « acquis »
- **THEN** la liste des kanji à revoir contient 日 avec « je ne le connais pas » et 車 avec « moyen », et seulement eux

### Requirement: Progression disponible pour le front
Le front SHALL lire la progression de la personne dans le stockage du navigateur. Quand le navigateur n'en garde pas, il SHALL la lire depuis la source de données du projet : pendant la phase mockée, un fichier JSON servi en statique. Chaque progression mise à jour SHALL être écrite dans le navigateur. Le format SHALL être celui que le futur backend servira.

#### Scenario: Chargement réussi
- **WHEN** le front demande la progression
- **THEN** il reçoit le niveau, le niveau de départ, le statut de chaque kanji du palier avec sa dernière note s'il est à revoir, et la streak

#### Scenario: Première visite
- **WHEN** le navigateur ne garde aucune progression et que le front demande la progression
- **THEN** il reçoit celle de la source de données

#### Scenario: Visite suivante
- **WHEN** le navigateur garde une progression et que le front demande la progression
- **THEN** il reçoit celle du navigateur, et non celle de la source de données

#### Scenario: Progression écrite
- **WHEN** un bilan de lecture met à jour la progression
- **THEN** le navigateur garde la progression mise à jour, et la visite suivante la retrouve

#### Scenario: Source indisponible
- **WHEN** le navigateur ne garde aucune progression et que le fichier de progression ne peut pas être chargé
- **THEN** le front reçoit une erreur, et non une progression vide présentée comme valide

#### Scenario: Progression du navigateur illisible
- **WHEN** la progression gardée dans le navigateur est illisible ou ne respecte pas le format
- **THEN** le front l'ignore, repart de la progression de la source de données, et signale le problème dans la console

## REMOVED Requirements

### Requirement: Statut et compteur de chaque kanji
**Reason**: Un kanji est acquis dès qu'il est lu sans révélation ou noté « je le connais » : le statut « en cours » et le compteur de présentations disparaissent (concept.md, « Acquisition »).
**Migration**: Remplacé par « Statut des kanji du palier » et « Dernière note d'un kanji à revoir ». Un kanji « en cours » des anciennes données devient « acquis ».

### Requirement: Compteur cohérent avec le statut
**Reason**: Il n'y a plus de compteur de présentations.
**Migration**: Aucune : la progression ne contient plus de compteur.
