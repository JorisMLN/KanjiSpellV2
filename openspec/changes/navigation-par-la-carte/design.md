# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans la spec `navigation-carte` et dans les deltas de `carte-japon` et `ecran-fin-lecture`.

État du front à la fin du change `lecture-sur-la-carte` :
- **La route par défaut ouvre `ReadingPage`.** La page porte tout :
  - le chargement de la bibliothèque et de la progression ;
  - la carte d'accueil ;
  - le paquet et l'enregistrement des bilans ;
  - la carte du Japon (`JapanMap`), dont elle choisit le mode, `overview` ou `reading` ;
  - la pause sur la carte, avec le bouton « Reprendre la lecture » projeté à Tokyo.
- **`JapanMap`** cadre l'image avec les fonctions pures de `camera.ts`, `frame` et `project`. Elle a deux vues fixes, dans `VIEWS`, et une seule ancre, Tokyo, qui reçoit le contenu projeté.
- **`EndScreen`** émet `next` et `backToMap`, chacune avec le bilan de la lecture.
- **La durée du mouvement de caméra**, 900 ms, n'est écrite que dans `japan-map.scss`.

Points mesurés sur l'image de 1536 × 1024 px, en repérant les pixels du papier crème. Ce sont les centres de gravité des terres :
- **Hokkaido** : (1076, 266), pour un cadre de x 994 → 1159 et y 184 → 317 ;
- **Kyushu** : (577, 614), pour un cadre de x 521 → 639 et y 559 → 685.

Les points déjà mesurés restent :
- les îles principales en (855, 450) ;
- le Kantō en (925, 520) ;
- Tokyo en (922, 528).

## Goals / Non-Goals

**Goals:**
- **Un lieu par section, décrit à un seul endroit** : son étiquette, son point visé, son zoom et l'ancre de son étiquette. Les sections de la phase 4 n'auront qu'à remplacer la feuille « bientôt ».
- **La page racine ne fait que naviguer.** La lecture garde sa logique, et la carte garde sa caméra.

**Non-Goals:**
- **Une adresse par lieu**, et donc le bouton « précédent » du navigateur. La navigation reste interne, sur une seule route.
- **Déplacer le focus du clavier** à l'arrivée dans un lieu.
- **Le contenu des sections Kana et Kanji-dex.**

## Decisions

### 1. Les lieux en un seul endroit : `views/map/places.ts`

Ce fichier déclare :
- **`Place`** : `'reading' | 'kana' | 'kanji-dex'` ;
- **`View`** : `Place | 'overview'` ;
- **`PLACES`**, qui donne pour chaque lieu :

| Lieu | Étiquette | Point visé | Zoom | Ancre de l'étiquette |
|---|---|---|---|---|
| `reading` | « Lecture » | Kantō (925, 520) | 6 | Tokyo (922, 528) |
| `kana` | « Kana » | Hokkaido (1076, 266) | 6 | Hokkaido (1076, 266) |
| `kanji-dex` | « Kanji-dex » | Kyushu (577, 614) | 6 | Kyushu (577, 614) |

- **`OVERVIEW`** : les îles principales, zoom 1.
- **`otherPlaces(place)`** : les deux autres lieux, dans l'ordre de `PLACES`. Les raccourcis de l'écran de fin et des feuilles « bientôt » s'en servent.

Pourquoi :
- les étiquettes, les liens et la caméra lisent les mêmes données : un nom de section ne s'écrit qu'une fois ;
- le zoom 6 de Hokkaido et Kyushu reprend celui que la personne a choisi pour le Kantō, et il se règle lieu par lieu dans ce tableau.

`VIEWS` et `TOKYO` quittent `japan-map.ts`.

### 2. `JapanMap` : une vue, des étiquettes

- **Le mode devient une vue.** L'entrée `mode: MapMode` devient `view: View`. La caméra vise `OVERVIEW` ou le lieu de `PLACES`.
- **Le flou s'applique à tout lieu**, pas seulement à la lecture. La classe d'hôte `reading` devient `zoomed`, posée dès que la vue n'est pas `overview`.
- **Les étiquettes.** Une entrée `labels = input(false)` et une sortie `open = output<Place>()` s'ajoutent. Quand `labels` est vrai, la carte pose un bouton par lieu de `PLACES`, à l'emplacement projeté de son ancre. Le bouton porte l'étiquette du lieu, et un clic émet le lieu.
  - Les étiquettes apparaissent en fondu une fois la caméra arrivée, comme le bouton de Tokyo aujourd'hui.
  - La projection de contenu à Tokyo, `<ng-content>`, disparaît.
- **Une seule durée de mouvement.** `japan-map.ts` exporte `CAMERA_MOVE_MS = 900`. L'hôte l'expose en propriété CSS `--camera-move`, et `japan-map.scss` s'en sert pour la transition et le délai d'apparition des étiquettes. La page racine utilise la même constante pour le trajet.

