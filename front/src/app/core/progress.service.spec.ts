import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProgressService, kanjiToReview } from './progress.service';
import { DATA_PATHS } from './data-source';
import { Progress } from './models';

// Progression du scénario « Liste des kanji à revoir » de la spec progression-apprenant.
const progress: Progress = {
  level: 'N5',
  startLevel: 'N5',
  kanji: {
    日: { status: 'toReview', count: 0 },
    車: { status: 'learning', count: 1 },
    人: { status: 'acquired', count: 3 },
  },
  streak: { current: 4, lastReadingDay: '2026-12-10' },
};

describe('ProgressService', () => {
  let service: ProgressService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(ProgressService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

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
});

describe('kanjiToReview', () => {
  it('renvoie exactement les kanji au statut « à revoir »', () => {
    expect(kanjiToReview(progress)).toEqual(['日']);
  });

  it('renvoie une liste vide quand aucun kanji n\'est à revoir', () => {
    expect(kanjiToReview({ ...progress, kanji: { 人: { status: 'acquired', count: 3 } } })).toEqual([]);
  });
});
