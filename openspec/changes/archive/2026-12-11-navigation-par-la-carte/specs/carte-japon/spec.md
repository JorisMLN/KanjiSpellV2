## MODIFIED Requirements

### Requirement: Vue d'ensemble hors lecture
Hors d'un lieu, pendant la carte d'accueil, le chargement, les messages, la carte de navigation et le trajet d'un lieu à l'autre, la carte SHALL montrer tout le Japon, sans flou. Le centre des îles principales, sans Okinawa, SHALL être au milieu de la fenêtre autant que possible sans créer de vide.

#### Scenario: Carte d'accueil
- **WHEN** la carte d'accueil du kanji du jour est affichée
- **THEN** la carte montre tout le Japon, nette

#### Scenario: Îles principales centrées
- **WHEN** la fenêtre fait 900 × 1000 px
- **THEN** le centre des îles principales est au milieu de la largeur de la fenêtre

#### Scenario: Carte de navigation
- **WHEN** la personne revient à la carte depuis un lieu
- **THEN** la carte montre tout le Japon, nette

### Requirement: Mouvements de caméra
Le passage entre la vue d'ensemble et un lieu, c'est-à-dire le Kantō, Hokkaido ou Kyushu, SHALL être un mouvement de caméra animé, d'environ une seconde. Quand le système demande de réduire les animations, le passage SHALL être immédiat.

#### Scenario: Mouvement animé
- **WHEN** la caméra passe de la vue d'ensemble au zoom sur le Kantō
- **THEN** la carte zoome progressivement, en une seconde environ

#### Scenario: Animations réduites
- **WHEN** le système demande de réduire les animations et que la caméra change de vue
- **THEN** la carte passe directement à la nouvelle vue

#### Scenario: Retour à la vue d'ensemble
- **WHEN** la caméra passe du zoom sur Hokkaido à la vue d'ensemble
- **THEN** la carte dézoome progressivement, en une seconde environ

## ADDED Requirements

### Requirement: Zoom sur Hokkaido et Kyushu
Dans le lieu Kana, la caméra SHALL zoomer sur Hokkaido, au centre de la fenêtre. Dans le lieu Kanji-dex, elle SHALL zoomer sur Kyushu. Dans les deux lieux, la carte SHALL être floutée, comme en lecture.

#### Scenario: Lieu Kana
- **WHEN** le lieu Kana est ouvert
- **THEN** la caméra zoome sur Hokkaido et la carte est floutée

#### Scenario: Lieu Kanji-dex
- **WHEN** le lieu Kanji-dex est ouvert
- **THEN** la caméra zoome sur Kyushu et la carte est floutée

### Requirement: Trajet d'un lieu à un autre
Pour aller d'un lieu à un autre, la caméra SHALL d'abord dézoomer jusqu'à la vue d'ensemble, puis zoomer sur le nouveau lieu. Pendant le trajet, aucune feuille ni aucune étiquette SHALL ne s'afficher. Le contenu du nouveau lieu SHALL s'afficher quand la caméra repart vers lui. Quand le système demande de réduire les animations, la caméra SHALL passer directement au nouveau lieu.

#### Scenario: Trajet par la carte entière
- **WHEN** la personne va du lieu Kana au lieu Kanji-dex
- **THEN** la caméra dézoome jusqu'à tout le Japon en une seconde environ, puis zoome sur Kyushu

#### Scenario: Trajet sans animation
- **WHEN** le système demande de réduire les animations et que la personne va du lieu Kana au lieu Kanji-dex
- **THEN** la caméra passe directement à Kyushu, et la feuille Kanji-dex s'affiche aussitôt

## REMOVED Requirements

### Requirement: Pause sur la carte
**Reason**: La carte de navigation de `navigation-carte` remplace la pause sur la carte. Le bouton « Reprendre la lecture » devient l'étiquette « Lecture », posée au même endroit, sur Tokyo, à côté des étiquettes des autres sections.
**Migration**: « Revenir à la carte » mène à la carte de navigation. L'étiquette « Lecture » reprend la lecture au texte suivant, comme le faisait « Reprendre la lecture ».
