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

  it('contiennent 123 kanji, tous N5, sans doublon', () => {
    const characters = data.kanji.map((k) => k.character);
    expect(characters.length).toBe(123);
    expect(new Set(characters).size).toBe(123);
    expect(data.kanji.every((k) => k.jlpt === 'N5')).toBe(true);
  });

  it('donnent à chaque kanji des sens en français et en anglais', () => {
    const sansSens = data.kanji
      .filter((k) => !(k.meanings['fr']?.length && k.meanings['en']?.length))
      .map((k) => k.character);
    expect(sansSens).toEqual([]);
  });

  it('convertissent un kanji importé de la première version : okurigana après un point, sens en deux langues', () => {
    const three = data.kanji.find((k) => k.character === '三');
    expect(three).toEqual({ character: '三', onyomi: ['サン'], kunyomi: ['みっ.つ'], meanings: { fr: ['trois'], en: ['three'] }, jlpt: 'N5' });
  });

  it('gardent les lectures et le sens français des 30 kanji déjà présents, avec le sens anglais en plus', () => {
    const one = data.kanji.find((k) => k.character === '一');
    expect(one?.kunyomi).toEqual(['ひと', 'ひと.つ']);
    expect(one?.meanings).toEqual({ fr: ['un'], en: ['one'] });
    expect(data.kanji.find((k) => k.character === '生')?.kunyomi).toEqual(['い.きる', 'う.まれる', 'なま']);
  });

  it('ne contiennent que des textes N5', () => {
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
