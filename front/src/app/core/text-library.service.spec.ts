import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TextLibraryService } from './text-library.service';
import { DATA_PATHS } from './data-source';
import { ReadingText } from './models';

describe('TextLibraryService', () => {
  let service: TextLibraryService;
  let http: HttpTestingController;

  const text: ReadingText = {
    id: 'n5-0001',
    jlpt: 'N5',
    theme: 'transport',
    kanji: ['車'],
    lines: [[{ text: '車', reading: 'くるま', kanji: ['車'] }, { text: 'です。' }]],
    translation: { fr: "C'est une voiture." },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(TextLibraryService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('renvoie les textes servis par la source', async () => {
    const texts = service.getAll();
    const request = http.expectOne(DATA_PATHS.texts);
    expect(request.request.method).toBe('GET');
    request.flush([text]);
    await expect(texts).resolves.toEqual([text]);
  });

  it("propage l'erreur si la source ne peut pas être chargée, au lieu d'une liste vide", async () => {
    const texts = service.getAll();
    http.expectOne(DATA_PATHS.texts).flush('introuvable', { status: 404, statusText: 'Not Found' });
    await expect(texts).rejects.toBeInstanceOf(HttpErrorResponse);
  });
});
