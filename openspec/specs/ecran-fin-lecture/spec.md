# ecran-fin-lecture Specification

## Purpose

Après la lecture d'un texte, faire noter chacun de ses kanji du palier en cours sur 3 niveaux, montrer la traduction en récapitulatif, produire le bilan de la lecture et passer au texte suivant.

## Requirements

### Requirement: Kanji du texte et leur fiche
L'écran de fin SHALL présenter chaque kanji du texte une seule fois, même s'il apparaît dans plusieurs mots, avec sa fiche : on'yomi, kun'yomi et sens.

#### Scenario: Kanji répété
- **WHEN** l'écran de fin s'ouvre pour un texte qui contient 日 dans 毎日 et dans 今日
- **THEN** 日 apparaît une seule fois, avec sa fiche

### Requirement: Note à trois niveaux
Chaque kanji du palier en cours présent sur l'écran de fin SHALL pouvoir recevoir une note parmi « je le connais », « moyen » et « je ne le connais pas ». Un kanji SHALL avoir au plus une note à la fois.

#### Scenario: Changement de note
- **WHEN** la personne note 車 « moyen », puis « je ne le connais pas »
- **THEN** 車 a pour seule note « je ne le connais pas »

### Requirement: Kanji non révélés pré-notés
Un kanji du palier en cours qui n'a pas été révélé pendant la lecture SHALL arriver sur l'écran de fin déjà noté « je le connais ». La personne SHALL pouvoir changer cette note.

#### Scenario: Kanji lu sans aide
- **WHEN** l'écran de fin s'ouvre et que 山 n'a pas été révélé
- **THEN** 山 est déjà noté « je le connais »

#### Scenario: Personne qui se ravise
- **WHEN** la personne note « moyen » le kanji 山, qu'elle n'avait pas révélé
- **THEN** 山 est noté « moyen »

### Requirement: Kanji révélés à noter
Un kanji du palier en cours révélé pendant la lecture SHALL être signalé comme révélé et arriver sans note. Toutes les notes, dont « je le connais » pour une révélation par erreur, SHALL lui être permises.

#### Scenario: Kanji révélé
- **WHEN** l'écran de fin s'ouvre et que 車 a été révélé
- **THEN** 車 est signalé comme révélé et n'a aucune note

#### Scenario: Révélation par erreur
- **WHEN** la personne note « je le connais » le kanji 車, qu'elle avait révélé par erreur
- **THEN** 車 est noté « je le connais » et reste signalé comme révélé

### Requirement: Traduction en récapitulatif
L'écran de fin SHALL afficher la traduction du texte, en récapitulatif. C'est le seul endroit où elle apparaît.

#### Scenario: Ouverture de l'écran de fin
- **WHEN** l'écran de fin du texte n5-0001 s'ouvre
- **THEN** la traduction de n5-0001 est affichée

### Requirement: Bilan de lecture
Une fois chaque kanji du palier en cours noté, l'écran de fin SHALL produire le bilan de la lecture : l'identifiant du texte et, pour chaque kanji du palier en cours, sa note et s'il a été révélé. Le bilan SHALL être enregistré dans la progression quand la personne passe au texte suivant.

#### Scenario: Bilan complet
- **WHEN** 車 a été révélé et noté « moyen », et que 山 n'a pas été révélé et est resté « je le connais »
- **THEN** le bilan donne 車 noté « moyen » et révélé, et 山 noté « je le connais » et non révélé

#### Scenario: Progression inchangée
- **WHEN** le bilan est produit, et que la personne n'a pas encore cliqué sur « Texte suivant »
- **THEN** la progression de la personne est encore la même qu'avant la lecture

#### Scenario: Bilan enregistré
- **WHEN** la personne clique sur « Texte suivant » après avoir noté 車 « moyen »
- **THEN** la progression donne 車 « à revoir », avec « moyen » comme dernière note

#### Scenario: Kanji d'un palier passé hors du bilan
- **WHEN** une personne N4 termine un texte qui contient le kanji N5 人
- **THEN** le bilan ne contient pas 人

