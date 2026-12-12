# Proposal

## Why

Le concept prévoit un kanji-dex, une collection à la manière d'un Pokédex, pour aller voir et revoir les kanji rencontrés. La carte lui réserve Kyushu, où la feuille dit encore « Bientôt ». C'est le deuxième morceau de la phase 4 de la roadmap, après la section Kana.

## What Changes

- **Le kanji-dex sur Kyushu** remplace la feuille « Bientôt ». Il montre, dans une seule grille, les kanji que la personne a rencontrés.
- **Les kanji sont rangés par statut, chacun avec sa couleur** :
  - en haut, les kanji à revoir notés « je ne le connais pas », en filigrane bordeaux ;
  - puis les kanji à revoir notés « moyen », en orange ;
  - enfin les kanji acquis, en vert.

  Dans chaque groupe, les kanji suivent l'ordre du catalogue.
- **Les kanji jamais rencontrés ne sont pas affichés.** Les kanji des paliers passés sont acquis définitivement : ils figurent parmi les acquis.
- **Un clic sur un kanji affiche sa fiche** à côté de la grille : le caractère, les on'yomi, les kun'yomi et les sens.
- **Le kanji-dex suit la progression.** Après une lecture, il montre les nouveaux statuts.
- **La consultation est passive.** Rien n'est noté, et la progression ne change pas.
- **Le lieu garde sa feuille et ses sorties** : « Revenir à la carte », les raccourcis vers les deux autres lieux, le clic autour de la feuille et Échap.

Hors périmètre :
- les kanji jamais rencontrés, en cases vides ou en silhouettes ;
- un compteur, ou un rangement par niveau ;
- les mots ou les phrases des textes qui contiennent le kanji ;
- les autres morceaux de la phase 4 : l'inscription, le daily et la streak, le profil et l'à-propos ;
- le responsive et le tactile, qui relèvent de la phase mobile ;
- la direction artistique définitive : la page n'a qu'à être utilisable.

## Capabilities

### New Capabilities
- `kanji-dex` : la collection des kanji rencontrés, leur rangement et leurs couleurs par statut, la fiche au clic, en consultation passive.

### Modified Capabilities
- `navigation-carte` : un clic sur « Kanji-dex » ouvre la collection, et non plus une feuille « Bientôt ».

## Impact

- `front/src/app/core/learning/` : le calcul de la collection, à partir de la progression et du catalogue.
- `front/src/app/views/kanji-dex/` : la grille, sa légende et la fiche du kanji choisi.
- `front/src/app/views/map/` : la page de carte place le kanji-dex dans la feuille de son lieu.
- `front/README.md` : le kanji-dex.
