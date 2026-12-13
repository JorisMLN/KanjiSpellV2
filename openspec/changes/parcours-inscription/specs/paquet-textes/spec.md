## MODIFIED Requirements

### Requirement: Palier sans texte
Quand la bibliothèque ne contient aucun texte du niveau de la personne, la page de lecture SHALL l'annoncer au lieu d'afficher un texte. Sous l'annonce, un bouton « Revenir à la carte » SHALL mener à la carte de navigation, avec les étiquettes des sections.

#### Scenario: Personne passée au N4 sans texte N4
- **WHEN** une personne passe au N4 et que la bibliothèque ne contient aucun texte N4
- **THEN** la page de lecture affiche « La bibliothèque n'a pas encore de texte pour ton niveau. »

#### Scenario: Revenir à la carte sans texte
- **WHEN** la page de lecture annonce qu'il n'y a pas encore de texte pour le niveau, et que la personne clique sur « Revenir à la carte »
- **THEN** la carte montre tout le Japon, avec « Lecture », « Kana » et « Kanji-dex »
