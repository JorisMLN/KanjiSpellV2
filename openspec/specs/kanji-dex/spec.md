# kanji-dex Specification

## Purpose

Donner à la personne sa collection de kanji, à la manière d'un Pokédex : les kanji qu'elle a rencontrés, rangés et colorés selon ce qu'il lui reste à revoir, avec leur fiche à un clic, sans jugement ni calcul.

## Requirements

### Requirement: Kanji rencontrés
Le kanji-dex SHALL montrer, dans une seule grille, les kanji que la personne a rencontrés :
- les kanji de la progression, acquis ou à revoir ;
- tous les kanji du catalogue des paliers passés, acquis définitivement.

Un kanji du palier en cours jamais rencontré, ou un kanji d'un palier plus difficile, SHALL ne pas être affiché.

#### Scenario: Kanji jamais rencontré
- **WHEN** la personne est au N5 et sa progression ne contient pas 水
- **THEN** le kanji-dex n'affiche pas 水

#### Scenario: Kanji d'un palier passé
- **WHEN** la personne est au N4 et le catalogue contient 水, du N5
- **THEN** le kanji-dex affiche 水 parmi les kanji acquis

### Requirement: Rangement par statut
Les kanji SHALL être rangés en trois groupes, dans cet ordre :
1. les kanji à revoir dont la dernière note est « je ne le connais pas » ;
2. les kanji à revoir dont la dernière note est « moyen » ;
3. les kanji acquis.

Dans chaque groupe, les kanji SHALL suivre l'ordre du catalogue.

#### Scenario: Progression de départ
- **WHEN** la progression donne 日 à revoir avec « je ne le connais pas », 車 à revoir avec « moyen », 人 et 今 acquis, et que le catalogue range 今 avant 人
- **THEN** la grille montre 日, 車, 今, puis 人

### Requirement: Couleur par statut
Chaque kanji de la grille SHALL avoir la couleur de son groupe : bordeaux pour « je ne le connais pas », orange pour « moyen », vert pour « acquis ». Une légende SHALL nommer les trois groupes avec leur couleur. Le statut de chaque kanji SHALL aussi être donné en texte aux technologies d'assistance, pour ne pas reposer sur la couleur seule.

#### Scenario: Couleurs
- **WHEN** la grille montre 日 à revoir avec « je ne le connais pas », 車 à revoir avec « moyen » et 人 acquis
- **THEN** 日 est en bordeaux, 車 en orange et 人 en vert

#### Scenario: Légende
- **WHEN** le kanji-dex est ouvert
- **THEN** une légende montre « Je ne le connais pas », « Moyen » et « Acquis », chacun avec sa couleur

### Requirement: Fiche au clic
Un clic sur un kanji de la grille SHALL afficher sa fiche à côté de la grille : le caractère, les on'yomi, les kun'yomi et les sens. Le kanji choisi SHALL être mis en évidence dans la grille. Tant qu'aucun kanji n'est choisi, une invitation SHALL tenir la place de la fiche.

#### Scenario: Avant le choix
- **WHEN** la personne ouvre le kanji-dex
- **THEN** la place de la fiche dit « Choisis un kanji pour voir sa fiche. »

#### Scenario: Choix d'un kanji
- **WHEN** la personne clique sur 車 dans la grille
- **THEN** la fiche de 車 s'affiche, avec シャ, くるま et « voiture, véhicule », et 車 est mis en évidence dans la grille

#### Scenario: Autre kanji
- **WHEN** la fiche de 車 est affichée et que la personne clique sur 日
- **THEN** la fiche de 日 remplace celle de 車, et seul 日 est mis en évidence

### Requirement: Aucun kanji rencontré
Quand la personne n'a rencontré aucun kanji, le kanji-dex SHALL l'indiquer par un message, sans grille ni légende.

#### Scenario: Collection vide
- **WHEN** la personne est au N5 et sa progression ne contient aucun kanji
- **THEN** le kanji-dex dit « Tu n'as encore rencontré aucun kanji. »

### Requirement: Données indisponibles
Si le catalogue des kanji ou la progression n'a pas pu être chargé, le kanji-dex SHALL afficher le message d'erreur, sans grille.

#### Scenario: Catalogue indisponible
- **WHEN** le catalogue des kanji n'a pas pu être chargé et que la personne ouvre le kanji-dex
- **THEN** le kanji-dex affiche « Le catalogue des kanji n'a pas pu être chargé. »

### Requirement: Suivre la progression
Le kanji-dex SHALL montrer la progression telle que la dernière lecture l'a laissée.

#### Scenario: Après une lecture
- **WHEN** la personne lit un texte, laisse 山 « je le connais » sans l'avoir révélé, puis ouvre le kanji-dex depuis l'écran de fin
- **THEN** le kanji-dex affiche 山 parmi les kanji acquis

### Requirement: Consultation passive
Ouvrir le kanji-dex et choisir des kanji SHALL ne rien noter et ne pas changer la progression.

#### Scenario: Consultation sans effet
- **WHEN** la personne ouvre le kanji-dex et clique sur plusieurs kanji
- **THEN** la progression gardée dans le navigateur est inchangée
