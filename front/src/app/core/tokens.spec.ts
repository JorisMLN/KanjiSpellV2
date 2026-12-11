import { TestBed } from '@angular/core/testing';
import { RANDOM, REDUCED_MOTION, TODAY, localDay } from './tokens';

describe('tokens', () => {
  it('écrit une date en AAAA-MM-JJ, en heure locale', () => {
    expect(localDay(new Date(2026, 11, 1, 23, 59))).toBe('2026-12-01');
    expect(localDay(new Date(2027, 0, 9, 0, 1))).toBe('2027-01-09');
  });

  it('donne par défaut le jour en cours et Math.random', () => {
    expect(TestBed.inject(TODAY)()).toBe(localDay(new Date()));
    expect(TestBed.inject(RANDOM)).toBe(Math.random);
  });

  it('ne réduit pas les animations par défaut quand matchMedia n’existe pas, comme dans jsdom', () => {
    expect(TestBed.inject(REDUCED_MOTION)).toBe(false);
  });
});
