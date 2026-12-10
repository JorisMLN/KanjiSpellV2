import { KanjiEntry, ReadingText } from '../../../core/models';

// Données d'essai des tests de la lecture. Elles reprennent la forme des mocks,
// en plus court, pour que chaque test dise exactement ce qu'il attend.

const kanji = (character: string, onyomi: string[], kunyomi: string[], fr: string[]): KanjiEntry => ({
  character,
  onyomi,
  kunyomi,
  meanings: { fr },
  jlpt: 'N5',
});

export const CATALOGUE: KanjiEntry[] = [
  kanji('今', ['コン', 'キン'], ['いま'], ['maintenant']),
  kanji('日', ['ニチ', 'ジツ'], ['ひ', 'か'], ['jour', 'soleil']),
  kanji('車', ['シャ'], ['くるま'], ['voiture', 'véhicule']),
  kanji('山', ['サン'], ['やま'], ['montagne']),
  kanji('行', ['コウ', 'ギョウ'], ['い.く', 'おこな.う'], ['aller', 'effectuer']),
  kanji('毎', ['マイ'], ['ごと'], ['chaque']),
  kanji('水', ['スイ'], ['みず'], ['eau']),
  kanji('食', ['ショク'], ['た.べる', 'く.う'], ['manger', 'nourriture']),
];

/** Une ligne : 今日は車で山へ行きます。 */
export const TEXT_CAR: ReadingText = {
  id: 'n5-0001',
  jlpt: 'N5',
  theme: 'transport',
  kanji: ['今', '日', '車', '山', '行'],
  lines: [
    [
      { text: '今日', reading: 'きょう', kanji: ['今', '日'] },
      { text: 'は' },
      { text: '車', reading: 'くるま', kanji: ['車'] },
      { text: 'で' },
      { text: '山', reading: 'やま', kanji: ['山'] },
      { text: 'へ' },
      { text: '行', reading: 'い', kanji: ['行'] },
      { text: 'きます。' },
    ],
  ],
  translation: { fr: "Aujourd'hui, je vais à la montagne en voiture." },
};

/** Deux lignes, où 日 apparaît dans deux mots : 毎日、水を… / 今日は食べます。 */
export const TEXT_DAILY: ReadingText = {
  id: 'n5-0002',
  jlpt: 'N5',
  theme: 'quotidien',
  kanji: ['毎', '日', '水', '今', '食'],
  lines: [
    [
      { text: '毎日', reading: 'まいにち', kanji: ['毎', '日'] },
      { text: '、' },
      { text: '水', reading: 'みず', kanji: ['水'] },
      { text: 'をのみます。' },
    ],
    [
      { text: '今日', reading: 'きょう', kanji: ['今', '日'] },
      { text: 'は' },
      { text: '食', reading: 'た', kanji: ['食'] },
      { text: 'べます。' },
    ],
  ],
  translation: { fr: "Je bois de l'eau tous les jours. Aujourd'hui, je mange." },
};

/** Positions utiles dans les textes d'essai. */
export const AT = {
  car: { kyou: { line: 0, segment: 0 }, wa: { line: 0, segment: 1 }, kuruma: { line: 0, segment: 2 } },
  daily: { mainichi: { line: 0, segment: 0 }, kyou: { line: 1, segment: 0 } },
} as const;
