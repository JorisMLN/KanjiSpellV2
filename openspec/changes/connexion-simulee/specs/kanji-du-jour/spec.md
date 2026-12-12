## MODIFIED Requirements

### Requirement: Carte d'accueil
Après chaque connexion, et à chaque ouverture de l'application quand un compte est déjà connecté, avant le premier texte, une carte d'accueil SHALL présenter le kanji du jour avec sa fiche : caractère, on'yomi, kun'yomi et sens.

#### Scenario: Ouverture de l'application
- **WHEN** la personne ouvre l'application avec un compte déjà connecté, et que son palier contient des kanji nouveaux
- **THEN** une carte d'accueil présente le kanji du jour avec sa fiche, et aucun texte n'est encore affiché

#### Scenario: Après la connexion
- **WHEN** la personne se connecte, et que son palier contient des kanji nouveaux
- **THEN** une carte d'accueil présente le kanji du jour avec sa fiche, et aucun texte n'est encore affiché

### Requirement: Bienvenue ou re-bienvenue
La carte d'accueil SHALL dire « Bienvenue » à la première visite d'un compte, quand le navigateur ne garde encore aucune progression pour lui, et « Re-bienvenue » aux visites suivantes de ce compte. Le kanji du jour SHALL être gardé pour chaque compte.

#### Scenario: Première visite
- **WHEN** la personne se connecte pour la première fois avec ce pseudo dans ce navigateur
- **THEN** la carte d'accueil dit « Bienvenue »

#### Scenario: Visite suivante
- **WHEN** la personne revient avec un compte dont le navigateur garde la progression
- **THEN** la carte d'accueil dit « Re-bienvenue »

#### Scenario: Kanji du jour d'un autre compte
- **WHEN** « Kenji » a vu 川 comme kanji du jour, se déconnecte, et « Aiko » se connecte le même jour
- **THEN** le kanji du jour gardé pour Kenji n'est pas lu, et un kanji du jour est tiré pour Aiko
