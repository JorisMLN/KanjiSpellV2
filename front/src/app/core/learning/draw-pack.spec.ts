import { ReadingText } from '../models';
import { drawPack } from './draw-pack';
import { ACQUIRED, MEDIUM, UNKNOWN, catalogueOf, kanji, levelCatalogue, progressOf, text } from './testing/builders';
import { seededRandom } from './testing/seeded-random';

const CATALOGUE = catalogueOf(...levelCatalogue('日車山人多川水'), kanji('会', 'N4'), kanji('心', 'N4'));

const ids = (pack: readonly ReadingText[]) => pack.map((t) => t.id).sort();

describe('drawPack', () => {
  describe('paquet de trois textes', () => {
    it('tire 3 textes distincts quand le palier en compte au moins 3', () => {
      const texts = [text('a', '車'), text('b', '山'), text('c', '人'), text('d', '多'), text('e', '川')];
      for (let seed = 1; seed <= 20; seed++) {
        const pack = drawPack(progressOf(), texts, CATALOGUE, seededRandom(seed));
        expect(pack).toHaveLength(3);
        expect(new Set(pack.map((t) => t.id)).size).toBe(3);
      }
    });

    it("tire tous les textes d'un palier qui n'en compte que 2", () => {
      const texts = [text('a', '車'), text('b', '山'), text('n4', '会', 'N4')];
      expect(ids(drawPack(progressOf(), texts, CATALOGUE, seededRandom(1)))).toEqual(['a', 'b']);
    });
  });

  describe('textes du palier', () => {
    const texts = [text('a', '車'), text('b', '山'), text('c', '人'), text('x', '会車', 'N4'), text('y', '心', 'N4')];

    it('ne tire que des textes N5 pour une personne N5', () => {
      for (let seed = 1; seed <= 20; seed++) {
        expect(drawPack(progressOf(), texts, CATALOGUE, seededRandom(seed)).every((t) => t.jlpt === 'N5')).toBe(true);
      }
    });

    it('ne tire que des textes N4 pour une personne N4', () => {
      expect(ids(drawPack(progressOf({}, 'N4'), texts, CATALOGUE, seededRandom(1)))).toEqual(['x', 'y']);
    });

    it("donne un paquet vide quand le palier n'a aucun texte", () => {
      expect(drawPack(progressOf({}, 'N4'), [text('a', '車')], CATALOGUE, seededRandom(1))).toEqual([]);
    });
  });

  describe('textes qui conviennent', () => {
    it('ne garde que les textes avec un kanji à revoir et un kanji nouveau', () => {
      const progress = progressOf({ 日: UNKNOWN, 人: ACQUIRED });
      const texts = [
        text('revoir-et-nouveau', '日車'),
        text('sans-nouveau', '日人'),
        text('sans-revoir', '車山'),
        text('revoir-et-nouveau-2', '日山'),
        text('revoir-et-nouveau-3', '日川'),
      ];
      for (let seed = 1; seed <= 20; seed++) {
        expect(ids(drawPack(progress, texts, CATALOGUE, seededRandom(seed)))).toEqual([
          'revoir-et-nouveau',
          'revoir-et-nouveau-2',
          'revoir-et-nouveau-3',
        ]);
      }
    });

    it("n'exige qu'un kanji nouveau quand la personne n'a aucun kanji à revoir", () => {
      const progress = progressOf({ 人: ACQUIRED });
      const texts = [text('a', '車'), text('acquis', '人'), text('c', '山'), text('d', '水')];
      expect(ids(drawPack(progress, texts, CATALOGUE, seededRandom(1)))).toEqual(['a', 'c', 'd']);
    });

    it("n'exige qu'un kanji à revoir quand le palier n'a plus de kanji nouveau", () => {
      const catalogue = catalogueOf(...levelCatalogue('日車山'));
      const progress = progressOf({ 日: UNKNOWN, 車: ACQUIRED, 山: ACQUIRED });
      const texts = [text('a', '日車'), text('acquis', '車山'), text('c', '日山'), text('d', '日')];
      expect(ids(drawPack(progress, texts, catalogue, seededRandom(1)))).toEqual(['a', 'c', 'd']);
    });

    it("complète le paquet par d'autres textes du palier quand un seul convient", () => {
      const progress = progressOf({ 日: UNKNOWN, 人: ACQUIRED });
      const texts = [text('seul', '日車'), text('b', '人'), text('c', '車山'), text('d', '山'), text('n4', '会', 'N4')];
      for (let seed = 1; seed <= 20; seed++) {
        const pack = drawPack(progress, texts, CATALOGUE, seededRandom(seed));
        expect(pack).toHaveLength(3);
        expect(pack.map((t) => t.id)).toContain('seul');
        expect(new Set(pack.map((t) => t.id)).size).toBe(3);
        expect(pack.every((t) => t.jlpt === 'N5')).toBe(true);
      }
    });
  });

  it("peut retirer un texte déjà lu : il n'y a pas d'historique", () => {
    const progress = progressOf({ 日: UNKNOWN });
    const texts = [text('a', '日車'), text('b', '日山'), text('c', '日川')];
    const first = drawPack(progress, texts, CATALOGUE, seededRandom(1));
    const second = drawPack(progress, texts, CATALOGUE, seededRandom(2));
    expect(ids(second)).toEqual(ids(first));
  });

  it('fait sortir plus souvent un kanji « je ne le connais pas » qu’un kanji « moyen »', () => {
    const progress = progressOf({ 日: UNKNOWN, 車: MEDIUM });
    const texts = [text('inconnu', '日川'), text('moyen', '車水')];
    const random = seededRandom(42);
    let unknownFirst = 0;
    const draws = 10_000;
    // Le premier texte du paquet est le premier tiré.
    for (let i = 0; i < draws; i++) {
      if (drawPack(progress, texts, CATALOGUE, random)[0].id === 'inconnu') {
        unknownFirst++;
      }
    }
    // Poids 2 contre 1 : environ deux tiers des tirages.
    expect(unknownFirst).toBeGreaterThan(draws - unknownFirst);
    expect(unknownFirst / draws).toBeGreaterThan(0.6);
    expect(unknownFirst / draws).toBeLessThan(0.73);
  });
});
