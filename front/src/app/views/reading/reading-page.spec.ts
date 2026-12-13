import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DailyKanjiService } from '../../core/daily-kanji.service';
import { KanjiCatalogService } from '../../core/kanji-catalog.service';
import { LearningLoopService } from '../../core/learning-loop.service';
import { progressOf, text } from '../../core/learning/testing/builders';
import { DailyKanji, KanjiEntry, KanjiRating, Progress, ReadingText } from '../../core/models';
import { ProgressService } from '../../core/progress.service';
import { TextLibraryService } from '../../core/text-library.service';
import { RANDOM, TODAY } from '../../core/tokens';
import { View } from '../map/places';
import { ReadingPage } from './reading-page';
import { REVEAL_HOLD_MS } from './reveal-hold';
import { CATALOGUE, TEXT_CAR, TEXT_DAILY, TEXT_MEET } from './testing/fixtures';

/** Un troisième texte N5, sans lecture réelle : 水山. */
const TEXT_THIRD = text('n5-0003', '水山');
const LIBRARY = [TEXT_CAR, TEXT_DAILY, TEXT_THIRD];
const TODAY_VALUE = '2026-12-11';

interface Options {
  texts?: () => Promise<ReadingText[]>;
  catalogue?: () => Promise<KanjiEntry[]>;
  progress?: () => Promise<Progress>;
  firstVisit?: boolean;
  savedDaily?: DailyKanji | null;
}

