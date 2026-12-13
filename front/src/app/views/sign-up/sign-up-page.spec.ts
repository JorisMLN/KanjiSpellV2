import type { Mock } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { startingProgress } from '../../core/learning/start-level';
import { ProgressService } from '../../core/progress.service';
import { SignUpPage } from './sign-up-page';

describe('SignUpPage', () => {
  let fixture: ComponentFixture<SignUpPage>;
  let root: HTMLElement;
  let save: Mock;
  let done: Mock<() => void>;

  const buttons = () => [...root.querySelectorAll<HTMLButtonElement>('button')];
  const click = (label: string) => {
    const button = buttons().find((b) => b.textContent?.trim() === label);
    expect(button, `bouton « ${label} »`).toBeDefined();
    button!.click();
    fixture.detectChanges();
  };
  const text = () => root.textContent ?? '';

  beforeEach(() => {
    save = vi.fn();
    done = vi.fn<() => void>();
    TestBed.configureTestingModule({ providers: [{ provide: ProgressService, useValue: { save } }] });
    fixture = TestBed.createComponent(SignUpPage);
    fixture.componentInstance.done.subscribe(() => done());
    root = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('tient dans le bloc de l’écran voilé', () => {
    expect(root.querySelector('app-veiled-screen .block h1')).not.toBeNull();
  });

  describe('première étape', () => {
    it('parle des hiragana et des katakana, de Hokkaido et de la section Kana', () => {
      expect(text()).toContain('hiragana');
      expect(text()).toContain('katakana');
      expect(text()).toContain('Hokkaido');
      expect(text()).toContain('section Kana');
    });

    it('propose « Continuer », qui mène à la question', () => {
      click('Continuer');
      expect(text()).toContain('Est-ce que tu connais des kanji ?');
    });
  });

  describe('deuxième étape', () => {
    beforeEach(() => click('Continuer'));

    it('demande si la personne connaît des kanji, avec « Oui » et « Non »', () => {
      expect(root.querySelector('h1')?.textContent).not.toContain('kanji ?');
      expect(text()).toContain('Est-ce que tu connais des kanji ?');
      expect(buttons().map((b) => b.textContent?.trim())).toEqual(['Oui', 'Non']);
    });

    it('ne nomme aucun niveau JLPT', () => {
      expect(text()).not.toMatch(/N[1-5]|JLPT/);
    });

    it('après « Oui », demande « Combien, à peu près ? » avec les cinq nombres', () => {
      click('Oui');
      expect(text()).toContain('Combien, à peu près ?');
      expect(buttons().map((b) => b.textContent?.trim())).toEqual(['10', '30', '50', '100', '300']);
      expect(text()).not.toMatch(/N[1-5]|JLPT/);
    });

    it('après « Non », mène à l’explication de la révélation', () => {
      click('Non');
      expect(buttons().map((b) => b.textContent?.trim())).toEqual(['Commencer']);
    });

    it('après un nombre, mène à l’explication de la révélation', () => {
      click('Oui');
      click('50');
      expect(buttons().map((b) => b.textContent?.trim())).toEqual(['Commencer']);
    });
  });

  describe('troisième étape', () => {
    it('explique la révélation et ses conséquences', () => {
      click('Continuer');
      click('Non');
      expect(text()).toContain('une seconde');
      expect(text()).toContain('reviendra');
      expect(text()).toContain('ne sera pas validé');
    });
  });

  describe('« Commencer »', () => {
    it('ne garde rien avant d’être cliqué', () => {
      click('Continuer');
      click('Oui');
      click('100');
      expect(save).not.toHaveBeenCalled();
      expect(done).not.toHaveBeenCalled();
    });

    it.each([
      ['Non', null, 'N5'],
      ['Oui', '50', 'N5'],
      ['Oui', '100', 'N4'],
      ['Oui', '300', 'N3'],
    ] as const)('après « %s » %s, garde une progression %s puis émet done', (answer, count, level) => {
      click('Continuer');
      click(answer);
      if (count) {
        click(count);
      }
      click('Commencer');
      expect(save).toHaveBeenCalledExactlyOnceWith(startingProgress(level));
      expect(done).toHaveBeenCalledTimes(1);
    });
  });
});
