# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans la spec `carte-japon` et dans le delta de `ecran-fin-lecture`.

État du front avant ce travail, à la fin de la phase 2 :
- la page de lecture s'affichait sur un fond papier uni, sans carte ;
- l'écran de fin empilait une rangée par kanji, avec une fiche encadrée haute de 130 px environ. Un texte de 9 kanji demandait donc de faire défiler la page.

L'illustration de la carte est fournie dans `MapAssets/withOkinawa.png`, en 1536 × 1024 px (3:2). Le dossier `MapAssets` est ignoré par git.

Ce change a été fait en essayant le rendu avec la personne. Plusieurs choix viennent d'elle :
- caler l'image sans zone vide ;
- centrer les îles principales ;
- zoomer sur le Kantō en lecture, avec un flou et un conteneur pour le texte ;
- les actions après la lecture seulement, sous le récapitulatif ;
- un bouton simple posé sur Tokyo pour reprendre ;
- une grille de tuiles pour le récapitulatif ;
- un zoom de 6.

## Goals / Non-Goals

**Goals:**
- **Un cadrage de carte juste à toutes les tailles de fenêtre**, calculé par une fonction pure et testée.
- **Une caméra réutilisable** pour les mouvements entre lieux de la suite de la phase 3.

**Non-Goals:**
- **La carte comme navigation** : les îles comme liens, et les sections Hokkaido et Kyushu.
- **Des images optimisées pour le web**, comme le WebP ou des tailles multiples.
- **Les petits écrans et le tactile**, qui relèvent de la phase mobile.

## Decisions

### 1. L'image servie avec le front

L'illustration est copiée dans `front/public/map/japan-with-okinawa.png` et servie telle quelle.
- Raison : `MapAssets` est ignoré par git. Le front doit avoir sa copie pour la servir et la versionner.
- Alternative : déclarer `../MapAssets` dans les assets d'`angular.json`. Rejetée : le build échouerait sur toute machine qui n'a pas ce dossier.

### 2. Les points visés, mesurés sur l'image

Les points visés ont été mesurés sur l'image, en repérant les pixels du papier crème. Coordonnées en pixels de l'image :
- **Îles principales, sans Okinawa** : cadre x 481 → 1230, y 184 → 716, donc un centre en (855, 450). Okinawa a été écartée par son cadre (x 76 → 475, y 723 → 981).
- **Kantō** : (925, 520), au nord de la baie de Tokyo. La baie a été repérée sur le trait de côte, entre les péninsules de Miura et de Bōsō, autour de x 925 → 945 et y 530 → 555.
- **Tokyo** : (922, 528), au fond de la baie.

### 3. Une caméra en fonctions pures

`views/map/camera.ts` contient deux fonctions sans Angular :
- `frame(fenêtre, image, point visé, zoom)` donne l'échelle et la position de l'image :
  - l'échelle de base couvre juste la fenêtre, et `zoom` la multiplie ;
  - le décalage met le point visé au centre ;
  - il est borné entre (fenêtre − image) et 0, pour ne jamais laisser de vide.
- `project(caméra, point)` donne la position à l'écran d'un point de l'image.

Pourquoi cette approche :
- Avec une image plus large que la fenêtre (3:2 contre 16:9), on ne peut pas toujours centrer sans créer de vide. Le bornage centre exactement sur l'axe où l'image dépasse, et au plus près sur l'autre.
- Alternative : un fond CSS calculé avec `clamp()` et `max()`, essayé en premier. Abandonné : il ne permettait ni de tester le cadrage, ni de poser un bouton sur Tokyo, ni d'animer le zoom proprement.
- Alternative : agrandir la vue d'ensemble d'environ 14 % pour centrer exactement à toutes les tailles. Écartée par la personne au profit du zoom sur le Kantō en lecture.

### 4. Le composant de carte : une image transformée, en deux couches

`views/map/japan-map` affiche une `<img>` à sa taille d'origine, placée par `transform: translate() scale()`, avec `transform-origin: 0 0`. Il a un mode, `overview` ou `reading`, et chaque mode a un point visé et un zoom :
- `overview` : les îles principales, zoom 1 ;
- `reading` : le Kantō, zoom 6, avec un flou de 6 px.

