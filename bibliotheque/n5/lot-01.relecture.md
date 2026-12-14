# Relecture de n5/lot-01

## Passe 1

`npm run bibliotheque -- verifier n5/lot-01` : « n5/lot-01 : aucun problème ».

### n5-0016 — à corriger
- Japonais, lectures (今 いま, 三時半 さんじはん, 友 とも, 来 き) et découpage justes. 友だち en partie en kana est correct : 達 n'est pas au catalogue.
- Défaut : le thème est écrit en japonais, « 時間 », alors que tous les autres thèmes de la bibliothèque sont en français. La commande `couverture` le compterait comme un thème à part.
- Correction proposée : `"theme": "heure"`.
- Remarque, facultative : « Mon ami vient. » est un peu sec, et « mon ami » peut s'entendre « mon petit ami » ; l'anglais dit « A friend ». Proposition : « Il est maintenant trois heures et demie. Un ami va venir. »

### n5-0017 — bon
- Lectures justes : 父 ちち et 母 はは (on parle de sa propre famille), 医者 いしゃ, 先生 せんせい.
- Remarque : 先生 est un titre de respect. Pour sa propre mère, un Japonais dirait plutôt 「母は学校の先生です」 (ou 教師, hors palier). 「母は先生です」 reste courant à l'oral et acceptable au N5.

### n5-0018 — à corriger
- Lectures et découpage justes (犬 いぬ, 鳥 とり, 好 す, 牛 うし, 大 おお).
- Défaut : les deux phrases n'ont pas de lien. « J'aime les chiens et les oiseaux », puis « Les vaches sont grosses » : la seconde ne prolonge pas la première, on lit deux phrases d'exemple et non une pensée.
- Correction proposée, avec les mêmes kanji :
  - ligne 1 : `大` (おお) · `きい` · `犬` (いぬ) · `が` · `好` (す) · `きです。`
  - ligne 2 : `鳥` (とり) · `も` · `牛` (うし) · `も` · `好` (す) · `きです。`
  - kanji : 大, 犬, 好, 鳥, 牛
  - fr : « J'aime les grands chiens. J'aime aussi les oiseaux et les vaches. »
  - en : « I like big dogs. I like birds and cows too. »

### n5-0019 — bon
- Lectures justes (魚 さかな, 肉 にく, 食 た, 茶 ちゃ, 飲 の). Le préfixe お reste en kana, hors du segment de 茶.
- Une scène de repas ; traductions fidèles.

### n5-0020 — bon
- Lectures justes (駅 えき, 右 みぎ, 店 みせ, 左 ひだり, 川 かわ). 「左に」 sous-entend 「駅の左に」 : naturel.

### n5-0021 — bon
- Lectures et découpage justes (目 め, 見 み, 耳 みみ, 聞 き + きます).
- Remarque : le texte énonce une vérité générale. « On voit avec les yeux. On entend avec les oreilles. » serait plus naturel en français que « Je regarde… J'écoute… », et s'accorderait avec l'anglais (see, hear).

### n5-0022 — bon
- 「東は山、西は川です。」 : tournure courante pour décrire les environs d'un lieu. Lectures justes (東 ひがし, 山 やま, 西 にし, 川 かわ).
- Remarque : le français dit « la montagne », « la rivière », l'anglais « a mountain », « a river » ; les deux se défendent.

### n5-0023 — bon
- 男の子 et 女の子 bien découpés (男 おとこ / の / 子 こ, 女 おんな / の / 子 こ). 友だち correct.

### n5-0024 — bon
- Lectures et okurigana justes (新 あたら + しい, 高 たか + いです, 古 ふる + い, 安 やす + く, 買 か + います). 安く, forme adverbiale, est du N5.
- Remarque : 「安く買います」 porte sur l'achat. « J'achète des livres d'occasion à bas prix » serait plus près que « … bon marché ».

### n5-0025 — bon
- Lectures spéciales justes : 七日 なのか, 八日 ようか. 休み (休 やす + み), 学校 がっこう.
- Remarque : « Le 8, il y a école » serait plus idiomatique que « Le 8, c'est l'école ».

Bilan : 8 bons, 2 à corriger, 0 rejetés.

## Passe 2

Textes relus : n5-0016 et n5-0018, corrigés après la passe 1. Les huit autres, jugés « bons » en passe 1, n'ont pas été relus.

`npm run bibliotheque -- verifier n5/lot-01` : « n5/lot-01 : aucun problème ».

### n5-0016 — bon
- Le thème est maintenant `heure`, en français comme les autres thèmes : le défaut de la passe 1 est corrigé.
- Le texte n'a pas changé par ailleurs : lectures (今 いま, 三時半 さんじはん, 友 とも, 来 き + ます) et découpage justes, une petite scène cohérente.
- Remarque, toujours facultative : le français garde « Mon ami vient. » quand l'anglais dit « A friend is coming. ». Ce n'est pas un contresens, le japonais ne précise pas ; « Un ami va venir. » accorderait les deux traductions.

### n5-0018 — bon
- La correction proposée est reprise telle quelle : 「大きい犬が好きです。鳥も牛も好きです。」 Les deux phrases forment maintenant une seule pensée, ce que la personne aime comme animaux, reliée par も.
- Japonais naturel, forme polie. Lectures et okurigana justes : 大 おお + きい, 犬 いぬ, 好 す + きです (deux fois), 鳥 とり, 牛 うし. La liste des kanji (大, 犬, 好, 鳥, 牛) correspond aux segments.
- Traductions fidèles : « J'aime les grands chiens. J'aime aussi les oiseaux et les vaches. » / « I like big dogs. I like birds and cows too. »
- Remarque : 大きな犬 serait aussi courant ; 大きい犬 est juste et plus simple au N5.

Bilan : 2 bons, 0 à corriger, 0 rejetés. Avec les 8 textes jugés bons en passe 1, les 10 textes du lot sont « bons » : le lot peut être accepté.
