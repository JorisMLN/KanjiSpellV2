import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountService } from '../../core/account.service';
import { LearningLoopService } from '../../core/learning-loop.service';
import { ACQUIRED, MEDIUM, UNKNOWN, catalogueOf, levelCatalogue, progressOf } from '../../core/learning/testing/builders';
import { KanjiEntry, Progress } from '../../core/models';
import { ProfilePage } from './profile-page';

// Un palier N5 de 30 kanji distincts, dont 2 acquis et 2 à revoir : le cas de la spec.
const N5 = levelCatalogue(Array.from({ length: 30 }, (_, i) => String.fromCodePoint(0x4e00 + i)).join(''));
const [A, B, C, D] = N5.map((entry) => entry.character);
const PALIER = progressOf({ [A]: ACQUIRED, [B]: ACQUIRED, [C]: MEDIUM, [D]: UNKNOWN });

describe('ProfilePage', () => {
  let fixture: ComponentFixture<ProfilePage>;
  let host: HTMLElement;
  let account: AccountService;

  const setUp = (options: { progress?: Progress | null; streak?: number; library?: boolean } = {}) => {
    const progress = signal<Progress | null>('progress' in options ? (options.progress ?? null) : PALIER);
    const streak = signal(options.streak ?? 0);
    const library = signal<{ texts: never[]; catalogue: ReadonlyMap<string, KanjiEntry> } | null>(
      options.library === false ? null : { texts: [], catalogue: catalogueOf(...N5) },
    );
    TestBed.configureTestingModule({ providers: [{ provide: LearningLoopService, useValue: { progress, library, streak } }] });
    account = TestBed.inject(AccountService);
    account.login('  Kenji ');
    fixture = TestBed.createComponent(ProfilePage);
    fixture.detectChanges();
    host = fixture.nativeElement;
  };
  const avatarButtons = () => [...host.querySelectorAll<HTMLButtonElement>('.avatars button')];
  const avatarButton = (label: string) => avatarButtons().find((b) => b.getAttribute('aria-label') === label)!;
  const selectedButtons = () => avatarButtons().filter((b) => b.classList.contains('selected'));
  const pressedButtons = () => avatarButtons().filter((b) => b.getAttribute('aria-pressed') === 'true');
  const text = (selector: string) => host.querySelector(selector)?.textContent?.trim() ?? null;

  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  describe('identité', () => {
    it('montre le pseudo du compte, sans espaces et en minuscules', () => {
      setUp();
      expect(text('.pseudo')).toBe('kenji');
    });

    it('montre un cercle vide avant tout choix', () => {
      setUp();
      expect(host.querySelector('.identity app-avatar .empty')).not.toBeNull();
      expect(host.querySelector('.identity img')).toBeNull();
    });

    it('montre l’avatar gardé du compte', () => {
      localStorage.setItem('kanjispell.avatar.kenji', '3');
      setUp();
      expect(host.querySelector('.identity img')?.getAttribute('src')).toBe('avatars/avatar_cat1.jpg');
    });

    it('montre un cercle vide, et aucun avatar cerclé, pour un avatar gardé inconnu', () => {
      localStorage.setItem('kanjispell.avatar.kenji', '11');
      setUp();
      expect(host.querySelector('.identity .empty')).not.toBeNull();
      expect(selectedButtons()).toEqual([]);
      expect(pressedButtons()).toEqual([]);
    });
  });

  describe('choix de l’avatar', () => {
    it('propose les dix avatars dans l’ordre, chacun dans un bouton nommé', () => {
      setUp();
      expect(avatarButtons().map((b) => b.getAttribute('aria-label'))).toEqual([
        'Oiseau 1', 'Oiseau 2', 'Chat 1', 'Chat 2', 'Chien 1', 'Chien 2', 'Poisson 1', 'Poisson 2', 'Insecte 1', 'Insecte 2',
      ]);
      expect(avatarButtons().every((b) => b.type === 'button')).toBe(true);
    });

    it('ne cercle aucun avatar avant tout choix', () => {
      setUp();
      expect(selectedButtons()).toEqual([]);
      expect(pressedButtons()).toEqual([]);
    });

    it('au clic, choisit l’avatar, le garde et le cercle lui seul, sans autre action', () => {
      setUp();
      avatarButton('Chat 1').click();
      fixture.detectChanges();
      expect(host.querySelector('.identity img')?.getAttribute('src')).toBe('avatars/avatar_cat1.jpg');
      expect(JSON.parse(localStorage.getItem('kanjispell.avatar.kenji')!)).toBe(3);
      expect(selectedButtons()).toEqual([avatarButton('Chat 1')]);
      expect(pressedButtons()).toEqual([avatarButton('Chat 1')]);
    });

    it('change de choix au clic sur un autre avatar', () => {
      setUp();
      avatarButton('Chat 1').click();
      avatarButton('Poisson 2').click();
      fixture.detectChanges();
      expect(selectedButtons()).toEqual([avatarButton('Poisson 2')]);
    });

    it('montre un cercle vide à un autre compte, qui n’a pas choisi', () => {
      setUp();
      avatarButton('Chat 1').click();
      account.login('Aiko');
      fixture.detectChanges();
      expect(host.querySelector('.identity .empty')).not.toBeNull();
      expect(selectedButtons()).toEqual([]);
    });
  });

  describe('où en est la personne', () => {
    it('dit « Niveau N5 » quand le niveau est celui de départ', () => {
      setUp();
      expect(text('.level')).toBe('Niveau N5');
    });

    it('dit « Niveau N4, commencé au N5 » quand le niveau a changé', () => {
      setUp({ progress: progressOf({}, 'N4', 'N5') });
      expect(text('.level')).toBe('Niveau N4, commencé au N5');
    });

    it('dit « 5 jours d’affilée » pour une streak de 5', () => {
      setUp({ streak: 5 });
      expect(text('.streak')).toBe("5 jours d'affilée");
    });

    it('ne parle pas de streak à 0', () => {
      setUp({ streak: 0 });
      expect(host.querySelector('.streak')).toBeNull();
      expect(host.textContent).not.toContain('affilée');
    });

    it('compte les kanji du palier : 2 acquis, 2 à revoir, 26 nouveaux', () => {
      setUp();
      expect(text('.summary')).toBe('Kanji du palier : 2 acquis · 2 à revoir · 26 nouveaux');
    });

    it('n’affiche ni niveau ni comptes tant que la progression n’est pas chargée', () => {
      setUp({ progress: null });
      expect(host.querySelector('.level, .summary, .streak')).toBeNull();
      expect(host.querySelector('.pseudo')).not.toBeNull();
    });

    it('n’affiche ni niveau ni comptes tant que le catalogue n’est pas chargé', () => {
      setUp({ library: false });
      expect(host.querySelector('.level, .summary, .streak')).toBeNull();
    });
  });

  describe('déconnexion', () => {
    it('« Se déconnecter » déconnecte le compte', () => {
      setUp();
      const logout = vi.spyOn(account, 'logout');
      [...host.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === 'Se déconnecter')!.click();
      expect(logout).toHaveBeenCalledTimes(1);
    });
  });
});
