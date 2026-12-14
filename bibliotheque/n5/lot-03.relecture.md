# Relecture de n5/lot-03

## Passe 1

`npm run bibliotheque -- verifier n5/lot-03` : « n5/lot-03 : aucun problème » (code 0).

**Les jours de la semaine en écriture mixte (月よう日, 金よう日, 土よう日).** L'écriture est acceptable, et c'est la bonne ici :
- 曜 n'est pas au catalogue (c'est un kanji N4 dans les listes usuelles) : il passe en kana, alors que 月, 金, 土 et 日 sont au catalogue et restent en kanji. C'est la règle d'écriture du projet.
- Un Japonais ne la trouve pas étrange dans un texte pour débutants : 月, 金, 土 et 日 s'apprennent en 1re année d'école, 曜 en 2e, et les supports de 1re année écrivent justement 月よう日. Tout en kana (げつようび) cacherait des kanji du palier, que le catalogue donne d'ailleurs avec les sens « vendredi » et « samedi ».
- Découpage juste : la kana du milieu coupe le mot, comme dans 男の子 (n5/lot-01) ou 買い物 (n5/lot-02). On a donc trois segments, `月` · `よう` · `日`, sans okurigana mal placés.
- Lectures justes : 月 げつ (ゲツ, et non ガツ, qui sert aux mois), 金 きん, 土 ど, 日 び (ひ avec rendaku, comme dans 曜日 ようび).
- Remarque : en dehors des textes pour apprenants, on écrit toujours 月曜日. La personne rencontrera 曜 au N4. Ce n'est pas un défaut du lot.

### n5-0036 — bon
- 「月よう日は学校があります。早く行きます。」 : 学校がある (« il y a école ») est naturel, et la scène se tient. Lectures justes : 学校 がっこう, 早 はや + く, 行 い + きます. Pour 月よう日, voir plus haut.
- Remarque : en anglais, « On Monday, I have school. I go early. » mêle un lundi précis et une habitude. « On Mondays, I have school. I go early. » (habitude) ou « … I will go early. » (ce lundi) serait plus net. Le japonais permet les deux.
- Remarque : n5-0037 reprend presque la même situation (quels jours il y a école). Ce n'est pas un défaut de ce texte.

### n5-0037 — bon
- 「金よう日は学校です。土よう日は休みです。」 : les deux は opposent les deux jours. 「〜は学校です」 pour « c'est un jour d'école » est courant. Lectures justes : 学校 がっこう, 休 やす + みです. Pour 金よう日 et 土よう日, voir plus haut.
- Remarque : en français de France, « c'est congé » sonne belge ou québécois, et « c'est l'école » est un peu raide (même remarque qu'en n5/lot-01). « Le vendredi, il y a école. Le samedi, c'est repos. » serait plus naturel. L'anglais est juste.

### n5-0038 — bon
- Un petit dialogue cohérent. Lectures justes : 今週 こんしゅう, lu d'un bloc ; 何 なに devant を ; 友 とも + だちと (達 n'est pas au catalogue) ; 山 やま ; 行 い + きます.
- Remarque : 今週末 (« ce week-end ») serait la question la plus attendue, mais 末 n'est pas au catalogue. 「今週は」 est correct.

