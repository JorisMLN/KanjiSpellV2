# Proposal

## Why

La phase 3 de la roadmap fait de la carte du Japon la navigation du site, sans header ni menu. Aujourd'hui, la carte sert de décor à la lecture, et la seule action qu'elle porte est un bouton pour reprendre la lecture. Ce change pose la navigation : chaque île est une section, et la caméra va d'un lieu à l'autre, comme le décrit concept.md. Les contenus des sections Kana et Kanji-dex viendront en phase 4. Leurs lieux existent dès maintenant, pour que toute la navigation soit en place et se teste.

## What Changes

- **Une étiquette par île sur la carte de navigation.** Quand on revient à la carte entière, trois étiquettes sont posées sur les îles : « Lecture » sur Honshu, à l'emplacement de Tokyo, « Kana » sur Hokkaido, « Kanji-dex » sur Kyushu. Elles remplacent le bouton « Reprendre la lecture ». **BREAKING** pour la spec : ce bouton disparaît.
- **Un clic sur une étiquette ouvre la section.** La caméra zoome sur l'île et floute la carte :
  - « Lecture » zoome sur le Kantō et ouvre le texte suivant, comme le faisait « Reprendre la lecture » ;
  - « Kana » zoome sur Hokkaido, « Kanji-dex » sur Kyushu.
- **Des lieux « bientôt » pour Hokkaido et Kyushu.** Une feuille de papier donne le nom de la section et dit « Bientôt ». Le contenu arrivera en phase 4.
- **Revenir à la carte depuis Hokkaido et Kyushu**, de trois façons :
  - un bouton « Revenir à la carte » sur la feuille ;
  - un clic sur la carte floutée, autour de la feuille ;
  - la touche Échap.
- **Des raccourcis d'un lieu à l'autre.** La feuille de chaque lieu propose des liens vers les deux autres lieux. Sous le récapitulatif de lecture, « Kana » et « Kanji-dex » se placent à côté de « Revenir à la carte » et enregistrent le bilan, comme lui. Le trajet passe par la carte : la caméra dézoome jusqu'à la carte entière, puis zoome sur le nouveau lieu.
- **Rien ne change à l'arrivée.** Après la carte d'accueil, la lecture commence directement, sans passer par la navigation. La carte d'accueil ne revient pas quand on retourne à la lecture.

Hors périmètre :
- la connexion simulée, dernier morceau de la phase 3, pour un change suivant ;
- le contenu des sections Kana et Kanji-dex, en phase 4 ;
- les points ouverts de concept.md : la place du profil et de l'à-propos, l'évolution de la carte, l'enchaînement des textes, la direction artistique ;
- le responsive et le tactile, qui relèvent de la phase mobile.

## Capabilities

### New Capabilities
- `navigation-carte` : la carte comme navigation :
  - les étiquettes des sections sur les îles ;
  - l'ouverture d'une section ;
  - les lieux à venir ;
  - le retour à la carte depuis un lieu ;
  - les raccourcis d'un lieu à l'autre.

### Modified Capabilities
- `carte-japon` :
  - la vue d'ensemble s'affiche aussi sur la carte de navigation et pendant le trajet d'un lieu à l'autre ;
  - la caméra zoome aussi sur Hokkaido et Kyushu ;
  - les mouvements de caméra valent pour tous les lieux ;
  - la pause sur la carte et son bouton « Reprendre la lecture » sont retirés, au profit de `navigation-carte`.
- `ecran-fin-lecture` :
  - « Revenir à la carte » mène à la carte de navigation ;
  - les raccourcis « Kana » et « Kanji-dex » s'ajoutent sous le récapitulatif.

## Impact

- `front/src/app/views/map/` :
  - les lieux, leurs points visés et leurs étiquettes ;
  - le composant de carte, qui reçoit un lieu au lieu d'un mode et pose les étiquettes ;
  - une nouvelle page racine, qui tient le lieu où l'on est et les trajets entre les lieux.
- `front/src/app/views/reading/` :
  - l'état de la lecture quitte la page de lecture pour un service, afin de survivre aux allers-retours entre les lieux ;
  - l'écran de fin reçoit les raccourcis.
- Un composant de feuille « bientôt » pour Hokkaido et Kyushu.
- `front/src/app/app.routes.ts` : la route par défaut ouvre la nouvelle page racine.
- `front/src/styles/` : le style de la feuille de papier est partagé.
- `front/README.md` : la section « Essayer la lecture » décrit la navigation.
- Aucune nouvelle dépendance npm.
