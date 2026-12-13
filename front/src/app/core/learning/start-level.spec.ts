import { validateProgressFormat } from '../data-validation';
import { KANJI_COUNT_CHOICES, startLevelFor, startingProgress } from './start-level';

describe('startLevelFor', () => {
  it.each([0, 10, 30, 50])('donne N5 pour %i kanji', (count) => {
    expect(startLevelFor(count)).toBe('N5');
  });

  it('donne N4 pour 100 kanji', () => {
    expect(startLevelFor(100)).toBe('N4');
  });

  it('donne N3 pour 300 kanji', () => {
    expect(startLevelFor(300)).toBe('N3');
  });
});

describe('KANJI_COUNT_CHOICES', () => {
  it('propose 10, 30, 50, 100 et 300', () => {
    expect(KANJI_COUNT_CHOICES).toEqual([10, 30, 50, 100, 300]);
  });
});

describe('startingProgress', () => {
  it('part du niveau donné, sans kanji et avec une streak à 0', () => {
    const progress = startingProgress('N4');
    expect(progress).toEqual({
      level: 'N4',
      startLevel: 'N4',
      kanji: {},
      streak: { current: 0, lastReadingDay: null },
    });
  });

  it('respecte le format de la progression', () => {
    expect(validateProgressFormat(startingProgress('N4'))).toEqual([]);
  });
});
