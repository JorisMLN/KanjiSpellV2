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
La révélation d'un mot SHALL afficher sa lecture en contexte au-dessus du mot, et la fiche de chacun de ses kanji : on'yomi, kun'yomi et sens. L'affichage de la lecture SHALL ne pas déplacer les lignes du texte.

#### Scenario: Mot d'un seul kanji
- **WHEN** le mot 車, lu くるま, est révélé
- **THEN** くるま s'affiche au-dessus de 車, avec la fiche de 車 : l'on'yomi シャ, le kun'yomi くるま et ses sens

#### Scenario: Lignes immobiles
- **WHEN** un mot de la première ligne est révélé
- **THEN** les lignes du texte restent à la même place qu'avant la révélation

### Requirement: Mot de plusieurs kanji
Un mot de plusieurs kanji SHALL se révéler d'un bloc : tenir le pointeur sur n'importe lequel de ses kanji révèle tout le mot, et chacun de ses kanji compte comme révélé.

#### Scenario: Révélation de 今日
- **WHEN** le pointeur reste 1 seconde sur le 日 du mot 今日
- **THEN** きょう s'affiche au-dessus de 今日, avec les fiches de 今 et de 日, et 今 comme 日 comptent comme révélés

### Requirement: Révélation durable
Un mot révélé SHALL garder sa lecture visible jusqu'à la fin de la lecture. Ses fiches SHALL s'afficher pendant que le pointeur est sur le mot, aussitôt, sans nouvelle attente ni vibration, et se masquer quand le pointeur le quitte.

#### Scenario: Retour sur un mot révélé
- **WHEN** le pointeur revient sur le mot 車 déjà révélé
- **THEN** la fiche de 車 s'affiche aussitôt, sans vibration, et くるま est resté visible au-dessus de 車

#### Scenario: Départ du pointeur
- **WHEN** le pointeur quitte le mot 車 révélé
- **THEN** la fiche de 車 se masque et くるま reste visible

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
