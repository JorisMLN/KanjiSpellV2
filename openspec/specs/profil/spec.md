# profil Specification

## Purpose

Donner à la personne un lieu à elle, au Kansai : son avatar, son pseudo, et où elle en est (niveau, streak, kanji du palier). Le profil porte aussi la déconnexion, décrite par la spec `connexion`.

## Requirements

### Requirement: Identité
Le profil SHALL montrer l'avatar du compte et son pseudo, tel que le compte le reconnaît : sans espaces autour, en minuscules.

#### Scenario: Avatar choisi
- **WHEN** le compte « kenji » a choisi l'avatar du premier chat, et que la personne ouvre le profil
- **THEN** le profil montre l'image du premier chat dans un cercle, et « kenji »

#### Scenario: Pas encore d'avatar
- **WHEN** le compte n'a jamais choisi d'avatar
- **THEN** le profil montre un cercle vide à la place de l'avatar

### Requirement: Où en est la personne
Le profil SHALL montrer :
- le niveau actuel, et le niveau de départ s'il est différent ;
- la streak en cours, en « N jours d'affilée », seulement si elle n'est pas à 0 ;
- les kanji du palier en cours : combien sont acquis, à revoir et nouveaux.

#### Scenario: Niveau atteint
- **WHEN** la progression est au N4, avec N5 comme niveau de départ
- **THEN** le profil dit que le niveau est N4, commencé au N5

#### Scenario: Niveau de départ
- **WHEN** la progression est au N5, avec N5 comme niveau de départ
- **THEN** le profil dit que le niveau est N5, sans niveau de départ

#### Scenario: Streak
- **WHEN** la streak en cours vaut 5
- **THEN** le profil dit « 5 jours d'affilée »

#### Scenario: Streak à zéro
- **WHEN** la streak en cours vaut 0
- **THEN** le profil ne parle pas de streak

#### Scenario: Kanji du palier
- **WHEN** le palier N5 du catalogue compte 30 kanji, dont 2 acquis et 2 à revoir dans la progression
- **THEN** le profil dit 2 acquis, 2 à revoir et 26 nouveaux

### Requirement: Choix de l'avatar
Le profil SHALL proposer une grille des dix avatars, dans l'ordre : deux oiseaux, deux chats, deux chiens, deux poissons, deux insectes. Un clic sur un avatar SHALL le choisir et le garder dans le navigateur pour le compte connecté, sans bouton de validation. L'avatar choisi SHALL être marqué par un cerclage dans la grille. Chaque compte SHALL garder son propre avatar.

#### Scenario: Choisir un avatar
- **WHEN** la personne clique sur le premier chat dans la grille
- **THEN** l'avatar du profil devient le premier chat, cerclé dans la grille, sans autre action

#### Scenario: Avatar gardé
- **WHEN** la personne a choisi le premier chat, puis rouvre l'application avec le même compte
- **THEN** le profil montre toujours le premier chat

#### Scenario: Avatar d'un autre compte
- **WHEN** « kenji » a choisi le premier chat, se déconnecte, et « aiko » se connecte pour la première fois
- **THEN** le profil d'Aiko montre un cercle vide

#### Scenario: Avatar inconnu
- **WHEN** le navigateur garde pour le compte un avatar qui n'est pas l'un des dix
- **THEN** le profil montre un cercle vide, et aucun avatar n'est cerclé dans la grille
