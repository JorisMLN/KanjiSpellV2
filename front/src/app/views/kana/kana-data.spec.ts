import { KANA_SECTIONS, KanaCell } from './kana-data';

const cells = (index: number): KanaCell[] => KANA_SECTIONS[index].rows.flat().filter((cell) => cell !== null);
const allCells = () => KANA_SECTIONS.flatMap((_, index) => cells(index));
const romajiOf = (hiragana: string) => allCells().find((cell) => cell.hiragana === hiragana)?.romaji;

describe('KANA_SECTIONS', () => {
  it('a trois parties : base, dakuten et handakuten, combinaisons', () => {
    expect(KANA_SECTIONS.map((section) => section.title)).toEqual(['Base', 'Dakuten et handakuten', 'Combinaisons']);
  });

  it('compte 46, 25 et 33 kana', () => {
    expect(KANA_SECTIONS.map((_, index) => cells(index).length)).toEqual([46, 25, 33]);
  });

  it('a 5, 5 et 3 colonnes', () => {
    expect(KANA_SECTIONS.map((section) => section.columns)).toEqual([5, 5, 3]);
  });

  it('a des lignes aussi longues que la partie a de colonnes', () => {
    for (const section of KANA_SECTIONS) {
      for (const row of section.rows) {
        expect(row.length).toBe(section.columns);
      }
    }
  });

  it('n’a aucun hiragana ni katakana en double', () => {
    for (const key of ['hiragana', 'katakana'] as const) {
      const values = allCells().map((cell) => cell[key]);
      expect(new Set(values).size).toBe(values.length);
    }
  });

  it('ne partage un romaji que pour ji (じ, ぢ) et zu (ず, づ)', () => {
    const romaji = allCells().map((cell) => cell.romaji);
    const doubles = [...new Set(romaji.filter((value, index) => romaji.indexOf(value) !== index))];
    expect(doubles.sort()).toEqual(['ji', 'zu']);
  });

  it('commence la base par あいうえお puis かきくけこ, et la finit par ん', () => {
    const base = cells(0).map((cell) => cell.hiragana);
    expect(base.slice(0, 10)).toEqual(['あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ']);
    expect(base.at(-1)).toBe('ん');
  });

  it('laisse vides les cases manquantes des lignes や, わ et ん', () => {
    expect([7, 9, 10].map((index) => KANA_SECTIONS[0].rows[index]).map((row) => row.map((cell) => cell?.hiragana ?? null))).toEqual([
      ['や', null, 'ゆ', null, 'よ'],
      ['わ', null, null, null, 'を'],
      ['ん', null, null, null, null],
    ]);
  });

  it('transcrit en Hepburn les kana particuliers', () => {
    expect(['し', 'ち', 'つ', 'ふ', 'を', 'ん', 'しゃ', 'ぢ', 'づ', 'じゃ'].map(romajiOf)).toEqual([
      'shi', 'chi', 'tsu', 'fu', 'wo', 'n', 'sha', 'ji', 'zu', 'ja',
    ]);
  });

  it('a pour chaque case pleine un hiragana, un katakana et un romaji non vides', () => {
    for (const cell of allCells()) {
      expect(cell.hiragana).not.toBe('');
      expect(cell.katakana).not.toBe('');
      expect(cell.romaji).not.toBe('');
    }
  });
});
