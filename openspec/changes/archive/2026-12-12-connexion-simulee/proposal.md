# Proposal

## Why

Le concept demande un compte pour retenir le niveau, les kanji et la progression de chaque personne, avec un champ de connexion posé sur le papier blanc de la carte. Le backend n'arrivera qu'en phase 5. En simulant la connexion dans le front, on peut juger dès maintenant le parcours d'arrivée complet, de la connexion à la lecture en passant par la carte d'accueil. C'est le dernier morceau de la phase 3 de la roadmap.

## What Changes

- **Une page de connexion sur la carte voilée.** Sans compte connecté, la carte montre tout le Japon sous un voile flou et nacré. Au centre de la fenêtre, un bloc rectangulaire vertical porte le logo KanjiSpell, puis un champ « Ton pseudo » et un bouton « Entrer ». Toute valeur non vide est acceptée : rien n'est vérifié. Il n'y a ni mot de passe ni e-mail.
- **La connexion lance le parcours habituel** : la carte d'accueil, puis la lecture.
- **La session est gardée dans le navigateur.** À la visite suivante, on ne se reconnecte pas.
- **Un bouton provisoire « Se déconnecter »** sur la carte de navigation. Il ramène au champ de connexion. Sa place définitive viendra avec le profil, en phase 4.
- **Une progression par compte.** Chaque compte a sa propre progression et son propre kanji du jour, gardés dans le navigateur.
  - Un compte est reconnu par son pseudo, sans tenir compte des majuscules ni des espaces autour.
  - Un nouveau compte part de la progression du mock, et sa carte d'accueil dit « Bienvenue ».
  - Un compte qui revient retrouve sa progression, et sa carte d'accueil dit « Re-bienvenue ».
- **BREAKING pour les données locales.** La progression et le kanji du jour gardés sans compte, sous `kanjispell.progress` et `kanjispell.daily`, ne sont plus lus. Le premier compte part du mock.

Hors périmètre :
- l'inscription, avec le disclaimer sur les kana, la question de niveau et l'explication de la révélation, en phase 4 ;
- le profil et la place définitive de la déconnexion, qui sont un point ouvert de concept.md ;
- une vraie authentification, en phase 5 ;
- le responsive et le tactile, qui relèvent de la phase mobile.

## Capabilities

### New Capabilities
- `connexion` : la connexion simulée par pseudo, la session gardée, une progression par compte, la déconnexion.

### Modified Capabilities
- `progression-apprenant` : la progression gardée dans le navigateur est celle du compte connecté.
- `kanji-du-jour` :
  - la carte d'accueil vient après la connexion ;
  - « Bienvenue » et « Re-bienvenue » dépendent du compte ;
  - le kanji du jour est gardé par compte.
- `carte-japon` : pendant la connexion, la vue d'ensemble est couverte d'un voile flou et nacré.
- `navigation-carte` :
  - la lecture commence aussi directement après une connexion ;
  - les étiquettes des sections sont absentes pendant la connexion.

## Impact

- `front/src/app/core/` :
  - un service du compte connecté ;
  - les clés du stockage local de la progression et du kanji du jour, propres à chaque compte ;
  - la boucle d'apprentissage, qui vit le temps d'une session.
- `front/src/app/views/` :
  - une page de connexion ;
  - une page d'accueil qui choisit entre la connexion et la carte ;
  - le bouton de déconnexion sur la carte de navigation.
- `front/public/brand/logo-full.png` : une copie du logo `Assets/logo_full_1024.png`, servie avec le front. Le dossier `Assets` est ignoré par git.
- `front/src/app/app.routes.ts` : la route par défaut ouvre la page d'accueil.
- `front/README.md` : la connexion, les clés du stockage et la façon de repartir de zéro.
- Aucune nouvelle dépendance npm.
