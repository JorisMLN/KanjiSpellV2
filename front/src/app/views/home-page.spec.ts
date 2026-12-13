import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountService } from '../core/account.service';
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
  // `savedAccounts` : les comptes dont le navigateur garde déjà une progression. Un autre
  // compte est nouveau, et l'inscription la garde en appelant `save`.
  const setUp = (savedAccounts: string[] = ['kenji']) => {
    const saved = new Set(savedAccounts);
    const progressService = () => {
      const account = TestBed.inject(AccountService);
      return {
        get: () => Promise.resolve(progressOf()),
        save: vi.fn(() => saved.add(account.id()!)),
        hasSavedProgress: () => saved.has(account.id()!),
      };
    };
    TestBed.configureTestingModule({
      providers: [
        { provide: TextLibraryService, useValue: { getAll: () => Promise.resolve(LIBRARY) } },
        { provide: KanjiCatalogService, useValue: { getAll: () => Promise.resolve(CATALOGUE) } },
        { provide: ProgressService, useFactory: progressService },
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
  const greeting = () => welcome()?.querySelector('.greeting')?.textContent?.trim();
  const signUp = () => root.querySelector('app-sign-up-page');
  /** Ouvre le profil depuis la carte de navigation, puis se déconnecte. */
  const logOutFromProfile = async () => {
    [...root.querySelectorAll<HTMLElement>('app-japan-map .label')].find((b) => b.textContent?.trim() === 'Profil')!.click();
    fixture.detectChanges();
    click('app-profile-page button.logout');
    await settle();
  };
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
    expect(greeting()).toBe('Re-bienvenue');
  });

  it('avec un compte déjà gardé, affiche la carte d’accueil directement, sans champ', async () => {
    localStorage.setItem('kanjispell.account', JSON.stringify('kenji'));
    setUp();
    await settle();
    expect(loginField()).toBeNull();
    expect(welcome()).not.toBeNull();
  });

  describe('nouveau compte', () => {
    const press = (label: string) => {
      [...root.querySelectorAll<HTMLButtonElement>('app-sign-up-page button')].find((b) => b.textContent?.trim() === label)!.click();
      fixture.detectChanges();
    };
    const signUpAs = async (pseudo: string) => {
      await logIn(pseudo);
      press('Continuer');
      press('Non');
      press('Commencer');
      await settle();
    };

    it('voit l’inscription après « Entrer », sans carte ni carte d’accueil', async () => {
      setUp();
      await settle();
      await logIn('Aiko');
      expect(loginField()).toBeNull();
      expect(signUp()).not.toBeNull();
      expect(welcome()).toBeNull();
      expect(root.querySelector('app-map-page')).toBeNull();
    });

    it('à la fin de l’inscription, voit la carte de navigation et la carte d’accueil', async () => {
      setUp();
      await settle();
      await signUpAs('Aiko');
      expect(signUp()).toBeNull();
      expect(root.querySelector('app-map-page')).not.toBeNull();
      expect(welcome()).not.toBeNull();
      expect(greeting()).toBe('Bienvenue');
    });

    it('après une déconnexion, un autre nouveau compte voit de nouveau l’inscription', async () => {
      setUp();
      await settle();
      await signUpAs('Aiko');
      click('app-welcome-card');
      click('button.finish');
      click('button.to-map');
      await logOutFromProfile();
      await logIn('Mei');
      expect(signUp()).not.toBeNull();
      expect(welcome()).toBeNull();
    });
  });

  it('après la lecture, « Revenir à la carte » puis « Se déconnecter », le champ de connexion revient', async () => {
    setUp();
    await settle();
    await logIn('Kenji');
    click('app-welcome-card');
    click('button.finish');
    click('button.to-map');
    await logOutFromProfile();
    expect(loginField()).not.toBeNull();
    expect(welcome()).toBeNull();
    expect(root.querySelector('app-map-page')).toBeNull();
    expect(localStorage.getItem('kanjispell.account')).toBeNull();
  });
});
