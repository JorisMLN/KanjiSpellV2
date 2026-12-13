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
  - **Honshu** : la lecture principale, dans le Kantō ;
  - **le Kansai**, sur Honshu : le profil, avec la déconnexion ;
  - **Hokkaido** : les kana (hiragana et katakana) ;
  - **Kyushu** : le kanji-dex ;
  - **Shikoku** : l'à-propos.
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
   que le front affiche dans l'ordre. Le premier s'affiche directement. Après
   le troisième, un nouveau paquet arrive tout de suite : **pas de bilan de
   session**. La personne lit des textes, c'est tout. Le seul récapitulatif
   est l'écran de fin de chaque texte, où elle s'attarde si elle le veut.
4. **Fin de lecture.** La personne clique sur « Terminer la lecture ». Un écran
   montre **tous les kanji du texte**. Chaque kanji du palier en cours a une
   note à 3 niveaux : « je le connais », « moyen », « je ne le connais pas ».
   - Les kanji **non survolés** sont **déjà notés « je le connais »**. La
     personne n'a plus qu'à noter ceux qu'elle a survolés.
   - Elle peut changer la note d'un kanji non survolé si elle se rend compte
     qu'elle ne le connaissait pas vraiment.
   - Un survol par erreur se corrige en notant le kanji « je le connais »
     (« j'ai survolé 二 par accident, je le connais très bien ») : il n'est
     pas représenté.
   - Les kanji d'un **palier passé**, comme un kanji N5 dans un texte N4,
     apparaissent aussi, en plus petit, avec leur fiche et la mention « acquis
     N5 ». Ils n'ont pas de note : rien n'est enregistré pour eux.
   - La **traduction du texte** est disponible sur cet écran, en
     récapitulatif.

## Les textes

- **3 lignes maximum**, le genre de texte qu'on lit tranquillement dans le
  métro. Jamais de texte de 20 lignes : si on lit vite, on passe au suivant.
- Chaque texte a du sens. Ce n'est pas une suite de phrases alignées.
- **Traduction.** Chaque texte a sa traduction, en français et en anglais,
  écrite avec le texte et relue avec lui. Elle n'est **jamais
  disponible pendant la lecture** : on ne peut l'afficher qu'après avoir
  cliqué sur « Terminer la lecture », sur l'écran de fin, en récapitulatif.
  Pendant la lecture, elle remplacerait l'effort de lecture et donnerait le
  sens de tous les kanji sans survol.
- Au début, très peu de kanji par texte (2 ou 3, puis 4 ou 5), et ça augmente
  avec le niveau.
- **Une bibliothèque générée une fois.** Les textes sont générés par IA, puis
  vérifiés par des humains (des amis japonais). Une fois validés, on ne les
  régénère pas. Pas de génération à la volée à chaque connexion.
- **Un agent écrit, un autre relit.** Un agent rédacteur (Sonnet) écrit les
  textes par lots. Un agent relecteur (Opus), qui ne voit pas le raisonnement
  du rédacteur, juge chaque texte. Le rédacteur corrige, jusqu'à ce que le lot
  soit accepté. La relecture par des Japonais vient ensuite, en dernier.
- **Le catalogue N5** compte 123 kanji, repris de la première version de
  KanjiSpell, avec leurs sens en français et en anglais.
- Chaque texte est étiqueté par kanji, niveau et thème.
- **Le niveau d'un texte est celui de son kanji le plus difficile.** Un texte
  N5 ne contient que des kanji N5. Un texte N4 contient des kanji N4, et
  parfois des kanji N5.
- Une personne reçoit les textes de son palier : un kanji d'un niveau supérieur
  au sien n'apparaît donc jamais.

### Choix des textes : une combinatoire souple

- **Pas d'ordre fixe.** Chacun retient les kanji à sa façon : l'apprentissage
  doit rester souple. Les textes arrivent dans un ordre souple, et deux
  personnes au même niveau ne connaissent pas forcément les mêmes kanji.
- À la connexion, le backend lit les **kanji à revoir** de la personne (voir
  « Suivi des kanji »), cherche dans la bibliothèque les textes qui en
  contiennent, en **tire 3 au hasard** et les envoie au front, qui les affiche
  dans l'ordre.
- **Un tirage pondéré.** Un kanji noté « je ne le connais pas » a plus de
  chances de revenir vite qu'un kanji noté « moyen ». C'est toujours du
  hasard, mais orienté. Les deux deviennent acquis de la même façon, dès qu'ils
  sont lus sans survol. Le poids exact se réglera à l'usage.
- Un texte convient s'il contient **au moins un kanji à revoir** (quand il y en
  a) **et au moins un kanji nouveau**. Le reste peut être déjà acquis, ça ne
  gêne pas.
- **Fin de palier.** Quand il ne reste plus de kanji nouveau dans le palier, on
  n'exige plus de kanji nouveau : les textes ne contiennent plus que des kanji
  à revoir et des kanji acquis.
- **Pas d'historique des textes lus.** Les kanji à revoir suffisent à guider le
  choix, et le hasard fait le reste. Un texte déjà lu peut revenir dans un
  paquet suivant, ce n'est pas grave.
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

### Les kanji à revoir

- Un kanji **devient « à revoir »** quand il est noté « moyen » ou « je ne le
  connais pas » en fin de lecture, qu'il ait été survolé ou non.
