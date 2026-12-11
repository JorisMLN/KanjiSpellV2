# Tasks

## 1. Projet Angular

- [x] 1.1 Créer le projet depuis la racine du dépôt avec `npx @angular/cli@22 new front --style=scss --routing --ssr=false --skip-git` (Vitest est le runner par défaut). Vérifier que `npx ng version`, lancé dans `front/`, affiche Angular 22 sans avertissement sur la version de Node.
- [x] 1.2 Remplacer la page d'accueil par défaut par une page vide (le composant racine ne contient que le `router-outlet`). Vérifier que `npx ng build` réussit et que `npx ng test --watch=false` passe.
- [x] 1.3 Fournir `HttpClient` dans la configuration de l'application, et définir à un seul endroit l'URL de base et les chemins des trois sources (`mock/kanji.json`, `mock/texts.json`, `mock/progress.json`). Vérifier que `npx ng build` réussit.
- [x] 1.4 Écrire dans `front/README.md` comment lancer le serveur de développement, les tests et le build. Vérifier que chaque commande documentée fonctionne telle qu'écrite.

## 2. Types et vérification des données

- [x] 2.1 Écrire les types TypeScript du catalogue, des textes (lignes, segments) et de la progression (statuts, streak), avec les champs de design.md, section 5. Vérifier que `npx ng build` réussit.
- [x] 2.2 Écrire les tests de la fonction de vérification : un test par scénario d'erreur des trois specs (niveau inconnu, on'yomi en hiragana, kanji sans lecture, sans sens, en double, identifiant de texte en double, texte de 4 lignes, segment à kanji sans lecture, kanji absent du catalogue, kanji listé mais absent du texte, texte sans traduction, compteur incohérent, kanji de progression inconnu), plus les cas valides (kanji sans kun'yomi, une seule langue, texte de 3 lignes, kun'yomi avec okurigana). Vérifier qu'ils échouent avant l'implémentation.
- [x] 2.3 Implémenter la fonction de vérification. Elle renvoie la liste des incohérences, et chacune nomme l'élément fautif. Vérifier que tous les tests de 2.2 passent.

## 3. Données mockées

- [x] 3.1 Écrire un test qui charge les trois fichiers mockés et attend zéro incohérence de la fonction de vérification. Vérifier qu'il échoue tant que les fichiers n'existent pas.
- [x] 3.2 Créer `front/public/mock/kanji.json` avec une dizaine de kanji N5, dont 車, 食 (kun'yomi た.べる), 今, 日 et 人. Les sens sont en français.
- [x] 3.3 Créer `front/public/mock/texts.json` avec deux textes N5 de 3 lignes au plus, segmentés mot par mot avec leur lecture en contexte, dont au moins un mot composé lu d'un bloc (今日), et une traduction en français.
- [x] 3.4 Créer `front/public/mock/progress.json` : niveau actuel et de départ N5, au moins un kanji « en cours », un « à revoir » et un « acquis », et une streak. Vérifier que le test de 3.1 passe.
- [x] 3.5 Documenter les données mockées dans `front/README.md` : emplacement des fichiers, renvoi vers le format décrit dans design.md, et avertissement que les textes d'exemple ne sont pas relus par des Japonais. Vérifier que les chemins cités existent.

## 4. Services d'accès aux données

- [x] 4.1 Écrire les tests du service du catalogue (liste reçue depuis la source, erreur propagée si le fichier ne se charge pas), puis l'implémenter. Vérifier que ses tests passent.
- [x] 4.2 Écrire les tests du service des textes (mêmes cas), puis l'implémenter. Vérifier que ses tests passent.
- [x] 4.3 Écrire les tests du service de progression : chargement, erreur propagée, et liste des kanji à revoir qui contient 日 et seulement 日 pour la progression du scénario de la spec. Puis l'implémenter. Vérifier que ses tests passent.

## 5. Vérification d'ensemble

- [x] 5.1 Lancer `npx ng build` et `npx ng test --watch=false` dans `front/`, puis `openspec validate socle-front-donnees-mockees --strict` à la racine. Vérifier que tout passe.
- [x] 5.2 Lancer `npx ng serve`, ouvrir la page et vérifier qu'elle s'affiche vide, sans erreur dans la console, et que les trois fichiers `mock/*.json` sont servis.

## Workflow follow-up

- Archiver le change une fois le résultat relu.