### n5-0039 — à corriger
- Le japonais est juste et naturel, et les lectures aussi : 午前 ごぜん, 本 ほん, 読 よ + みます, 午後 ごご, 友 とも + だちと, 話 はな + します. Les traductions sont fidèles.
- Défaut : le texte a 7 kanji différents (午, 前, 本, 読, 後, 友, 話). La règle du projet pour le N5 (`redacteur.md`) en fixe 2 à 6 par texte, pour que les textes ne soient pas trop denses pour un débutant. `verifier` ne contrôle pas cette règle. Il faut retirer un kanji. 本 est l'un des deux kanji les plus couverts du N5 (7 textes).
- Correction proposée : ne changer que la ligne 1.
  - ligne 1 : `午前` (ごぜん) · `はざっしを` · `読` (よ) · `みます。` (雑誌 n'est pas au catalogue ; ざっし est un mot du N5)
  - ligne 2 : inchangée
  - kanji : 午, 前, 読, 後, 友, 話
  - fr : « Le matin, je lis un magazine. L'après-midi, je parle avec des amis. »
  - en : « In the morning, I read a magazine. In the afternoon, I talk with my friends. »

### n5-0040 — bon
- Dialogue naturel : 「その犬の名前は何ですか。」 « ハチです。小さいですが、力があります。 » 力がある (« avoir de la force ») se dit d'un animal. Lectures justes : 犬 いぬ, 名前 なまえ, 何 なん devant です, 小 ちい + さいですが, 力 ちから.
- Contenu : ハチ est un nom de chien très courant. Il évoque Hachikō, mais c'est un chien et non une personne réelle : rien à redire.
- Remarque : « il est fort » serait plus naturel que « il a de la force ».

### n5-0041 — bon
- Lectures justes : 六時 ろくじ, 九分 きゅうふん (et non くふん), 時間 じかん, 早 はや + くしましょう. 六時 et 九分 sont deux mots, donc deux segments : c'est juste. 「時間がありませんから、早くしましょう。」 est naturel, et から est du N5.
- Remarque : une heure aussi précise que 六時九分 surprend un peu avant « dépêchons-nous » (on dirait plutôt 六時十分), mais elle reste plausible.

### n5-0042 — à corriger
- Lectures justes : 三万円 さんまんえん, lu d'un bloc, 高 たか + いですね, 新 あたら + しいです.
- Défaut de sens : 「高いですね。でも、新しいです。」 Après でも, on attend un argument qui compense le prix. Or, pour un sac en magasin, être neuf n'en est pas un : tous les sacs du magasin sont neufs. Un Japonais attendrait 「でも、いいかばんです」 ou 「じょうぶです」. Il ne trouverait pas logique « c'est cher, mais il est neuf ».
- Correction proposée : garder 新 et donner à でも un vrai contrepoids.
  - ligne 1 : inchangée
  - ligne 2 : `高` (たか) · `いですね。でも、` · `新` (あたら) · `しいかばんがほしいです。` (ほしい est du N5)
  - kanji : 三, 万, 円, 高, 新
  - fr : « Ce sac coûte trente mille yens. C'est cher. Mais je veux un nouveau sac. »
  - en : « This bag is 30,000 yen. That is expensive. But I want a new bag. »

### n5-0043 — à corriger
- Lectures et découpage justes : 山 やま, 上 うえ, 立 た + っています, 川 かわ, 青 あお + く, 見 み + えます. La scène se tient : depuis le sommet, la rivière paraît bleue.
- Défaut de niveau : 見える, et surtout la tournure 〜く見える (« avoir l'air »), relèvent du N4 (on les voit dans Minna no Nihongo à la leçon 27, après le N5). Un débutant du N5 connaît 見ます, pas 見えます. Il peut même croire à une faute de frappe.
- Remarque : « Je me tiens au sommet » est raide en français.
- Correction proposée : la même scène avec la grammaire du N5 (forme en て), et les mêmes kanji.
  - ligne 1 : `山` (やま) · `の` · `上` (うえ) · `に` · `立` (た) · `って、` · `川` (かわ) · `を` · `見` (み) · `ます。`
  - ligne 2 : `青` (あお) · `くて、きれいです。`
  - kanji : 山, 上, 立, 川, 見, 青
  - fr : « Je suis debout au sommet de la montagne et je regarde la rivière. Elle est bleue et belle. »
  - en : « I stand on top of the mountain and look at the river. It is blue and beautiful. »

### n5-0044 — bon
- Dialogue de classe naturel, ～てください est du N5. Lectures justes : 先生 せんせい, 名前 なまえ, 書 か + きますか, 右 みぎ, 書 か + いてください. Le segment `、` après 先生 est bien à part.
- Remarque : « Teacher, … » au vocatif est la traduction habituelle de 先生 dans les manuels, mais un anglophone dirait plutôt « Excuse me, … ». « Maître » convient pour l'école primaire. Aucune des deux n'est un contresens.

### n5-0045 — à corriger
- Lectures justes : 明日 あした, lu d'un bloc, 母 はは (sa propre mère), 魚 さかな, 作 つく + ります, 食 た + べます. わたし est en kana, car 私 n'est pas au catalogue.
- Défaut : 「魚を作ります」 n'est pas naturel. 作る prend un plat pour objet (料理, カレー), pas un ingrédient. 「魚を作る」 évoque fabriquer un poisson, ou, dans le jargon des poissonniers, le vider et le découper. L'apprenant retiendrait une collocation fausse. 魚をやく irait aussi, mais ferait perdre 作, qui n'a encore aucun texte.
- Remarque : en français, « prépare » au présent puis « mangerai » au futur se suivent mal.
- Correction proposée :
  - ligne 1 : `明日` (あした) · `は` · `母` (はは) · `が` · `魚` (さかな) · `のりょうりを` · `作` (つく) · `ります。` (料 et 理 ne sont pas au catalogue)
  - ligne 2 : inchangée
  - kanji : 明, 日, 母, 魚, 作, 食
  - fr : « Demain, ma mère va faire un plat de poisson. Moi, je vais en manger beaucoup. »
  - en : « Tomorrow, my mother will make a fish dish. I will eat a lot of it. »

Bilan : 6 bons, 4 à corriger, 0 rejetés.

## Passe 2

`npm run bibliotheque -- verifier n5/lot-03` : « n5/lot-03 : aucun problème » (code 0).

Textes relus : n5-0039, n5-0042, n5-0043 et n5-0045, corrigés après la passe 1. Les quatre reprennent la correction proposée, sans écart. Les six autres (n5-0036, n5-0037, n5-0038, n5-0040, n5-0041 et n5-0044) n'ont pas été relus. Le lot n'est pas suivi par git, donc je n'ai pas pu le comparer à sa version de la passe 1. J'ai seulement vérifié que leur découpage, leurs lectures et leurs traductions sont encore ceux que décrit la passe 1.

### n5-0039 — bon
- 「午前はざっしを読みます。午後は友だちと話します。」 : les deux は opposent le matin et l'après-midi, et la journée se tient. Lectures justes : 午前 ごぜん et 午後 ごご, lus d'un bloc, 読 よ + みます, 友 とも + だちと, 話 はな + します.
- Le texte a maintenant 6 kanji différents (午, 前, 読, 後, 友, 話), ce qui respecte la règle du N5. ざっし est en kana, car 雑 et 誌 ne sont pas au catalogue.
- Traductions fidèles.

### n5-0042 — bon
- 「このかばんは三万円です。高いですね。でも、新しいかばんがほしいです。」 : でも oppose maintenant le prix à l'envie d'un sac neuf. La petite hésitation devant le prix est logique. ほしい est du N5. Lectures justes : 三万円 さんまんえん, lu d'un bloc, 高 たか + いですね, 新 あたら + しいかばん.
- Remarque : le ね de 「高いですね」 suppose quelqu'un à qui l'on parle (un ami, le vendeur). « C'est cher » le rend bien en français, et « That is expensive » en anglais.

### n5-0043 — bon
- 「山の上に立って、川を見ます。青くて、きれいです。」 : la forme en て enchaîne les deux actions, ce qui est de la grammaire du N5. Le sujet de la ligne 2 est le dernier objet nommé, la rivière : l'omission est naturelle. Lectures et découpage justes : 山 やま, 上 うえ, 立 た + って, 川 かわ, 見 み + ます, 青 あお + くて.
- Remarque : 「川は青くて、きれいです。」 serait plus explicite pour un débutant. Ce n'est pas un défaut.

### n5-0045 — bon
- 「明日は母が魚のりょうりを作ります。わたしはたくさん食べます。」 : 作る a maintenant un plat pour objet. Le は de わたし oppose bien la mère, qui cuisine, et la personne qui parle, qui mange. Lectures justes : 明日 あした, lu d'un bloc, 母 はは, 魚 さかな, 作 つく + ります, 食 た + べます. りょうり et わたし sont en kana, car 料, 理 et 私 ne sont pas au catalogue.
- Les deux traductions sont au futur, et « Moi, je vais en manger beaucoup » rend le は de contraste.
- Remarque : le composé 魚料理 (さかなりょうり) est le plus courant, mais 「魚のりょうり」 est correct et plus facile à lire pour un débutant.

Bilan : 4 bons, 0 à corriger, 0 rejetés. Avec les six textes jugés bons en passe 1 et inchangés, les dix textes du lot sont bons. Le lot peut être accepté.
