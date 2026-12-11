# apprentissage-par-palier Specification

## Purpose

Faire avancer la progression d'une personne à partir de ses bilans de lecture, palier par palier : acquisition immédiate, kanji à revoir, verrouillage des paliers passés et passage au palier suivant.

## Requirements

### Requirement: État d'un kanji
L'état d'un kanji pour une personne SHALL se déduire de son niveau JLPT, du niveau de la personne et de sa progression. Un kanji d'un niveau inférieur à celui de la personne est acquis. Un kanji de son niveau est acquis ou à revoir selon sa progression, et nouveau s'il n'y figure pas. Un kanji d'un niveau supérieur est nouveau.

#### Scenario: Kanji d'un palier passé
- **WHEN** une personne N4 n'a pas le kanji N5 人 dans sa progression
- **THEN** 人 est acquis pour elle

#### Scenario: Kanji jamais rencontré
- **WHEN** une personne N5 n'a pas le kanji N5 川 dans sa progression
- **THEN** 川 est nouveau pour elle

#### Scenario: Kanji à revoir
- **WHEN** la progression d'une personne N5 donne le kanji N5 日 « à revoir »
- **THEN** 日 est à revoir pour elle

### Requirement: Acquisition immédiate
Quand le bilan d'une lecture est enregistré, un kanji du palier en cours noté « je le connais » SHALL devenir acquis, qu'il ait été révélé ou non, et quel que soit son état précédent. Il n'y a pas de compteur de présentations.

#### Scenario: Kanji lu sans aide
- **WHEN** le kanji nouveau 車 est lu sans être révélé et reste noté « je le connais »
- **THEN** 車 devient acquis

#### Scenario: Révélation par erreur
- **WHEN** le kanji 車 est révélé, puis noté « je le connais »
- **THEN** 車 devient acquis

#### Scenario: Kanji à revoir retrouvé
- **WHEN** le kanji 日, à revoir, est lu sans être révélé et reste noté « je le connais »
- **THEN** 日 devient acquis

### Requirement: Kanji à revoir et dernière note
Quand le bilan d'une lecture est enregistré, un kanji du palier en cours noté « moyen » ou « je ne le connais pas » SHALL devenir « à revoir », qu'il ait été révélé ou non, et garder cette note comme dernière note. Un kanji acquis du palier en cours SHALL repasser « à revoir » de la même façon.

#### Scenario: Kanji noté « moyen »
- **WHEN** le kanji nouveau 車 est révélé, puis noté « moyen »
- **THEN** 車 devient « à revoir », avec « moyen » comme dernière note

#### Scenario: Note qui change
- **WHEN** le kanji 日, à revoir avec « moyen » comme dernière note, est noté « je ne le connais pas »
- **THEN** 日 reste « à revoir », avec « je ne le connais pas » comme dernière note

#### Scenario: Kanji acquis oublié
- **WHEN** le kanji acquis 山, du palier en cours, est révélé, puis noté « moyen »
- **THEN** 山 repasse « à revoir », avec « moyen » comme dernière note

### Requirement: Paliers passés verrouillés
Le bilan d'une lecture SHALL ne rien enregistrer pour un kanji d'un niveau inférieur à celui de la personne, qu'il ait été révélé ou non. Ce kanji SHALL rester acquis.

#### Scenario: Kanji N5 révélé par une personne N4
- **WHEN** une personne N4 révèle le kanji N5 人 pendant une lecture, et que le bilan est enregistré
- **THEN** sa progression ne contient toujours pas 人, et 人 reste acquis pour elle

### Requirement: Passage au palier suivant
Quand l'enregistrement d'un bilan rend acquis tous les kanji du catalogue du niveau de la personne, son niveau SHALL passer au niveau suivant, dans l'ordre N5, N4, N3, N2, N1. Les kanji du palier quitté SHALL être retirés de sa progression.

#### Scenario: Dernier kanji du palier acquis
- **WHEN** une personne N5 a tous les kanji N5 du catalogue acquis sauf 多, à revoir, et qu'un bilan rend 多 acquis
- **THEN** son niveau passe à N4 et sa progression ne contient plus aucun kanji N5

#### Scenario: Kanji jamais rencontré
- **WHEN** une personne N5 n'a jamais rencontré un kanji N5 du catalogue
- **THEN** son niveau reste N5

#### Scenario: Kanji encore à revoir
- **WHEN** un bilan est enregistré et qu'un kanji N5 reste « à revoir » pour une personne N5
- **THEN** son niveau reste N5

### Requirement: Niveau qui ne descend jamais
Le niveau d'une personne SHALL ne jamais descendre. Une fois au N1, il SHALL rester N1, même quand tous les kanji N1 sont acquis, et ses kanji N1 SHALL rester dans sa progression.

#### Scenario: Kanji d'un palier passé oublié
- **WHEN** une personne N4 révèle le kanji N5 人 pendant une lecture
- **THEN** son niveau reste N4

#### Scenario: Tous les kanji N1 acquis
- **WHEN** un bilan rend acquis le dernier kanji N1 d'une personne N1
- **THEN** son niveau reste N1 et ses kanji N1 restent acquis dans sa progression
