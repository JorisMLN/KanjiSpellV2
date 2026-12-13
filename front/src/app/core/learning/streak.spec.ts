import { Streak } from '../models';
import { currentStreak, daysInARow, streakAfterReading, validatesDay } from './streak';

const streak = (current: number, lastReadingDay: string | null): Streak => ({ current, lastReadingDay });

describe('streakAfterReading', () => {
  it('ne change pas la streak le même jour', () => {
    expect(streakAfterReading(streak(4, '2026-12-13'), '2026-12-13')).toEqual(streak(4, '2026-12-13'));
  });

  it('ajoute 1 le lendemain', () => {
    expect(streakAfterReading(streak(4, '2026-12-12'), '2026-12-13')).toEqual(streak(5, '2026-12-13'));
  });

  it('repart à 1 après une absence', () => {
    expect(streakAfterReading(streak(4, '2026-12-10'), '2026-12-13')).toEqual(streak(1, '2026-12-13'));
  });

  it('vaut 1 sans dernier jour', () => {
    expect(streakAfterReading(streak(0, null), '2026-12-13')).toEqual(streak(1, '2026-12-13'));
  });

  it('ajoute 1 au passage d\'une année', () => {
    expect(streakAfterReading(streak(3, '2026-12-31'), '2027-01-01')).toEqual(streak(4, '2027-01-01'));
  });

  it('ajoute 1 après le 29 février d\'une année bissextile', () => {
    expect(streakAfterReading(streak(3, '2028-02-29'), '2028-03-01')).toEqual(streak(4, '2028-03-01'));
  });
});

describe('currentStreak', () => {
  it('garde la streak si le dernier jour est aujourd\'hui', () => {
    expect(currentStreak(streak(4, '2026-12-13'), '2026-12-13')).toBe(4);
  });

  it('garde la streak si le dernier jour est la veille', () => {
    expect(currentStreak(streak(4, '2026-12-12'), '2026-12-13')).toBe(4);
  });

  it('vaut 0 si le dernier jour est l\'avant-veille', () => {
    expect(currentStreak(streak(4, '2026-12-11'), '2026-12-13')).toBe(0);
  });

  it('vaut 0 sans dernier jour', () => {
    expect(currentStreak(streak(0, null), '2026-12-13')).toBe(0);
  });
});

describe('validatesDay', () => {
  it('est vrai si le dernier jour n\'est pas aujourd\'hui', () => {
    expect(validatesDay(streak(4, '2026-12-12'), '2026-12-13')).toBe(true);
    expect(validatesDay(streak(0, null), '2026-12-13')).toBe(true);
  });

  it('est faux si le dernier jour est aujourd\'hui', () => {
    expect(validatesDay(streak(4, '2026-12-13'), '2026-12-13')).toBe(false);
  });
});

describe('daysInARow', () => {
  it('écrit « 1 jour d\'affilée » au singulier', () => {
    expect(daysInARow(1)).toBe('1 jour d\'affilée');
  });

  it('écrit « N jours d\'affilée » au pluriel', () => {
    expect(daysInARow(5)).toBe('5 jours d\'affilée');
  });
});
