## MODIFIED Requirements

### Requirement: Progression disponible pour le front
Le front SHALL lire la progression du compte connecté dans le stockage du navigateur. Quand le navigateur n'en garde pas pour ce compte, il SHALL la lire depuis la source de données du projet : pendant la phase mockée, un fichier JSON servi en statique. Chaque progression mise à jour SHALL être écrite dans le navigateur, pour le compte connecté. Le format SHALL être celui que le futur backend servira.

#### Scenario: Chargement réussi
- **WHEN** le front demande la progression
- **THEN** il reçoit le niveau, le niveau de départ, le statut de chaque kanji du palier avec sa dernière note s'il est à revoir, et la streak

#### Scenario: Première visite
- **WHEN** le navigateur ne garde aucune progression pour le compte connecté et que le front demande la progression
- **THEN** il reçoit celle de la source de données

#### Scenario: Visite suivante
- **WHEN** le navigateur garde une progression pour le compte connecté et que le front demande la progression
- **THEN** il reçoit celle du navigateur, et non celle de la source de données

#### Scenario: Progression écrite
- **WHEN** un bilan de lecture met à jour la progression
- **THEN** le navigateur garde la progression mise à jour pour le compte connecté, et la visite suivante de ce compte la retrouve

#### Scenario: Source indisponible
- **WHEN** le navigateur ne garde aucune progression pour le compte connecté et que le fichier de progression ne peut pas être chargé
- **THEN** le front reçoit une erreur, et non une progression vide présentée comme valide

#### Scenario: Progression du navigateur illisible
- **WHEN** la progression gardée dans le navigateur pour le compte connecté est illisible ou ne respecte pas le format
- **THEN** le front l'ignore, repart de la progression de la source de données, et signale le problème dans la console

#### Scenario: Progression sans compte
- **WHEN** le navigateur garde une progression sous l'ancienne clé, sans compte
- **THEN** le front ne la lit pas
