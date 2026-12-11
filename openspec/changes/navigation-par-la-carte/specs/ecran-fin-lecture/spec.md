## MODIFIED Requirements

### Requirement: Revenir à la carte
Sous la traduction, à côté de « Texte suivant », un bouton « Revenir à la carte » SHALL rester indisponible tant qu'un kanji du palier en cours n'a pas de note. Il SHALL enregistrer le bilan de la lecture, comme « Texte suivant », puis mener à la carte de navigation.

#### Scenario: Kanji pas encore noté
- **WHEN** 車 a été révélé et n'a pas encore de note
- **THEN** le bouton « Revenir à la carte » est indisponible

#### Scenario: Bilan enregistré avant la pause
- **WHEN** la personne note 車 « je ne le connais pas », puis clique sur « Revenir à la carte »
- **THEN** la progression donne 車 « à revoir » avec « je ne le connais pas », et la carte montre tout le Japon avec les étiquettes des sections

#### Scenario: Actions sous le récapitulatif
- **WHEN** l'écran de fin s'ouvre
- **THEN** « Revenir à la carte », « Kana », « Kanji-dex » et « Texte suivant » sont sous la traduction

## ADDED Requirements

### Requirement: Raccourcis vers les autres lieux
À côté de « Revenir à la carte », deux raccourcis « Kana » et « Kanji-dex » SHALL rester indisponibles tant qu'un kanji du palier en cours n'a pas de note. Chacun SHALL enregistrer le bilan de la lecture, comme « Texte suivant », puis mener au lieu choisi en passant par la carte entière.

#### Scenario: Raccourci indisponible
- **WHEN** 車 a été révélé et n'a pas encore de note
- **THEN** les raccourcis « Kana » et « Kanji-dex » sont indisponibles

#### Scenario: Bilan enregistré avant le trajet
- **WHEN** la personne note 車 « moyen », puis clique sur « Kana »
- **THEN** la progression donne 車 « à revoir » avec « moyen », la caméra passe par la carte entière, puis la feuille Kana s'affiche sur Hokkaido
