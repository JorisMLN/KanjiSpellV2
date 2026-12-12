import { TestBed } from '@angular/core/testing';
import { AccountService } from './account.service';
import { DAILY_KANJI_KEY, DailyKanjiService } from './daily-kanji.service';
import { DailyKanji } from './models';

describe('DailyKanjiService', () => {
  let service: DailyKanjiService;
  let account: AccountService;
  const KENJI_KEY = 'kanjispell.daily.kenji';
  const daily: DailyKanji = { day: '2026-12-11', level: 'N5', character: '川' };

  beforeEach(() => {
    localStorage.clear();
    account = TestBed.inject(AccountService);
    account.login('Kenji');
    service = TestBed.inject(DailyKanjiService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('garde le kanji du jour sous la clé du compte', () => {
    service.save(daily);
    expect(DAILY_KANJI_KEY).toBe('kanjispell.daily');
    expect(JSON.parse(localStorage.getItem(KENJI_KEY) ?? 'null')).toEqual(daily);
  });

  it('relit le kanji du jour gardé', () => {
    service.save(daily);
    expect(service.get()).toEqual(daily);
  });

  it('ne rend rien quand rien n’est gardé', () => {
    expect(service.get()).toBeNull();
  });

  it('ne rend rien, avec un avertissement, pour une valeur qui n’a pas la bonne forme', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    localStorage.setItem(KENJI_KEY, JSON.stringify({ day: '2026-12-11', character: 42 }));
    expect(service.get()).toBeNull();
    expect(warn).toHaveBeenCalled();
  });

  it('ne lit pas le kanji du jour de kenji pour aiko', () => {
    service.save(daily);
    account.login('Aiko');
    expect(service.get()).toBeNull();
  });

  it('ne lit pas le kanji du jour gardé sous l’ancienne clé, sans compte', () => {
    localStorage.setItem(DAILY_KANJI_KEY, JSON.stringify(daily));
    expect(service.get()).toBeNull();
  });
});
