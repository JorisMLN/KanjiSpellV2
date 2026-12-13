# kanji-du-jour Specification

## Purpose

Accueillir la personne à chaque visite avec un kanji nouveau de son palier, présenté avec sa fiche, sans rien lui demander : ce n'est pas une flashcard.

## Requirements

### Requirement: Carte d'accueil
Après chaque connexion, et à chaque ouverture de l'application quand un compte est déjà connecté, avant le premier texte, une carte d'accueil SHALL présenter le kanji du jour avec sa fiche : caractère, on'yomi, kun'yomi et sens.

#### Scenario: Ouverture de l'application
- **WHEN** la personne ouvre l'application avec un compte déjà connecté, et que son palier contient des kanji nouveaux
- **THEN** une carte d'accueil présente le kanji du jour avec sa fiche, et aucun texte n'est encore affiché

#### Scenario: Après la connexion
- **WHEN** la personne se connecte, et que son palier contient des kanji nouveaux
- **THEN** une carte d'accueil présente le kanji du jour avec sa fiche, et aucun texte n'est encore affiché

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

### Requirement: Un kanji nouveau du palier
Le kanji du jour SHALL être un kanji nouveau du palier de la personne, tiré au hasard.

#### Scenario: Tirage du kanji du jour
- **WHEN** le kanji du jour est tiré pour une personne N5 qui a 日 à revoir, 人 acquis, et 川 jamais rencontré
- **THEN** le kanji du jour est un kanji N5 jamais rencontré, et ni 日 ni 人

### Requirement: Même kanji toute la journée
Le kanji du jour SHALL rester le même pendant toute la journée, même si la personne ouvre l'application plusieurs fois, tant qu'elle reste au même niveau. Un nouveau kanji SHALL être tiré le lendemain, ou dès que la personne change de niveau.

#### Scenario: Deuxième visite le même jour
- **WHEN** la personne a vu 川 comme kanji du jour, et rouvre l'application le même jour
- **THEN** la carte d'accueil présente de nouveau 川

#### Scenario: Visite le lendemain
- **WHEN** la personne rouvre l'application le lendemain
- **THEN** un nouveau kanji du jour est tiré parmi les kanji nouveaux de son palier

#### Scenario: Changement de niveau dans la journée
- **WHEN** la personne a vu un kanji N5 comme kanji du jour, passe au N4, et rouvre l'application le même jour
- **THEN** un nouveau kanji du jour est tiré parmi les kanji nouveaux du N4

### Requirement: Rien à valider
Un clic sur la carte d'accueil SHALL la faire partir et afficher le premier texte du paquet. La carte SHALL ne demander aucune réponse et ne pas changer la progression.

#### Scenario: Clic sur la carte
- **WHEN** la personne clique sur la carte d'accueil
- **THEN** la carte disparaît, le premier texte du paquet s'affiche, et la progression est la même qu'avant

### Requirement: Plus de kanji nouveau
Quand il ne reste aucun kanji nouveau dans le palier de la personne, la carte d'accueil SHALL ne pas s'afficher, et le premier texte du paquet SHALL s'afficher directement.

#### Scenario: Fin de palier
- **WHEN** la personne ouvre l'application et que tous les kanji de son palier sont acquis ou à revoir
- **THEN** aucune carte d'accueil ne s'affiche, et le premier texte du paquet s'affiche directement
