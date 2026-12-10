import { DataSet, DataIssue, validateData } from './data-validation';
import { KanjiEntry, Progress, ReadingText } from './models';

// Jeu de données minimal et valide, que chaque test modifie sur un seul point.
function validDataSet(): DataSet {
  const kanji: KanjiEntry[] = [
    { character: '今', onyomi: ['コン', 'キン'], kunyomi: ['いま'], meanings: { fr: ['maintenant'] }, jlpt: 'N5' },
    { character: '日', onyomi: ['ニチ', 'ジツ'], kunyomi: ['ひ', 'か'], meanings: { fr: ['jour', 'soleil'] }, jlpt: 'N5' },
    { character: '車', onyomi: ['シャ'], kunyomi: ['くるま'], meanings: { fr: ['voiture'] }, jlpt: 'N5' },
    { character: '食', onyomi: ['ショク'], kunyomi: ['た.べる'], meanings: { fr: ['manger'] }, jlpt: 'N5' },
    { character: '人', onyomi: ['ジン', 'ニン'], kunyomi: ['ひと'], meanings: { fr: ['personne'] }, jlpt: 'N5' },
  ];
  const texts: ReadingText[] = [
    {
      id: 'n5-0001',
      jlpt: 'N5',
      theme: 'transport',
      kanji: ['今', '日', '車'],
      lines: [
        [
          { text: '今日', reading: 'きょう', kanji: ['今', '日'] },
          { text: 'は' },
          { text: '車', reading: 'くるま', kanji: ['車'] },
          { text: 'です。' },
        ],
      ],
      translation: { fr: "Aujourd'hui, c'est en voiture." },
    },
  ];
  const progress: Progress = {
    level: 'N5',
    startLevel: 'N5',
    kanji: {
      車: { status: 'learning', count: 1 },
      日: { status: 'toReview', count: 0 },
      人: { status: 'acquired', count: 3 },
    },
    streak: { current: 4, lastReadingDay: '2026-12-10' },
  };
  return { kanji, texts, progress };
}

/** Remplace la fiche d'un kanji du jeu valide. */
function withKanji(data: DataSet, character: string, patch: Record<string, unknown>): DataSet {
  return {
    ...data,
    kanji: data.kanji.map((k) => (k.character === character ? ({ ...k, ...patch } as KanjiEntry) : k)),
  };
}

/** Remplace le premier texte du jeu valide. */
function withText(data: DataSet, patch: Record<string, unknown>): DataSet {
  return { ...data, texts: [{ ...data.texts[0], ...patch } as ReadingText, ...data.texts.slice(1)] };
}

/** Une incohérence existe-t-elle pour cet élément, avec ce morceau de message ? */
function hasIssue(issues: DataIssue[], element: string, messagePart?: string): boolean {
  return issues.some((i) => i.element === element && (!messagePart || i.message.includes(messagePart)));
}

