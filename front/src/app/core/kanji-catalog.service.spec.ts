import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { KanjiCatalogService } from './kanji-catalog.service';
import { DATA_PATHS } from './data-source';
import { KanjiEntry } from './models';

describe('KanjiCatalogService', () => {
  let service: KanjiCatalogService;
  let http: HttpTestingController;

  const car: KanjiEntry = {
    character: '車',
    onyomi: ['シャ'],
    kunyomi: ['くるま'],
    meanings: { fr: ['voiture'] },
    jlpt: 'N5',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(KanjiCatalogService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('renvoie le catalogue complet servi par la source', async () => {
    const catalogue = service.getAll();
    const request = http.expectOne(DATA_PATHS.kanji);
    expect(request.request.method).toBe('GET');
    request.flush([car]);
    await expect(catalogue).resolves.toEqual([car]);
  });

  it("propage l'erreur si la source ne peut pas être chargée, au lieu d'un catalogue vide", async () => {
    const catalogue = service.getAll();
    http.expectOne(DATA_PATHS.kanji).flush('introuvable', { status: 404, statusText: 'Not Found' });
    await expect(catalogue).rejects.toBeInstanceOf(HttpErrorResponse);
  });
});
