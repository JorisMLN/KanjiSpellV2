# carte-japon Specification

## Purpose

Faire de la carte du Japon le décor de toute l'interface : une carte qui couvre toujours la fenêtre, qui montre tout le Japon hors lecture, et dont la caméra zoome sur le Kantō pendant la lecture.

## Requirements

### Requirement: Carte en fond
La carte du Japon SHALL être affichée en fond, fixe derrière toute l'interface. Elle SHALL couvrir toute la fenêtre, sans zone vide sur aucun bord, quelle que soit la taille de la fenêtre, y compris quand celle-ci change.

#### Scenario: Fenêtre plus large que la carte
- **WHEN** la fenêtre est en 16:9, plus large que la carte en 3:2
- **THEN** la carte couvre toute la fenêtre, et seuls son haut et son bas dépassent

#### Scenario: Fenêtre plus étroite que la carte
- **WHEN** la fenêtre est en 4:3, plus étroite que la carte en 3:2
- **THEN** la carte couvre toute la fenêtre, et seuls ses côtés dépassent

#### Scenario: Fenêtre redimensionnée
- **WHEN** la personne change la taille de la fenêtre
- **THEN** la carte se recadre et couvre toujours toute la fenêtre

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

### Requirement: Zoom sur le Kantō en lecture
Pendant la lecture d'un texte et sur son écran de fin, la caméra SHALL zoomer sur le Kantō, au centre de la fenêtre, et la carte SHALL être floutée.

#### Scenario: Début de la lecture
- **WHEN** la personne clique sur la carte d'accueil
- **THEN** la caméra zoome sur le Kantō et la carte se floute

#### Scenario: Écran de fin
- **WHEN** la personne termine la lecture
- **THEN** la carte reste zoomée sur le Kantō et floutée

### Requirement: Texte sur papier
Pendant la lecture, le texte, puis l'écran de fin, SHALL être posés sur une feuille de papier au-dessus de la carte floutée.

#### Scenario: Texte lisible sur la carte
- **WHEN** un texte est affiché pour la lecture
- **THEN** il est posé sur une feuille de papier, et non directement sur la carte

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

### Requirement: Zoom sur les lieux
Dans chaque lieu hors de la lecture, la caméra SHALL zoomer sur sa région, au centre de la fenêtre :
- Kana sur Hokkaido ;
- Kanji-dex sur Kyushu ;
- Profil sur le Kansai ;
- À propos sur Shikoku.

Dans ces lieux, la carte SHALL être floutée, comme en lecture.

#### Scenario: Lieu Kana
- **WHEN** le lieu Kana est ouvert
- **THEN** la caméra zoome sur Hokkaido et la carte est floutée

#### Scenario: Lieu Kanji-dex
- **WHEN** le lieu Kanji-dex est ouvert
- **THEN** la caméra zoome sur Kyushu et la carte est floutée

#### Scenario: Lieu Profil
- **WHEN** le lieu Profil est ouvert
- **THEN** la caméra zoome sur le Kansai et la carte est floutée

#### Scenario: Lieu À propos
- **WHEN** le lieu À propos est ouvert
- **THEN** la caméra zoome sur Shikoku et la carte est floutée

### Requirement: Trajet d'un lieu à un autre
Pour aller d'un lieu à un autre, la caméra SHALL d'abord dézoomer jusqu'à la vue d'ensemble, puis zoomer sur le nouveau lieu. Pendant le trajet, aucune feuille ni aucune étiquette SHALL ne s'afficher. Le contenu du nouveau lieu SHALL s'afficher quand la caméra repart vers lui. Quand le système demande de réduire les animations, la caméra SHALL passer directement au nouveau lieu.

#### Scenario: Trajet par la carte entière
- **WHEN** la personne va du lieu Kana au lieu Kanji-dex
- **THEN** la caméra dézoome jusqu'à tout le Japon en une seconde environ, puis zoome sur Kyushu

#### Scenario: Trajet sans animation
- **WHEN** le système demande de réduire les animations et que la personne va du lieu Kana au lieu Kanji-dex
- **THEN** la caméra passe directement à Kyushu, et la feuille Kanji-dex s'affiche aussitôt
