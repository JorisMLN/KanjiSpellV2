# Proposal

## Why

Le concept prévoit un daily et une streak pour fidéliser : on revient chaque jour lire un peu. La progression a déjà un champ `streak`, mais rien ne le met à jour ni ne l'affiche. La personne a tranché le point ouvert : un texte lu valide la journée, et la streak n'est qu'un chiffre qui atteste de l'assiduité. Les points et les ligues viendront plus tard. C'est le quatrième morceau de la phase 4 de la roadmap.

## What Changes

- **Un texte lu valide la journée.** Le premier bilan enregistré dans la journée, en heure locale, valide le jour. Les textes suivants du même jour ne changent rien.
- **La streak compte les jours validés d'affilée.**
  - Valider le lendemain du dernier jour validé l'augmente de 1.
  - Après un jour sans texte, elle repart à 1.
  - Elle reste dans la progression, comme aujourd'hui : le nombre de jours et le dernier jour validé.
- **Une streak perdue n'est pas grave.** Elle n'est pas rappelée, et elle disparaît de l'affichage. Ne pas avoir encore lu aujourd'hui ne la casse pas : la veille suffit à la garder.
- **Un compteur sur la carte de navigation** : « 5 jours d'affilée », dans le coin bas gauche, avec les étiquettes des sections. Il est masqué quand la streak est à 0.
- **L'écran de fin du premier texte du jour** dit « Journée validée · 5 jours d'affilée ». Les écrans de fin suivants du même jour ne le disent pas.
- **Pas de points** : le barème et les ligues sont notés dans le concept pour plus tard.

Hors périmètre :
- les points, les ligues, les badges et les paliers de streak ;
- un gel ou un rattrapage de la streak ;
- le profil, qui pourra aussi afficher la streak, et l'à-propos ;
- le responsive et le tactile ;
- la direction artistique définitive.

## Capabilities

### New Capabilities
- `journee-et-streak` : la validation de la journée par un texte lu, le calcul de la streak, son compteur sur la carte et l'annonce sur l'écran de fin.

### Modified Capabilities
<!-- Aucune : la progression porte déjà la streak (exigence « Streak » de progression-apprenant), et son format ne change pas. -->

## Impact

- `front/src/app/core/learning/` : la streak en fonctions pures.
- `front/src/app/core/learning-loop.service.ts` : la streak mise à jour à chaque bilan, et ce qu'en affichent la carte et l'écran de fin.
- `front/src/app/views/reading/` : l'annonce sur l'écran de fin.
- `front/src/app/views/map/` : le compteur sur la carte de navigation.
- `front/README.md` : la journée et la streak.