describe('ReadingPage', () => {
  let fixture: ComponentFixture<ReadingPage>;
  let root: HTMLElement;
  let progressSave: ReturnType<typeof vi.fn>;
  let dailySave: ReturnType<typeof vi.fn>;

  const setUp = (options: Options = {}) => {
    progressSave = vi.fn();
    dailySave = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        LearningLoopService,
        { provide: TextLibraryService, useValue: { getAll: options.texts ?? (() => Promise.resolve(LIBRARY)) } },
        { provide: KanjiCatalogService, useValue: { getAll: options.catalogue ?? (() => Promise.resolve(CATALOGUE)) } },
        {
          provide: ProgressService,
          useValue: {
            get: options.progress ?? (() => Promise.resolve(progressOf())),
            save: progressSave,
          },
        },
        { provide: DailyKanjiService, useValue: { get: () => options.savedDaily ?? null, save: dailySave } },
        // Hasard à 0 : le tirage prend les textes dans l'ordre de la bibliothèque,
        // et le kanji du jour est le premier kanji nouveau du catalogue.
        { provide: RANDOM, useValue: () => 0 },
        { provide: TODAY, useValue: () => TODAY_VALUE },
      ],
    });
    fixture = TestBed.createComponent(ReadingPage);
    fixture.componentRef.setInput('firstVisit', options.firstVisit ?? false);
    root = fixture.nativeElement;
  };
  const load = async (options: Options = {}) => {
    setUp(options);
    fixture.detectChanges();
    // Laisse les promesses des services se résoudre avant de regarder la page.
    await new Promise((resolve) => setTimeout(resolve));
    fixture.detectChanges();
  };
  /** Le texte affiché, sans les lectures. */
  const shownText = () => {
    const clone = root.querySelector('app-text-view .text')?.cloneNode(true) as HTMLElement | undefined;
    clone?.querySelectorAll('rt').forEach((hidden) => hidden.remove());
    return clone?.textContent ?? null;
  };
  const click = (selector: string) => {
    root.querySelector<HTMLElement>(selector)!.click();
    fixture.detectChanges();
  };
  const word = (base: string) =>
    [...root.querySelectorAll<HTMLElement>('.word')].find((w) => w.querySelector('ruby')?.firstChild?.textContent === base)!;
  const reveal = (base: string) => {
    vi.useFakeTimers();
    word(base).dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(REVEAL_HOLD_MS);
    vi.useRealTimers();
    fixture.detectChanges();
  };
  const rate = (character: string, rating: KanjiRating) => {
    const row = [...root.querySelectorAll<HTMLElement>('.kanji-row')].find(
      (r) => r.querySelector('.card-kanji')?.textContent === character,
    )!;
    row.querySelector<HTMLInputElement>(`input[value="${rating}"]`)!.click();
    fixture.detectChanges();
  };
  /** Termine la lecture puis passe au texte suivant, sans rien révéler. */
  const readAndGoNext = () => {
    click('button.finish');
    click('button.next');
  };
  const lastSaved = (): Progress => progressSave.mock.lastCall![0];

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('chargement', () => {
    it('affiche un message pendant le chargement', () => {
      setUp({ texts: () => new Promise(() => undefined) });
      fixture.detectChanges();
      expect(root.textContent).toContain('Chargement');
    });

    it('affiche un message si les textes ne se chargent pas', async () => {
      await load({ texts: () => Promise.reject(new Error('404')) });
      expect(root.querySelector('[role="alert"]')?.textContent).toContain("Les textes n'ont pas pu être chargés");
      expect(root.querySelector('app-text-view, app-welcome-card')).toBeNull();
    });

    it('affiche un message si le catalogue ne se charge pas', async () => {
      await load({ catalogue: () => Promise.reject(new Error('404')) });
      expect(root.querySelector('[role="alert"]')?.textContent).toContain("Le catalogue des kanji n'a pas pu être chargé");
    });

    it('affiche un message si la progression ne se charge pas', async () => {
      await load({ progress: () => Promise.reject(new Error('404')) });
      expect(root.querySelector('[role="alert"]')?.textContent).toContain("La progression n'a pas pu être chargée.");
      expect(root.querySelector('app-text-view, app-welcome-card')).toBeNull();
    });

    it('affiche un message si la bibliothèque est vide', async () => {
      await load({ texts: () => Promise.resolve([]) });
      expect(root.querySelector('[role="alert"]')?.textContent).toContain('aucun texte');
    });
  });

  describe('carte d’accueil', () => {
    it('dit « Bienvenue » juste après l’inscription, avec un kanji nouveau du palier, avant tout texte', async () => {
      await load({ firstVisit: true });
      expect(root.querySelector('app-welcome-card .greeting')?.textContent?.trim()).toBe('Bienvenue');
      expect(root.querySelector('app-welcome-card .card-kanji')?.textContent).toBe('今');
      expect(root.querySelector('app-text-view')).toBeNull();
      expect(dailySave).toHaveBeenCalledWith({ day: TODAY_VALUE, level: 'N5', character: '今' });
    });

    it('dit « Re-bienvenue » quand ce n’est pas la visite qui suit l’inscription', async () => {
      await load();
      expect(root.querySelector('app-welcome-card .greeting')?.textContent?.trim()).toBe('Re-bienvenue');
    });

    it('reprend le kanji du jour gardé le même jour', async () => {
      await load({ savedDaily: { day: TODAY_VALUE, level: 'N5', character: '水' } });
      expect(root.querySelector('app-welcome-card .card-kanji')?.textContent).toBe('水');
    });

    it('part au clic, et le premier texte du paquet s’affiche, sans toucher à la progression', async () => {
      await load();
      click('app-welcome-card');
      expect(root.querySelector('app-welcome-card')).toBeNull();
      expect(shownText()).toBe('今日は車で山へ行きます。');
      expect(progressSave).not.toHaveBeenCalled();
    });

    it('ne s’affiche pas quand le palier n’a plus de kanji nouveau : le premier texte s’affiche directement', async () => {
      const allMet = Object.fromEntries(
        CATALOGUE.filter((k) => k.jlpt === 'N5').map((k) => [k.character, { status: 'acquired' as const }]),
      );
      await load({ progress: () => Promise.resolve(progressOf({ ...allMet, 車: { status: 'toReview', lastRating: 'unknown' } })) });
      expect(root.querySelector('app-welcome-card')).toBeNull();
      expect(shownText()).toBe('今日は車で山へ行きます。');
    });
  });

  describe('paquet', () => {
    it('ne contient que des textes du palier de la personne', async () => {
      await load({ texts: () => Promise.resolve([TEXT_MEET, ...LIBRARY]) });
      click('app-welcome-card');
      const shown = [shownText()];
      readAndGoNext();
      shown.push(shownText());
      readAndGoNext();
      shown.push(shownText());
      expect(shown).toEqual(['今日は車で山へ行きます。', '毎日、水をのみます。今日は食べます。', '水山']);
    });

    it('ouvre l’écran de fin avec les kanji révélés quand la lecture est terminée', async () => {
      await load();
      click('app-welcome-card');
      reveal('車');
      click('button.finish');
      expect(root.querySelector('app-text-view')).toBeNull();
      const revealedRows = [...root.querySelectorAll('.kanji-row.revealed .card-kanji')].map((c) => c.textContent);
      expect(revealedRows).toEqual(['車']);
    });

    it('enregistre le bilan avec « Texte suivant », puis affiche le texte suivant du paquet, sans mot révélé', async () => {
      await load();
      click('app-welcome-card');
      reveal('車');
      click('button.finish');
      rate('車', 'medium');
      click('button.next');
      expect(progressSave).toHaveBeenCalledTimes(1);
      expect(lastSaved().kanji).toEqual({
        今: { status: 'acquired' },
        日: { status: 'acquired' },
        車: { status: 'toReview', lastRating: 'medium' },
        山: { status: 'acquired' },
        行: { status: 'acquired' },
      });
      expect(shownText()).toBe('毎日、水をのみます。今日は食べます。');
      expect(root.querySelector('.revealed')).toBeNull();
    });

    it('tire un nouveau paquet avec la progression à jour après le 3ᵉ texte, sans bilan de session', async () => {
      await load({ texts: () => Promise.resolve([TEXT_DAILY, TEXT_THIRD, TEXT_CAR]) });
      click('app-welcome-card');
      expect(shownText()).toBe('毎日、水をのみます。今日は食べます。');
      readAndGoNext();
      readAndGoNext();
      expect(shownText()).toBe('今日は車で山へ行きます。');
      reveal('車');
      click('button.finish');
      rate('車', 'unknown');
      click('button.next');
      // Seul 車 reste à revoir : le seul texte qui convient passe en tête du nouveau paquet.
      expect(progressSave).toHaveBeenCalledTimes(3);
      expect(root.querySelector('app-end-screen')).toBeNull();
      expect(shownText()).toBe('今日は車で山へ行きます。');
    });

    it('annonce un palier sans texte, par exemple après le passage au N4', async () => {
      await load();
      click('app-welcome-card');
      readAndGoNext();
      readAndGoNext();
      readAndGoNext();
      expect(lastSaved().level).toBe('N4');
      expect(root.querySelector('app-text-view')).toBeNull();
      expect(root.textContent).toContain("La bibliothèque n'a pas encore de texte pour ton niveau.");
    });

    it('propose « Revenir à la carte » sous l’annonce du palier sans texte, qui émet « overview »', async () => {
      await load();
      const left: View[] = [];
      fixture.componentInstance.leave.subscribe((view) => left.push(view));
      click('app-welcome-card');
      readAndGoNext();
      readAndGoNext();
      readAndGoNext();
      const status = root.querySelector('.status')!;
      const button = root.querySelector<HTMLButtonElement>('button.to-map')!;
      expect(button.textContent?.trim()).toBe('Revenir à la carte');
      expect(status.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      click('button.to-map');
      expect(left).toEqual(['overview']);
    });
  });

  describe('conteneur et sortie', () => {
    it('laisse la feuille de la lecture à la vue du texte, puis pose l’écran de fin dans celle de la page', async () => {
      await load();
      click('app-welcome-card');
      expect(root.querySelector('app-text-view .sheet')).not.toBeNull();
      expect(root.querySelector('.sheet app-text-view')).toBeNull();
      click('button.finish');
      expect(root.querySelector('.sheet app-end-screen')).not.toBeNull();
    });

    it('un raccourci enregistre le bilan, ferme l’écran de fin et émet le lieu', async () => {
      await load();
      const left: View[] = [];
      fixture.componentInstance.leave.subscribe((view) => left.push(view));
      click('app-welcome-card');
      reveal('車');
      click('button.finish');
      rate('車', 'medium');
      [...root.querySelectorAll<HTMLElement>('button.shortcut')].find((b) => b.textContent?.trim() === 'Kana')!.click();
      fixture.detectChanges();
      expect(progressSave).toHaveBeenCalledTimes(1);
      expect(lastSaved().kanji['車']).toEqual({ status: 'toReview', lastRating: 'medium' });
      expect(left).toEqual(['kana']);
      expect(root.querySelector('app-end-screen')).toBeNull();
    });

    it('« Revenir à la carte » enregistre le bilan, ferme l’écran de fin et émet « overview »', async () => {
      await load();
      const left: View[] = [];
      fixture.componentInstance.leave.subscribe((view) => left.push(view));
      click('app-welcome-card');
      click('button.finish');
      click('button.to-map');
      expect(progressSave).toHaveBeenCalledTimes(1);
      expect(left).toEqual(['overview']);
      expect(root.querySelector('app-end-screen')).toBeNull();
    });
  });

  it('passe le niveau de la personne à l’écran de fin : les kanji N5 d’un texte N4 sont « acquis N5 »', async () => {
    await load({ texts: () => Promise.resolve([TEXT_MEET]), progress: () => Promise.resolve(progressOf({}, 'N4')) });
    click('app-welcome-card');
    click('button.finish');
    const past = [...root.querySelectorAll('.past-row .card-kanji')].map((c) => c.textContent);
    expect(past).toEqual(['今', '日']);
  });

  describe('journée validée', () => {
    const announcement = () => root.querySelector('app-end-screen .day-validated')?.textContent?.trim() ?? null;

    it('annonce la journée validée sur l’écran de fin du premier texte, pas sur celui du deuxième', async () => {
      await load();
      click('app-welcome-card');
      click('button.finish');
      expect(announcement()).toBe("Journée validée · 1 jour d'affilée");
      click('button.next');
      click('button.finish');
      expect(announcement()).toBeNull();
    });
  });
});
