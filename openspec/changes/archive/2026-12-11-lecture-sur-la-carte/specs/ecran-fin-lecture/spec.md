# Spec Delta

## ADDED Requirements

### Requirement: Récapitulatif dans la fenêtre
L'écran de fin SHALL tenir dans la fenêtre sans faire défiler la page. Les kanji notés SHALL être présentés en grille de tuiles, chacune avec la fiche compacte du kanji et ses trois notes. La grille SHALL prendre autant de colonnes que la largeur le permet. Dans une fenêtre trop basse, seul le papier de l'écran de fin peut défiler.

#### Scenario: Texte de 9 kanji dans une fenêtre de 1280 × 720
- **WHEN** l'écran de fin d'un texte de 9 kanji s'ouvre dans une fenêtre de 1280 × 720 px
- **THEN** tout l'écran de fin est visible, sans défilement

#### Scenario: Tuile d'un kanji
- **WHEN** l'écran de fin présente le kanji 車
- **THEN** sa tuile montre 車, ses lectures, son sens et ses trois notes

### Requirement: Revenir à la carte
Sous la traduction, à côté de « Texte suivant », un bouton « Revenir à la carte » SHALL rester indisponible tant qu'un kanji du palier en cours n'a pas de note. Il SHALL enregistrer le bilan de la lecture, comme « Texte suivant », puis faire une pause sur la carte.

#### Scenario: Kanji pas encore noté
- **WHEN** 車 a été révélé et n'a pas encore de note
- **THEN** le bouton « Revenir à la carte » est indisponible

#### Scenario: Bilan enregistré avant la pause
- **WHEN** la personne note 車 « je ne le connais pas », puis clique sur « Revenir à la carte »
- **THEN** la progression donne 車 « à revoir » avec « je ne le connais pas », et la carte montre tout le Japon

#### Scenario: Actions sous le récapitulatif
- **WHEN** l'écran de fin s'ouvre
- **THEN** « Revenir à la carte » et « Texte suivant » sont sous la traduction
