## MODIFIED Requirements

### Requirement: Progression disponible pour le front
Le front SHALL lire la progression du compte connecté dans le stockage du navigateur, où l'inscription l'a créée, et y écrire chaque progression mise à jour. Sans progression lisible pour ce compte, le front SHALL recevoir une erreur, jamais une autre progression. Le format SHALL être celui que le futur backend servira ; pendant la phase mockée, un fichier JSON en donne un exemple vérifié par les tests, que le front ne lit pas.

#### Scenario: Chargement réussi
- **WHEN** le front demande la progression d'un compte inscrit
- **THEN** il reçoit le niveau, le niveau de départ, le statut de chaque kanji du palier avec sa dernière note s'il est à revoir, et la streak

#### Scenario: Première visite
- **WHEN** la personne termine l'inscription d'un nouveau compte
- **THEN** la progression créée par l'inscription est écrite dans le navigateur pour ce compte, et c'est elle que le front lit ensuite

#### Scenario: Visite suivante
- **WHEN** le navigateur garde une progression pour le compte connecté et que le front demande la progression
- **THEN** il reçoit celle du navigateur

#### Scenario: Progression écrite
- **WHEN** un bilan de lecture met à jour la progression
- **THEN** le navigateur garde la progression mise à jour pour le compte connecté, et la visite suivante de ce compte la retrouve

#### Scenario: Source indisponible
- **WHEN** le navigateur ne garde aucune progression pour le compte connecté et que le front demande la progression
- **THEN** le front reçoit une erreur, et non une progression vide présentée comme valide

#### Scenario: Progression du navigateur illisible
- **WHEN** la progression gardée dans le navigateur pour le compte connecté est illisible ou ne respecte pas le format
- **THEN** le front reçoit une erreur et signale le problème dans la console, et la page de lecture affiche « La progression n'a pas pu être chargée. »

#### Scenario: Progression sans compte
- **WHEN** le navigateur garde une progression sous l'ancienne clé, sans compte
- **THEN** le front ne la lit pas
