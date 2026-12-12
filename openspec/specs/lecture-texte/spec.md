# lecture-texte Specification

## Purpose

Permettre de lire un court texte japonais sans aide, de révéler un mot seulement en cas d'hésitation, en tenant une seconde dessus, et de garder trace des kanji révélés jusqu'à la fin de la lecture.

## Requirements

### Requirement: Affichage du texte
L'application SHALL afficher un texte de la bibliothèque à la fois, ligne par ligne et dans l'ordre de ses segments. Pendant la lecture, aucune lecture de mot (furigana) et aucune fiche de kanji SHALL être visible tant que la personne n'a rien révélé.

#### Scenario: Ouverture de l'application
- **WHEN** la personne ouvre l'application et que la bibliothèque contient des textes
- **THEN** le premier texte de la bibliothèque s'affiche, ligne par ligne, sans aucune lecture ni fiche visible

#### Scenario: Texte de deux lignes
- **WHEN** le texte affiché a 2 lignes
- **THEN** ses 2 lignes s'affichent l'une sous l'autre, chacune avec ses segments dans l'ordre

### Requirement: Pas de traduction pendant la lecture
La traduction du texte SHALL ne jamais être affichée pendant la lecture, ni être accessible par une action de la personne avant qu'elle ait terminé la lecture.

#### Scenario: Lecture en cours
- **WHEN** un texte est en cours de lecture
- **THEN** sa traduction n'apparaît nulle part sur la page

### Requirement: Vibration pendant le survol
Quand le pointeur de la souris entre sur un mot qui contient des kanji, ce mot SHALL vibrer tant que le pointeur reste dessus et que le mot n'est pas encore révélé.

#### Scenario: Début du survol
- **WHEN** le pointeur entre sur le mot 車
- **THEN** 車 vibre

#### Scenario: Fin du survol avant la seconde
- **WHEN** le pointeur quitte 車 après 0,5 seconde
- **THEN** 車 cesse de vibrer, aucune lecture ni fiche ne s'affiche, et 車 n'est pas compté comme révélé

### Requirement: Révélation après une seconde
Un mot à kanji SHALL être révélé quand le pointeur reste dessus sans interruption pendant 1 seconde. Le temps passé au-delà de cette seconde SHALL ne rien changer.

#### Scenario: Survol tenu une seconde
- **WHEN** le pointeur reste 1 seconde sur le mot 車
- **THEN** 車 cesse de vibrer et il est révélé

#### Scenario: Survol interrompu puis repris
- **WHEN** le pointeur reste 0,6 seconde sur 車, le quitte, puis revient 0,6 seconde
- **THEN** 車 n'est pas révélé

### Requirement: Contenu de la révélation
La révélation d'un mot SHALL afficher sa lecture en contexte au-dessus du mot, et ajouter la fiche de chacun de ses kanji aux fiches affichées au-dessus de la feuille de lecture : on'yomi, kun'yomi et sens. L'affichage de la lecture et des fiches SHALL ne déplacer ni les lignes du texte ni la feuille.

#### Scenario: Mot d'un seul kanji
- **WHEN** le mot 車, lu くるま, est révélé
- **THEN** くるま s'affiche au-dessus de 車, et la fiche de 車, avec l'on'yomi シャ, le kun'yomi くるま et ses sens, s'affiche au-dessus de la feuille

#### Scenario: Lignes immobiles
- **WHEN** un mot de la première ligne est révélé
- **THEN** les lignes du texte restent à la même place qu'avant la révélation

### Requirement: Mot de plusieurs kanji
Un mot de plusieurs kanji SHALL se révéler d'un bloc : tenir le pointeur sur n'importe lequel de ses kanji révèle tout le mot, et chacun de ses kanji compte comme révélé.

#### Scenario: Révélation de 今日
- **WHEN** le pointeur reste 1 seconde sur le 日 du mot 今日
- **THEN** きょう s'affiche au-dessus de 今日, avec les fiches de 今 et de 日, et 今 comme 日 comptent comme révélés

### Requirement: Révélation durable
Un mot révélé SHALL garder sa lecture visible jusqu'à la fin de la lecture. Ses fiches SHALL rester affichées au-dessus de la feuille jusqu'à la fin de la lecture, que le pointeur soit sur le mot ou non. Revenir sur un mot révélé SHALL ne déclencher ni nouvelle attente ni vibration.

#### Scenario: Retour sur un mot révélé
- **WHEN** le pointeur revient sur le mot 車 déjà révélé
- **THEN** le mot ne vibre pas, くるま est resté visible au-dessus de 車, et la fiche de 車 est toujours affichée une seule fois

#### Scenario: Départ du pointeur
- **WHEN** le pointeur quitte le mot 車 révélé
- **THEN** la fiche de 車 reste affichée au-dessus de la feuille, et くるま reste visible

### Requirement: Kana sans révélation
Un segment sans kanji SHALL ne pas réagir au survol : ni vibration, ni révélation.

#### Scenario: Survol d'une particule
- **WHEN** le pointeur reste 2 secondes sur la particule は
- **THEN** rien ne vibre et rien ne s'affiche

### Requirement: Kanji révélés de la lecture
L'application SHALL retenir, pour la lecture en cours, l'ensemble des kanji révélés. Un kanji présent dans plusieurs mots du texte SHALL compter comme révélé dès qu'un de ces mots l'est. Seul le mot révélé SHALL afficher sa lecture.

#### Scenario: Kanji présent dans deux mots
- **WHEN** un texte contient 毎日 et 今日, et que seul 毎日 est révélé
- **THEN** 毎 et 日 comptent comme révélés, 今 ne l'est pas, et la lecture de 今日 reste masquée

### Requirement: Mouvement réduit
Quand le système de la personne demande de réduire les animations, le mot survolé SHALL ne pas vibrer, et un repère visuel immobile SHALL signaler qu'il est en train d'être révélé. La seconde à tenir SHALL rester la même.

#### Scenario: Animations réduites
- **WHEN** le système demande de réduire les animations et que le pointeur entre sur 車
- **THEN** 車 ne vibre pas, un repère immobile signale le survol, et 車 est révélé après 1 seconde

### Requirement: Terminer la lecture
Un bouton « Terminer la lecture » SHALL être disponible pendant toute la lecture, même si aucun mot n'a été révélé. Il SHALL mettre fin à la lecture et ouvrir l'écran de fin, en lui transmettant les kanji révélés.

#### Scenario: Fin sans révélation
- **WHEN** la personne clique sur « Terminer la lecture » sans avoir rien révélé
- **THEN** l'écran de fin s'ouvre, et aucun kanji n'y est signalé comme révélé

#### Scenario: Fin après révélation
- **WHEN** la personne a révélé 車, puis clique sur « Terminer la lecture »
- **THEN** l'écran de fin s'ouvre, et 車 y est signalé comme révélé

### Requirement: Données indisponibles
Si les textes ou le catalogue des kanji ne peuvent pas être chargés, l'application SHALL afficher un message d'erreur, et non une page vide ou un texte vide.

#### Scenario: Textes indisponibles
- **WHEN** le fichier des textes ne peut pas être chargé
- **THEN** un message indique que les textes n'ont pas pu être chargés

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
