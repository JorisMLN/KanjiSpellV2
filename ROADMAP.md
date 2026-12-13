# KanjiSpell V2 — roadmap

## Principe : le front d'abord

On construit d'abord le **front, avec des données mockées dans des fichiers
JSON**. Le but est de valider le concept (l'apprentissage par la lecture, la
carte comme interface) avant d'investir dans le backend. Si le concept ne tient
pas à l'usage, on n'aura pas passé de temps sur un back pour rien.

Chaque étape devient un change OpenSpec quand on l'attaque. L'ordre peut bouger.
Le détail de chaque fonctionnalité est dans [concept.md](concept.md).

## ~~Phase 0 — Mise en place~~

- ~~`openspec init` dans le dépôt.~~
- ~~Front en **Angular**.~~
- ~~**Format des données mockées.** On le pense dès maintenant comme ce que le
  backend servira plus tard, pour que le passage au vrai back ne demande pas de
  tout réécrire :~~
  - ~~**kanji** : caractère, on'yomi, kun'yomi, sens, niveau JLPT ;~~
  - ~~**textes** : texte, kanji contenus, niveau, thème, traduction ;~~
  - ~~**état de la personne** : niveau, statut et compteur de chaque kanji,
    table des kanji à revoir, streak.~~

## ~~Phase 1 — Le cœur : lire un texte~~

~~Objectif : savoir si lire de cette façon est agréable et utile.~~

- ~~Afficher un texte de 3 lignes depuis le JSON.~~
- ~~Révéler un kanji : survol, le kanji vibre, il faut tenir 1 seconde, puis sa
  lecture et son sens s'affichent.~~
- ~~« Terminer la lecture » et l'écran de fin : tous les kanji du texte, notés sur
  3 niveaux, les non révélés déjà notés « je le connais », et la traduction en
  récapitulatif.~~
- ~~Une poignée de textes N5 mockés pour tester.~~

## ~~Phase 2 — La boucle d'apprentissage, simulée côté front~~

~~Objectif : vérifier que la progression a du sens sur plusieurs sessions.~~

- ~~Statuts « acquis » et « à revoir ». Un kanji est acquis dès qu'il est lu
  sans révélation ou noté « je le connais ». Seuls les kanji du palier en cours
  sont stockés.~~
- ~~Choix du paquet de 3 textes avec la combinatoire souple : au moins un kanji à
  revoir et au moins un kanji nouveau par texte, tirés au hasard, sans
  historique des textes lus. Le tirage est pondéré : un kanji « je ne le
  connais pas » revient plus vite qu'un kanji « moyen ».~~
- ~~Après le 3ᵉ texte, un nouveau paquet arrive tout de suite, sans bilan de
  session.~~
- ~~Niveau par paliers : niveau de départ, paliers passés verrouillés comme
  acquis, passage au palier suivant quand tous ses kanji sont acquis, niveau
  qui ne descend jamais. Chaque personne reçoit les textes de son palier.~~
- ~~Écran de fin : les kanji des paliers passés apparaissent en plus petit, avec
  leur fiche et la mention « acquis N5 », sans note.~~
- ~~Kanji du jour, en carte d'accueil.~~
- ~~Une quinzaine de textes N5 mockés, pour tester le tirage. Le passage de
  niveau est vérifié par les tests unitaires : le hasard le rend trop long à
  provoquer à la main.~~
- ~~L'état de la personne est gardé dans le navigateur, faute de back.~~
- ~~Cette logique est isolée dans le front : elle partira côté backend en
  phase 5.~~

## ~~Phase 3 — La carte du Japon comme interface~~

- ~~La carte comme navigation, sans header ni nav classiques.~~
- ~~Les sections : Honshu pour la lecture, Hokkaido pour les kana, Kyushu pour le
  kanji-dex.~~ Leur contenu vient en phase 4.
- ~~**Les mouvements de caméra**, avec le flou autour :~~
  - ~~**carte entière ↔ un lieu** : depuis la carte entière, un clic sur une île
    déplace la caméra jusqu'à elle et zoome (par exemple, un clic sur Hokkaido
    ouvre les kana). Le retour fait le mouvement inverse ;~~
  - ~~**un lieu → un autre lieu** : depuis un lieu, un raccourci mène à un autre
    lieu. La caméra dézoome jusqu'à la carte entière, puis zoome sur le nouveau
    lieu.~~
- ~~Connexion simulée sur le papier blanc.~~ Le bloc de connexion est finalement
  centré sur la carte voilée, avec le logo.
- ~~Retour à la carte après la lecture.~~

## ~~Phase 4 — Les sections et la gamification~~

- ~~Kanji-dex (Kyushu) : la collection des kanji acquis.~~ Il montre finalement tous les kanji
  rencontrés, rangés par statut.
- ~~Kana (Hokkaido) : hiragana et katakana, en consultation passive.~~
- ~~Inscription : disclaimer sur les kana, question de niveau non académique,
  explication de la révélation.~~
- ~~Daily et streak.~~ Un texte lu valide la journée ; pas encore de points.
- ~~Profil et à propos.~~ Le profil au Kansai, avec la déconnexion ; l'à-propos à Shikoku.

## Point de décision : le concept tient-il ?

Avant d'attaquer le back, on utilise le front pour de vrai pendant un moment,
seul puis avec quelques personnes. On décide ensuite : on continue, on ajuste le
concept, ou on s'arrête.

## Phase 5 — Le backend

- Comptes et authentification.
- Base de données et API : kanji, textes, état de la personne.
- La logique d'apprentissage passe côté serveur (choix des 3 textes, table des
  kanji à revoir, acquisition).
- Le front lit l'API au lieu des fichiers JSON.
- Piste : `72kou/equinoxe` gère déjà une streak et une collection.

## Phase mobile — Le responsive et le tactile

Menée à part, par un autre agent, en parallèle des autres phases. Les autres
phases pensent d'abord à un navigateur d'ordinateur, à la souris.

- Révéler un kanji par un appui long sur écran tactile : le kanji vibre, il
  faut tenir 1 seconde, comme au survol. Le geste est géré à un seul endroit,
  la directive de révélation (`front/src/app/views/reading/reveal-hold.ts`).
- Le responsive : chaque écran s'adapte aux petits écrans (lecture, écran de
  fin, carte d'accueil, puis la carte du Japon).

## En parallèle : la bibliothèque de textes

Elle ne dépend pas du back et la relecture humaine prend du temps, donc elle
peut avancer dès la phase 1.

- ~~Mettre en place le circuit : un agent rédacteur (Sonnet) et un agent
  relecteur (Opus), qui travaillent par lots dans `bibliotheque/`, avec les
  commandes `verifier`, `couverture` et `assembler`. Le catalogue N5 compte
  123 kanji.~~
- Générer les textes par IA, avec les kanji autorisés, 3 lignes maximum et un
  thème, en français et en anglais, lot par lot, jusqu'à couvrir les 123 kanji
  N5.
- Les faire relire par des amis japonais, avec leur traduction : un lot relu
  passe à l'état `relu-humain`.
- ~~Les étiqueter par kanji, niveau et thème, dans le format JSON de la
  phase 0.~~ Chaque lot respecte ce format, contrôlé par `verifier`.
- Commencer par le N5, puis le N4, etc.
