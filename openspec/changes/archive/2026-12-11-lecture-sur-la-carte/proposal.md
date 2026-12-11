# Proposal

## Why

La phase 3 de la roadmap fait de la carte du Japon l'interface du site. Une première tranche a été faite directement, en essayant le rendu à l'écran avec la personne : la carte en fond, le zoom sur le Kantō pendant la lecture, un récapitulatif de fin qui tient dans la fenêtre, et le retour à la carte. Ce change l'inscrit dans les specs. Le code existe déjà, et les tâches décrivent ce qui a été fait et vérifié.

## What Changes

- **La carte du Japon en fond**, fixe derrière toute l'interface : l'illustration `withOkinawa` des assets. Elle couvre toujours toute la fenêtre, sans zone vide, quelle que soit sa taille.
- **Vue d'ensemble hors lecture.** Pendant la carte d'accueil, le chargement et les messages, la carte montre tout le Japon, nette. Les îles principales, sans Okinawa, sont centrées autant que possible sans créer de vide.
- **Zoom sur le Kantō pendant la lecture.** Pendant la lecture et sur l'écran de fin, la caméra zoome sur le Kantō et floute la carte. Le texte et l'écran de fin sont posés sur une feuille de papier.
- **Mouvements de caméra animés.** Ils sont immédiats quand le système demande de réduire les animations.
- **Un récapitulatif de fin qui tient dans la fenêtre :**
  - les kanji sont en grille de tuiles, chacune avec une fiche compacte et ses trois notes ;
  - il y a autant de colonnes que la largeur le permet ;
  - les actions sont sous la traduction.
- **« Revenir à la carte »**, à côté de « Texte suivant » sous le récapitulatif :
  - il enregistre le bilan et dézoome sur tout le Japon ;
  - un bouton « Reprendre la lecture », posé sur Tokyo, zoome de nouveau et ouvre le texte suivant.

Hors périmètre, pour la suite de la phase 3 :
- la carte comme navigation, avec les îles comme sections : Honshu, Hokkaido, Kyushu ;
- les mouvements de caméra entre ces lieux ;
- la connexion simulée ;
- les points ouverts de concept.md : profil et à propos, évolution de la carte, passage d'un texte au suivant, direction artistique.

Hors périmètre aussi : le responsive et le tactile, qui relèvent de la phase mobile, et la direction artistique définitive. Le papier et les tuiles gardent un style provisoire.

## Capabilities

### New Capabilities
- `carte-japon` : la carte du Japon en fond et sa caméra :
  - couverture de la fenêtre sans vide ;
  - vue d'ensemble centrée sur les îles principales ;
  - zoom flouté sur le Kantō en lecture, avec le texte sur papier ;
  - mouvements animés ;
  - pause sur la carte et reprise depuis Tokyo.

### Modified Capabilities
- `ecran-fin-lecture` : le récapitulatif tient dans la fenêtre, en grille de tuiles. Une action « Revenir à la carte » s'ajoute à « Texte suivant », sous la traduction.

## Impact

- `front/public/map/japan-with-okinawa.png` : une copie de l'illustration, servie avec le front. Le dossier `MapAssets` est ignoré par git. L'image pèse 2,4 Mo.
- `front/src/app/views/map/` : le calcul de caméra, en fonctions pures, et le composant de carte.
- `front/src/app/views/reading/` :
  - la page de lecture : la carte, le papier, la pause sur la carte ;
  - l'écran de fin : les tuiles et la nouvelle action ;
  - la fiche de kanji : sa variante compacte.
- `front/src/styles.scss` : aucun fond CSS. La carte passe par le composant.
- Aucune nouvelle dépendance npm.
