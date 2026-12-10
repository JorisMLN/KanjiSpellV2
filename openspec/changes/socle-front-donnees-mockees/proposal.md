# Proposal

## Why

La roadmap commence par le front, alimenté par des données mockées, pour valider le concept avant d'écrire un backend. Avant de construire la lecture (phase 1), il faut un projet Angular et un format de données stable. Ce format doit déjà ressembler à ce que le futur backend servira, pour que le passage au vrai back ne demande pas de tout réécrire.

## What Changes

- Création du projet front Angular dans le dépôt, sans aucun écran fonctionnel : une coquille vide prête à accueillir la phase 1.
- Définition du format JSON de trois jeux de données, pensés comme les futures réponses de l'API :
  - le **catalogue des kanji** : caractère, on'yomi, kun'yomi, sens, niveau JLPT ;
  - la **bibliothèque de textes** : texte découpé en lignes et en segments avec leur lecture, kanji contenus, niveau, thème, traduction ;
  - la **progression de la personne** : niveau, statut et compteur de chaque kanji (dont les kanji à revoir), streak.
- Types TypeScript qui décrivent ces formats, et services d'accès qui lisent les fichiers JSON mockés par HTTP, comme ils liront l'API plus tard.
- Un petit jeu de données d'exemple (quelques kanji N5, deux textes, un état de progression) et une validation automatique de sa cohérence.

Hors périmètre :
- tout écran : lecture, révélation, écran de fin, carte, kanji-dex (phases 1 à 4) ;
- les règles d'apprentissage : acquisition, choix des textes, niveau (phase 2) ;
- l'écriture de la progression (sauvegarde dans le navigateur, phase 2) ;
- le backend et l'authentification (phase 5) ;
- la bibliothèque de textes réelle, générée par IA et relue (chantier parallèle) ;
- le responsive et le mobile.

## Capabilities

### New Capabilities
- `catalogue-kanji` : les informations d'un kanji (caractère, lectures, sens, niveau JLPT) et leur mise à disposition pour le front.
- `bibliotheque-textes` : le format d'un texte (lignes, segments avec lecture, kanji contenus, niveau, thème, traduction), sa cohérence avec le catalogue, et sa mise à disposition.
- `progression-apprenant` : l'état d'apprentissage d'une personne (niveau, statut et compteur par kanji, kanji à revoir, streak) et sa lecture par le front.

### Modified Capabilities
_Aucune : c'est le premier change du projet._

## Impact

- Nouveau dossier `front/` à la racine du dépôt : projet Angular 22, avec SCSS et Vitest, comme `72kou/solstice`.
- Nouvelles dépendances npm, limitées à celles d'un projet Angular standard.
- Fichiers JSON mockés servis en statique par le front.
- Aucun coût d'hébergement ni d'exploitation : pas de serveur, pas de base de données.
- Le format choisi conditionne la bibliothèque de textes, qui produira ses fichiers dans ce même format.
