# ecran-fin-lecture Specification

## Purpose

Après la lecture d'un texte, faire noter chacun de ses kanji sur 3 niveaux, montrer la traduction en récapitulatif, produire le bilan de la lecture et passer au texte suivant.

## Requirements

### Requirement: Kanji du texte et leur fiche
L'écran de fin SHALL présenter chaque kanji du texte une seule fois, même s'il apparaît dans plusieurs mots, avec sa fiche : on'yomi, kun'yomi et sens.

#### Scenario: Kanji répété
- **WHEN** l'écran de fin s'ouvre pour un texte qui contient 日 dans 毎日 et dans 今日
- **THEN** 日 apparaît une seule fois, avec sa fiche

### Requirement: Note à trois niveaux
Chaque kanji de l'écran de fin SHALL pouvoir recevoir une note parmi « je le connais », « moyen » et « je ne le connais pas ». Un kanji SHALL avoir au plus une note à la fois.

#### Scenario: Changement de note
- **WHEN** la personne note 車 « moyen », puis « je ne le connais pas »
- **THEN** 車 a pour seule note « je ne le connais pas »

### Requirement: Kanji non révélés pré-notés
Un kanji qui n'a pas été révélé pendant la lecture SHALL arriver sur l'écran de fin déjà noté « je le connais ». La personne SHALL pouvoir changer cette note.

#### Scenario: Kanji lu sans aide
- **WHEN** l'écran de fin s'ouvre et que 山 n'a pas été révélé
- **THEN** 山 est déjà noté « je le connais »

#### Scenario: Personne qui se ravise
- **WHEN** la personne note « moyen » le kanji 山, qu'elle n'avait pas révélé
- **THEN** 山 est noté « moyen »

### Requirement: Kanji révélés à noter
Un kanji révélé pendant la lecture SHALL être signalé comme révélé et arriver sans note. Toutes les notes, dont « je le connais » pour une révélation par erreur, SHALL lui être permises.

#### Scenario: Kanji révélé
- **WHEN** l'écran de fin s'ouvre et que 車 a été révélé
- **THEN** 車 est signalé comme révélé et n'a aucune note

#### Scenario: Révélation par erreur
- **WHEN** la personne note « je le connais » le kanji 車, qu'elle avait révélé par erreur
- **THEN** 車 est noté « je le connais » et reste signalé comme révélé

### Requirement: Traduction en récapitulatif
L'écran de fin SHALL afficher la traduction du texte, en récapitulatif. C'est le seul endroit où elle apparaît.

#### Scenario: Ouverture de l'écran de fin
- **WHEN** l'écran de fin du texte n5-0001 s'ouvre
- **THEN** la traduction de n5-0001 est affichée

### Requirement: Bilan de lecture
Une fois chaque kanji noté, l'écran de fin SHALL produire le bilan de la lecture : l'identifiant du texte et, pour chacun de ses kanji, sa note et s'il a été révélé. Pendant cette phase, le bilan n'est pas enregistré et la progression ne change pas.

#### Scenario: Bilan complet
- **WHEN** 車 a été révélé et noté « moyen », et que 山 n'a pas été révélé et est resté « je le connais »
- **THEN** le bilan donne 車 noté « moyen » et révélé, et 山 noté « je le connais » et non révélé

#### Scenario: Progression inchangée
- **WHEN** le bilan est produit
- **THEN** la progression de la personne est la même qu'avant la lecture

### Requirement: Texte suivant
Un bouton « Texte suivant » SHALL rester indisponible tant qu'un kanji n'a pas de note. Il SHALL ouvrir le texte suivant de la bibliothèque, dans l'ordre, et le premier après le dernier. Ce passage est provisoire, en attendant la carte.

#### Scenario: Kanji révélé pas encore noté
- **WHEN** 車 a été révélé et n'a pas encore de note
- **THEN** le bouton « Texte suivant » est indisponible

#### Scenario: Passage au texte suivant
- **WHEN** tous les kanji ont une note et que la personne clique sur « Texte suivant »
- **THEN** le texte suivant de la bibliothèque s'affiche, sans aucun mot révélé

#### Scenario: Après le dernier texte
- **WHEN** la personne clique sur « Texte suivant » à la fin du dernier texte de la bibliothèque
- **THEN** le premier texte de la bibliothèque s'affiche
