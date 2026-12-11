import { kanjiState, kanjiToReview, newKanjiOfLevel } from './kanji-state';
import { ACQUIRED, MEDIUM, UNKNOWN, catalogueOf, kanji, progressOf } from './testing/builders';

describe('kanjiState', () => {
  it("rend acquis un kanji d'un palier passé : 人 (N5) pour une personne N4", () => {
    expect(kanjiState(progressOf({}, 'N4'), kanji('人', 'N5'))).toBe('acquired');
  });

  it('rend nouveau un kanji du palier sans ligne : 川 pour une personne N5', () => {
    expect(kanjiState(progressOf({ 日: UNKNOWN }), kanji('川'))).toBe('new');
  });

  it('rend à revoir un kanji du palier à revoir : 日', () => {
    expect(kanjiState(progressOf({ 日: UNKNOWN }), kanji('日'))).toBe('toReview');
  });

  it('rend acquis un kanji du palier acquis : 人', () => {
    expect(kanjiState(progressOf({ 人: ACQUIRED }), kanji('人'))).toBe('acquired');
  });

  it("rend nouveau un kanji d'un niveau supérieur : 会 (N4) pour une personne N5", () => {
    expect(kanjiState(progressOf(), kanji('会', 'N4'))).toBe('new');
  });
});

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
