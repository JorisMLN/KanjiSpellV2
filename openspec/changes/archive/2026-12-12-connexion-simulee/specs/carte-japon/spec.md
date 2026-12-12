## MODIFIED Requirements

### Requirement: Vue d'ensemble hors lecture
Hors d'un lieu, pendant la carte d'accueil, le chargement, les messages, la carte de navigation et le trajet d'un lieu à l'autre, la carte SHALL montrer tout le Japon, sans flou. Pendant la connexion, elle SHALL montrer tout le Japon sous un voile flou et nacré. Le centre des îles principales, sans Okinawa, SHALL être au milieu de la fenêtre autant que possible sans créer de vide.

#### Scenario: Carte d'accueil
- **WHEN** la carte d'accueil du kanji du jour est affichée
- **THEN** la carte montre tout le Japon, nette

#### Scenario: Îles principales centrées
- **WHEN** la fenêtre fait 900 × 1000 px
- **THEN** le centre des îles principales est au milieu de la largeur de la fenêtre

#### Scenario: Carte de navigation
- **WHEN** la personne revient à la carte depuis un lieu
- **THEN** la carte montre tout le Japon, nette

#### Scenario: Connexion
- **WHEN** le champ de connexion est affiché
- **THEN** la carte montre tout le Japon, sous un voile flou et nacré
