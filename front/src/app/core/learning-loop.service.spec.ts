import { TestBed } from '@angular/core/testing';
import { progressOf, text } from './learning/testing/builders';
import { DailyKanjiService } from './daily-kanji.service';
import { KanjiCatalogService } from './kanji-catalog.service';
import { KanjiEntry, Progress, ReadingText } from './models';
import { LearningLoopService } from './learning-loop.service';
import { ProgressService } from './progress.service';
import { TextLibraryService } from './text-library.service';
import { RANDOM, TODAY } from './tokens';
import { CATALOGUE, TEXT_CAR, TEXT_DAILY } from '../views/reading/testing/fixtures';

const LIBRARY = [TEXT_CAR, TEXT_DAILY, text('n5-0003', '水山')];

interface Options {
  texts?: () => Promise<ReadingText[]>;
  catalogue?: () => Promise<KanjiEntry[]>;
  progress?: () => Promise<Progress>;
}

describe('LearningLoopService', () => {
  const create = (options: Options = {}) => {
    TestBed.configureTestingModule({
      providers: [
        LearningLoopService,
        { provide: TextLibraryService, useValue: { getAll: options.texts ?? (() => Promise.resolve(LIBRARY)) } },
        { provide: KanjiCatalogService, useValue: { getAll: options.catalogue ?? (() => Promise.resolve(CATALOGUE)) } },
        {
          provide: ProgressService,
          useValue: { get: options.progress ?? (() => Promise.resolve(progressOf())), save: vi.fn(), hasSavedProgress: () => false },
        },
        { provide: DailyKanjiService, useValue: { get: () => null, save: vi.fn() } },
        { provide: RANDOM, useValue: () => 0 },
        { provide: TODAY, useValue: () => '2026-12-11' },
      ],
    });
    return TestBed.inject(LearningLoopService);
  };
  const loaded = () => new Promise((resolve) => setTimeout(resolve));

  describe('reading', () => {
    it('est faux pendant le chargement', () => {
      const loop = create({ texts: () => new Promise(() => undefined) });
      expect(loop.reading()).toBe(false);
    });

    it('est faux pendant la carte d’accueil, et vrai une fois partie', async () => {
      const loop = create();
      await loaded();
      expect(loop.welcome()).not.toBeNull();
      expect(loop.reading()).toBe(false);
      loop.dismissWelcome();
      expect(loop.reading()).toBe(true);
    });

    it('est faux quand le palier n’a aucun texte', async () => {
      const loop = create();
      await loaded();
      loop.dismissWelcome();
      for (const read of LIBRARY) {
        loop.record({ textId: read.id, kanji: read.kanji.map((character) => ({ character, rating: 'known', revealed: false })) });
      }
      expect(loop.reading()).toBe(false);
    });

    it('est faux quand le chargement échoue', async () => {
      const loop = create({ texts: () => Promise.reject(new Error('404')) });
      vi.spyOn(console, 'error').mockImplementation(() => undefined);
      await loaded();
      expect(loop.error()).not.toBeNull();
      expect(loop.reading()).toBe(false);
    });
  });
});
