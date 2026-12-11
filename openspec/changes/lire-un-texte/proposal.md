# Proposal

## Why

Tout le concept repose sur une hypothèse : lire un court texte et ne révéler un kanji qu'en cas d'hésitation est agréable et utile. La phase 1 de la roadmap la met à l'épreuve, avant la boucle d'apprentissage, la carte et le backend. Le socle de la phase 0 (projet Angular, format des données, services) est prêt, mais l'application n'affiche encore rien.

## What Changes

- **Afficher un texte** de la bibliothèque mockée, ligne par ligne, sans lecture ni traduction visibles.
- **Révéler un mot** : au survol de la souris, le mot à kanji vibre. Il faut rester 1 seconde dessus pour afficher sa lecture au-dessus du mot, et la fiche de chacun de ses kanji (on'yomi, kun'yomi, sens). Si la souris part avant, rien n'est révélé. Dans un mot de plusieurs kanji (今日), tous ses kanji comptent comme révélés.
- **« Terminer la lecture »**, puis l'**écran de fin** :
  - tous les kanji du texte, chacun avec sa fiche et une note à 3 niveaux, « je le connais », « moyen », « je ne le connais pas » ;
  - les kanji non révélés sont déjà notés « je le connais », et la note reste modifiable ;
  - les kanji révélés sont signalés, et la personne doit les noter ;
  - la traduction du texte, en récapitulatif.
- **Bouton « Texte suivant », provisoire** : il passe au texte suivant de la bibliothèque, dans l'ordre, et revient au premier après le dernier. La carte de la phase 3 le remplacera ; l'enchaînement des textes reste un point ouvert de concept.md.
- **Le bilan de lecture** (note et révélation de chaque kanji) est calculé mais pas enregistré : la progression s'écrira en phase 2.
- **Quelques textes N5 de plus** dans les mocks, pour tester sur une poignée de textes.

Hors périmètre :
- l'appui long sur écran tactile, et tout le responsive et le mobile : un autre agent s'en charge ;
- l'enregistrement de la progression, la table des kanji à revoir, l'acquisition, le choix du paquet de 3 textes (phase 2) ;
- la carte, les mouvements de caméra, la connexion (phase 3) ;
- la direction artistique définitive des textes et de l'écran de fin, qui reste un point ouvert : le style de cette phase est sobre et provisoire.

## Capabilities

### New Capabilities
- `lecture-texte` : l'affichage d'un texte, la révélation d'un mot en tenant une seconde, le suivi des kanji révélés pendant la lecture, et la fin de la lecture.
- `ecran-fin-lecture` : l'écran qui suit la lecture, avec la notation des kanji à 3 niveaux, la traduction en récapitulatif, le bilan de lecture et le passage au texte suivant.

### Modified Capabilities
_Aucune : les capacités de la phase 0 (`catalogue-kanji`, `bibliotheque-textes`, `progression-apprenant`) ne changent pas. Les nouveaux textes mockés respectent leur format._

## Impact

- `front/src/app/` : une première page, la lecture, avec ses composants, et la route par défaut qui l'affiche.
- `front/public/mock/texts.json` et `kanji.json` : quelques textes N5 et les kanji qu'ils demandent.
- Le catalogue et les textes sont lus par les services de la phase 0. La progression n'est pas utilisée.
- Une dépendance npm : `@fontsource-variable/noto-serif-jp`, la police Noto Serif JP hébergée avec le front (licence OFL-1.1).
