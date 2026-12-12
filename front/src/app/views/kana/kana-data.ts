/** Un kana dans ses deux écritures, avec son romaji Hepburn. */
export interface KanaCell {
  hiragana: string;
  katakana: string;
  romaji: string;
}

/** Une partie du tableau : `null` marque une case vide, pour garder les colonnes alignées. */
interface KanaSection {
  title: string;
  columns: number;
  rows: (KanaCell | null)[][];
}

const k = (hiragana: string, katakana: string, romaji: string): KanaCell => ({ hiragana, katakana, romaji });

/** Les tableaux des kana, dans l'ordre traditionnel. Spec : `kana`. */
export const KANA_SECTIONS: KanaSection[] = [
  {
    title: 'Base',
    columns: 5,
    rows: [
      [k('あ', 'ア', 'a'), k('い', 'イ', 'i'), k('う', 'ウ', 'u'), k('え', 'エ', 'e'), k('お', 'オ', 'o')],
      [k('か', 'カ', 'ka'), k('き', 'キ', 'ki'), k('く', 'ク', 'ku'), k('け', 'ケ', 'ke'), k('こ', 'コ', 'ko')],
      [k('さ', 'サ', 'sa'), k('し', 'シ', 'shi'), k('す', 'ス', 'su'), k('せ', 'セ', 'se'), k('そ', 'ソ', 'so')],
      [k('た', 'タ', 'ta'), k('ち', 'チ', 'chi'), k('つ', 'ツ', 'tsu'), k('て', 'テ', 'te'), k('と', 'ト', 'to')],
      [k('な', 'ナ', 'na'), k('に', 'ニ', 'ni'), k('ぬ', 'ヌ', 'nu'), k('ね', 'ネ', 'ne'), k('の', 'ノ', 'no')],
      [k('は', 'ハ', 'ha'), k('ひ', 'ヒ', 'hi'), k('ふ', 'フ', 'fu'), k('へ', 'ヘ', 'he'), k('ほ', 'ホ', 'ho')],
      [k('ま', 'マ', 'ma'), k('み', 'ミ', 'mi'), k('む', 'ム', 'mu'), k('め', 'メ', 'me'), k('も', 'モ', 'mo')],
      [k('や', 'ヤ', 'ya'), null, k('ゆ', 'ユ', 'yu'), null, k('よ', 'ヨ', 'yo')],
      [k('ら', 'ラ', 'ra'), k('り', 'リ', 'ri'), k('る', 'ル', 'ru'), k('れ', 'レ', 're'), k('ろ', 'ロ', 'ro')],
      [k('わ', 'ワ', 'wa'), null, null, null, k('を', 'ヲ', 'wo')],
      [k('ん', 'ン', 'n'), null, null, null, null],
    ],
  },
  {
    title: 'Dakuten et handakuten',
    columns: 5,
    rows: [
      [k('が', 'ガ', 'ga'), k('ぎ', 'ギ', 'gi'), k('ぐ', 'グ', 'gu'), k('げ', 'ゲ', 'ge'), k('ご', 'ゴ', 'go')],
      [k('ざ', 'ザ', 'za'), k('じ', 'ジ', 'ji'), k('ず', 'ズ', 'zu'), k('ぜ', 'ゼ', 'ze'), k('ぞ', 'ゾ', 'zo')],
      [k('だ', 'ダ', 'da'), k('ぢ', 'ヂ', 'ji'), k('づ', 'ヅ', 'zu'), k('で', 'デ', 'de'), k('ど', 'ド', 'do')],
      [k('ば', 'バ', 'ba'), k('び', 'ビ', 'bi'), k('ぶ', 'ブ', 'bu'), k('べ', 'ベ', 'be'), k('ぼ', 'ボ', 'bo')],
      [k('ぱ', 'パ', 'pa'), k('ぴ', 'ピ', 'pi'), k('ぷ', 'プ', 'pu'), k('ぺ', 'ペ', 'pe'), k('ぽ', 'ポ', 'po')],
    ],
  },
  {
    title: 'Combinaisons',
    columns: 3,
    rows: [
      [k('きゃ', 'キャ', 'kya'), k('きゅ', 'キュ', 'kyu'), k('きょ', 'キョ', 'kyo')],
      [k('しゃ', 'シャ', 'sha'), k('しゅ', 'シュ', 'shu'), k('しょ', 'ショ', 'sho')],
      [k('ちゃ', 'チャ', 'cha'), k('ちゅ', 'チュ', 'chu'), k('ちょ', 'チョ', 'cho')],
      [k('にゃ', 'ニャ', 'nya'), k('にゅ', 'ニュ', 'nyu'), k('にょ', 'ニョ', 'nyo')],
      [k('ひゃ', 'ヒャ', 'hya'), k('ひゅ', 'ヒュ', 'hyu'), k('ひょ', 'ヒョ', 'hyo')],
      [k('みゃ', 'ミャ', 'mya'), k('みゅ', 'ミュ', 'myu'), k('みょ', 'ミョ', 'myo')],
      [k('りゃ', 'リャ', 'rya'), k('りゅ', 'リュ', 'ryu'), k('りょ', 'リョ', 'ryo')],
      [k('ぎゃ', 'ギャ', 'gya'), k('ぎゅ', 'ギュ', 'gyu'), k('ぎょ', 'ギョ', 'gyo')],
      [k('じゃ', 'ジャ', 'ja'), k('じゅ', 'ジュ', 'ju'), k('じょ', 'ジョ', 'jo')],
      [k('びゃ', 'ビャ', 'bya'), k('びゅ', 'ビュ', 'byu'), k('びょ', 'ビョ', 'byo')],
      [k('ぴゃ', 'ピャ', 'pya'), k('ぴゅ', 'ピュ', 'pyu'), k('ぴょ', 'ピョ', 'pyo')],
    ],
  },
];
