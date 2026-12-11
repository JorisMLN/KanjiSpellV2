import { KanjiRating, ReadingResult } from '../models';
import { recordReading } from './record-reading';
import { ACQUIRED, MEDIUM, UNKNOWN, catalogueOf, kanji, levelCatalogue, progressOf } from './testing/builders';

/** Un bilan : [caractère, note, révélé]. */
function result(...entries: [string, KanjiRating, boolean?][]): ReadingResult {
  return {
    textId: 'n5-0001',
    kanji: entries.map(([character, rating, revealed]) => ({ character, rating, revealed: revealed ?? false })),
  };
}

const CATALOGUE = catalogueOf(...levelCatalogue('日車山人多川'), kanji('会', 'N4'), kanji('心', 'N4'));

describe('recordReading', () => {
  describe('acquisition immédiate', () => {
    it('rend acquis un kanji nouveau lu sans aide et laissé « je le connais »', () => {
      expect(recordReading(progressOf(), result(['車', 'known']), CATALOGUE).kanji['車']).toEqual(ACQUIRED);
    });

    it('rend acquis un kanji révélé par erreur, puis noté « je le connais »', () => {
      expect(recordReading(progressOf(), result(['車', 'known', true]), CATALOGUE).kanji['車']).toEqual(ACQUIRED);
    });

    it('rend acquis un kanji à revoir, lu sans aide', () => {
      const progress = progressOf({ 日: UNKNOWN });
      expect(recordReading(progress, result(['日', 'known']), CATALOGUE).kanji['日']).toEqual(ACQUIRED);
    });
  });

  describe('kanji à revoir et dernière note', () => {
    it('rend à revoir un kanji noté « moyen », avec « moyen » comme dernière note', () => {
      expect(recordReading(progressOf(), result(['車', 'medium', true]), CATALOGUE).kanji['車']).toEqual(MEDIUM);
    });

    it('rend à revoir un kanji non révélé noté « je ne le connais pas »', () => {
      expect(recordReading(progressOf(), result(['山', 'unknown']), CATALOGUE).kanji['山']).toEqual(UNKNOWN);
    });

    it('remplace la dernière note quand elle change', () => {
      const progress = progressOf({ 日: MEDIUM });
      expect(recordReading(progress, result(['日', 'unknown', true]), CATALOGUE).kanji['日']).toEqual(UNKNOWN);
    });

    it('fait repasser à revoir un kanji acquis oublié', () => {
      const progress = progressOf({ 山: ACQUIRED });
      expect(recordReading(progress, result(['山', 'medium', true]), CATALOGUE).kanji['山']).toEqual(MEDIUM);
    });
  });

  describe('paliers', () => {
    it("n'enregistre rien pour un kanji d'un palier passé : 人 (N5) chez une personne N4", () => {
      const progress = progressOf({}, 'N4');
      const updated = recordReading(progress, result(['人', 'unknown', true], ['会', 'known']), CATALOGUE);
      expect(updated.kanji).toEqual({ 会: ACQUIRED });
      expect(updated.level).toBe('N4');
    });

    it("n'enregistre rien pour un kanji d'un palier supérieur", () => {
      const updated = recordReading(progressOf(), result(['会', 'known'], ['車', 'known']), CATALOGUE);
      expect(updated.kanji).toEqual({ 車: ACQUIRED });
    });

    it('passe au N4 quand le dernier kanji N5 devient acquis, et vide la progression', () => {
      const catalogue = catalogueOf(...levelCatalogue('日人多'), kanji('会', 'N4'));
      const progress = progressOf({ 日: ACQUIRED, 人: ACQUIRED, 多: MEDIUM });
      const updated = recordReading(progress, result(['多', 'known']), catalogue);
      expect(updated.level).toBe('N4');
      expect(updated.kanji).toEqual({});
    });

    it("reste au N5 tant qu'un kanji N5 n'a jamais été rencontré", () => {
      const catalogue = catalogueOf(...levelCatalogue('日人川'));
      const updated = recordReading(progressOf({ 日: ACQUIRED }), result(['人', 'known']), catalogue);
      expect(updated.level).toBe('N5');
      expect(updated.kanji).toEqual({ 日: ACQUIRED, 人: ACQUIRED });
    });

    it("reste au N5 tant qu'un kanji N5 est à revoir", () => {
      const catalogue = catalogueOf(...levelCatalogue('日人多'));
      const progress = progressOf({ 日: MEDIUM, 人: MEDIUM, 多: ACQUIRED });
      const updated = recordReading(progress, result(['日', 'known']), catalogue);
      expect(updated.level).toBe('N5');
    });

    it('reste au N1 et garde ses kanji quand tous les kanji N1 sont acquis', () => {
      const catalogue = catalogueOf(kanji('曖', 'N1'), kanji('昧', 'N1'));
      const progress = progressOf({ 曖: ACQUIRED, 昧: MEDIUM }, 'N1');
      const updated = recordReading(progress, result(['昧', 'known']), catalogue);
      expect(updated.level).toBe('N1');
      expect(updated.kanji).toEqual({ 曖: ACQUIRED, 昧: ACQUIRED });
    });
  });

  it('ne modifie pas la progression reçue, et garde la streak et le niveau de départ', () => {
    const progress = { ...progressOf({ 日: UNKNOWN }), streak: { current: 4, lastReadingDay: '2026-12-10' } };
    const before = structuredClone(progress);
    const updated = recordReading(progress, result(['日', 'known'], ['車', 'medium', true]), CATALOGUE);
    expect(progress).toEqual(before);
    expect(updated.streak).toEqual(before.streak);
    expect(updated.startLevel).toBe('N5');
  });
});
