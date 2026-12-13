# inscription Specification

## Purpose

Accueillir un nouveau compte avant son premier texte : le prévenir qu'il faut lire les kana, estimer son niveau de départ par une question sans jargon, lui expliquer ce que coûte une révélation, et créer sa progression.

## Requirements

### Requirement: Inscription d'un nouveau compte
Quand le compte connecté n'a aucune progression gardée dans le navigateur, l'application SHALL afficher l'inscription, avant toute carte d'accueil, tout texte et toute étiquette. Comme la connexion, elle SHALL tenir dans un bloc vertical, centré sur la carte voilée. Un compte qui a une progression gardée SHALL ne pas passer par l'inscription. Avant la fin de l'inscription, la progression SHALL ne pas être gardée : recharger la fait reprendre à la première étape.

#### Scenario: Nouveau compte
- **WHEN** la personne entre avec le pseudo « Aiko », que ce navigateur n'a jamais vu
- **THEN** l'inscription s'affiche à sa première étape, dans un bloc centré sur la carte voilée, sans carte d'accueil, sans texte et sans étiquette

#### Scenario: Compte déjà inscrit
- **WHEN** la personne entre avec le pseudo d'un compte dont le navigateur garde la progression
- **THEN** l'inscription ne s'affiche pas

#### Scenario: Rechargement pendant l'inscription
- **WHEN** la personne est à la deuxième étape de l'inscription et recharge l'application
- **THEN** l'inscription reprend à la première étape, et aucune progression n'est gardée pour ce compte

### Requirement: Avertissement sur les kana
La première étape SHALL dire qu'il faut connaître les hiragana et les katakana pour utiliser l'application, que leurs tableaux sont sur Hokkaido, dans la section Kana de la carte, pour les réviser ou les apprendre, et que les textes supposent les kana déjà connus. Un bouton « Continuer » SHALL mener à la deuxième étape.

#### Scenario: Première étape
- **WHEN** l'inscription commence
- **THEN** le bloc parle des hiragana et des katakana, indique que leurs tableaux sont sur Hokkaido, dans la section Kana, et propose « Continuer »

#### Scenario: Continuer
- **WHEN** la personne clique sur « Continuer » à la première étape
- **THEN** la deuxième étape s'affiche

### Requirement: Question de niveau
La deuxième étape SHALL demander « Est-ce que tu connais des kanji ? », avec deux réponses, « Oui » et « Non ». Après « Oui », elle SHALL demander « Combien, à peu près ? », avec cinq réponses : 10, 30, 50, 100 et 300. Une réponse à « Non », ou un nombre, SHALL mener à la troisième étape. Les niveaux JLPT SHALL ne pas être nommés.

#### Scenario: Pas de kanji
- **WHEN** la personne répond « Non » à « Est-ce que tu connais des kanji ? »
- **THEN** la troisième étape s'affiche

#### Scenario: Combien de kanji
- **WHEN** la personne répond « Oui »
- **THEN** l'étape demande « Combien, à peu près ? » et propose 10, 30, 50, 100 et 300

#### Scenario: Sans jargon
- **WHEN** la deuxième étape est affichée
- **THEN** aucun des mots N5, N4, N3, N2, N1 ou JLPT n'apparaît

### Requirement: Niveau de départ
Le niveau de départ SHALL se déduire de la réponse, d'après les repères courants : environ 100 kanji pour le N5, et environ 300 en comptant le N4. « Non », 10, 30 et 50 SHALL donner le N5 ; 100 SHALL donner le N4 ; 300 SHALL donner le N3.

#### Scenario: Peu de kanji
- **WHEN** la personne répond « Oui », puis 50
- **THEN** son niveau de départ est N5

#### Scenario: Le N5 connu
- **WHEN** la personne répond « Oui », puis 100
- **THEN** son niveau de départ est N4

#### Scenario: Le N4 connu
- **WHEN** la personne répond « Oui », puis 300
- **THEN** son niveau de départ est N3

### Requirement: Explication de la révélation
La troisième étape SHALL expliquer que révéler un kanji, en gardant la souris une seconde sur son mot, montre que la personne a eu besoin de vérifier sa lecture ou son sens : un texte avec ce kanji reviendra plus tard, et le kanji ne sera pas validé. Un bouton « Commencer » SHALL terminer l'inscription.

#### Scenario: Troisième étape
- **WHEN** la personne a répondu à la question de niveau
- **THEN** le bloc explique la révélation et ses conséquences, et propose « Commencer »

### Requirement: Progression de départ
« Commencer » SHALL créer et garder la progression du compte : le niveau actuel et le niveau de départ valent le niveau déduit, aucun kanji n'y figure, et la streak est à 0, sans dernier jour de lecture. Les kanji des niveaux inférieurs SHALL être acquis d'emblée, sans être enregistrés, comme le veut la règle des paliers passés. Le parcours habituel SHALL alors commencer : la carte d'accueil, puis la lecture.

#### Scenario: Fin de l'inscription
- **WHEN** la personne a répondu « Non », puis clique sur « Commencer »
- **THEN** le navigateur garde pour ce compte une progression au N5, sans kanji, avec une streak à 0, et la carte d'accueil du kanji du jour s'affiche

#### Scenario: Départ au N4
- **WHEN** la personne a répondu « Oui », puis 100, et clique sur « Commencer »
- **THEN** le navigateur garde pour ce compte une progression au N4, sans kanji, et le kanji-dex montre tous les kanji N5 du catalogue parmi les acquis
