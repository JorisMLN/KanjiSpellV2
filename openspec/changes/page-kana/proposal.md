# Proposal

## Why

Le concept demande que la personne lise déjà les hiragana et les katakana. L'application lui donne une ressource pour les réviser, se les rappeler, voire les apprendre, sans jugement ni calcul. La carte réserve Hokkaido à cette section, qui affiche encore une feuille « Bientôt ». C'est le premier morceau de la phase 4 de la roadmap, et le seul qu'aucun point ouvert ne bloque.

## What Changes

- **La section Kana sur Hokkaido** remplace la feuille « Bientôt ». Elle présente les tableaux des kana, en trois parties, dans l'ordre traditionnel :
  - les 46 kana de base ;
  - les 25 kana avec dakuten et handakuten (が, ぱ…) ;
  - les 33 combinaisons (きゃ, しゅ…).
- **Deux onglets, « Hiragana » et « Katakana »**, montrent un tableau à la fois. Les hiragana sont affichés à l'ouverture.
- **Le romaji est toujours affiché** sous chaque kana, en transcription Hepburn (し shi, つ tsu, ふ fu, を wo, ん n).
- **La consultation est passive.** Aucune question n'est posée, rien n'est noté, et la progression ne change pas.
- **Le lieu garde sa feuille et ses sorties** : « Revenir à la carte », les raccourcis vers les deux autres lieux, le clic autour de la feuille et Échap. La feuille devient plus grande pour accueillir les tableaux, et seul son contenu défile s'il ne tient pas.
- **Le kanji-dex garde sa feuille « Bientôt »**, sur la même feuille de lieu.

Hors périmètre :
- le kanji-dex, l'inscription, le daily et la streak, le profil et l'à-propos, qui sont les autres morceaux de la phase 4 ;
- le responsive et le tactile, qui relèvent de la phase mobile ;
- la direction artistique définitive : la page n'a qu'à être utilisable.

## Capabilities

### New Capabilities
- `kana` : les tableaux des hiragana et des katakana, leurs onglets et leur romaji, en consultation passive.

### Modified Capabilities
- `navigation-carte` :
  - un clic sur « Kana » ouvre la section Kana, et non plus une feuille « Bientôt » ;
  - le retour à la carte et les raccourcis valent pour les lieux Kana et Kanji-dex, qui ne sont plus tous deux « à venir ».

## Impact

- `front/src/app/views/kana/` : les données des kana et la section Kana.
- `front/src/app/views/map/` :
  - la feuille de lieu, tirée de `ComingSoon`, qui accueille la section Kana comme la mention « Bientôt » du kanji-dex ;
  - la page de carte, qui place chaque contenu dans la feuille de son lieu.
- `front/README.md` : la section Kana.
- Aucune nouvelle dépendance npm.
