# a-propos Specification

## Purpose

Expliquer KanjiSpell à Shikoku : la méthode, le fonctionnement, l'état du projet et les crédits, sur des cartes inspirées de l'à-propos de 72kou.

## Requirements

### Requirement: Introduction et cartes
L'à-propos SHALL commencer par une courte introduction, centrée, qui présente l'application : apprendre les kanji en lisant de courts textes japonais, sans flashcards. Viennent ensuite quatre cartes côte à côte, dans cet ordre :
1. la méthode ;
2. le fonctionnement ;
3. le projet ;
4. les crédits.

#### Scenario: Ouverture de l'à-propos
- **WHEN** la personne ouvre l'à-propos
- **THEN** la feuille montre l'introduction, puis quatre cartes : la méthode, le fonctionnement, le projet et les crédits

### Requirement: Présentation d'une carte
Chaque carte SHALL porter un titre en kanji écrit à la verticale, avec sa lecture en hiragana à côté, puis son nom en français et son texte en français. Son fond SHALL être une aquarelle de vagues indigo, et le texte SHALL rester lisible sur l'aquarelle.

#### Scenario: Carte de la méthode
- **WHEN** l'à-propos est affiché
- **THEN** la première carte porte 読む à la verticale, avec よむ à côté, puis « La méthode » et son texte, sur une aquarelle

### Requirement: Contenu des cartes
Les cartes SHALL dire :
- **la méthode** : lire sans aide, révéler en cas de doute, et ce qu'il advient d'un kanji révélé ;
- **le fonctionnement** : les paliers, les paquets de trois textes, la journée et la streak ;
- **le projet** : une version en développement, des textes d'exemple non relus, une progression gardée dans le navigateur ;
- **les crédits** : Blue Lavender Software et la police Noto Serif JP.

#### Scenario: Statut du projet
- **WHEN** la personne lit la carte du projet
- **THEN** elle apprend que les textes actuels sont des exemples, pas encore relus par des Japonais

#### Scenario: Crédits
- **WHEN** la personne lit la carte des crédits
- **THEN** elle y trouve Blue Lavender Software et Noto Serif JP

### Requirement: Consultation passive
L'à-propos SHALL ne rien enregistrer et ne pas changer la progression.

#### Scenario: Lecture de l'à-propos
- **WHEN** la personne ouvre l'à-propos puis revient à la carte
- **THEN** la progression gardée dans le navigateur est inchangée
