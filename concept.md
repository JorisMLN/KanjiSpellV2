# KanjiSpell V2 — concept

## En une phrase

Une application web pour apprendre les kanji **en lisant** de courts textes
japonais : on lit, et on ne demande de l'aide que quand on en a besoin.

## La méthode : l'apprentissage par la lecture

On l'oppose à la méthode par flashcards : ici, on ne répond à aucune question
pendant la lecture. L'**hésitation** est le signal. Quand on survole un kanji
pour voir sa lecture, l'application comprend qu'il faut le retravailler, et elle
le fait revenir dans d'autres textes.

## Cadre du projet

- **Web first.** L'application fonctionne d'abord sur le web. Une application
  mobile pourra venir plus tard, en complément.
- **OpenSpec.** Le développement se fait avec OpenSpec.
- **Angular** pour le front.
- **Une direction artistique très marquée.** C'est le point le plus important :
  le projet doit pouvoir se montrer comme exemple de ce que j'aime faire.
  Référence : le jeu *Marathon* de Bungie, pour sa DA. Le style doit aussi
  rendre la lecture confortable et agréable.
- **Fluidité.** Très peu de clics entre l'ouverture du site et le premier texte.

## Interface : la carte du Japon

Tout le site est centré sur une seule image : une carte du Japon, avec les
terres en papier blanc au milieu de vagues d'encre indigo en couches. Pas de
header ni de navigation classiques : la carte est à la fois la navigation et le
décor de chaque section.

- **Arrivée et connexion.** Le champ de connexion se pose sur le papier blanc de
  la carte.
- **Navigation.** Quand on ne lit pas, on voit la carte entière, qui sert de
  navigation. Chaque île est une section du site :
  - **Honshu** : la lecture principale ;
  - **Hokkaido** : les kana (hiragana et katakana) ;
  - **Kyushu** : le kanji-dex.
- **Mouvements de caméra.** On passe d'un endroit à l'autre par un mouvement
  de caméra, avec un léger flou autour. Il y en a deux :
  - **Carte entière ↔ un lieu.** Depuis la carte entière, cliquer sur une île
    déplace la caméra jusqu'à elle et zoome. Le retour à la carte entière fait
    le mouvement inverse.
  - **Un lieu → un autre lieu, en repassant par la carte.** Depuis un lieu, un
    raccourci permet d'aller sur un autre lieu. La caméra dézoome jusqu'à la
    carte entière, puis zoome sur le nouveau lieu.
- **Lecture.** Lancer un texte zoome un peu sur Honshu, avec un léger flou
  autour. Le texte s'affiche dans le Japon, sur le papier blanc.
- **Après la lecture.** Une fois le texte terminé, on revient à la carte, qui
  redevient la navigation.
- **Une carte vivante.** Le fond évolue : ce n'est pas une image fixe.

## Prérequis : les kana

- La personne doit **déjà lire les hiragana et les katakana**. Les kana ne
  sont pas enseignés par la lecture : survoler tous les kana d'un texte lui
  ferait perdre son sens.
- L'application met à disposition des pages hiragana et katakana pour les
  réviser, se les rappeler, voire les apprendre. Cette révision est
  **complètement passive** : l'application fournit la ressource, sans jugement
  ni calcul.

## Parcours

### À l'inscription

1. **Disclaimer.** « Tu as besoin de connaître les hiragana et les katakana
   pour utiliser l'application. Les ressources sont disponibles ici si tu veux
   les réviser ou les apprendre, mais pour les textes, il faut connaître les
   kana au préalable. »
2. **Question de niveau, non académique.** Pas de « N5, N4, N3 », mais :
   « Est-ce que tu connais des kanji ? » Si oui : « Combien : 10, 30, 50, 100,
   300 ? » On en déduit un niveau approximatif. Par exemple, 50 kanji donne
   N5 ; 300 kanji donne plutôt N4 ou N3.
