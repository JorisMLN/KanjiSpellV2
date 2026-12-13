# journee-et-streak Specification

## Purpose

Encourager une lecture chaque jour, sans pénalité : un texte lu valide la journée, et la streak compte les jours validés d'affilée, comme un simple témoin de l'assiduité.

## Requirements

### Requirement: Journée validée par un texte lu
Le premier bilan de lecture enregistré dans une journée SHALL valider cette journée. La journée SHALL être celle de l'heure locale de la personne. Les bilans suivants du même jour SHALL ne rien changer à la streak.

#### Scenario: Premier texte du jour
- **WHEN** la personne n'a encore lu aucun texte le 13 décembre 2026, puis termine un texte et quitte son écran de fin
- **THEN** sa progression indique le 13 décembre 2026 comme dernier jour de lecture

#### Scenario: Deuxième texte du jour
- **WHEN** la personne a déjà validé le 13 décembre 2026, puis termine un autre texte le même jour
- **THEN** sa streak et son dernier jour de lecture sont inchangés

### Requirement: Calcul de la streak
Valider une journée SHALL mettre à jour la streak :
- si la journée validée précédente est la veille, la streak SHALL augmenter de 1 ;
- sinon, après un jour sans texte ou pour un premier texte, la streak SHALL valoir 1.

#### Scenario: Jour suivant
- **WHEN** la streak vaut 4 avec le 12 décembre 2026 comme dernier jour, et que la personne valide le 13 décembre
- **THEN** la streak vaut 5, avec le 13 décembre comme dernier jour

#### Scenario: Après une absence
- **WHEN** la streak vaut 4 avec le 10 décembre 2026 comme dernier jour, et que la personne valide le 13 décembre
- **THEN** la streak vaut 1, avec le 13 décembre comme dernier jour

#### Scenario: Premier texte d'un compte
- **WHEN** la progression n'a encore aucun dernier jour de lecture, et que la personne valide une journée
- **THEN** la streak vaut 1

### Requirement: Streak en cours
La streak affichée SHALL être celle de la progression quand le dernier jour validé est aujourd'hui ou la veille. Plus ancien, la streak est perdue, et elle SHALL valoir 0, sans autre message. Ne pas avoir encore lu aujourd'hui SHALL ne pas la faire perdre.

#### Scenario: Pas encore lu aujourd'hui
- **WHEN** la streak vaut 4 avec le 12 décembre 2026 comme dernier jour, et que la personne ouvre l'application le 13 décembre
- **THEN** la streak affichée vaut 4

#### Scenario: Streak perdue
- **WHEN** la streak vaut 4 avec le 10 décembre 2026 comme dernier jour, et que la personne ouvre l'application le 13 décembre
- **THEN** la streak affichée vaut 0

### Requirement: Compteur sur la carte de navigation
Quand la carte de navigation montre les étiquettes des sections, un compteur SHALL afficher la streak en cours dans le coin bas gauche : « 1 jour d'affilée », puis « N jours d'affilée ». Le compteur SHALL être masqué quand la streak en cours vaut 0, et partout ailleurs : connexion, inscription, carte d'accueil, lecture, lieu, trajet.

#### Scenario: Streak de cinq jours
- **WHEN** la streak en cours vaut 5 et que la personne revient sur la carte de navigation
- **THEN** le coin bas gauche affiche « 5 jours d'affilée »

#### Scenario: Un seul jour
- **WHEN** la streak en cours vaut 1 et que la carte de navigation est affichée
- **THEN** le coin bas gauche affiche « 1 jour d'affilée »

#### Scenario: Streak à zéro
- **WHEN** la streak en cours vaut 0 et que la carte de navigation est affichée
- **THEN** aucun compteur n'est affiché

#### Scenario: Pendant la lecture
- **WHEN** un texte est affiché pour la lecture
- **THEN** aucun compteur n'est affiché

### Requirement: Journée validée sur l'écran de fin
Quand le texte terminé est le premier de la journée, l'écran de fin SHALL annoncer, sous son titre, « Journée validée · N jours d'affilée », avec la streak que son bilan donnera. Les écrans de fin des textes suivants du même jour SHALL ne pas l'annoncer.

#### Scenario: Premier texte du jour
- **WHEN** la streak vaut 4 avec la veille comme dernier jour, et que la personne termine son premier texte du jour
- **THEN** l'écran de fin annonce « Journée validée · 5 jours d'affilée »

#### Scenario: Texte suivant du même jour
- **WHEN** la personne a déjà validé la journée, puis termine un autre texte
- **THEN** l'écran de fin n'annonce pas de journée validée
