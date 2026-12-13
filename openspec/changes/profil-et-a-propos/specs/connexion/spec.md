## MODIFIED Requirements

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
