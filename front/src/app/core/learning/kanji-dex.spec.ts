import { kanjiDex } from './kanji-dex';
import { ACQUIRED, MEDIUM, UNKNOWN, catalogueOf, kanji, levelCatalogue, progressOf } from './testing/builders';

describe('kanjiDex', () => {
  const catalogue = catalogueOf(...levelCatalogue('今日車山行人'));
  const progress = progressOf({ 日: UNKNOWN, 車: MEDIUM, 人: ACQUIRED, 今: ACQUIRED });

  it('range les kanji par groupe, puis dans l’ordre du catalogue', () => {
    expect(kanjiDex(progress, catalogue).map((e) => e.entry.character)).toEqual(['日', '車', '今', '人']);
  });

  it('donne à chaque kanji son statut', () => {
    expect(kanjiDex(progress, catalogue).map((e) => e.standing)).toEqual(['unknown', 'medium', 'acquired', 'acquired']);
  });

  it('écarte un kanji du palier en cours absent de la progression', () => {
    expect(kanjiDex(progress, catalogue).map((e) => e.entry.character)).not.toContain('山');
  });

  it('donne la fiche du catalogue', () => {
    expect(kanjiDex(progress, catalogue)[0].entry).toBe(catalogue.get('日'));
  });

  it('compte un kanji d’un palier passé comme acquis, même absent de la progression', () => {
    const entries = kanjiDex(progressOf({}, 'N4'), catalogueOf(kanji('水', 'N5'), kanji('会', 'N4')));
    expect(entries.map((e) => [e.entry.character, e.standing])).toEqual([['水', 'acquired']]);
  });

  it('écarte un kanji d’un palier plus difficile', () => {
    const entries = kanjiDex(progressOf({ 日: UNKNOWN }), catalogueOf(kanji('会', 'N4')));
    expect(entries).toEqual([]);
  });

  it('donne une liste vide pour une progression N5 vide', () => {
    expect(kanjiDex(progressOf(), catalogue)).toEqual([]);
  });
});
