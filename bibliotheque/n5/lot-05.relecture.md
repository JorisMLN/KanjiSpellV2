# Relecture de n5/lot-05

## Passe 1

`npm run bibliotheque -- verifier n5/lot-05` : « n5/lot-05 : aucun problème » (code 0).

Les dix textes ont de 4 à 6 kanji différents. Le champ `kanji` de chacun suit l'ordre d'apparition. Les mots en kana le sont parce qu'un de leurs kanji n'est pas au catalogue : かばん (鞄), こうえん (公, 園), あそんで (遊), だち de 友だち (達), わたし (私), さびしい (寂), うんどう (運, 動), はしります (走).

### n5-0056 — bon
- 「このノートは四百円です。安いですね。二つ買います。」 : une petite scène d'achat, naturelle. Lectures justes : 四百円 よんひゃくえん (et non しひゃく), lu d'un bloc comme 三万円 en n5/lot-03 ; 安 やす + いですね ; 二 ふた + つ, comme en n5/lot-00 et n5/lot-04 ; 買 か + います.
- Remarque : le compteur attendu pour des cahiers est 冊 (二さつ), qui n'est pas au catalogue. つ, le compteur général, se dit couramment en magasin : ce n'est pas un défaut.
- Remarque : le schéma « この〜は〜円です, avis sur le prix, achat » reprend celui de n5-0028. L'avis est inverse, et le texte fait lire 安, qui n'a qu'un texte : c'est acceptable.
- Traductions fidèles. « J'en prends deux » rend bien 二つ買います en magasin.

### n5-0057 — à corriger
- Le japonais est juste et naturel. Lectures justes : 一万円 いちまんえん, lu d'un bloc, 高 たか + いですね. Les traductions sont fidèles.
- Défaut : le texte répète n5-0042 (n5/lot-03, accepté), 「このかばんは三万円です。高いですね。…」 : le même objet, un prix en 万円, la même réaction 「高いですね」. La personne lirait deux fois la même scène, et `redacteur.md` demande de ne pas répéter une situation déjà écrite. Seul いくら est nouveau.
- Correction proposée : garder le dialogue et ses kanji, changer l'objet, et donner une suite à la réaction. Le texte fait alors aussi lire 少 et 安, qui n'ont qu'un texte chacun. もう少し et 〜の (« celui qui… », dans 安いの) sont du N5.
  - ligne 1 : `このシャツはいくらですか。`
  - ligne 2 : inchangée, `一万円` (いちまんえん) · `です。`
  - ligne 3 : `高` (たか) · `いですね。もう` · `少` (すこ) · `し` · `安` (やす) · `いのはありますか。`
  - kanji : 一, 万, 円, 高, 少, 安
  - fr : « Combien coûte cette chemise ? Dix mille yens. C'est cher. Vous en avez une un peu moins chère ? »
  - en : « How much is this shirt? It's 10,000 yen. That's expensive. Do you have a slightly cheaper one? »

### n5-0058 — bon
- 「こうえんに男の子と女の子がいます。二人は犬とあそんでいます。」 : la scène se tient, et 二人は reprend les deux enfants. Lectures justes : 男 おとこ · の · 子 こ et 女 おんな · の · 子 こ, découpés comme en n5/lot-01 ; 二人 ふたり, lecture spéciale, d'un bloc ; 犬 いぬ. 〜ています est du N5.
- Remarque : en français, « Tous les deux jouent avec un chien » serait plus naturel que « Les deux jouent ».