describe('validateData', () => {
  it("ne signale rien pour un jeu de données valide", () => {
    expect(validateData(validDataSet())).toEqual([]);
  });

  describe('catalogue des kanji', () => {
    it('signale un niveau JLPT inconnu', () => {
      const issues = validateData(withKanji(validDataSet(), '車', { jlpt: 'N6' }));
      expect(hasIssue(issues, '車')).toBe(true);
    });

    it('signale un on\'yomi écrit en hiragana', () => {
      const issues = validateData(withKanji(validDataSet(), '車', { onyomi: ['しゃ'] }));
      expect(hasIssue(issues, '車')).toBe(true);
    });

    it('signale un kun\'yomi écrit en katakana', () => {
      const issues = validateData(withKanji(validDataSet(), '車', { kunyomi: ['クルマ'] }));
      expect(hasIssue(issues, '車')).toBe(true);
    });

    it('signale un kanji sans aucune lecture', () => {
      const issues = validateData(withKanji(validDataSet(), '車', { onyomi: [], kunyomi: [] }));
      expect(hasIssue(issues, '車')).toBe(true);
    });

    it('signale un kanji sans aucun sens', () => {
      const issues = validateData(withKanji(validDataSet(), '車', { meanings: {} }));
      expect(hasIssue(issues, '車')).toBe(true);
    });

    it('signale un kanji en double', () => {
      const data = validDataSet();
      const issues = validateData({ ...data, kanji: [...data.kanji, data.kanji[1]] });
      expect(hasIssue(issues, '日')).toBe(true);
    });

    it("accepte un kanji sans kun'yomi", () => {
      expect(validateData(withKanji(validDataSet(), '人', { kunyomi: [] }))).toEqual([]);
    });

    it('accepte des sens en une seule langue', () => {
      expect(validateData(withKanji(validDataSet(), '人', { meanings: { fr: ['personne'] } }))).toEqual([]);
    });

    it("accepte un kun'yomi avec okurigana séparés par un point", () => {
      expect(validateData(withKanji(validDataSet(), '食', { kunyomi: ['た.べる', 'く.う'] }))).toEqual([]);
    });
  });

  describe('bibliothèque de textes', () => {
    it('signale un identifiant de texte en double', () => {
      const data = validDataSet();
      const issues = validateData({ ...data, texts: [...data.texts, data.texts[0]] });
      expect(hasIssue(issues, 'n5-0001')).toBe(true);
    });

    it('signale un texte de 4 lignes', () => {
      const line = [{ text: 'は' }];
      const data = validDataSet();
      const issues = validateData(withText(data, { lines: [...data.texts[0].lines, line, line, line] }));
      expect(hasIssue(issues, 'n5-0001')).toBe(true);
    });

    it('accepte un texte de 3 lignes', () => {
      const line = [{ text: 'はい。' }];
      const data = validDataSet();
      expect(validateData(withText(data, { lines: [...data.texts[0].lines, line, line] }))).toEqual([]);
    });

    it('signale un segment à kanji sans lecture', () => {
      const issues = validateData(
        withText(validDataSet(), {
          lines: [
            [
              { text: '今日', reading: 'きょう', kanji: ['今', '日'] },
              { text: 'は' },
              { text: '車', kanji: ['車'] },
            ],
          ],
        }),
      );
      expect(hasIssue(issues, 'n5-0001')).toBe(true);
    });

    it('signale un kanji absent du catalogue, en nommant le texte et le kanji', () => {
      const issues = validateData(
        withText(validDataSet(), {
          kanji: ['今', '日', '川'],
          lines: [
            [
              { text: '今日', reading: 'きょう', kanji: ['今', '日'] },
              { text: 'は' },
              { text: '川', reading: 'かわ', kanji: ['川'] },
            ],
          ],
        }),
      );
      expect(hasIssue(issues, 'n5-0001', '川')).toBe(true);
    });

    it('signale un kanji listé mais absent du texte, en nommant le texte et le kanji', () => {
      const issues = validateData(withText(validDataSet(), { kanji: ['今', '日', '車', '人'] }));
      expect(hasIssue(issues, 'n5-0001', '人')).toBe(true);
    });

    it('signale un texte sans traduction', () => {
      const issues = validateData(withText(validDataSet(), { translation: {} }));
      expect(hasIssue(issues, 'n5-0001')).toBe(true);
    });
  });

  describe('progression', () => {
    it('signale un niveau inconnu', () => {
      const data = validDataSet();
      const issues = validateData({ ...data, progress: { ...data.progress, level: 'N0' as never } });
      expect(issues.some((i) => i.source === 'progress')).toBe(true);
    });

    it('signale un compteur incohérent avec le statut', () => {
      const data = validDataSet();
      const issues = validateData({
        ...data,
        progress: { ...data.progress, kanji: { ...data.progress.kanji, 日: { status: 'toReview', count: 2 } } },
      });
      expect(hasIssue(issues, '日')).toBe(true);
    });

    it('signale un kanji absent du catalogue', () => {
      const data = validDataSet();
      const issues = validateData({
        ...data,
        progress: { ...data.progress, kanji: { ...data.progress.kanji, 川: { status: 'learning', count: 1 } } },
      });
      expect(hasIssue(issues, '川')).toBe(true);
    });
  });
});
