import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountService } from '../../core/account.service';
import { DailyKanjiService } from '../../core/daily-kanji.service';
import { KanjiCatalogService } from '../../core/kanji-catalog.service';
import { progressOf, text } from '../../core/learning/testing/builders';
import { Progress } from '../../core/models';
import { ProgressService } from '../../core/progress.service';
import { TextLibraryService } from '../../core/text-library.service';
import { RANDOM, REDUCED_MOTION, TODAY } from '../../core/tokens';
import { CATALOGUE, TEXT_CAR, TEXT_DAILY, TEXT_MEET } from '../reading/testing/fixtures';
import { CAMERA_MOVE_MS } from './japan-map';
import { MapPage } from './map-page';

const LIBRARY = [TEXT_CAR, TEXT_DAILY, text('n5-0003', '水山')];

// Les transformations de la caméra en 1024 × 768, par vue.
const OVERVIEW_TRANSFORM = 'translate(-128px) scale(0.75)';
const READING_TRANSFORM = 'translate(-3650.5px, -1956px) scale(4.5)';
const KANA_TRANSFORM = 'translate(-4330px, -813px) scale(4.5)';
const KANJI_DEX_TRANSFORM = 'translate(-2084.5px, -2379px) scale(4.5)';
const PROFILE_TRANSFORM = 'translate(-2998px, -2172px) scale(4.5)';
const ABOUT_TRANSFORM = 'translate(-2602px, -2316px) scale(4.5)';
const ALL_LABELS = ['Lecture', 'Profil', 'Kana', 'Kanji-dex', 'À propos'];

