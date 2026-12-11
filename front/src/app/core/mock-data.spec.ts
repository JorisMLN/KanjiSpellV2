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

  it('font apparaître chaque kanji du catalogue dans au moins 2 textes, pour que le tirage ait le choix', () => {
    const rare = data.kanji
      .map((k) => k.character)
      .filter((c) => data.texts.filter((t) => t.kanji.includes(c)).length < 2);
    expect(rare).toEqual([]);
  });

  it('contiennent 15 textes N5', () => {
    expect(data.texts.length).toBe(15);
    expect(data.texts.every((t) => t.jlpt === 'N5')).toBe(true);
  });

  it('contiennent un kanji de chaque statut, et chaque dernière note', () => {
    const lines = Object.values(data.progress.kanji);
    const statuses = new Set(lines.map((k) => k.status));
    const lastRatings = new Set(lines.flatMap((k) => (k.status === 'toReview' ? [k.lastRating] : [])));
    expect([...statuses].sort()).toEqual(['acquired', 'toReview']);
    expect([...lastRatings].sort()).toEqual(['medium', 'unknown']);
  });
});
