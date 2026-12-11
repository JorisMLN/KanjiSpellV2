import { kanjiToReview, newKanjiOfLevel } from './kanji-state';
import { ACQUIRED, MEDIUM, UNKNOWN, catalogueOf, kanji, progressOf } from './testing/builders';

describe('newKanjiOfLevel', () => {
  it('donne les kanji du palier sans ligne, dans l’ordre du catalogue', () => {
    const catalogue = catalogueOf(kanji('日'), kanji('車'), kanji('川'), kanji('人'), kanji('会', 'N4'));
    expect(newKanjiOfLevel(progressOf({ 日: UNKNOWN, 人: ACQUIRED }), catalogue)).toEqual(['車', '川']);
  });

  it('donne une liste vide quand tout le palier a été rencontré', () => {
    const catalogue = catalogueOf(kanji('日'), kanji('人'));
    expect(newKanjiOfLevel(progressOf({ 日: UNKNOWN, 人: ACQUIRED }), catalogue)).toEqual([]);
  });
});

describe('kanjiToReview', () => {
  it('donne exactement les kanji à revoir, avec leur dernière note', () => {
    const progress = progressOf({ 日: UNKNOWN, 車: MEDIUM, 人: ACQUIRED });
    expect(kanjiToReview(progress)).toEqual([
      { character: '日', lastRating: 'unknown' },
      { character: '車', lastRating: 'medium' },
    ]);
  });

  it("donne une liste vide quand aucun kanji n'est à revoir", () => {
    expect(kanjiToReview(progressOf({ 人: ACQUIRED }))).toEqual([]);
  });
});