3. **Explication du survol**, avant le premier texte : « Si tu révèles un
   kanji (survol ou appui long d'une seconde), on considère que tu as eu besoin de vérifier sa signification ou sa
   lecture. Un texte avec ce kanji reviendra plus tard, et il ne sera pas
   validé. »

### À chaque visite

1. **Connexion.** Un compte est nécessaire pour retenir le niveau, les kanji et
   l'historique. L'application reprend là où on s'est arrêté, sans menu ni
   choix à faire.
2. **Kanji du jour.** Une carte d'accueil (« bienvenue » / « re-bienvenue »)
   présente un nouveau kanji de la tranche de niveau de la personne, avec
   toutes ses informations. On la touche, elle s'en va. Ce n'est **pas** une
   flashcard : rien à valider.
3. **Lecture.** À la connexion, le backend envoie un paquet de **3 textes**,
   que le front affiche dans l'ordre. Le premier s'affiche directement.
4. **Fin de lecture.** La personne clique sur « Terminer la lecture ». Un écran
   montre **tous les kanji du texte**, chacun avec une note à 3 niveaux :
   « je le connais », « moyen », « je ne le connais pas ».
   - Les kanji **non survolés** sont **déjà notés « je le connais »**. La
     personne n'a plus qu'à noter ceux qu'elle a survolés.
   - Elle peut changer la note d'un kanji non survolé si elle se rend compte
     qu'elle ne le connaissait pas vraiment.
   - Un survol par erreur se corrige en notant le kanji « je le connais »
     (« j'ai survolé 二 par accident, je le connais très bien ») : il n'est
     pas représenté.
   - La **traduction du texte** est disponible sur cet écran, en
     récapitulatif.

## Les textes

- **3 lignes maximum**, le genre de texte qu'on lit tranquillement dans le
  métro. Jamais de texte de 20 lignes : si on lit vite, on passe au suivant.
- Chaque texte a du sens. Ce n'est pas une suite de phrases alignées.
- **Traduction.** Chaque texte a sa traduction. Elle n'est **jamais
  disponible pendant la lecture** : on ne peut l'afficher qu'après avoir
  cliqué sur « Terminer la lecture », sur l'écran de fin, en récapitulatif.
  Pendant la lecture, elle remplacerait l'effort de lecture et donnerait le
  sens de tous les kanji sans survol.
- Au début, très peu de kanji par texte (2 ou 3, puis 4 ou 5), et ça augmente
  avec le niveau.
- **Une bibliothèque générée une fois.** Les textes sont générés par IA, puis
  vérifiés par des humains (des amis japonais). Une fois validés, on ne les
  régénère pas. Pas de génération à la volée à chaque connexion.
- Chaque texte est étiqueté par kanji, niveau et thème.

### Choix des textes : une combinatoire souple

- À la connexion, le backend lit la **table des kanji à revoir** (voir « Suivi
  des kanji »), cherche dans la bibliothèque 3 textes qui en contiennent, et
  les envoie au front.
- Un texte convient s'il contient **au moins un kanji à revoir** (quand la
  table n'est pas vide) **et au moins un kanji nouveau**. Le reste peut être
  déjà acquis, ça ne gêne pas.
- Exemple : un texte de 5 kanji, dont 2 à revoir, 2 jamais vus et 1 acquis.
  C'est un bon texte : il y a du nouveau.
- La combinatoire n'est pas stricte. Il ne s'agit pas de couvrir toutes les
  combinaisons, seulement d'avoir assez de textes pour en trouver toujours qui
  respectent la règle. Ce qui compte, c'est de voir quelque chose de nouveau à
  chaque texte, pas tout ce qu'on a à revoir d'un coup.

## Suivi des kanji

- **Le survol est le seul signal.** Survoler un kanji, ou appuyer longuement
  dessus sur un écran tactile, affiche sa lecture (furigana, on'yomi /
  kun'yomi) et son sens.
- **Il faut tenir 1 seconde.** Pendant le survol ou l'appui, le kanji vibre. Il
  faut rester 1 seconde pour le révéler. Si on s'en va avant, rien n'est
  révélé et rien n'est compté. Ça évite les survols accidentels du curseur.
- On mesure seulement le fait d'avoir révélé un kanji, pas la durée du survol
  au-delà de cette seconde.
- Un kanji survolé est une **hésitation**. Il n'y a pas de notion de « déjà
  vu » : seul le survol compte.
- Un kanji vu sans survol et laissé « je le connais » n'a pas besoin d'être
  remontré. Il peut retomber par hasard dans un texte, sans obligation.

### La table des kanji à revoir

- Un kanji **entre** dans la table quand il est noté « moyen » ou « je ne le
  connais pas » en fin de lecture, qu'il ait été survolé ou non.
- Il en **sort** dès qu'il est revu sans survol et laissé « je le connais », ou
  noté « je le connais ».
- **Un retour par file d'attente, pas par calendrier.** On ne promet pas de
  jour précis (le lendemain, trois jours après) : une règle stricte ne pourrait
  pas toujours s'appliquer, faute de texte qui tombe juste. Un kanji de la
  table revient dans l'un des prochains textes, le deuxième ou le quatrième,
  peu importe : il reviendra.
- Il revient dans **un autre texte**, au contexte différent. Par exemple, si on
  survole 車 dans « j'ai pris la voiture pour aller au travail », il revient
  dans un texte sur la voiture qui ne parle pas du travail.
- C'est de la répétition espacée cachée dans la lecture.

### Acquisition

- Un kanji passe « acquis » après **3 présentations sans survol**.
- Chaque fois qu'il est vu sans survol et laissé « je le connais » en fin de
  lecture, le compteur avance d'un.
- S'il est noté « moyen » ou « je ne le connais pas », le compteur repart à
  zéro et le kanji entre dans la table.
- Un kanji acquis qui est survolé de nouveau, puis noté « moyen » ou « je ne le
  connais pas », repasse « à revoir » et entre dans la table.

## Niveau

- Le niveau est une approximation calée sur le JLPT : N5, puis N4 quand tous
  les kanji N5 sont acquis, puis N3 quand N5 et N4 le sont, etc.
- Le niveau de départ vient de la question posée à l'inscription. Les kanji des
  niveaux inférieurs sont alors considérés comme **acquis d'emblée** : on voit
  mal quelqu'un connaître des kanji compliqués sans être passé par les kanji de
  base, qui en sont souvent les radicaux. S'il en survole un et le note
  « moyen » ou « je ne le connais pas », ce kanji entre dans la table comme les
  autres.
- **Le niveau ne descend jamais.** Pas de *rollback*, ce serait dégradant. Le
  niveau est une porte qui décide quels nouveaux kanji on propose.
- Exemple : une personne N4 survole un kanji N5. Ce kanji repasse « à revoir »
  et revient dans la rotation, mais le niveau reste N4.

## Kanji-dex

- Une collection, à la manière d'un Pokédex, pour aller voir, revoir et relire
  les kanji acquis.
- Le kanji-dex est sur Kyushu. Les kana ont leur propre section, sur Hokkaido
  (consultation passive, voir « Prérequis »).

## Gamification

La gamification sert dans les deux sens : elle aide à fidéliser, et on apprend
mieux quand c'est fun.

- **Daily.** On se connecte, on lit un ou plusieurs textes, et on gagne quelques
  points.
- **Streak.** Un compteur de jours consécutifs. Après une absence, la streak est
  perdue, et ce n'est pas grave.
- **Pas d'autre pénalité.** Après plusieurs jours sans connexion, on reprend là
  où on en était, sans rien rejouer : ne pas se connecter trois jours ne veut
  pas dire avoir oublié ses kanji.

## Points ouverts

- **Survol par erreur et acquisition** : un kanji survolé puis noté « je le
  connais » n'entre pas dans la table. Mais compte-t-il comme une présentation
  vers l'acquisition, ou remet-il le compteur à zéro ?
- **« Moyen » ou « je ne le connais pas »** : les deux font entrer le kanji
  dans la table. Faut-il les traiter différemment ?
- **Langue de la traduction** : français, anglais, ou les deux ? Est-elle
  générée et relue avec le texte, dans la bibliothèque ?
- **Objectif quotidien** : un texte ou les trois du paquet, et à quoi servent
  les points du daily.
- **Volume de la bibliothèque.** Avec la règle souple, il suffit d'avoir assez
  de textes pour toujours en trouver trois qui conviennent : reste à estimer
  combien il en faut par niveau. Il n'y a plus de liste officielle de kanji par
  niveau JLPT depuis 2010 : les listes courantes donnent environ 80 à 100 kanji
  pour le N5.
- **Profil et à propos sur la carte** : quelle île ou quel endroit pour
  chacun (Shikoku, Okinawa, autre chose) ?
- **Évolution de la carte** : selon quoi le fond change (progression, saison,
  heure, autre) ?
- **Enchaîner les textes** : comment la carte montre le texte suivant du paquet
  et le bilan de la session après un texte.
- **Direction artistique** : la carte pose la base. Restent le style des
  textes, de l'écran de fin, de la streak et du kanji-dex.
