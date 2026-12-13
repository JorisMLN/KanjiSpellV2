## MODIFIED Requirements

### Requirement: Bienvenue ou re-bienvenue
La carte d'accueil SHALL dire « Bienvenue » juste après l'inscription d'un compte, et « Re-bienvenue » quand le compte arrive avec une progression déjà gardée dans le navigateur : à la connexion d'un compte déjà inscrit, ou à la réouverture de l'application. Le kanji du jour SHALL être gardé pour chaque compte.

#### Scenario: Première visite
- **WHEN** la personne termine son inscription en cliquant sur « Commencer »
- **THEN** la carte d'accueil dit « Bienvenue »

#### Scenario: Visite suivante
- **WHEN** la personne revient avec un compte dont le navigateur garde la progression, par la connexion ou en rouvrant l'application
- **THEN** la carte d'accueil dit « Re-bienvenue »

#### Scenario: Kanji du jour d'un autre compte
- **WHEN** « Kenji » a vu 川 comme kanji du jour, se déconnecte, et « Aiko » se connecte le même jour
- **THEN** le kanji du jour gardé pour Kenji n'est pas lu, et un kanji du jour est tiré pour Aiko
