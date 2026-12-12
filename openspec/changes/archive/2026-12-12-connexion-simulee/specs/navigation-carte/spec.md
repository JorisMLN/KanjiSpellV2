## MODIFIED Requirements

### Requirement: Arrivée sur la lecture
Après la connexion, et à l'ouverture de l'application quand un compte est déjà connecté, la lecture SHALL commencer directement après la carte d'accueil, sans passer par la carte de navigation.

#### Scenario: Après la carte d'accueil
- **WHEN** la personne clique sur la carte d'accueil
- **THEN** le premier texte du paquet s'affiche, et aucune étiquette de section n'est posée sur la carte

### Requirement: Étiquettes des sections
Sur la carte de navigation, la carte SHALL porter une étiquette par section, posée sur son île :
- « Lecture » sur Honshu, à l'emplacement de Tokyo ;
- « Kana » sur Hokkaido ;
- « Kanji-dex » sur Kyushu.

Les étiquettes SHALL apparaître une fois la caméra arrivée. Elles SHALL être absentes partout ailleurs : connexion, carte d'accueil, lecture, lieu, trajet d'un lieu à l'autre.

#### Scenario: Retour sur la carte
- **WHEN** la personne clique sur « Revenir à la carte » sous le récapitulatif de lecture
- **THEN** la carte montre tout le Japon, avec « Lecture » sur Tokyo, « Kana » sur Hokkaido et « Kanji-dex » sur Kyushu

#### Scenario: Pendant la lecture
- **WHEN** un texte est affiché pour la lecture
- **THEN** aucune étiquette de section n'est posée sur la carte

#### Scenario: Carte d'accueil
- **WHEN** la carte d'accueil du kanji du jour est affichée
- **THEN** aucune étiquette de section n'est posée sur la carte

#### Scenario: Connexion
- **WHEN** le champ de connexion est affiché
- **THEN** aucune étiquette de section n'est posée sur la carte