Alternative : laisser la carte ignorer les sections et projeter trois contenus, un par île. Rejetée : il faudrait trois emplacements nommés, et chaque appelant devrait connaître la liste des îles. La carte est l'interface des lieux, et poser leurs étiquettes lui revient.

### 3. L'état de la lecture dans un service : `core/learning-loop.service.ts`

`LearningLoopService` est fourni à la racine. Il reprend de `ReadingPage` :
- le chargement ;
- la carte d'accueil ;
- le paquet et la position dans le paquet ;
- l'enregistrement des bilans.

Il expose :
- en lecture seule, les signaux `library`, `progress`, `error`, `welcome` et `currentText` ;
- `reading`, un signal calculé : vrai quand un texte est à lire, c'est-à-dire bibliothèque chargée, sans erreur, sans carte d'accueil, avec un texte courant ;
- `dismissWelcome()` ;
- `record(result)`, qui enregistre le bilan puis avance dans le paquet ou en tire un nouveau.

Le chargement démarre à la création du service, comme il démarrait à la création de la page.

Pourquoi :
- `ReadingPage` est détruite quand on quitte le lieu de lecture. Son état doit survivre : la position dans le paquet, et la carte d'accueil déjà partie, qui ne doit pas revenir ;
- la page racine a besoin de `reading` pour choisir la caméra.

Alternative : garder `ReadingPage` montée et cachée hors du lieu de lecture. Rejetée : la page racine devrait quand même lire son état pour la caméra, et une page cachée continue d'exister et d'écouter.

Ce qui ne bouge pas :
- `revealed`, l'écran de fin ouvert, reste dans `ReadingPage`. On ne quitte la lecture que par l'écran de fin, et ses actions enregistrent le bilan avant de partir ;
- le service porte le nom de la boucle d'apprentissage de la phase 2. C'est la partie qui interrogera l'API en phase 5.

### 4. `ReadingPage` : la lecture seule

La page lit le service et affiche, comme aujourd'hui :
- le message d'erreur ;
- la carte d'accueil ;
- la feuille avec le texte ou l'écran de fin ;
- le palier sans texte ;
- le chargement.

Elle perd la carte, `paused`, `resume()` et `mapMode`. Elle gagne une sortie `leave = output<View>()` :
- **« Texte suivant »** appelle `record`, puis ferme l'écran de fin ;
- **les autres actions de l'écran de fin** appellent `record`, ferment l'écran de fin, puis émettent `leave` avec la destination.

### 5. `EndScreen` : une sortie pour partir

La sortie `backToMap` devient `leave = output<Departure>()`, avec `Departure = { result: ReadingResult; to: View }`.

Sous la traduction, dans cet ordre :
- « Revenir à la carte », qui part vers `overview` ;
- un bouton par lieu de `otherPlaces('reading')`, avec l'étiquette du lieu, soit « Kana » et « Kanji-dex » ;
- « Texte suivant ».

Tous restent indisponibles tant qu'un kanji du palier n'a pas de note. `emitResult` sert toujours aux deux sorties.

### 6. La feuille « bientôt » : `views/map/coming-soon.ts`

`ComingSoon` reçoit `place = input.required<Place>()` et émet `leave = output<View>()`. Elle affiche :
- une feuille de papier avec l'étiquette du lieu en titre et « Bientôt » ;
- le bouton « Revenir à la carte » ;
- un bouton par lieu de `otherPlaces(place)`.

L'hôte occupe toute la fenêtre et centre la feuille, comme `ReadingPage`. Les deux autres façons de revenir à la carte passent par lui :
- **un clic sur l'hôte lui-même**, hors de la feuille, émet `leave('overview')`. Un clic dont la cible est dans la feuille ne fait rien ;
- **la touche Échap**, écoutée sur le document tant que la feuille existe, émet `leave('overview')`.

Le style de la feuille devient un mixin `sheet` dans `styles/_theme.scss`, partagé par `ReadingPage` et `ComingSoon`.

### 7. La page racine : `views/map/map-page.ts`

`MapPage` remplace `ReadingPage` sur la route par défaut. Elle tient deux signaux :
- `place`, de type `View`, qui part de `'reading'` : à l'arrivée, la lecture commence directement ;
- `travelling`, vrai pendant le trajet d'un lieu à un autre.

Elle en calcule :
- **`mapView`** : `'reading'` si `place` vaut `'reading'` et que le service dit `reading`, sinon `'overview'` pour le lieu de lecture, et `place` pour les autres lieux et la vue d'ensemble ;
- **`labels`** : vrai si `place` vaut `'overview'` et que l'on n'est pas en trajet.

Elle affiche :
- la carte : `<app-japan-map [view]="mapView()" [labels]="labels()" (open)="goTo($event)" />` ;
- selon `place` : `<app-reading-page (leave)="goTo($event)" />`, `<app-coming-soon [place] (leave)="goTo($event)" />`, ou rien pour la vue d'ensemble.

