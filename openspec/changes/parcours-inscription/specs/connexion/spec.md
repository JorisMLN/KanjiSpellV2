## MODIFIED Requirements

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
