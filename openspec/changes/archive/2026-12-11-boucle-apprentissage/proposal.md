# Proposal

## Why

La phase 1 permet de lire un texte et de noter ses kanji, mais rien n'est retenu : le bilan de lecture est jeté, et les textes défilent dans l'ordre de la bibliothèque. La phase 2 de la roadmap ferme la boucle. Le bilan fait avancer la progression, et la progression choisit les textes suivants. Le but est de vérifier que la progression a du sens d'une session à l'autre, avant la carte et le backend. Les règles de cette boucle viennent d'être tranchées dans concept.md : acquisition immédiate, stockage du seul palier en cours, paliers passés verrouillés, tirage pondéré, pas d'historique des textes lus.

## What Changes

- **Le bilan de lecture est enregistré.**
  - Un kanji du palier en cours noté « je le connais » devient acquis tout de suite.
  - Un kanji noté « moyen » ou « je ne le connais pas » devient « à revoir » et garde cette dernière note.
  - **BREAKING** (format des données) : le statut « en cours » et le compteur de 3 présentations disparaissent.
- **Seul le palier en cours est stocké.** La progression ne contient que les kanji du niveau de la personne, acquis ou à revoir. Un kanji du palier sans ligne est nouveau.
  - Les kanji des niveaux inférieurs sont acquis définitivement. Ils ne sont jamais stockés, et rien n'est enregistré pour eux.
  - **BREAKING** (format des données) : un kanji d'un autre niveau dans la progression rend les données invalides.
- **Passage au palier suivant.** Quand tous les kanji du palier sont acquis, le niveau monte d'un cran et les lignes du palier quitté sont supprimées. Le niveau ne descend jamais.
- **Un paquet de 3 textes, tiré au hasard** parmi les textes du palier :
  - un texte convient s'il contient au moins un kanji à revoir (quand il y en a) et au moins un kanji nouveau (quand il en reste dans le palier) ;
  - le tirage est pondéré : un kanji « je ne le connais pas » revient plus vite qu'un kanji « moyen » ;
  - il n'y a pas d'historique des textes lus ;
  - après le 3ᵉ texte, un nouveau paquet arrive tout de suite, sans bilan de session.

  Le bouton « Texte suivant » mène au texte suivant du paquet. Il ne parcourt plus la bibliothèque dans l'ordre.
- **Écran de fin.** Les kanji d'un palier passé, comme un kanji N5 dans un texte N4, apparaissent en plus petit, avec leur fiche et la mention « acquis N5 ». Ils n'ont pas de note. Seuls les kanji du palier en cours sont notés.
- **Kanji du jour.** Une carte d'accueil, « Bienvenue » ou « Re-bienvenue », présente un kanji nouveau du palier avec sa fiche. Un clic la fait partir, et la lecture commence. Ce n'est pas une flashcard : rien n'est noté.
- **La progression est gardée dans le navigateur**, faute de backend. À la première visite, elle part de la progression mockée.
- **Le niveau d'un texte est celui de son kanji le plus difficile.** La vérification des données le contrôle.
- **Les mocks passent à 15 textes N5**, pour tester le tirage. Le passage de niveau est vérifié par les tests unitaires : avec le hasard, il serait trop long à provoquer à la main.

Hors périmètre :
- la streak et le daily (phase 4) : la streak reste dans le format, mais elle n'avance pas ;
- la question de niveau à l'inscription (phase 4) : le niveau de départ vient de la progression mockée ;
- la carte, les mouvements de caméra et la connexion (phase 3) ;
- l'appui long sur écran tactile, le responsive et le mobile : un autre agent s'en charge ;
- la direction artistique définitive : le style reste sobre et provisoire.

## Capabilities

### New Capabilities
- `apprentissage-par-palier` : l'enregistrement du bilan de lecture (acquisition, kanji à revoir et leur dernière note), l'état déduit de chaque kanji (acquis, à revoir, nouveau), le verrouillage des paliers passés et le passage au palier suivant.
- `paquet-textes` : le tirage du paquet de 3 textes (textes du palier, textes qui conviennent, fin de palier, pondération, absence d'historique) et l'enchaînement des paquets.
- `kanji-du-jour` : la carte d'accueil qui présente un kanji nouveau du palier avant la lecture.

### Modified Capabilities
- `progression-apprenant` : le statut « en cours » et le compteur disparaissent. Un kanji à revoir garde sa dernière note. La progression ne contient que les kanji du palier en cours. Le niveau actuel n'est jamais inférieur au niveau de départ. La progression est lue et écrite dans le navigateur, et part du mock à la première visite.
- `ecran-fin-lecture` : les kanji des paliers passés sont présentés en plus petit, sans note. Le bilan est enregistré et fait avancer la progression. « Texte suivant » ouvre le texte suivant du paquet.
- `bibliotheque-textes` : le niveau d'un texte est celui de son kanji le plus difficile.

## Impact

- `front/src/app/core/` :
  - le modèle `Progress` et la vérification des données ;
  - `ProgressService`, qui lit la progression dans le navigateur puis dans le mock, et l'écrit ;
  - une logique d'apprentissage en fonctions pures, isolée d'Angular pour partir côté backend en phase 5.
- `front/src/app/views/reading/` :
  - la page de lecture, qui gère le paquet, l'enregistrement et la carte d'accueil ;
  - l'écran de fin ;
  - un composant pour la carte du kanji du jour.
- `front/public/mock/progress.json` passe au nouveau format. `texts.json` passe de 5 à 15 textes N5. `kanji.json` ne change pas.
- Le stockage local du navigateur (`localStorage`) garde la progression et le kanji du jour.
- Aucune nouvelle dépendance npm.