`goTo(target)` :
- **D'un lieu à un autre lieu, sans animations réduites** : `place` passe à `'overview'` et `travelling` à vrai. Après `CAMERA_MOVE_MS`, `travelling` repasse à faux et `place` prend la cible. Le contenu du nouveau lieu s'affiche alors, pendant que la caméra zoome.
- **Sinon**, `place` prend directement la cible.
- **Un trajet en attente** est annulé à la destruction de la page. Pendant le trajet, rien ne permet de lancer un autre `goTo` : ni feuille, ni étiquette.

Un jeton `REDUCED_MOTION` s'ajoute à `core/tokens.ts`, comme `RANDOM` et `TODAY` :
- c'est un booléen, lu une fois ;
- sa valeur par défaut interroge `matchMedia('(prefers-reduced-motion: reduce)')`, et vaut faux si `matchMedia` n'existe pas, comme dans jsdom ;
- les tests le fixent.

Pourquoi le trajet est dans la page racine, et non dans la carte : c'est la page qui décide quand retirer une feuille et quand afficher la suivante. La carte reste une vue sans état de navigation.

### 8. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord.

**`places`** : `otherPlaces`.

**`JapanMap`** :
- la transformation par vue, en 1024 × 768 :
  - `overview` : `translate(-128px) scale(0.75)`, inchangée ;
  - `reading` : `translate(-3650.5px, -1956px) scale(4.5)`, inchangée ;
  - `kana` : `translate(-4330px, -813px) scale(4.5)` ;
  - `kanji-dex` : `translate(-2084.5px, -2379px) scale(4.5)` ;
- le flou dans les lieux, et son absence en vue d'ensemble ;
- les étiquettes, posées aux ancres projetées en vue d'ensemble en 1024 × 768 :
  - « Lecture » à (563,5 ; 396) ;
  - « Kana » à (679 ; 199,5) ;
  - « Kanji-dex » à (304,75 ; 460,5) ;
- l'absence d'étiquettes quand `labels` est faux, et l'émission de `open` au clic.

**`LearningLoopService` et `ReadingPage`** :
- Les tests actuels de `reading-page.spec.ts` sur le chargement, la carte d'accueil et le paquet restent tels quels. Ils passent par le service, fourni à la racine avec les mêmes doublures.
- Les tests « carte et conteneur » qui parlent de la carte et de la pause partent dans `map-page.spec.ts`.
- `leave` est émise avec la destination, après l'enregistrement du bilan.

**`EndScreen`** :
- l'ordre des actions ;
- les raccourcis indisponibles tant qu'un kanji n'est pas noté ;
- `leave` avec le bilan et la destination.

**`ComingSoon`** :
- le titre et « Bientôt » ;
- les liens vers les deux autres lieux ;
- `leave('overview')` au bouton, au clic sur l'hôte et à Échap ;
- rien au clic dans la feuille.

**`MapPage`**, avec les doublures de `reading-page.spec.ts` :
- l'arrivée sur la lecture, sans étiquettes ;
- la vue d'ensemble pendant le chargement et la carte d'accueil ;
- le zoom sur le Kantō pendant la lecture ;
- « Revenir à la carte », qui montre les étiquettes ;
- « Lecture », qui montre le texte suivant, sans carte d'accueil ;
- « Kana », qui montre la feuille et la vue `kana` ;
- le trajet de Kana à Kanji-dex, avec des minuteurs simulés : vue d'ensemble, sans feuille ni étiquette, puis Kyushu après `CAMERA_MOVE_MS` ;
- le trajet direct quand `REDUCED_MOTION` est vrai ;
- le raccourci « Kana » de l'écran de fin, qui enregistre le bilan puis fait le trajet.

Le fondu des étiquettes, le flou et les mouvements de caméra se vérifient dans le navigateur, par la session principale.

## Risks / Trade-offs

- **[Le minuteur du trajet et la transition CSS pourraient se désaccorder]** → Une seule constante, `CAMERA_MOVE_MS`, alimente les deux.
- **[`REDUCED_MOTION` est lu une fois]** → Un changement du réglage système pendant la visite n'est pris en compte qu'au rechargement. C'est acceptable pour un réglage aussi rare.
- **[Un clic sur la carte ferme le lieu]** → Seul un clic dont la cible est l'hôte lui-même compte. Un clic dans la feuille, même à côté d'un bouton, ne ferme rien.
- **[Échap est écouté sur tout le document]** → L'écoute n'existe que tant que la feuille « bientôt » est affichée. La lecture n'en a pas.
- **[Le palier sans texte laisse la personne sans étiquettes]** → C'est déjà le cas aujourd'hui, et ce cas ne se produit qu'en fin de bibliothèque mockée. On le laisse.
- **[Le refactor de `ReadingPage` vers le service touche un fichier testé de près]** → Les tests existants de la page restent en place et doivent passer sans modification, hors ceux qui parlent de la carte.
