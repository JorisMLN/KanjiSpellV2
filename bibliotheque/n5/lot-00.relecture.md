# Relecture de n5/lot-00

## Passe 1

`npm run bibliotheque -- verifier n5/lot-00` : « n5/lot-00 : aucun problème » (code 0).

Les 15 textes (n5-0001 à n5-0015) sont relus en entier, comme ceux d'un nouveau lot : japonais, découpage, lectures, niveau, traductions française et anglaise. Le champ `kanji` de chacun suit l'ordre d'apparition. Les mots en kana le sont parce qu'un de leurs kanji n'est pas au catalogue : わるい (悪), ふって (降), ぜんぶ (全, 部), うち (家), たのしい (楽), だち de 友だち (達), ごはん (飯), おいしい (美味, d'ordinaire en kana de toute façon).

**La règle de 2 à 6 kanji différents par texte.** Cinq textes la dépassent : n5-0001 (7), n5-0002 (8), n5-0003 (9), n5-0004 (9) et n5-0005 (8). Je les juge « à corriger », pour trois raisons :
- la règle a été appliquée aux lots suivants : n5-0039, avec 7 kanji, a été corrigé (n5/lot-03), et n5-0048 a gardé やすみ en kana pour ne pas passer à 7 (n5/lot-04). Ces textes seraient servis à côté d'eux ;
- la règle protège le débutant de textes trop denses. Ces cinq textes sont les plus denses de la bibliothèque : 8 ou 9 kanji en deux ou trois lignes courtes ;
- ils ouvrent la bibliothèque : n5-0001 est le premier texte qu'on lit.

Le lot est en `brouillon`, donc `couverture` ne le compte pas : 水, 毎, 語, 外, 天, 気, 雨 et 多 n'ont aucun texte ailleurs (0), et 百, 人, 出, 読 et 車 n'en ont qu'un. Les corrections proposées retirent plutôt les kanji les plus couverts (日, 今, 友, 先生, 学校, 百円 qui double n5-0009). Après elles, chacun de ces kanji garde au moins deux textes en tout, ce lot compris, sauf 天 et 気, qui n'en gardent qu'un (n5-0010).

Les textes n5-0006 à n5-0015 ont de 3 à 5 kanji.

