# paquet-textes Specification

## Purpose

Choisir les textes que la personne lit, par paquets de 3 tirés au hasard parmi les textes de son palier, pour faire revenir les kanji à revoir et apporter des kanji nouveaux, sans historique des textes lus.

## Requirements

### Requirement: Paquet de trois textes
Un paquet SHALL contenir 3 textes distincts, affichés l'un après l'autre, dans l'ordre du paquet. Quand le palier de la personne compte moins de 3 textes, le paquet SHALL les contenir tous.

#### Scenario: Paquet tiré
- **WHEN** un paquet est tiré pour une personne dont le palier compte au moins 3 textes
- **THEN** le paquet contient 3 textes, tous différents

#### Scenario: Palier de deux textes
- **WHEN** un paquet est tiré pour une personne dont le palier ne compte que 2 textes
- **THEN** le paquet contient ces 2 textes

### Requirement: Textes du palier
Un paquet SHALL ne contenir que des textes du niveau de la personne.

#### Scenario: Personne N5
- **WHEN** la bibliothèque contient des textes N5 et N4, et qu'un paquet est tiré pour une personne N5
- **THEN** le paquet ne contient que des textes N5

### Requirement: Textes qui conviennent
Un texte SHALL convenir s'il contient au moins un kanji à revoir, quand la personne en a, et au moins un kanji nouveau, quand il en reste dans son palier. Le paquet SHALL être tiré parmi les textes qui conviennent.

#### Scenario: Texte avec du nouveau et de la révision
- **WHEN** la personne a 日 à revoir, et qu'un texte contient 日 et le kanji nouveau 車
- **THEN** ce texte convient

#### Scenario: Texte sans kanji nouveau
- **WHEN** il reste des kanji nouveaux dans le palier, et qu'un texte ne contient que des kanji acquis ou à revoir
- **THEN** ce texte ne convient pas

#### Scenario: Personne sans kanji à revoir
- **WHEN** la personne n'a aucun kanji à revoir, et qu'un texte contient un kanji nouveau
- **THEN** ce texte convient

### Requirement: Fin de palier
Quand il ne reste plus de kanji nouveau dans le palier, un texte SHALL convenir dès qu'il contient au moins un kanji à revoir.

#### Scenario: Plus de kanji nouveau
- **WHEN** tous les kanji du palier sont acquis ou à revoir, et qu'un texte contient un kanji à revoir et aucun kanji nouveau
- **THEN** ce texte convient

### Requirement: Paquet complété
Quand moins de 3 textes conviennent, le paquet SHALL être complété par d'autres textes du palier, tirés au hasard, pour que la lecture continue.

#### Scenario: Un seul texte convient
- **WHEN** un seul texte du palier convient, et que le palier compte au moins 3 textes
- **THEN** le paquet contient ce texte et 2 autres textes du palier

### Requirement: Tirage pondéré
Parmi les textes qui conviennent, le tirage SHALL être aléatoire et pondéré par les kanji à revoir : un kanji dont la dernière note est « je ne le connais pas » SHALL avoir plus de chances de revenir qu'un kanji dont la dernière note est « moyen ».

#### Scenario: Deux textes comparables
- **WHEN** deux textes conviennent et ne diffèrent que par leur kanji à revoir, 日 noté « je ne le connais pas » dans l'un et 車 noté « moyen » dans l'autre, et que l'on tire un grand nombre de paquets d'un seul texte
- **THEN** le texte qui contient 日 sort plus souvent que celui qui contient 車

### Requirement: Pas d'historique des textes lus
Le tirage SHALL ne pas dépendre des textes déjà lus. Un texte déjà lu SHALL pouvoir revenir dans un paquet suivant.

#### Scenario: Texte déjà lu
- **WHEN** la personne a lu le texte n5-0001 dans le paquet précédent, et qu'il convient toujours
- **THEN** n5-0001 peut être tiré dans le nouveau paquet

### Requirement: Paquet suivant
Après l'écran de fin du dernier texte d'un paquet, un nouveau paquet SHALL être tiré à partir de la progression à jour, et son premier texte SHALL s'afficher tout de suite, sans bilan de session.

#### Scenario: Fin du paquet
- **WHEN** la personne clique sur « Texte suivant » à la fin du 3ᵉ texte d'un paquet
- **THEN** le premier texte d'un nouveau paquet s'affiche, tiré avec la progression qui tient compte de ce 3ᵉ texte

### Requirement: Palier sans texte
Quand la bibliothèque ne contient aucun texte du niveau de la personne, la page de lecture SHALL l'annoncer au lieu d'afficher un texte. Sous l'annonce, un bouton « Revenir à la carte » SHALL mener à la carte de navigation, avec les étiquettes des sections.

#### Scenario: Personne passée au N4 sans texte N4
- **WHEN** une personne passe au N4 et que la bibliothèque ne contient aucun texte N4
- **THEN** la page de lecture affiche « La bibliothèque n'a pas encore de texte pour ton niveau. »

#### Scenario: Revenir à la carte sans texte
- **WHEN** la page de lecture annonce qu'il n'y a pas encore de texte pour le niveau, et que la personne clique sur « Revenir à la carte »
- **THEN** la carte montre tout le Japon, avec « Lecture », « Kana » et « Kanji-dex »
