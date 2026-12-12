import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AccountService } from './account.service';
import { PROGRESS_KEY, ProgressService } from './progress.service';
import { DATA_PATHS } from './data-source';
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
    it('renvoie la progression servie par la source', async () => {
      const loaded = service.get();
      const request = http.expectOne(DATA_PATHS.progress);
      expect(request.request.method).toBe('GET');
      request.flush(progress);
      await expect(loaded).resolves.toEqual(progress);
    });

    it("propage l'erreur si la source ne peut pas être chargée, au lieu d'une progression vide", async () => {
      const loaded = service.get();
      http.expectOne(DATA_PATHS.progress).flush('introuvable', { status: 404, statusText: 'Not Found' });
      await expect(loaded).rejects.toBeInstanceOf(HttpErrorResponse);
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
      const loaded = service.get();
      http.expectOne(DATA_PATHS.progress).flush(progress);
      await expect(loaded).resolves.toEqual(progress);
    });

    it('ne lit pas la progression de kenji pour aiko', async () => {
      localStorage.setItem(KENJI_KEY, JSON.stringify({ ...progress, level: 'N4' }));
      account.login('Aiko');
      const loaded = service.get();
      http.expectOne(DATA_PATHS.progress).flush(progress);
      await expect(loaded).resolves.toEqual(progress);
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
      http.expectNone(DATA_PATHS.progress);
      expect(service.hasSavedProgress()).toBe(true);
    });

    it("l'ignore avec un avertissement si elle ne respecte pas le format, et lit la source", async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      localStorage.setItem(KENJI_KEY, JSON.stringify({ ...progress, kanji: { 車: { status: 'learning', count: 1 } } }));
      const loaded = service.get();
      http.expectOne(DATA_PATHS.progress).flush(progress);
      await expect(loaded).resolves.toEqual(progress);
      expect(warn).toHaveBeenCalled();
    });

    it("l'ignore avec un avertissement si elle est illisible, et lit la source", async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      localStorage.setItem(KENJI_KEY, '{illisible');
      const loaded = service.get();
      http.expectOne(DATA_PATHS.progress).flush(progress);
      await expect(loaded).resolves.toEqual(progress);
      expect(warn).toHaveBeenCalled();
    });
  });

  it('écrit la progression mise à jour, que la visite suivante retrouve', async () => {
    const updated: Progress = { ...progress, kanji: { ...progress.kanji, 日: { status: 'acquired' } } };
    service.save(updated);
    expect(service.hasSavedProgress()).toBe(true);
    expect(JSON.parse(localStorage.getItem(KENJI_KEY) ?? 'null')).toEqual(updated);
    await expect(TestBed.inject(ProgressService).get()).resolves.toEqual(updated);
    http.expectNone(DATA_PATHS.progress);
  });
});
