import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AccountService } from './account.service';
import { PROGRESS_KEY, ProgressService } from './progress.service';
import { Progress } from './models';

// Progression du scénario « Liste des kanji à revoir » de la spec progression-apprenant.
const progress: Progress = {
  level: 'N5',
  startLevel: 'N5',
  kanji: {
    日: { status: 'toReview', lastRating: 'unknown' },
    車: { status: 'toReview', lastRating: 'medium' },
    人: { status: 'acquired' },
  },
  streak: { current: 4, lastReadingDay: '2026-12-10' },
};

describe('ProgressService', () => {
  let service: ProgressService;
  let http: HttpTestingController;
  let account: AccountService;
  const KENJI_KEY = 'kanjispell.progress.kenji';

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    account = TestBed.inject(AccountService);
    account.login('Kenji');
    service = TestBed.inject(ProgressService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  describe('sans progression gardée dans le navigateur', () => {
    it('rejette, sans aucune requête HTTP', async () => {
      await expect(service.get()).rejects.toThrow();
      http.expectNone(() => true);
    });

    it('dit que rien n’est gardé', () => {
      expect(service.hasSavedProgress()).toBe(false);
    });
  });

  describe('avec une progression gardée dans le navigateur', () => {
    it('garde la progression sous la clé du compte', () => {
      service.save(progress);
      expect(PROGRESS_KEY).toBe('kanjispell.progress');
      expect(JSON.parse(localStorage.getItem(KENJI_KEY) ?? 'null')).toEqual(progress);
    });

    it('ne lit pas la progression gardée sous l’ancienne clé, sans compte', async () => {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({ ...progress, level: 'N4' }));
      await expect(service.get()).rejects.toThrow();
    });

    it('ne lit pas la progression de kenji pour aiko', async () => {
      localStorage.setItem(KENJI_KEY, JSON.stringify({ ...progress, level: 'N4' }));
      account.login('Aiko');
      await expect(service.get()).rejects.toThrow();
    });

    it('dit que la progression est gardée pour kenji et pas pour aiko', () => {
      localStorage.setItem(KENJI_KEY, JSON.stringify(progress));
      expect(service.hasSavedProgress()).toBe(true);
      account.login('Aiko');
      expect(service.hasSavedProgress()).toBe(false);
    });

    it('renvoie celle du navigateur, sans lire la source', async () => {
      localStorage.setItem(KENJI_KEY, JSON.stringify(progress));
      await expect(service.get()).resolves.toEqual(progress);
      http.expectNone(() => true);
      expect(service.hasSavedProgress()).toBe(true);
    });

    it('rejette avec un avertissement si elle ne respecte pas le format', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      localStorage.setItem(KENJI_KEY, JSON.stringify({ ...progress, kanji: { 車: { status: 'learning', count: 1 } } }));
      await expect(service.get()).rejects.toThrow();
      expect(warn).toHaveBeenCalled();
      http.expectNone(() => true);
    });

    it('rejette avec un avertissement si elle est illisible', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      localStorage.setItem(KENJI_KEY, '{illisible');
      await expect(service.get()).rejects.toThrow();
      expect(warn).toHaveBeenCalled();
      http.expectNone(() => true);
    });
  });

  it('écrit la progression mise à jour, que la visite suivante retrouve', async () => {
    const updated: Progress = { ...progress, kanji: { ...progress.kanji, 日: { status: 'acquired' } } };
    service.save(updated);
    expect(service.hasSavedProgress()).toBe(true);
    expect(JSON.parse(localStorage.getItem(KENJI_KEY) ?? 'null')).toEqual(updated);
    await expect(TestBed.inject(ProgressService).get()).resolves.toEqual(updated);
  });
});