- Sa ligne garde sa **dernière note**, « moyen » ou « je ne le connais pas ».
  Elle sert au tirage des textes (voir « Choix des textes »).
- Il **devient acquis** dès qu'il est revu sans survol et laissé « je le
  connais », ou noté « je le connais ».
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

- Un kanji est **acquis tout de suite** quand il est lu sans survol et laissé
  « je le connais », ou noté « je le connais » en fin de lecture. Il n'y a pas
  de compteur de présentations.
- Un survol par erreur n'a donc pas de conséquence : noté « je le connais », le
  kanji est acquis.
- Un kanji acquis du palier en cours (voir « Niveau ») qui est survolé de
  nouveau, puis noté « moyen » ou « je ne le connais pas », repasse « à
  revoir ».

### Ce qui est stocké : le palier en cours

- On ne stocke que ce qu'on ne peut pas déduire. Garder pour toujours une ligne
  par kanji acquis ferait jusqu'à 3 000 lignes par personne.
- Pour chaque personne, on ne stocke que les kanji de son **palier en cours**,
  c'est-à-dire de son niveau : ceux qui sont acquis et ceux qui sont à revoir.
- Un kanji du palier qui n'a pas de ligne n'a jamais été rencontré : il est
  nouveau.
- Les kanji des paliers passés ne sont pas stockés : ils sont acquis
  définitivement (voir « Niveau »).
- Les kanji des paliers supérieurs ne sont pas stockés non plus : ils
  n'apparaissent jamais dans les textes proposés (voir « Les textes »).
- Au passage de niveau, on supprime les lignes du palier qu'on quitte. La table
  d'une personne ne dépasse donc jamais la taille d'un niveau.

## Niveau

- Le niveau est une approximation calée sur le JLPT. Chaque niveau est un
  **palier** : N5, puis N4 quand tous les kanji N5 sont acquis, puis N3 quand
  tous les kanji N4 le sont, etc.
- **Une règle stricte.** Il faut que tous les kanji du palier soient acquis
  pour passer au suivant. Le risque de blocage est faible : une seule lecture
  sans survol suffit pour acquérir un kanji, et le tirage pondéré fait revenir
  souvent les kanji difficiles.
- Le niveau de départ vient de la question posée à l'inscription. Les kanji des
  niveaux inférieurs sont alors considérés comme **acquis d'emblée** : on voit
  mal quelqu'un connaître des kanji compliqués sans être passé par les kanji de
  base, qui en sont souvent les radicaux.
- **Les paliers passés sont verrouillés.** Les kanji d'un niveau inférieur sont
  acquis définitivement, qu'ils aient été appris ici ou qu'ils viennent du
  niveau de départ. On peut toujours les survoler, par exemple pour vérifier un
  kun'yomi : la fiche s'affiche, rien n'est masqué. Mais rien n'est enregistré.
- Pourquoi : faire revenir en révision un kanji N5 chez une personne N2 n'a pas
  de sens, et ça compliquerait la recherche de textes qui conviennent.
- **Le niveau ne descend jamais.** Pas de *rollback*, ce serait dégradant. Le
  niveau est une porte qui décide quels nouveaux kanji on propose.
- Exemple : une personne N4 survole un kanji N5. La fiche s'affiche, le kanji
  reste acquis et le niveau reste N4.

## Kanji-dex

- Une collection, à la manière d'un Pokédex, pour aller voir, revoir et relire
  les kanji acquis.
- Le kanji-dex est sur Kyushu. Les kana ont leur propre section, sur Hokkaido
  (consultation passive, voir « Prérequis »).

## Gamification

La gamification sert dans les deux sens : elle aide à fidéliser, et on apprend
mieux quand c'est fun.

- **Daily.** Un texte lu dans la journée valide la journée. Il n'y a pas de
  points pour l'instant.
- **Streak.** Un compteur de jours consécutifs avec au moins un texte lu, qui
  ne fait qu'attester de l'assiduité. Après une absence, la streak est perdue,
  et ce n'est pas grave.
- **Plus tard : des points et des ligues.** On pourrait reprendre les ligues
  hebdomadaires d'EvenSpell, classées par les points de la semaine, sans
  boutique ni monnaie. Barème d'exemple : 10 points pour la connexion du jour,
  20 pour le premier texte lu, 20 de plus au 3ᵉ, puis 5 par texte à partir du
  4ᵉ.
- **Pas d'autre pénalité.** Après plusieurs jours sans connexion, on reprend là
  où on en était, sans rien rejouer : ne pas se connecter trois jours ne veut
  pas dire avoir oublié ses kanji.

## Points ouverts

- **Volume de la bibliothèque.** Avec la règle souple, il suffit d'avoir assez
  de textes pour toujours en trouver trois qui conviennent : reste à estimer
  combien il en faut par niveau. Il n'y a plus de liste officielle de kanji par
  niveau JLPT depuis 2010 : les listes courantes donnent environ 80 à 100 kanji
  pour le N5, et le catalogue retenu en compte 123. Chaque kanji d'un palier
  doit aussi apparaître dans assez de textes : sinon, il bloque le passage au
  niveau suivant.
- **Évolution de la carte** : selon quoi le fond change (progression, saison,
  heure, autre) ?
- **Enchaîner les textes** : comment la carte montre le passage d'un texte au
  suivant. Il n'y a pas de bilan de session à montrer.
- **Direction artistique** : la carte pose la base. Restent le style des
  textes, de l'écran de fin, de la streak et du kanji-dex.
