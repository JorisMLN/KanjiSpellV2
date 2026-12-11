import { compareLevels, isJlptLevel, isPastLevel, levelRank, nextLevel } from './levels';

describe('niveaux', () => {
  it('rangent les niveaux du plus facile au plus difficile', () => {
    expect(['N5', 'N4', 'N3', 'N2', 'N1'].map((l) => levelRank(l as never))).toEqual([0, 1, 2, 3, 4]);
  });

  it('comparent deux niveaux', () => {
    expect(compareLevels('N5', 'N4')).toBeLessThan(0);
    expect(compareLevels('N4', 'N4')).toBe(0);
    expect(compareLevels('N3', 'N4')).toBeGreaterThan(0);
  });

  it('donnent le niveau suivant', () => {
    expect(nextLevel('N5')).toBe('N4');
    expect(nextLevel('N2')).toBe('N1');
  });

  it('gardent N1 après N1', () => {
    expect(nextLevel('N1')).toBe('N1');
  });

  it('reconnaissent un niveau JLPT', () => {
    expect(['N5', 'N4', 'N3', 'N2', 'N1'].every(isJlptLevel)).toBe(true);
    expect([undefined, null, 'N0', 'N6', 5, 'n5'].some(isJlptLevel)).toBe(false);
  });

  it("disent si un kanji est d'un palier passé : 人 (N5) pour une personne N4", () => {
    expect(isPastLevel('N5', 'N4')).toBe(true);
    expect(isPastLevel('N4', 'N4')).toBe(false);
    expect(isPastLevel('N3', 'N4')).toBe(false);
  });
});