### Requirement: Texte suivant
Un bouton « Texte suivant » SHALL rester indisponible tant qu'un kanji du palier en cours n'a pas de note. Il SHALL ouvrir le texte suivant du paquet et, après le dernier texte du paquet, le premier texte d'un nouveau paquet. Ce passage reste provisoire, en attendant la carte.

#### Scenario: Kanji révélé pas encore noté
- **WHEN** 車 a été révélé et n'a pas encore de note
- **THEN** le bouton « Texte suivant » est indisponible

#### Scenario: Passage au texte suivant
- **WHEN** tous les kanji du palier en cours ont une note et que la personne clique sur « Texte suivant » à la fin du 1ᵉʳ texte du paquet
- **THEN** le 2ᵉ texte du paquet s'affiche, sans aucun mot révélé

#### Scenario: Après le dernier texte
- **WHEN** la personne clique sur « Texte suivant » à la fin du dernier texte du paquet
- **THEN** le premier texte d'un nouveau paquet s'affiche, sans bilan de session

### Requirement: Kanji des paliers passés
Un kanji d'un niveau inférieur à celui de la personne SHALL apparaître sur l'écran de fin en plus petit que les kanji du palier en cours, avec sa fiche et la mention « acquis » suivie de son niveau. Il SHALL n'avoir aucune note.

#### Scenario: Kanji N5 dans un texte N4
- **WHEN** l'écran de fin s'ouvre pour une personne N4, après un texte qui contient le kanji N5 人
- **THEN** 人 apparaît en plus petit, avec sa fiche et la mention « acquis N5 », sans note à choisir

### Requirement: Récapitulatif dans la fenêtre
L'écran de fin SHALL tenir dans la fenêtre sans faire défiler la page. Les kanji notés SHALL être présentés en grille de tuiles, chacune avec la fiche compacte du kanji et ses trois notes. La grille SHALL prendre autant de colonnes que la largeur le permet. Dans une fenêtre trop basse, seul le papier de l'écran de fin peut défiler.

#### Scenario: Texte de 9 kanji dans une fenêtre de 1280 × 720
- **WHEN** l'écran de fin d'un texte de 9 kanji s'ouvre dans une fenêtre de 1280 × 720 px
- **THEN** tout l'écran de fin est visible, sans défilement

#### Scenario: Tuile d'un kanji
- **WHEN** l'écran de fin présente le kanji 車
- **THEN** sa tuile montre 車, ses lectures, son sens et ses trois notes

### Requirement: Revenir à la carte
Sous la traduction, à côté de « Texte suivant », un bouton « Revenir à la carte » SHALL rester indisponible tant qu'un kanji du palier en cours n'a pas de note. Il SHALL enregistrer le bilan de la lecture, comme « Texte suivant », puis mener à la carte de navigation.

#### Scenario: Kanji pas encore noté
- **WHEN** 車 a été révélé et n'a pas encore de note
- **THEN** le bouton « Revenir à la carte » est indisponible

#### Scenario: Bilan enregistré avant la pause
- **WHEN** la personne note 車 « je ne le connais pas », puis clique sur « Revenir à la carte »
- **THEN** la progression donne 車 « à revoir » avec « je ne le connais pas », et la carte montre tout le Japon avec les étiquettes des sections

#### Scenario: Actions sous le récapitulatif
- **WHEN** l'écran de fin s'ouvre
- **THEN** « Revenir à la carte », « Kana », « Kanji-dex » et « Texte suivant » sont sous la traduction

### Requirement: Raccourcis vers les autres lieux
À côté de « Revenir à la carte », deux raccourcis « Kana » et « Kanji-dex » SHALL rester indisponibles tant qu'un kanji du palier en cours n'a pas de note. Chacun SHALL enregistrer le bilan de la lecture, comme « Texte suivant », puis mener au lieu choisi en passant par la carte entière.

#### Scenario: Raccourci indisponible
- **WHEN** 車 a été révélé et n'a pas encore de note
- **THEN** les raccourcis « Kana » et « Kanji-dex » sont indisponibles

#### Scenario: Bilan enregistré avant le trajet
- **WHEN** la personne note 車 « moyen », puis clique sur « Kana »
- **THEN** la progression donne 車 « à revoir » avec « moyen », la caméra passe par la carte entière, puis la feuille Kana s'affiche sur Hokkaido