describe('MapPage', () => {
  let fixture: ComponentFixture<MapPage>;
  let root: HTMLElement;
  let progressSave: ReturnType<typeof vi.fn>;
  let logout: ReturnType<typeof vi.fn>;

  const setUp = (options: { texts?: typeof LIBRARY; progress?: () => Promise<Progress>; hang?: boolean; reducedMotion?: boolean } = {}) => {
    progressSave = vi.fn();
    logout = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        {
          provide: TextLibraryService,
          useValue: { getAll: () => (options.hang ? new Promise(() => undefined) : Promise.resolve(options.texts ?? LIBRARY)) },
        },
        { provide: KanjiCatalogService, useValue: { getAll: () => Promise.resolve(CATALOGUE) } },
        {
          provide: ProgressService,
          useValue: { get: options.progress ?? (() => Promise.resolve(progressOf())), save: progressSave },
        },
        { provide: DailyKanjiService, useValue: { get: () => null, save: vi.fn() } },
        { provide: AccountService, useValue: { id: signal('kenji'), storageKey: (base: string) => `${base}.kenji`, logout } },
        { provide: RANDOM, useValue: () => 0 },
        { provide: TODAY, useValue: () => '2026-12-11' },
        { provide: REDUCED_MOTION, useValue: options.reducedMotion ?? false },
      ],
    });
    fixture = TestBed.createComponent(MapPage);
    root = fixture.nativeElement;
  };
  const load = async (options: Parameters<typeof setUp>[0] = {}) => {
    setUp(options);
    fixture.detectChanges();
    // Laisse les promesses des services se résoudre avant de regarder la page.
    await new Promise((resolve) => setTimeout(resolve));
    fixture.detectChanges();
  };
  const click = (selector: string) => {
    root.querySelector<HTMLElement>(selector)!.click();
    fixture.detectChanges();
  };
  const transform = () => root.querySelector<HTMLElement>('app-japan-map img')!.style.transform;
  const blurred = () => root.querySelector('app-japan-map')!.classList.contains('zoomed');
  const labels = () => [...root.querySelectorAll('app-japan-map .label')].map((b) => b.textContent?.trim());
  const label = (name: string) =>
    [...root.querySelectorAll<HTMLElement>('app-japan-map .label')].find((b) => b.textContent?.trim() === name)!;
  const shownText = () => {
    const clone = root.querySelector('app-text-view .text')?.cloneNode(true) as HTMLElement | undefined;
    clone?.querySelectorAll('rt, .cards').forEach((hidden) => hidden.remove());
    return clone?.textContent ?? null;
  };
  /** Passe la carte d'accueil, lit le premier texte jusqu'à l'écran de fin. */
  const toEndScreen = async () => {
    await load();
    click('app-welcome-card');
    click('button.finish');
  };
  const backToMap = async () => {
    await toEndScreen();
    click('button.to-map');
  };

  describe('arrivée', () => {
    it('montre tout le Japon, nette et sans étiquette, pendant le chargement', () => {
      setUp({ hang: true });
      fixture.detectChanges();
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(blurred()).toBe(false);
      expect(labels()).toEqual([]);
    });

    it('montre tout le Japon, sans étiquette, pendant la carte d’accueil', async () => {
      await load();
      expect(root.querySelector('app-welcome-card')).not.toBeNull();
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(labels()).toEqual([]);
    });

    it('zoome sur le Kantō au clic sur la carte d’accueil, et affiche le premier texte sans étiquette', async () => {
      await load();
      click('app-welcome-card');
      expect(transform()).toBe(READING_TRANSFORM);
      expect(blurred()).toBe(true);
      expect(labels()).toEqual([]);
      expect(shownText()).toBe('今日は車で山へ行きます。');
    });

    it('reste zoomé sur le Kantō sur l’écran de fin', async () => {
      await toEndScreen();
      expect(root.querySelector('app-end-screen')).not.toBeNull();
      expect(transform()).toBe(READING_TRANSFORM);
    });
  });

  describe('carte de navigation', () => {
    it('« Revenir à la carte » enregistre le bilan et montre tout le Japon avec les cinq étiquettes', async () => {
      await backToMap();
      expect(progressSave).toHaveBeenCalledTimes(1);
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(blurred()).toBe(false);
      expect(labels()).toEqual(ALL_LABELS);
      expect(root.querySelector('app-reading-page, app-end-screen, .sheet')).toBeNull();
    });

    it('« Lecture » zoome sur le Kantō et affiche le texte suivant, sans carte d’accueil', async () => {
      await backToMap();
      label('Lecture').click();
      fixture.detectChanges();
      expect(transform()).toBe(READING_TRANSFORM);
      expect(root.querySelector('app-welcome-card')).toBeNull();
      expect(labels()).toEqual([]);
      expect(shownText()).toBe('毎日、水をのみます。今日は食べます。');
    });

    it('montre tout le Japon quand le palier n’a plus de texte', async () => {
      await load();
      click('app-welcome-card');
      for (let read = 0; read < 3; read++) {
        click('button.finish');
        click('button.next');
      }
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
    });

    it('sans texte au niveau de la personne, « Revenir à la carte » mène à la carte de navigation et ses étiquettes', async () => {
      await load();
      click('app-welcome-card');
      for (let read = 0; read < 3; read++) {
        click('button.finish');
        click('button.next');
      }
      click('app-reading-page button.to-map');
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(labels()).toEqual(ALL_LABELS);
      expect(root.querySelector('app-reading-page')).toBeNull();
    });

    it('« Kana » met la carte en vue kana, floutée, sans étiquette', async () => {
      await backToMap();
      label('Kana').click();
      fixture.detectChanges();
      expect(transform()).toBe(KANA_TRANSFORM);
      expect(blurred()).toBe(true);
      expect(labels()).toEqual([]);
    });
  });

  describe('déconnexion', () => {
    const logoutButton = () => root.querySelector<HTMLButtonElement>('button.logout');

    it('est absente pendant la carte d’accueil et la lecture', async () => {
      await load();
      expect(logoutButton()).toBeNull();
      click('app-welcome-card');
      expect(logoutButton()).toBeNull();
    });

    it('est absente de la carte de navigation', async () => {
      await backToMap();
      expect(logoutButton()).toBeNull();
      expect(root.textContent).not.toContain('Se déconnecter');
    });

    it('est absente dans le lieu Kana', async () => {
      await backToMap();
      label('Kana').click();
      fixture.detectChanges();
      expect(logoutButton()).toBeNull();
    });

    it('est dans le profil, et déconnecte le compte', async () => {
      await backToMap();
      label('Profil').click();
      fixture.detectChanges();
      expect(logoutButton()?.textContent?.trim()).toBe('Se déconnecter');
      logoutButton()!.click();
      expect(logout).toHaveBeenCalledTimes(1);
    });
  });

  describe('lieux Kana et Kanji-dex', () => {
    const placeSheet = () => root.querySelector('app-place-sheet');

    it('« Kana » affiche la feuille Kana, sans étiquette', async () => {
      await backToMap();
      label('Kana').click();
      fixture.detectChanges();
      expect(placeSheet()?.querySelector('h1')?.textContent?.trim()).toBe('Kana');
      expect(placeSheet()?.querySelector('app-kana-tables [role="tab"]')).not.toBeNull();
      expect(placeSheet()?.querySelector('app-kana-tables .kana')?.textContent?.trim()).toBe('あ');
      expect(placeSheet()?.textContent).not.toContain('Bientôt');
      expect(labels()).toEqual([]);
    });

    it('« Kanji-dex » affiche la feuille Kanji-dex avec la grille, sans « Bientôt »', async () => {
      await backToMap();
      label('Kanji-dex').click();
      fixture.detectChanges();
      expect(placeSheet()?.querySelector('h1')?.textContent?.trim()).toBe('Kanji-dex');
      expect(placeSheet()?.querySelector('app-kanji-dex .grid')).not.toBeNull();
      expect(placeSheet()?.textContent).not.toContain('Bientôt');
    });

    it('ouvrir le kanji-dex et cliquer sur deux kanji n’enregistre pas de progression', async () => {
      await backToMap();
      progressSave.mockClear();
      label('Kanji-dex').click();
      fixture.detectChanges();
      const buttons = [...root.querySelectorAll<HTMLElement>('app-kanji-dex .grid button')];
      expect(buttons.length).toBeGreaterThanOrEqual(2);
      buttons.slice(0, 2).forEach((b) => b.click());
      fixture.detectChanges();
      expect(progressSave).not.toHaveBeenCalled();
    });

    it('Échap revient à tout le Japon, avec les étiquettes', async () => {
      await backToMap();
      label('Kana').click();
      fixture.detectChanges();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      fixture.detectChanges();
      expect(placeSheet()).toBeNull();
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(labels()).toEqual(ALL_LABELS);
    });
  });

  describe('lieux Profil et À propos', () => {
    const sheetTitle = () => root.querySelector('app-place-sheet h1')?.textContent?.trim();
    const sheetButtons = () => [...root.querySelectorAll<HTMLElement>('app-place-sheet .actions button')].map((b) => b.textContent?.trim());

    it('« Profil » zoome sur le Kansai, floute la carte et ouvre la feuille Profil, sans étiquette', async () => {
      await backToMap();
      label('Profil').click();
      fixture.detectChanges();
      expect(transform()).toBe(PROFILE_TRANSFORM);
      expect(blurred()).toBe(true);
      expect(sheetTitle()).toBe('Profil');
      expect(labels()).toEqual([]);
    });

    it('« À propos » zoome sur Shikoku, floute la carte et ouvre la feuille À propos, sans étiquette', async () => {
      await backToMap();
      label('À propos').click();
      fixture.detectChanges();
      expect(transform()).toBe(ABOUT_TRANSFORM);
      expect(blurred()).toBe(true);
      expect(sheetTitle()).toBe('À propos');
      expect(labels()).toEqual([]);
    });

    it('la feuille Profil montre le pseudo et la grille des avatars', async () => {
      await backToMap();
      label('Profil').click();
      fixture.detectChanges();
      expect(root.querySelector('app-profile-page .pseudo')?.textContent?.trim()).toBe('kenji');
      expect(root.querySelectorAll('app-profile-page .avatars button')).toHaveLength(10);
    });

    it('la feuille À propos montre les quatre cartes', async () => {
      await backToMap();
      label('À propos').click();
      fixture.detectChanges();
      expect(root.querySelectorAll('app-about-page .card')).toHaveLength(4);
    });

    it('la feuille Profil propose « Lecture », « Kana » et « Kanji-dex »', async () => {
      await backToMap();
      label('Profil').click();
      fixture.detectChanges();
      expect(sheetButtons()).toEqual(['Revenir à la carte', 'Lecture', 'Kana', 'Kanji-dex']);
    });

    it('la feuille À propos propose « Lecture », « Kana » et « Kanji-dex »', async () => {
      await backToMap();
      label('À propos').click();
      fixture.detectChanges();
      expect(sheetButtons()).toEqual(['Revenir à la carte', 'Lecture', 'Kana', 'Kanji-dex']);
    });

    it('la feuille Kana ne propose ni « Profil » ni « À propos »', async () => {
      await backToMap();
      label('Kana').click();
      fixture.detectChanges();
      expect(sheetButtons()).toEqual(['Revenir à la carte', 'Lecture', 'Kanji-dex']);
    });

    it('Échap revient à tout le Japon depuis le profil, avec les étiquettes', async () => {
      await backToMap();
      label('Profil').click();
      fixture.detectChanges();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      fixture.detectChanges();
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(labels()).toEqual(ALL_LABELS);
    });
  });

  describe('trajet d’un lieu à un autre', () => {
    const placeSheet = () => root.querySelector('app-place-sheet h1')?.textContent?.trim();
    /** Ouvre Kana depuis la carte de navigation, avant de simuler les minuteurs. */
    const openKana = async (options: Parameters<typeof setUp>[0] = {}) => {
      await load(options);
      click('app-welcome-card');
      click('button.finish');
      click('button.to-map');
      label('Kana').click();
      fixture.detectChanges();
      vi.useFakeTimers();
    };
    const shortcut = (name: string) => {
      [...root.querySelectorAll<HTMLElement>('app-place-sheet .shortcut')].find((b) => b.textContent?.trim() === name)!.click();
      fixture.detectChanges();
    };
    const elapse = (ms: number) => {
      vi.advanceTimersByTime(ms);
      fixture.detectChanges();
    };

    afterEach(() => vi.useRealTimers());

    it('de Kana à Kanji-dex, dézoome sans feuille ni étiquette, puis zoome sur Kyushu', async () => {
      await openKana();
      shortcut('Kanji-dex');
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(blurred()).toBe(false);
      expect(placeSheet()).toBeUndefined();
      expect(labels()).toEqual([]);

      elapse(CAMERA_MOVE_MS - 1);
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(placeSheet()).toBeUndefined();

      elapse(1);
      expect(transform()).toBe(KANJI_DEX_TRANSFORM);
      expect(placeSheet()).toBe('Kanji-dex');
      expect(labels()).toEqual([]);
    });

    it('depuis l’écran de fin, « Kana » enregistre le bilan, passe par la carte entière, puis affiche la feuille Kana', async () => {
      await load();
      click('app-welcome-card');
      click('button.finish');
      vi.useFakeTimers();
      [...root.querySelectorAll<HTMLElement>('app-end-screen .shortcut')].find((b) => b.textContent?.trim() === 'Kana')!.click();
      fixture.detectChanges();
      expect(progressSave).toHaveBeenCalledTimes(1);
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(root.querySelector('app-end-screen, app-place-sheet')).toBeNull();
      expect(labels()).toEqual([]);
      elapse(CAMERA_MOVE_MS);
      expect(transform()).toBe(KANA_TRANSFORM);
      expect(placeSheet()).toBe('Kana');
    });

    it('après une lecture sans révélation, le raccourci « Kanji-dex » de l’écran de fin montre 山 parmi les acquis', async () => {
      await load();
      click('app-welcome-card');
      click('button.finish');
      vi.useFakeTimers();
      [...root.querySelectorAll<HTMLElement>('app-end-screen .shortcut')].find((b) => b.textContent?.trim() === 'Kanji-dex')!.click();
      fixture.detectChanges();
      elapse(CAMERA_MOVE_MS);
      const mountain = [...root.querySelectorAll<HTMLElement>('app-kanji-dex .grid button')].find((b) => b.textContent?.trim() === '山');
      expect(mountain?.classList).toContain('acquired');
    });

    it('de Kanji-dex, « Lecture » mène après le trajet au texte suivant, zoomé sur le Kantō', async () => {
      await openKana();
      shortcut('Kanji-dex');
      elapse(CAMERA_MOVE_MS);
      shortcut('Lecture');
      expect(transform()).toBe(OVERVIEW_TRANSFORM);
      expect(root.querySelector('app-reading-page')).toBeNull();
      elapse(CAMERA_MOVE_MS);
      expect(transform()).toBe(READING_TRANSFORM);
      expect(shownText()).toBe('毎日、水をのみます。今日は食べます。');
    });

    it('va directement au nouveau lieu quand le système réduit les animations', async () => {
      await openKana({ reducedMotion: true });
      shortcut('Kanji-dex');
      expect(transform()).toBe(KANJI_DEX_TRANSFORM);
      expect(placeSheet()).toBe('Kanji-dex');
    });

    it('annule le minuteur du trajet à la destruction de la page', async () => {
      await openKana();
      const before = vi.getTimerCount();
      shortcut('Kanji-dex');
      expect(vi.getTimerCount()).toBe(before + 1);
      fixture.destroy();
      expect(vi.getTimerCount()).toBe(before);
    });
  });

  describe('compteur de streak', () => {
    const streakCounter = () => root.querySelector('.streak')?.textContent?.trim() ?? null;

    it('dit « 1 jour d’affilée » sur la carte après une première lecture', async () => {
      await backToMap();
      expect(streakCounter()).toBe("1 jour d'affilée");
    });

    it('n’existe ni pendant la lecture ni dans le lieu Kana', async () => {
      await load();
      expect(streakCounter()).toBeNull();
      click('app-welcome-card');
      expect(streakCounter()).toBeNull();
      click('button.finish');
      click('button.to-map');
      label('Kana').click();
      fixture.detectChanges();
      expect(streakCounter()).toBeNull();
    });

    it('n’existe pas pour une streak perdue, avant tout nouveau bilan', async () => {
      const lost: Progress = { ...progressOf(), streak: { current: 4, lastReadingDay: '2026-12-09' } };
      // Un seul texte N4 : le palier N5 n'a aucun texte, et « Revenir à la carte » n'enregistre rien.
      await load({ texts: [TEXT_MEET], progress: () => Promise.resolve(lost) });
      click('app-welcome-card');
      click('app-reading-page button.to-map');
      expect(labels()).toEqual(ALL_LABELS);
      expect(progressSave).not.toHaveBeenCalled();
      expect(streakCounter()).toBeNull();
    });
  });
});
