# Proposal

## Why

La carte doit porter deux dernières sections : un profil, où l'on se retrouve et d'où l'on se déconnecte, et un à-propos qui explique l'application. La personne a choisi leurs places : le profil au Kansai, l'à-propos à Shikoku. Le bouton « Se déconnecter », provisoire sur la carte de navigation, trouve sa place définitive dans le profil. C'est le dernier morceau de la phase 4 de la roadmap.

## What Changes

- **Deux nouveaux lieux sur la carte de navigation** : « Profil » sur le Kansai et « À propos » sur Shikoku, avec leur étiquette, leur zoom et la feuille de lieu habituelle.
- **Les raccourcis restent entre les trois lieux principaux** : Lecture, Kana et Kanji-dex. Le profil et l'à-propos s'ouvrent par leur étiquette sur la carte. Leurs feuilles proposent « Revenir à la carte » et les trois lieux principaux. Les autres feuilles et l'écran de fin ne les proposent pas.
- **Le profil** montre :
  - l'avatar et le pseudo ;
  - le niveau actuel et le niveau de départ ;
  - la streak en cours ;
  - les kanji du palier : acquis, à revoir et nouveaux ;
  - le bouton « Se déconnecter ».
- **L'avatar se choisit dans le profil**, parmi les dix d'EvenSpell : deux oiseaux, deux chats, deux chiens, deux poissons et deux insectes.
  - Le choix s'enregistre au clic, sans bouton de validation, et un cerclage marque l'avatar choisi.
  - Avant le premier choix, l'avatar est un cercle vide.
  - Chaque compte garde son avatar.
- **« Se déconnecter » quitte la carte de navigation** pour le profil.
- **L'à-propos**, sur le modèle des cartes de l'à-propos de 72kou :
  - une courte introduction ;
  - quatre cartes étroites : la méthode, le fonctionnement, le statut du projet et les crédits.

  Chaque carte a un titre en kanji vertical, avec sa lecture en hiragana et son nom en français. Son texte est en français, et son fond est une aquarelle de 72kou.

Hors périmètre :
- un changement de pseudo, ou des avatars choisis à l'inscription ;
- les points, les ligues et les badges ;
- le responsive et le tactile ;
- la direction artistique définitive : les pages n'ont qu'à être utilisables.

## Capabilities

### New Capabilities
- `profil` : le lieu Profil, ce qu'il montre de la personne, le choix de l'avatar et la déconnexion.
- `a-propos` : le lieu À propos et ses cartes.

### Modified Capabilities
- `navigation-carte` :
  - cinq étiquettes ;
  - l'ouverture du profil et de l'à-propos ;
  - le retour à la carte depuis tous les lieux ;
  - des raccourcis limités aux lieux principaux.
- `carte-japon` : le zoom sur le Kansai et sur Shikoku.
- `connexion` : la déconnexion se fait depuis le profil.

## Impact

- `front/src/app/views/map/` :
  - les lieux et leurs points (`places.ts`) ;
  - les raccourcis ;
  - la page de carte, sans le bouton de déconnexion.
- `front/src/app/core/` :
  - l'avatar du compte, gardé dans le navigateur ;
  - le résumé des kanji du palier, en fonction pure.
- `front/src/app/views/profile/`, `views/about/` et un composant d'avatar.
- `front/public/avatars/` et `front/public/about/` : les images copiées d'EvenSpell et de 72kou.
- `front/README.md` : le profil, l'à-propos et la clé de l'avatar.
