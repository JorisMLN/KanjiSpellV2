# Tasks

Ce change consigne un travail déjà fait et vérifié avec la personne : toutes les tâches sont cochées.

## 1. La carte et sa caméra

- [x] 1.1 Copier `MapAssets/withOkinawa.png` dans `front/public/map/japan-with-okinawa.png` (design.md, décision 1). Vérifié : le build copie l'image dans `dist/`, et le serveur de développement la sert.
- [x] 1.2 Écrire les tests de `frame()` dans `views/map/camera.ts`, puis l'implémenter (design.md, décision 3). Les tests couvrent :
  - le calage sur la hauteur en 1024 × 768 ;
  - le calage sur la largeur en 1920 × 1080 ;
  - le centrage quand l'image dépasse ;
  - l'absence de vide pour 6 tailles de fenêtre, 4 points visés et 2 zooms ;
  - le zoom sur le Kantō.

  Vérifié : les tests ont échoué avant l'implémentation et passent après.
- [x] 1.3 Écrire le test de `project()`, puis l'implémenter. Vérifié : le test a échoué avant l'implémentation et passe après.
- [x] 1.4 Écrire les tests du composant `views/map/japan-map`, puis l'implémenter (design.md, décision 4). Les tests couvrent :
  - l'image décorative ;
  - la transformation en vue d'ensemble et en lecture, au zoom 6 ;
  - la classe `reading` ;
  - le recadrage au redimensionnement ;
  - le contenu posé sur Tokyo.

  Vérifié : les tests ont échoué avant l'implémentation et passent après.

## 2. La lecture sur la carte

- [x] 2.1 Écrire les tests de la page de lecture (design.md, décision 5) :
  - tout le Japon pendant le chargement et la carte d'accueil ;
  - le Kantō zoomé et flouté pendant la lecture et sur l'écran de fin ;
  - le texte puis l'écran de fin sur la feuille ;
  - le retour à tout le Japon quand le palier n'a plus de texte.

  Ensuite, ajouter la carte et la feuille à la page, et retirer le fond CSS de `styles.scss`. Vérifié : les tests ont échoué avant l'implémentation et passent après.
- [x] 2.2 Vérifier dans le navigateur. Vérifié :
  - le zoom s'anime au clic sur la carte d'accueil ;
  - sans le flou, la plaine du Kantō est au centre ;
  - la carte reste fixe quand la page défile ;
  - aucune erreur dans la console.

## 3. Le récapitulatif dans la fenêtre

- [x] 3.1 Écrire les tests de la variante compacte de `KanjiCard`, puis l'implémenter (design.md, décision 6). Vérifié : le test a échoué avant l'implémentation, et les tests de la fiche passent.
- [x] 3.2 Écrire les tests de l'écran de fin, puis l'implémenter en grille de tuiles. Les tests couvrent :
  - les tuiles avec fiche compacte ;
  - les actions sous la traduction ;
  - « Revenir à la carte » indisponible tant qu'un kanji n'a pas de note ;
  - le bilan transmis par « Revenir à la carte ».

  Vérifié : les tests ont échoué avant l'implémentation, et les 18 tests de l'écran de fin passent, y compris ceux des phases précédentes.
- [x] 3.3 Faire tenir l'écran de fin dans la fenêtre : marges réduites, colonnes selon la largeur, largeur fixe de l'écran de fin, défilement de la seule feuille en dernier recours. Vérifié dans le navigateur avec un texte de 9 kanji : rien ne défile en 1366 × 650, 1280 × 720, 1920 × 950 et 1024 × 768. En 1024 × 650, seule la feuille défile.

## 4. La pause sur la carte

- [x] 4.1 Écrire les tests de la page, puis implémenter la pause (design.md, décision 5) :
  - pas de bouton de reprise pendant la lecture ;
  - « Revenir à la carte » enregistre le bilan, dézoome et pose « Reprendre la lecture » sur Tokyo ;
  - le bouton zoome de nouveau et ouvre le texte suivant.

  Vérifié : les tests ont échoué avant l'implémentation et passent après.
- [x] 4.2 Vérifier dans le navigateur, à la souris. Vérifié :
  - le bilan est enregistré ;
  - la carte dézoome sur tout le Japon ;
  - le bouton est posé sur Tokyo ;
  - le clic zoome sur le Kantō et ouvre le texte suivant ;
  - aucune erreur dans la console.

## 5. Documentation et vérification d'ensemble

- [x] 5.1 Décrire la carte, le zoom en lecture et « Revenir à la carte » dans `front/README.md`. Vérifié : les chemins cités existent.
- [x] 5.2 Lancer `npx ng build` et `npx ng test --watch=false` dans `front/`. Vérifié : le build passe sans avertissement de budget, et les 210 tests passent.

## Workflow follow-up

- Archiver le change une fois le résultat relu.
- La suite de la phase 3 fera l'objet d'un autre change : la carte comme navigation, les mouvements entre lieux et la connexion simulée.
