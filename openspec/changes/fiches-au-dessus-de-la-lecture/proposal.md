# Proposal

## Why

Pendant la lecture, la fiche d'un kanji révélé s'affiche sous le mot, le temps que la souris reste dessus. La feuille de lecture prend la taille de son texte, et elle défile quand son contenu dépasse. Quand la fiche déborde, des barres de défilement apparaissent, la place disponible rétrécit et le texte se recoupe : la lecture saute sous les yeux de la personne. De plus, la fiche disparaît dès que la souris quitte le mot, alors que la personne peut vouloir garder l'information sous les yeux.

## What Changes

- **Une feuille de lecture de taille fixe.** Tous les textes s'affichent dans une feuille de même taille, quelle que soit leur longueur. Révéler un mot ne change ni sa taille ni sa place. Si un texte ne tient pas, seul le texte défile dans la feuille.
- **Les fiches au-dessus de la feuille.** Les fiches des kanji révélés ne s'affichent plus sous le mot. Elles s'affichent en petites cartes, centrées au-dessus de la feuille, sur la carte floutée.
- **Les fiches restent affichées.** **BREAKING** pour la spec `lecture-texte`, qui masquait la fiche quand le pointeur quitte le mot :
  - les fiches de tous les mots révélés du texte restent affichées jusqu'à la fin de la lecture ;
  - le mot révélé le plus récent passe en premier ;
  - un kanji n'a qu'une fiche, même s'il a été révélé dans deux mots ;
  - l'emplacement tient au moins 7 fiches sans déplacer la feuille.
- **Rien ne change pour le reste de la révélation** : la seconde à tenir, la vibration, et la lecture qui reste au-dessus du mot.

Hors périmètre :
- l'écran de fin, qui garde sa grille de tuiles ;
- le responsive et le tactile, qui relèvent de la phase mobile ;
- la direction artistique définitive des fiches.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities
- `lecture-texte` :
  - les fiches s'affichent au-dessus de la feuille, et non sous le mot ;
  - elles restent affichées après le départ du pointeur, pour tous les mots révélés ;
  - la feuille de lecture a une taille fixe.

## Impact

- `front/src/app/views/reading/reading-session.ts` : une fonction pure qui donne les kanji des fiches, du mot révélé le plus récent au plus ancien, sans doublon.
- `front/src/app/views/reading/text-view` :
  - la rangée de fiches au-dessus de la feuille ;
  - la feuille de taille fixe ;
  - le survol ne sert plus qu'à la révélation.
- `front/src/app/views/reading/reading-page` : le texte n'est plus emballé dans la feuille de la page, puisque la vue du texte porte la sienne. L'écran de fin garde la sienne.
- Aucune nouvelle dépendance npm.
