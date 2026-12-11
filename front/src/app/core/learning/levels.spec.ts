import { compareLevels, levelRank, nextLevel } from './levels';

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
});