Le composant se recadre sur `window:resize`.
- Raison : une transformation s'anime de façon fluide, sur la carte graphique. La transition dure 900 ms et ne s'applique pas sous `prefers-reduced-motion`.
- **Deux couches.** L'hôte est en `display: contents`.
  - La carte est dans une couche fixe en `z-index: -1`, derrière l'interface.
  - Les lieux posés sur la carte sont dans une couche fixe en `z-index: 1`, avec `pointer-events: none` sauf sur le lieu lui-même. C'est le cas du bouton de reprise projeté à Tokyo.
- Une seule couche à `z-index: -1` ne marcherait pas : le bouton serait sous la page de lecture et ne recevrait pas les clics.
- Le bouton de Tokyo apparaît en fondu après 900 ms, une fois la caméra arrivée.

### 5. La page de lecture et la pause sur la carte

La page choisit le mode de la carte :
- `reading` quand un texte ou un écran de fin est affiché, et que la page n'est pas en pause ;
- `overview` sinon : chargement, erreur, carte d'accueil, palier sans texte, pause.

Le texte et l'écran de fin sont posés sur `.sheet`, une feuille de papier. Dans une fenêtre trop basse, seule la feuille défile, grâce à `max-height` et `overflow: auto`.

« Revenir à la carte » enregistre le bilan comme « Texte suivant », puis passe la page en pause. Le bouton de Tokyo sort de la pause.
- Raison : les deux actions viennent après la notation. Sans enregistrement, les notes seraient perdues.

### 6. L'écran de fin en tuiles

- **Les tuiles.** Elles sont dans une grille en `repeat(auto-fill, minmax(12,5rem, 1fr))`, et l'écran de fin a une largeur fixe : `min(72rem, 100vw − 9rem)`. Sans largeur fixe, la feuille se cale sur son contenu et la grille ne prend que 2 colonnes.
- **La fiche.** `KanjiCard` gagne une entrée `compact`. Elle se resserre alors, sans cadre : le caractère à gauche, les lectures et le sens à droite. Les libellés restent présents pour les lecteurs d'écran. Les tailles sont en `em`, ce qui permet de réduire les kanji des paliers passés par la taille de texte de leur ligne.
- **La marque de révélation.** Un kanji révélé a une bordure bleue et la mention « Révélé », en haut à droite de sa tuile.
- **Les marges.** Celles de la page et de la feuille sont réduites, à 1,5rem et 2rem × 2,5rem.

Mesures avec un texte de 9 kanji :

| Fenêtre | Colonnes | Hauteur de la feuille |
|---|---|---|
| 1366 × 650, 1280 × 720, 1920 × 950 | 5 | 531 px |
| 1024 × 768 | 4 | 704 px |

En 1024 × 650, seule la feuille défile.

### 7. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord :
- **la caméra** : cadrage, absence de vide sur plusieurs tailles et plusieurs points visés, zoom, projection ;
- **le composant de carte** : image décorative, transformation selon le mode, recadrage au redimensionnement, position de Tokyo ;
- **la fiche compacte** ;
- **l'écran de fin** : tuiles, actions, « Revenir à la carte » ;
- **la page** : mode de la carte, feuille, pause et reprise.

La mise en page, le flou et les animations ont été vérifiés dans le navigateur.

## Risks / Trade-offs

- **[L'image pèse 2,4 Mo]** → Elle est chargée une fois et mise en cache. Une version WebP, ou plusieurs tailles, pourront venir avec la direction artistique.
- **[Le flou d'une grande image transformée coûte du calcul]** → Il ne s'applique qu'en lecture, sur une seule image. À surveiller sur les machines modestes.
- **[`window.innerWidth` compte la barre de défilement]** → Le centrage peut être décalé d'une dizaine de pixels quand la page a une barre. Il n'y a jamais de vide pour autant : l'image est alors un peu trop large, pas trop petite.
- **[Un zoom fort agrandit les pixels de l'image]** → Au zoom 6, l'image est agrandie 4,5 fois à 1024 × 768. Le flou masque la perte de netteté.
- **[Une fenêtre basse et étroite]** → En 1024 × 650, la feuille défile un peu. Ce serait à revoir si ce format comptait, par exemple avec des notes plus compactes.

## Migration Plan

Aucune donnée ne change. Le fond CSS de la carte, essayé en premier dans `styles.scss`, est remplacé par le composant de carte. Pour revenir en arrière, il suffit de revenir au commit précédent.

## Open Questions

- Les réglages de rendu se régleront avec la direction artistique, sans changer les specs : le zoom, le flou, la durée du mouvement, le style de la feuille et des tuiles.