### n5-0059 — à corriger
- Lectures et découpage justes : 駅 えき, 前 まえ, 立 た + って, 友 とも + だちを, 待 ま + ちます, 来 き + ました.
- Défaut de temps : 「友だちを待ちます」, à la forme en ます, dit ce qu'on va faire ou ce qu'on fait d'habitude. Or 「あ、来ました。」 place la scène au moment présent : l'ami arrive pendant qu'on attend. Une action en cours se dit 待っています. Un Japonais lirait le texte actuel comme « Je vais attendre mon ami. Ah, il est arrivé. »
- Remarque : « Je me tiens devant la gare » est raide en français (même remarque qu'en n5/lot-03).
- Correction proposée :
  - ligne 1 : `駅` (えき) · `の` · `前` (まえ) · `に` · `立` (た) · `って、` · `友` (とも) · `だちを` · `待` (ま) · `っています。`
  - ligne 2 : inchangée
  - kanji : 駅, 前, 立, 友, 待, 来 (inchangés)
  - fr : « Debout devant la gare, j'attends mon ami. Ah, le voilà ! »
  - en : « I'm standing in front of the station, waiting for my friend. Oh, there he is! »

### n5-0060 — à corriger
- Le japonais est juste et naturel : un dialogue, avec 〜ましょう puis 〜たいです, du N5. Lectures justes : 店 みせ ; 入 はい + りましょう (はいる, et non いる) ; お · 茶 ちゃ, découpés comme en n5/lot-01 ; 飲 の + みたいです.
- Remarque : 「お茶が飲みたいです」 est aussi courant. を est correct.
- Défaut de traduction : 店 désigne ici un lieu où l'on boit du thé, donc un café. « Magasin » et « shop » désignent un commerce où l'on achète : « Entrons dans ce magasin. Oui. Je voudrais boire du thé. » ne se tient pas en français, et l'anglais a le même défaut.
- Correction proposée : japonais et kanji inchangés.
  - fr : « Entrons dans ce café. Oui, je voudrais boire du thé. »
  - en : « Let's go into this café. Yes, I'd like to drink some tea. »

### n5-0061 — bon
- 「先生の話を聞いて、ノートに書きます。」 : une seule phrase sur deux lignes, coupée après 「聞いて、」, là où l'on reprend son souffle. La forme en て enchaîne les deux actions. Lectures justes : 先生 せんせい, d'un bloc ; 話 はなし, le nom, sans okurigana ; 聞 き + いて ; 書 か + きます.
- Traductions fidèles. « je l'écris » rend l'objet sous-entendu de 書きます.
- Remarque : « je prends des notes dans mon cahier » serait plus naturel en français.

### n5-0062 — bon
- 「母に電話をしました。長い間話しました。」 : naturel, et la deuxième phrase suit la première. Lectures justes : 母 はは (sa propre mère) ; 電話 でんわ, d'un bloc ; 長 なが + い, puis 間 あいだ, un autre mot (長い間 n'est pas un composé) ; 話 はな + しました. Le texte fait lire 話 deux fois, en ワ et en はな.
- Traductions fidèles. « Nous avons parlé » rend bien le sujet sous-entendu.

### n5-0063 — bon
- 「来週、父は国へ帰ります。わたしは少しさびしいです。」 : la scène se tient : le père repart dans son pays, la personne qui parle reste. 国へ帰る est une tournure du N5. Lectures justes : 来週 らいしゅう, d'un bloc ; 父 ちち ; 国 くに ; 帰 かえ + ります ; 少 すこ + し, dont le し passe dans le segment en kana qui suit.
- Remarque : さびしい dit le manque plus que la tristesse. « Je suis un peu triste » est acceptable, et « Il va un peu me manquer » serait plus proche, mais changerait la construction.
- Traductions fidèles.

### n5-0064 — bon
- 「あの店は食べ物を売っています。どれも新しいです。」 : lectures justes : 店 みせ ; 食 た · べ · 物 もの, découpé comme 買い物 en n5/lot-02 ; 売 う + っています ; 新 あたら + しいです.
- 新しい a bien le sens de « frais » pour des aliments (新しい魚, 新しい卵). 新鮮 serait plus précis, mais 鮮 n'est pas au catalogue.
- Traductions fidèles.

