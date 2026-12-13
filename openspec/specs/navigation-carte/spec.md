# navigation-carte Specification

## Purpose

Faire de la carte du Japon la navigation du site, sans header ni menu : chaque île porte une section, on l'ouvre d'un clic, et on passe d'un lieu à l'autre en revenant par la carte.

## Requirements

### Requirement: Arrivée sur la lecture
Après la connexion, et à l'ouverture de l'application quand un compte est déjà connecté, la lecture SHALL commencer directement après la carte d'accueil, sans passer par la carte de navigation.

#### Scenario: Après la carte d'accueil
- **WHEN** la personne clique sur la carte d'accueil
- **THEN** le premier texte du paquet s'affiche, et aucune étiquette de section n'est posée sur la carte

### Requirement: Étiquettes des sections
Sur la carte de navigation, la carte SHALL porter une étiquette par section, posée sur sa région :
- « Lecture » sur Honshu, à l'emplacement de Tokyo ;
- « Profil » sur le Kansai ;
- « Kana » sur Hokkaido ;
- « Kanji-dex » sur Kyushu ;
- « À propos » sur Shikoku.

Les étiquettes SHALL apparaître une fois la caméra arrivée. Elles SHALL être absentes partout ailleurs : connexion, carte d'accueil, lecture, lieu, trajet d'un lieu à l'autre.

#### Scenario: Retour sur la carte
- **WHEN** la personne clique sur « Revenir à la carte » sous le récapitulatif de lecture
- **THEN** la carte montre tout le Japon, avec « Lecture » sur Tokyo, « Profil » sur le Kansai, « Kana » sur Hokkaido, « Kanji-dex » sur Kyushu et « À propos » sur Shikoku

#### Scenario: Pendant la lecture
- **WHEN** un texte est affiché pour la lecture
- **THEN** aucune étiquette de section n'est posée sur la carte

#### Scenario: Carte d'accueil
- **WHEN** la carte d'accueil du kanji du jour est affichée
- **THEN** aucune étiquette de section n'est posée sur la carte

#### Scenario: Connexion
- **WHEN** le champ de connexion est affiché
- **THEN** aucune étiquette de section n'est posée sur la carte

### Requirement: Ouvrir la lecture
Un clic sur l'étiquette « Lecture » SHALL zoomer sur le Kantō et afficher le texte suivant du paquet. La carte d'accueil SHALL ne pas revenir.

#### Scenario: Reprise de la lecture
- **WHEN** la personne est revenue à la carte après le 1ᵉʳ texte du paquet, puis clique sur « Lecture »
- **THEN** la caméra zoome sur le Kantō et le 2ᵉ texte du paquet s'affiche

#### Scenario: Pas de nouvelle carte d'accueil
- **WHEN** la personne a déjà fait partir la carte d'accueil, puis revient à la lecture depuis la carte
- **THEN** le texte s'affiche directement, sans carte d'accueil

### Requirement: Ouvrir Kana et Kanji-dex
Un clic sur l'étiquette « Kana » SHALL zoomer sur Hokkaido et ouvrir la section Kana sur une feuille de papier. Un clic sur l'étiquette « Kanji-dex » SHALL zoomer sur Kyushu et ouvrir le kanji-dex sur une feuille de papier.

#### Scenario: Ouvrir les kana
- **WHEN** la personne clique sur « Kana »
- **THEN** la caméra zoome sur Hokkaido, et une feuille affiche « Kana » avec les tableaux des kana

#### Scenario: Ouvrir le kanji-dex
- **WHEN** la personne clique sur « Kanji-dex »
- **THEN** la caméra zoome sur Kyushu, et une feuille affiche « Kanji-dex » avec la collection des kanji rencontrés

### Requirement: Revenir à la carte depuis un lieu
Depuis les lieux Kana, Kanji-dex, Profil et À propos, la personne SHALL pouvoir revenir à la carte de navigation de trois façons : le bouton « Revenir à la carte » de la feuille, un clic sur la carte floutée autour de la feuille, ou la touche Échap. Un clic sur la feuille elle-même SHALL ne pas quitter le lieu.

#### Scenario: Bouton de la feuille
- **WHEN** la personne est sur le lieu Kana et clique sur « Revenir à la carte »
- **THEN** la carte montre tout le Japon, avec les étiquettes des sections

#### Scenario: Clic autour de la feuille
- **WHEN** la personne est sur le lieu Kanji-dex et clique sur la carte floutée, hors de la feuille
- **THEN** la carte montre tout le Japon, avec les étiquettes des sections

#### Scenario: Touche Échap
- **WHEN** la personne est sur le lieu Kana et appuie sur Échap
- **THEN** la carte montre tout le Japon, avec les étiquettes des sections

#### Scenario: Clic sur la feuille
- **WHEN** la personne est sur le lieu Kana et clique sur la feuille, hors de ses boutons
- **THEN** la feuille Kana reste affichée

#### Scenario: Depuis le profil
- **WHEN** la personne est sur le lieu Profil et appuie sur Échap
- **THEN** la carte montre tout le Japon, avec les étiquettes des sections

### Requirement: Raccourcis entre lieux
Les raccourcis SHALL ne mener qu'aux trois lieux principaux : Lecture, Kana et Kanji-dex. À côté de « Revenir à la carte » :
- la feuille Kana SHALL proposer « Lecture » et « Kanji-dex » ;
- la feuille Kanji-dex SHALL proposer « Lecture » et « Kana » ;
- les feuilles Profil et À propos SHALL proposer « Lecture », « Kana » et « Kanji-dex ».

Les raccourcis SHALL ne jamais mener au profil ni à l'à-propos. Un lien SHALL mener au lieu choisi en passant par la carte entière.

#### Scenario: Des kana au kanji-dex
- **WHEN** la personne est sur le lieu Kana et clique sur « Kanji-dex »
- **THEN** la feuille Kana disparaît, la caméra dézoome jusqu'à la carte entière, sans étiquette, puis zoome sur Kyushu, et la feuille Kanji-dex s'affiche

#### Scenario: Du kanji-dex à la lecture
- **WHEN** la personne est sur le lieu Kanji-dex et clique sur « Lecture »
- **THEN** la caméra passe par la carte entière, puis zoome sur le Kantō, et le texte suivant du paquet s'affiche

#### Scenario: Du profil aux kana
- **WHEN** la personne est sur le lieu Profil et clique sur « Kana »
- **THEN** la caméra passe par la carte entière, puis zoome sur Hokkaido, et la feuille Kana s'affiche

#### Scenario: Pas de raccourci vers le profil
- **WHEN** la feuille Kana est affichée
- **THEN** elle ne propose ni « Profil » ni « À propos »

### Requirement: Ouvrir le profil et l'à-propos
Un clic sur l'étiquette « Profil » SHALL zoomer sur le Kansai et ouvrir le profil sur une feuille de papier. Un clic sur l'étiquette « À propos » SHALL zoomer sur Shikoku et ouvrir l'à-propos sur une feuille de papier.

#### Scenario: Ouvrir le profil
- **WHEN** la personne clique sur « Profil »
- **THEN** la caméra zoome sur le Kansai, et une feuille affiche « Profil » avec l'avatar et le pseudo

#### Scenario: Ouvrir l'à-propos
- **WHEN** la personne clique sur « À propos »
- **THEN** la caméra zoome sur Shikoku, et une feuille affiche « À propos » avec ses cartes
