import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DailyKanjiService } from '../core/daily-kanji.service';
import { KanjiCatalogService } from '../core/kanji-catalog.service';
import { progressOf, text } from '../core/learning/testing/builders';
import { ProgressService } from '../core/progress.service';
import { TextLibraryService } from '../core/text-library.service';
import { RANDOM, REDUCED_MOTION, TODAY } from '../core/tokens';
import { HomePage } from './home-page';
import { CATALOGUE, TEXT_CAR, TEXT_DAILY } from './reading/testing/fixtures';

const LIBRARY = [TEXT_CAR, TEXT_DAILY, text('n5-0003', '水山')];

describe('HomePage', () => {
  let fixture: ComponentFixture<HomePage>;
  let root: HTMLElement;

  // Les données sont doublées, comme dans map-page.spec.ts ; le compte, lui, est réel.
  const setUp = () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: TextLibraryService, useValue: { getAll: () => Promise.resolve(LIBRARY) } },
        { provide: KanjiCatalogService, useValue: { getAll: () => Promise.resolve(CATALOGUE) } },
        { provide: ProgressService, useValue: { get: () => Promise.resolve(progressOf()), save: vi.fn(), hasSavedProgress: () => false } },
        { provide: DailyKanjiService, useValue: { get: () => null, save: vi.fn() } },
        { provide: RANDOM, useValue: () => 0 },
        { provide: TODAY, useValue: () => '2026-12-11' },
        { provide: REDUCED_MOTION, useValue: false },
      ],
    });
    fixture = TestBed.createComponent(HomePage);
    root = fixture.nativeElement;
  };
  const settle = async () => {
    fixture.detectChanges();
    // Laisse les promesses des services se résoudre avant de regarder la page.
    await new Promise((resolve) => setTimeout(resolve));
    fixture.detectChanges();
  };
  const click = (selector: string) => {
    root.querySelector<HTMLElement>(selector)!.click();
    fixture.detectChanges();
  };
  const loginField = () => root.querySelector('app-login-page input');
  const welcome = () => root.querySelector('app-welcome-card');
  const logIn = async (pseudo: string) => {
    const input = root.querySelector<HTMLInputElement>('app-login-page input')!;
    input.value = pseudo;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    click('app-login-page button');
    await settle();
  };

  beforeEach(() => localStorage.clear());

  it('sans compte, affiche le champ de connexion, sans carte d’accueil', async () => {
    setUp();
    await settle();
    expect(loginField()).not.toBeNull();
    expect(welcome()).toBeNull();
    expect(root.querySelector('app-map-page')).toBeNull();
  });

  it('après la connexion de « Kenji », affiche la carte d’accueil', async () => {
    setUp();
    await settle();
    await logIn('Kenji');
    expect(loginField()).toBeNull();
    expect(welcome()).not.toBeNull();
  });

  it('avec un compte déjà gardé, affiche la carte d’accueil directement, sans champ', async () => {
    localStorage.setItem('kanjispell.account', JSON.stringify('kenji'));
    setUp();
    await settle();
    expect(loginField()).toBeNull();
    expect(welcome()).not.toBeNull();
  });

  it('après la lecture, « Revenir à la carte » puis « Se déconnecter », le champ de connexion revient', async () => {
    setUp();
    await settle();
    await logIn('Kenji');
    click('app-welcome-card');
    click('button.finish');
    click('button.to-map');
    click('button.logout');
    await settle();
    expect(loginField()).not.toBeNull();
    expect(welcome()).toBeNull();
    expect(root.querySelector('app-map-page')).toBeNull();
    expect(localStorage.getItem('kanjispell.account')).toBeNull();
  });
});
