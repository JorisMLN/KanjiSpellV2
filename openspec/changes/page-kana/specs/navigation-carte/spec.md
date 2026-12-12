## RENAMED Requirements

- FROM: `### Requirement: Lieux à venir`
- TO: `### Requirement: Ouvrir Kana et Kanji-dex`

- FROM: `### Requirement: Revenir à la carte depuis un lieu à venir`
- TO: `### Requirement: Revenir à la carte depuis Kana ou Kanji-dex`

## MODIFIED Requirements

### Requirement: Ouvrir Kana et Kanji-dex
Un clic sur l'étiquette « Kana » SHALL zoomer sur Hokkaido et ouvrir la section Kana sur une feuille de papier. Un clic sur l'étiquette « Kanji-dex » SHALL zoomer sur Kyushu et afficher une feuille de papier avec le nom de la section et la mention « Bientôt » : le contenu du kanji-dex n'existe pas encore.

#### Scenario: Ouvrir les kana
- **WHEN** la personne clique sur « Kana »
- **THEN** la caméra zoome sur Hokkaido, et une feuille affiche « Kana » avec les tableaux des kana

#### Scenario: Ouvrir le kanji-dex
- **WHEN** la personne clique sur « Kanji-dex »
- **THEN** la caméra zoome sur Kyushu, et une feuille affiche « Kanji-dex » et « Bientôt »

### Requirement: Raccourcis entre lieux
La feuille des lieux Kana et Kanji-dex SHALL proposer un lien vers chacun des deux autres lieux, à côté de « Revenir à la carte ». Le lieu Kana propose « Lecture » et « Kanji-dex » ; le lieu Kanji-dex propose « Lecture » et « Kana ». Un lien SHALL mener au lieu choisi en passant par la carte entière.

#### Scenario: Des kana au kanji-dex
- **WHEN** la personne est sur le lieu Kana et clique sur « Kanji-dex »
- **THEN** la feuille Kana disparaît, la caméra dézoome jusqu'à la carte entière, sans étiquette, puis zoome sur Kyushu, et la feuille Kanji-dex s'affiche

#### Scenario: Du kanji-dex à la lecture
- **WHEN** la personne est sur le lieu Kanji-dex et clique sur « Lecture »
- **THEN** la caméra passe par la carte entière, puis zoome sur le Kantō, et le texte suivant du paquet s'affiche
