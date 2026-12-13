# progression-apprenant Specification

## Purpose

Décrire où en est une personne dans son apprentissage (niveau, statut des kanji du palier en cours, dernière note des kanji à revoir, streak), et permettre au front de la lire et de l'écrire, dans le format que servira le futur backend.

## Requirements

### Requirement: Niveau de la personne
La progression SHALL indiquer le niveau actuel de la personne et son niveau de départ, chacun parmi N5, N4, N3, N2 et N1.

#### Scenario: Personne partie du N5
- **WHEN** une personne a commencé au N5 et y est encore
- **THEN** sa progression indique N5 comme niveau actuel et comme niveau de départ

#### Scenario: Niveau inconnu
- **WHEN** la progression indique un niveau qui n'est pas N5, N4, N3, N2 ou N1
- **THEN** la vérification des données échoue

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

### Requirement: Kanji à revoir
La liste des kanji à revoir SHALL être exactement l'ensemble des kanji dont le statut est « à revoir », chacun avec sa dernière note. Le front SHALL pouvoir obtenir cette liste.

#### Scenario: Liste des kanji à revoir
- **WHEN** la progression contient 日 « à revoir » avec « je ne le connais pas », 車 « à revoir » avec « moyen » et 人 « acquis »
- **THEN** la liste des kanji à revoir contient 日 avec « je ne le connais pas » et 車 avec « moyen », et seulement eux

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
Le front SHALL lire la progression du compte connecté dans le stockage du navigateur, où l'inscription l'a créée, et y écrire chaque progression mise à jour. Sans progression lisible pour ce compte, le front SHALL recevoir une erreur, jamais une autre progression. Le format SHALL être celui que le futur backend servira ; pendant la phase mockée, un fichier JSON en donne un exemple vérifié par les tests, que le front ne lit pas.

#### Scenario: Chargement réussi
- **WHEN** le front demande la progression d'un compte inscrit
- **THEN** il reçoit le niveau, le niveau de départ, le statut de chaque kanji du palier avec sa dernière note s'il est à revoir, et la streak

#### Scenario: Première visite
- **WHEN** la personne termine l'inscription d'un nouveau compte
- **THEN** la progression créée par l'inscription est écrite dans le navigateur pour ce compte, et c'est elle que le front lit ensuite

#### Scenario: Visite suivante
- **WHEN** le navigateur garde une progression pour le compte connecté et que le front demande la progression
- **THEN** il reçoit celle du navigateur

#### Scenario: Progression écrite
- **WHEN** un bilan de lecture met à jour la progression
- **THEN** le navigateur garde la progression mise à jour pour le compte connecté, et la visite suivante de ce compte la retrouve

#### Scenario: Source indisponible
- **WHEN** le navigateur ne garde aucune progression pour le compte connecté et que le front demande la progression
- **THEN** le front reçoit une erreur, et non une progression vide présentée comme valide

#### Scenario: Progression du navigateur illisible
- **WHEN** la progression gardée dans le navigateur pour le compte connecté est illisible ou ne respecte pas le format
- **THEN** le front reçoit une erreur et signale le problème dans la console, et la page de lecture affiche « La progression n'a pas pu être chargée. »

#### Scenario: Progression sans compte
- **WHEN** le navigateur garde une progression sous l'ancienne clé, sans compte
- **THEN** le front ne la lit pas
