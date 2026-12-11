import { DailyKanji } from '../models';
import { dailyKanji } from './daily-kanji';
import { ACQUIRED, UNKNOWN, catalogueOf, kanji, levelCatalogue, progressOf } from './testing/builders';
import { seededRandom, sequence } from './testing/seeded-random';

const CATALOGUE = catalogueOf(...levelCatalogue('日人川車'), kanji('会', 'N4'), kanji('心', 'N4'));
const TODAY = '2026-12-11';
const progress = progressOf({ 日: UNKNOWN, 人: ACQUIRED });

describe('dailyKanji', () => {
  it('tire un kanji nouveau du palier : ni à revoir, ni acquis, ni d’un autre niveau', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const daily = dailyKanji(progress, CATALOGUE, TODAY, null, seededRandom(seed));
      expect(['川', '車']).toContain(daily?.character);
      expect(daily).toEqual({ day: TODAY, level: 'N5', character: daily?.character });
    }
  });

  it('tire au hasard parmi les kanji nouveaux', () => {
    expect(dailyKanji(progress, CATALOGUE, TODAY, null, sequence(0))?.character).toBe('川');
    expect(dailyKanji(progress, CATALOGUE, TODAY, null, sequence(0.99))?.character).toBe('車');
  });

  it('reprend le kanji gardé le même jour, au même niveau, même s’il a été acquis depuis', () => {
    const saved: DailyKanji = { day: TODAY, level: 'N5', character: '川' };
    const later = progressOf({ ...progress.kanji, 川: ACQUIRED });
    expect(dailyKanji(later, CATALOGUE, TODAY, saved, sequence(0.99))).toEqual(saved);
  });

  it('tire un nouveau kanji le lendemain', () => {
    const saved: DailyKanji = { day: '2026-12-10', level: 'N5', character: '川' };
    const daily = dailyKanji(progressOf({ ...progress.kanji, 川: ACQUIRED }), CATALOGUE, TODAY, saved, sequence(0));
    expect(daily).toEqual({ day: TODAY, level: 'N5', character: '車' });
  });

  it('tire un nouveau kanji du N4 après un passage au N4 dans la journée', () => {
    const saved: DailyKanji = { day: TODAY, level: 'N5', character: '川' };
    const daily = dailyKanji(progressOf({ 会: ACQUIRED }, 'N4'), CATALOGUE, TODAY, saved, sequence(0));
    expect(daily).toEqual({ day: TODAY, level: 'N4', character: '心' });
  });

  it('ne donne rien quand il ne reste aucun kanji nouveau dans le palier', () => {
    const done = progressOf({ 日: UNKNOWN, 人: ACQUIRED, 川: ACQUIRED, 車: ACQUIRED });
    expect(dailyKanji(done, CATALOGUE, TODAY, null, sequence(0))).toBeNull();
  });
});
