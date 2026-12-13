# connexion Specification

## Purpose

Simuler les comptes dans le front, en attendant le backend : on se connecte par un pseudo, dans un bloc posé sur la carte voilée, la session est gardée, et chaque compte a sa propre progression.

## Requirements

### Requirement: Champ de connexion à l'arrivée
Sans compte connecté, la carte SHALL montrer tout le Japon sous un voile flou et nacré. Au centre de la fenêtre, un bloc rectangulaire vertical SHALL porter le logo KanjiSpell, puis un champ « Ton pseudo » et un bouton « Entrer ». Aucune carte d'accueil, aucun texte et aucune étiquette de section SHALL ne s'afficher.

#### Scenario: Première ouverture
- **WHEN** la personne ouvre l'application, et qu'aucun compte n'est connecté dans ce navigateur
- **THEN** la carte montre tout le Japon sous un voile flou et nacré, avec au centre un bloc vertical qui porte le logo, le champ « Ton pseudo » et le bouton « Entrer », sans carte d'accueil, sans texte et sans étiquette

### Requirement: Pseudo obligatoire
Le bouton « Entrer » SHALL rester indisponible tant que le pseudo est vide. Un pseudo fait seulement d'espaces SHALL compter comme vide. Toute autre valeur SHALL être acceptée, sans vérification.

#### Scenario: Champ vide
- **WHEN** le champ « Ton pseudo » est vide ou ne contient que des espaces
- **THEN** le bouton « Entrer » est indisponible

#### Scenario: Pseudo saisi
- **WHEN** la personne saisit « Kenji »
- **THEN** le bouton « Entrer » est disponible

### Requirement: Entrer
Un clic sur « Entrer », ou la touche Entrée dans le champ, SHALL connecter le compte du pseudo saisi. Pour un compte qui n'a aucune progression gardée dans le navigateur, l'inscription SHALL commencer. Pour un compte déjà inscrit, le parcours habituel SHALL commencer : la carte d'accueil, puis la lecture.

#### Scenario: Connexion par le bouton
- **WHEN** la personne saisit « Kenji », dont le navigateur garde la progression, et clique sur « Entrer »
- **THEN** le champ disparaît et la carte d'accueil du kanji du jour s'affiche

#### Scenario: Connexion par la touche Entrée
- **WHEN** la personne saisit « Kenji », dont le navigateur garde la progression, et appuie sur Entrée dans le champ
- **THEN** le champ disparaît et la carte d'accueil du kanji du jour s'affiche

#### Scenario: Nouveau compte
- **WHEN** la personne saisit « Aiko », que ce navigateur n'a jamais vu, et clique sur « Entrer »
- **THEN** le champ disparaît et la première étape de l'inscription s'affiche

### Requirement: Session gardée
Le compte connecté SHALL rester connecté d'une visite à l'autre dans le même navigateur, jusqu'à la déconnexion.

#### Scenario: Visite suivante
- **WHEN** « Kenji » s'est connecté, puis la personne recharge l'application
- **THEN** le champ de connexion ne s'affiche pas, et la carte d'accueil, ou le premier texte, s'affiche directement

### Requirement: Une progression par compte
Chaque compte SHALL avoir sa propre progression et son propre kanji du jour, gardés dans le navigateur. Un compte SHALL être reconnu par son pseudo, sans tenir compte des majuscules ni des espaces autour. La progression d'un nouveau compte SHALL être créée par l'inscription.

#### Scenario: Deux comptes
- **WHEN** « Kenji » a noté 車 « je ne le connais pas », se déconnecte, et « Aiko » se connecte pour la première fois
- **THEN** Aiko passe par l'inscription, et sa progression ne contient pas la note de Kenji

#### Scenario: Retour d'un compte
- **WHEN** « Kenji » se reconnecte après la visite d'Aiko
- **THEN** Kenji retrouve sa progression, avec 車 « à revoir », et sa carte d'accueil dit « Re-bienvenue »

#### Scenario: Majuscules et espaces
- **WHEN** « Kenji » s'est déjà connecté, puis la personne saisit «  kenji  »
- **THEN** c'est le compte de Kenji qui est connecté, avec sa progression

### Requirement: Déconnexion
Le profil SHALL porter un bouton « Se déconnecter », qui déconnecte le compte et ramène au champ de connexion. La progression et l'avatar du compte SHALL rester gardés dans le navigateur. Le bouton SHALL être absent partout ailleurs, y compris sur la carte de navigation.

#### Scenario: Se déconnecter
- **WHEN** la personne est dans le profil et clique sur « Se déconnecter »
- **THEN** la carte montre tout le Japon avec le champ de connexion, sans étiquette de section, et la progression du compte reste gardée

#### Scenario: Pendant la lecture
- **WHEN** un texte est affiché pour la lecture
- **THEN** aucun bouton « Se déconnecter » n'est affiché

#### Scenario: Carte de navigation
- **WHEN** la carte de navigation est affichée, avec ses étiquettes
- **THEN** aucun bouton « Se déconnecter » n'est affiché
