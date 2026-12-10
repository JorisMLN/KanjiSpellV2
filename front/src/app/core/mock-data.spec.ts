import kanji from '../../../public/mock/kanji.json';
import texts from '../../../public/mock/texts.json';
import progress from '../../../public/mock/progress.json';
import { DataSet, validateData } from './data-validation';

// Les fichiers mockés sont servis tels quels au front : ils doivent respecter
// les specs, comme le fera plus tard la bibliothèque générée par IA.
const data = { kanji, texts, progress } as unknown as DataSet;

describe('données mockées (public/mock)', () => {
  it('sont cohérentes', () => {
    expect(validateData(data)).toEqual([]);
  });

  it('contiennent les kanji N5 attendus', () => {
    const characters = data.kanji.map((k) => k.character);
    expect(characters).toEqual(expect.arrayContaining(['車', '食', '今', '日', '人']));
  });

  it('contiennent au moins un mot composé lu d\'un bloc (今日)', () => {
    const segments = data.texts.flatMap((t) => t.lines.flat());
    expect(segments.some((s) => s.text === '今日' && s.reading === 'きょう')).toBe(true);
  });

  it('contiennent un kanji de chaque statut', () => {
    const statuses = new Set(Object.values(data.progress.kanji).map((k) => k.status));
    expect([...statuses].sort()).toEqual(['acquired', 'learning', 'toReview']);
  });
});
