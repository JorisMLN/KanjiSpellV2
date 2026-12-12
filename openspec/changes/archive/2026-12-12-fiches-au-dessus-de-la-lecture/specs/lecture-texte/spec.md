## MODIFIED Requirements

### Requirement: Contenu de la révélation
La révélation d'un mot SHALL afficher sa lecture en contexte au-dessus du mot, et ajouter la fiche de chacun de ses kanji aux fiches affichées au-dessus de la feuille de lecture : on'yomi, kun'yomi et sens. L'affichage de la lecture et des fiches SHALL ne déplacer ni les lignes du texte ni la feuille.

#### Scenario: Mot d'un seul kanji
- **WHEN** le mot 車, lu くるま, est révélé
- **THEN** くるま s'affiche au-dessus de 車, et la fiche de 車, avec l'on'yomi シャ, le kun'yomi くるま et ses sens, s'affiche au-dessus de la feuille

#### Scenario: Lignes immobiles
- **WHEN** un mot de la première ligne est révélé
- **THEN** les lignes du texte restent à la même place qu'avant la révélation

### Requirement: Révélation durable
Un mot révélé SHALL garder sa lecture visible jusqu'à la fin de la lecture. Ses fiches SHALL rester affichées au-dessus de la feuille jusqu'à la fin de la lecture, que le pointeur soit sur le mot ou non. Revenir sur un mot révélé SHALL ne déclencher ni nouvelle attente ni vibration.

#### Scenario: Retour sur un mot révélé
- **WHEN** le pointeur revient sur le mot 車 déjà révélé
- **THEN** le mot ne vibre pas, くるま est resté visible au-dessus de 車, et la fiche de 車 est toujours affichée une seule fois

#### Scenario: Départ du pointeur
- **WHEN** le pointeur quitte le mot 車 révélé
- **THEN** la fiche de 車 reste affichée au-dessus de la feuille, et くるま reste visible

## ADDED Requirements

### Requirement: Feuille de lecture de taille fixe
Le texte à lire SHALL être posé sur une feuille dont la taille ne dépend pas du texte : la même pour tous les textes. Révéler un mot SHALL ne changer ni la taille ni la place de la feuille, et SHALL ne faire apparaître aucune barre de défilement. Quand un texte ne tient pas dans la feuille, seul le texte SHALL défiler à l'intérieur.

#### Scenario: Deux textes de longueurs différentes
- **WHEN** un texte d'une ligne courte, puis un texte de trois lignes longues, sont affichés pour la lecture
- **THEN** la feuille a la même taille et la même place pour les deux

#### Scenario: Révélation sans déplacement
- **WHEN** la personne révèle 本 sur la deuxième ligne
- **THEN** la feuille garde sa taille et sa place, aucune barre de défilement n'apparaît, et les lignes ne se recoupent pas autrement

### Requirement: Fiches des kanji révélés
Les fiches des kanji révélés pendant la lecture SHALL s'afficher en petites cartes, en rangée centrée au-dessus de la feuille de lecture. Les fiches du mot révélé le plus récent SHALL venir en premier, dans l'ordre du mot. Un kanji SHALL n'avoir qu'une fiche, même s'il a été révélé dans plusieurs mots. Au moins 7 fiches SHALL tenir sans déplacer la feuille. Les fiches SHALL repartir de zéro à chaque nouveau texte.

#### Scenario: Deux mots révélés
- **WHEN** la personne révèle 車, puis 今日
- **THEN** les fiches au-dessus de la feuille sont, dans l'ordre, celles de 今, de 日 et de 車

#### Scenario: Kanji déjà affiché
- **WHEN** la personne révèle le mot 日, puis le mot 今日
- **THEN** les fiches sont celles de 今 et de 日, et 日 n'a qu'une fiche

#### Scenario: Sept kanji révélés
- **WHEN** la personne révèle des mots qui comptent 7 kanji différents
- **THEN** les 7 fiches sont visibles au-dessus de la feuille, et la feuille n'a pas bougé

#### Scenario: Nouveau texte
- **WHEN** la personne passe au texte suivant après avoir révélé des mots
- **THEN** aucune fiche n'est affichée au-dessus de la feuille