### n5-0065 — à corriger
- Lectures justes : 明日 あした, d'un bloc ; 会 かい, dans うんどう会 ; 力 ちから ; 出 だ + して ; 早 はや + く. L'écriture mixte うんどう会 est celle des manuels de 2e année, comme 月よう日 (voir la passe 1 de n5/lot-03).
- Défaut d'écriture : « courir vite » s'écrit 速く走る. 早い dit le moment, « tôt » ou « sans tarder » (早く行きます en n5-0036, 早くしましょう en n5-0041) ; 速い dit la vitesse. 「早く走ります」 est une confusion fréquente, mais un manuel ne doit pas l'apprendre. 速 n'est pas au catalogue : le mot passe en kana. Le texte perd 早, qui garde deux textes, et garde 力, qui n'en a qu'un.
- Défaut de traduction (français) : « donner toute ma force » n'est pas idiomatique.
- Remarque : うんどうかい dépasse le vocabulaire habituel du N5, mais le mot est transparent avec la traduction, et c'est une fête que tout élève connaît au Japon. Ce n'est pas un défaut.
- Correction proposée :
  - ligne 1 : inchangée
  - ligne 2 : `力` (ちから) · `を` · `出` (だ) · `して、はやくはしります。`
  - kanji : 明, 日, 会, 力, 出
  - fr : « Demain, c'est la fête sportive. Je vais tout donner et courir vite. »
  - en : « Tomorrow is sports day. I'll give it my all and run fast. » (« sports day » se dit sans article, comme le nom d'une fête)

Bilan : 6 bons, 4 à corriger, 0 rejetés.

## Passe 2

`npm run bibliotheque -- verifier n5/lot-05` : « n5/lot-05 : aucun problème » (code 0).

Textes relus : n5-0057, n5-0059, n5-0060 et n5-0065, corrigés après la passe 1. Les six autres, « bons » en passe 1, n'ont pas été relus : leur japonais et leurs traductions sont encore ceux que cite la passe 1 (le lot n'est pas suivi par git, la comparaison s'est faite sur ces citations).

### n5-0057 — bon
- La correction proposée est reprise telle quelle. 「このシャツはいくらですか。一万円です。高いですね。もう少し安いのはありますか。」 : un échange en magasin, naturel, avec une demande qui donne une suite à 「高いですね」. Ce n'est plus la scène de n5-0042 : l'objet, la question et la fin changent.
- Lectures et découpage justes : 一万円 いちまんえん, d'un bloc ; 高 たか + いですね ; 少 すこ + し, le し dans son segment en kana ; 安 やす + いのはありますか. Kanji 一, 万, 円, 高, 少, 安, conformes au texte.
- いくら, シャツ, もう少し et 安いの (« une moins chère ») sont du N5. 「安いのは」 est la tournure courante en magasin ; が serait aussi juste.
- Traductions fidèles et naturelles.

### n5-0059 — bon
- 「駅の前に立って、友だちを待っています。あ、来ました。」 : 待っています dit bien l'attente en cours, et 「あ、来ました」 la coupe au bon moment. Le défaut de temps est corrigé.
- Lecture juste : 待 ま + っています. Les autres segments n'ont pas changé.
- Traductions fidèles. « Debout devant la gare » rend 立って sans la raideur relevée en passe 1 ; « le voilà » et « there he is » rendent bien 来ました.

### n5-0060 — bon
- Japonais et kanji inchangés. Les traductions reprennent la correction proposée : « ce café » et « this café » rendent 店 tel que le contexte le précise, et le dialogue se tient en français comme en anglais.

### n5-0065 — bon
- 「明日はうんどう会です。力を出して、はやくはしります。」 : はやく, en kana, ne confond plus 早 et 速, et はしります reste en kana (走 n'est pas au catalogue). La fin en kana se lit bien grâce à la virgule.
- Kanji 明, 日, 会, 力, 出, conformes au texte. Lectures inchangées et justes.
- Traductions : « Je vais tout donner » et « I'll give it my all » sont idiomatiques et rendent 力を出して ; « sports day » est sans article.

Bilan : 4 bons, 0 à corriger, 0 rejetés.

Avec les six textes jugés bons en passe 1, les dix textes du lot sont « bons » : le lot peut être accepté.