### n5-0001 — à corriger
- Japonais juste. Lectures et découpage justes : 今日 きょう, d'un bloc ; 車 くるま ; 山 やま ; 行 い + きます ; 人 ひと ; 多 おお + いです.
- Défaut : 7 kanji différents (今, 日, 車, 山, 行, 人, 多). Il faut en retirer un. 今日 en retire deux, et ce sont les plus couverts (日 a 6 textes).
- Remarque, que la correction règle aussi : 「人が多いです」, au présent, après 「今日は〜行きます」, ne dit pas où il y a du monde, ni comment la personne le sait avant d'y être. Au passé, la petite scène se tient.
- Correction proposée :
  - ligne 1 : `車` (くるま) · `で` · `山` (やま) · `へ` · `行` (い) · `きました。`
  - ligne 2 : `人` (ひと) · `が` · `多` (おお) · `かったです。` (le passé d'un adjectif en い est du N5)
  - kanji : 車, 山, 行, 人, 多
  - fr : « Je suis allé à la montagne en voiture. Il y avait beaucoup de monde. »
  - en : « I went to the mountains by car. There were a lot of people. »
- Remarque : le cadre « aller à la montagne » revient en n5-0015 (et n5-0038). La scène diffère (la voiture et la foule, puis l'ami et la pluie) : ce n'est pas une répétition.

### n5-0002 — à corriger
- Lectures et découpage justes : 毎日 まいにち, 水 みず, 飲 の + みます, 今日 きょう, 食 た + べます, 本 ほん, 読 よ + みます.
- Défaut : 8 kanji différents (毎, 日, 水, 飲, 今, 食, 本, 読).
- Défaut de sens : trois phrases sans lien, de l'eau tous les jours, du pain aujourd'hui, un livre aussi. Le は de 「今日は」 oppose aujourd'hui aux autres jours sans raison (on boit de l'eau chaque jour, on mange du pain aujourd'hui). Le も de 「本も読みます」 n'a rien à quoi s'ajouter : rien d'autre n'a été lu. C'est le défaut de n5-0018 en n5/lot-01.
- Correction proposée : garder le début, l'eau de tous les jours, et en faire une seule pensée. Elle garde 毎 et 水, qui n'ont aucun autre texte hors de ce lot.
  - ligne 1 : `水` (みず) · `はからだにいいです。` (体 n'est pas au catalogue ; からだ est un mot du N5)
  - ligne 2 : `毎日` (まいにち) · `、たくさん` · `飲` (の) · `みます。`
  - ligne 3 : supprimée
  - kanji : 水, 毎, 日, 飲
  - fr : « L'eau, c'est bon pour la santé. J'en bois beaucoup tous les jours. »
  - en : « Water is good for you. I drink a lot of it every day. »

### n5-0003 — à corriger
- Lectures et découpage justes : 先生 せんせい, 学校 がっこう, 友 とも + だちと, 日本語 にほんご, d'un bloc, 話 はな + します.
- Défaut : 9 kanji différents (先, 生, 学, 校, 友, 日, 本, 語, 話).
- Défaut de sens : 「先生は学校にいます。」 puis 「友だちと日本語で話します。」 : les deux phrases n'ont pas de lien. La première, de plus, n'apprend rien (un professeur à l'école).
- Correction proposée : garder 日本語, 話 et 友, et donner une raison de parler japonais. Le texte gagne 人, lu じん, une lecture qu'aucun texte ne fait encore lire. Un dialogue avec le professeur reprendrait le moule de n5-0044 (「先生、〜か。」「いいえ、〜てください。」) : je l'écarte.
  - une seule ligne : `アメリカ` · `人` (じん) · `の` · `友` (とも) · `だちと、いつも` · `日本語` (にほんご) · `で` · `話` (はな) · `します。` (le segment à kanji ne contient que 人, comme 夕 dans 夕ごはん en n5/lot-02)
  - kanji : 人, 友, 日, 本, 語, 話
  - thème : `amis`, thème existant, car le texte ne parle plus de l'école
  - fr : « Je parle toujours en japonais avec mon ami américain. »
  - en : « I always speak Japanese with my American friend. »

### n5-0004 — à corriger
- Lectures et découpage justes : 今日 きょう, 雨 あめ, 天気 てんき, d'un bloc, 外 そと, 出 で + ないで, 本 ほん, 読 よ + みます.
- Défaut : 9 kanji différents (今, 日, 雨, 天, 気, 外, 出, 本, 読).
- Défaut de niveau : 〜ないで au sens de « au lieu de » (「外に出ないで、うちで…」) est de la grammaire du N4 (Minna no Nihongo, leçon 34). Le N5 ne connaît que 〜ないでください.
- Remarque : 「雨で、天気がわるいです」 est redondant, la pluie est déjà le mauvais temps. La correction le règle aussi.
- Correction proposée :
  - ligne 1 : `雨` (あめ) · `ですから、` · `外` (そと) · `に` · `出` (で) · `ません。` (から est du N5)
  - ligne 2 : `うちで` · `本` (ほん) · `を` · `読` (よ) · `みます。`
  - kanji : 雨, 外, 出, 本, 読
  - fr : « Il pleut, alors je ne sors pas. Je lis un livre à la maison. »
  - en : « It's raining, so I'm not going out. I'm reading a book at home. »
- Autre solution possible : 「天気がわるいですから、外に出ません。」 en ligne 1 (天, 気, 外, 出, 本, 読). Elle garde 天気 dans deux textes, mais reprend presque mot pour mot le moule de n5-0010 (「天気がいいので、外に出ます。」).

### n5-0005 — à corriger
- Japonais naturel. Lectures justes : 百円 ひゃくえん, d'un bloc ; 水 みず ; 二本 にほん (homophone de 日本, c'est juste) et 一本 いっぽん, chacun d'un bloc avec son compteur ; 買 か + いました ; 友 とも + だち. 本 est le bon compteur pour des bouteilles.
- Défaut : 8 kanji différents (百, 円, 水, 二, 本, 買, 一, 友).
- Défaut de traduction (français) : « J'en donne une » est au présent, alors que あげます annonce ce qu'on va faire, comme le dit l'anglais (« I'll give »).
- Correction proposée : retirer 百円. Le texte garde l'intérêt du compteur (にほん, いっぽん), et ne double plus n5-0009, qui achète déjà deux choses pour 百円. 百 y reste.
  - ligne 1 : `水` (みず) · `を` · `二本` (にほん) · `買` (か) · `いました。`
  - ligne 2 : inchangée
  - kanji : 水, 二, 本, 買, 一, 友
  - fr : « J'ai acheté deux bouteilles d'eau. J'en donnerai une à un ami. »
  - en : « I bought two bottles of water. I'll give one to a friend. »

### n5-0006 — bon
- 「山に雨がふっています。人はいません。」 : une petite scène, la montagne sous la pluie, vide. 〜ています est du N5, 山に雨が降る est une tournure courante, et 人はいません est naturel. ふって est en kana, car 降 n'est pas au catalogue.
- Lectures justes : 山 やま, 雨 あめ, 人 ひと.
- Traductions fidèles.

### n5-0007 — bon
- 「毎日、友だちとごはんを食べます。おいしいです。」 : naturel. Lectures justes : 毎日 まいにち, d'un bloc, 友 とも + だちと, 食 た + べます. ごはん et おいしい sont en kana.
- Traductions fidèles.

### n5-0008 — bon
- 「学校で先生と話します。たのしいです。」 : naturel. Lectures justes : 学校 がっこう, 先生 せんせい, d'un bloc, 話 はな + します.
- Remarque : « C'est agréable » est plus faible que « It's fun ». « C'est sympa » ou « J'aime bien » rendraient mieux たのしい, et accorderaient les deux traductions.

### n5-0009 — bon
- 「パンを二つ買いました。ぜんぶで百円でした。」 : une petite scène d'achat, naturelle. Lectures justes : 二 ふた + つ, 買 か + いました, 百円 ひゃくえん, d'un bloc. ぜんぶ est en kana, car 全 et 部 ne sont pas au catalogue.
- Remarque : « two loaves of bread » et « deux pains » font penser à de grosses miches, peu vraisemblables à 50 yens pièce. Au Japon, パン à l'unité désigne d'ordinaire un petit pain. « two bread rolls » et « deux petits pains » seraient plus justes. Ce n'est pas un contresens.

### n5-0010 — bon
- 「天気がいいので、外に出ます。」 : une pensée complète. Lectures justes : 天気 てんき, d'un bloc, 外 そと, 出 で + ます.
- Remarque : ので est à la limite du N5. Genki le donne à la fin du premier volume (leçon 12), Minna no Nihongo seulement à la leçon 39. 「天気がいいですから、」 serait plus sûr pour tous les débutants. Ce n'est pas un défaut.
- Traductions fidèles.

### n5-0011 — bon
- 「車で学校に行きます。」 : juste. Lectures justes : 車 くるま, 学校 がっこう, 行 い + きます.
- Remarque : une seule phrase, assez mince, mais complète.

### n5-0012 — bon
- 「日本語の本を読みました。一日で読みました。」 : la répétition de 読みました met l'accent sur la durée, c'est naturel. Lectures justes : 日本語 にほんご, 本 ほん, 読 よ + みました, et 一日 いちにち, d'un bloc : avec で (« en un jour »), c'est bien いちにち, et non ついたち (le 1er du mois).
- Traductions fidèles.

### n5-0013 — bon
- 「今日は外に人が多いです。」 : naturel, comme on le dit en regardant par la fenêtre. Lectures justes : 今日 きょう, 外 そと, 人 ひと, 多 おお + いです.
- Remarque : 「外は人が多いです」 est la tournure la plus courante, mais 「〜に〜が多い」 est juste.
- Traductions fidèles.

### n5-0014 — bon
- 「先生は水を飲みます。コーヒーは飲みません。」 : le は de コーヒーは oppose bien le café à l'eau. Lectures justes : 先生 せんせい, 水 みず, 飲 の + みます (deux fois).
- Remarque : « He » et « Il » donnent au professeur un genre que le japonais ne dit pas. « The teacher drinks water, not coffee. » et « Le professeur boit de l'eau, pas de café. » l'éviteraient, et rendraient aussi le contraste.

### n5-0015 — bon
- 「友だちと山へ行きました。雨でした。」 : une petite scène, une sortie gâchée par la pluie. Lectures justes : 友 とも + だちと, 山 やま, 行 い + きました, 雨 あめ.
- Traductions fidèles.

Bilan : 10 bons (n5-0006 à n5-0015), 5 à corriger (n5-0001 à n5-0005), 0 rejetés.

## Passe 2

`npm run bibliotheque -- verifier n5/lot-00` : « n5/lot-00 : aucun problème » (code 0).

Ne sont relus que n5-0001 à n5-0005, corrigés par le rédacteur. Le texte et les kanji de n5-0006 à n5-0015 sont ceux que cite la passe 1 : ils restent « bons ».

**La règle de 2 à 6 kanji différents par texte** est maintenant tenue : n5-0001 en a 5, n5-0002 4, n5-0003, n5-0004 et n5-0005 6. Le champ `kanji` de chacun suit l'ordre d'apparition.

**La couverture**, comptée sur les six lots N5, ce lot compris : les 123 kanji N5 sont chacun dans au moins deux textes. Parmi les kanji que la passe 1 signalait, n'en ont que deux : 天 et 気 (n5-0004, n5-0010), 多 (n5-0001, n5-0013), 毎 (n5-0002, n5-0007), 語 (n5-0003, n5-0012), 雨 (n5-0006, n5-0015) et 百 (n5-0009, n5-0056).

### n5-0001 — bon
- La correction de la passe 1 est reprise telle quelle. 「車で山へ行きました。人が多かったです。」 : une petite scène au passé, qui se tient. 多かった, le passé d'un adjectif en い, est du N5.
- Lectures et découpage justes : 車 くるま, 山 やま, 行 い + きました, 人 ひと, 多 おお + かったです.
- Traductions fidèles.

### n5-0002 — bon
- La correction de la passe 1 est reprise telle quelle. 「水はからだにいいです。毎日、たくさん飲みます。」 : une seule pensée, la seconde phrase découle de la première. からだ est en kana (体 n'est pas au catalogue), たくさん l'est d'ordinaire.
- Lectures et découpage justes : 水 みず, 毎日 まいにち, d'un bloc, 飲 の + みます.
- Traductions fidèles : « J'en bois » et « a lot of it » rendent l'objet sous-entendu.

### n5-0003 — bon
- La correction de la passe 1 est reprise telle quelle, thème `amis` compris. 「アメリカ人の友だちと、いつも日本語で話します。」 : naturel.
- Lectures et découpage justes : アメリカ en kana, puis 人 じん seul dans son segment ; 友 とも + だちと ; 日本語 にほんご, d'un bloc ; 話 はな + します.
- Traductions fidèles.

### n5-0004 — bon
- Le rédacteur a pris l'autre solution de la passe 1, qui garde 天気. 「天気がわるいですから、外に出ません。うちで本を読みます。」 : naturel et du N5 (〜ですから, 〜ません). Le 〜ないで du N4 et la redondance 雨 / 天気 ont disparu.
- Lectures et découpage justes : 天気 てんき, d'un bloc ; 外 そと ; 出 で + ません ; 本 ほん ; 読 よ + みます. わるい et うち sont en kana (悪 et 家 ne sont pas au catalogue).
- Traductions fidèles.
- Remarque : le texte reste proche de n5-0010 (「天気がいいので、外に出ます。」), comme le notait la passe 1. Les deux se lisent comme une paire (il fait beau, on sort ; il fait mauvais, on reste) et montrent から à côté de ので. Ce n'est pas un défaut.
- Remarque : « Il fait mauvais, alors je ne sors pas. » serait plus courant que « Le temps est mauvais », qui reste juste.

### n5-0005 — bon
- La correction de la passe 1 est reprise telle quelle : 百円 retiré. 「水を二本買いました。一本は友だちにあげます。」 garde l'intérêt du compteur.
- Lectures et découpage justes : 水 みず ; 二本 にほん et 一本 いっぽん, chacun d'un bloc avec son compteur ; 買 か + いました ; 友 とも + だちにあげます. あげます (donner) s'écrit d'ordinaire en kana, même si 上 est au catalogue.
- Traductions fidèles : « J'en donnerai une » est maintenant au futur, comme « I'll give ».

Bilan : 5 bons (n5-0001 à n5-0005), 0 à corriger, 0 rejetés. Avec les 10 textes jugés bons en passe 1 et inchangés depuis, les 15 textes du lot sont « bons » : le lot peut être accepté.
