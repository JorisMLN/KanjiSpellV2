import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReadingText } from '../../core/models';
import { REVEAL_HOLD_MS } from './reveal-hold';
import { TextView } from './text-view';
import { CATALOGUE, TEXT_CAR, TEXT_DAILY } from './testing/fixtures';

describe('TextView', () => {
  let fixture: ComponentFixture<TextView>;
  let root: HTMLElement;
  let finished: ReadonlySet<string> | undefined;

  const render = (text: ReadingText) => {
    fixture.componentRef.setInput('text', text);
    fixture.detectChanges();
  };
  const lines = () => [...root.querySelectorAll<HTMLElement>('.line')];
  const words = () => [...root.querySelectorAll<HTMLElement>('.word')];
  const word = (base: string, nth = 0) => words().filter((w) => w.querySelector('ruby')?.firstChild?.textContent === base)[nth];
  /** Le texte tel qu'on le lit, sans les lectures. */
  const visibleText = (element: HTMLElement) => {
    const clone = element.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('rt').forEach((hidden) => hidden.remove());
    return clone.textContent;
  };
  /** Les kanji des fiches affichées au-dessus de la feuille, dans l'ordre. */
  const cards = () => [...root.querySelectorAll('.revealed-cards app-kanji-card .card-kanji')].map((c) => c.textContent);
  const fire = (element: HTMLElement, type: 'mouseenter' | 'mouseleave') => {
    element.dispatchEvent(new MouseEvent(type));
    fixture.detectChanges();
  };
  const hold = (element: HTMLElement) => {
    fire(element, 'mouseenter');
    vi.advanceTimersByTime(REVEAL_HOLD_MS);
    fixture.detectChanges();
  };
  const finish = () => {
    root.querySelector<HTMLButtonElement>('button.finish')!.click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    vi.useFakeTimers();
    fixture = TestBed.createComponent(TextView);
    fixture.componentRef.setInput('catalogue', new Map(CATALOGUE.map((k) => [k.character, k])));
    fixture.componentInstance.finish.subscribe((revealed) => (finished = revealed));
    finished = undefined;
    root = fixture.nativeElement;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('affichage', () => {
    it('affiche les lignes et leurs segments dans l’ordre', () => {
      render(TEXT_DAILY);
      expect(lines().map(visibleText)).toEqual(['毎日、水をのみます。', '今日は食べます。']);
    });

    it('met chaque mot à kanji dans un ruby dont la lecture est masquée', () => {
      render(TEXT_CAR);
      expect(words().map((w) => w.querySelector('rt')?.textContent)).toEqual(['きょう', 'くるま', 'やま', 'い']);
      expect(words().some((w) => w.classList.contains('revealed'))).toBe(false);
      expect(cards()).toEqual([]);
    });

    it('laisse les segments en kana sans révélation', () => {
      render(TEXT_CAR);
      const kana = root.querySelector<HTMLElement>('.kana')!;
      expect(kana.textContent).toBe('は');
      fire(kana, 'mouseenter');
      vi.advanceTimersByTime(2000);
      fixture.detectChanges();
      expect(root.querySelector('.holding, .revealed')).toBeNull();
      expect(cards()).toEqual([]);
    });

    it('ne met jamais la traduction dans la page', () => {
      render(TEXT_CAR);
      hold(word('車'));
      expect(root.textContent).not.toContain(TEXT_CAR.translation['fr']);
    });
  });

  describe('révélation', () => {
    it('affiche la lecture du mot, et sa fiche au-dessus de la feuille, au bout d’une seconde', () => {
      render(TEXT_CAR);
      hold(word('車'));
      expect(word('車').classList.contains('revealed')).toBe(true);
      expect(cards()).toEqual(['車']);
    });

    it('révèle un mot de plusieurs kanji d’un bloc, avec la fiche de chacun', () => {
      render(TEXT_CAR);
      hold(word('今日'));
      expect(word('今日').classList.contains('revealed')).toBe(true);
      expect(cards()).toEqual(['今', '日']);
    });

    it('garde la fiche et la lecture quand le pointeur part', () => {
      render(TEXT_CAR);
      hold(word('車'));
      fire(word('車'), 'mouseleave');
      expect(cards()).toEqual(['車']);
      expect(word('車').classList.contains('revealed')).toBe(true);
    });

    it('ne fait ni vibrer le mot ni doubler la fiche quand le pointeur revient sur un mot révélé', () => {
      render(TEXT_CAR);
      hold(word('車'));
      fire(word('車'), 'mouseleave');
      fire(word('車'), 'mouseenter');
      expect(cards()).toEqual(['車']);
      expect(word('車').classList.contains('holding')).toBe(false);
    });

    it('met les fiches du mot le plus récent en premier', () => {
      render(TEXT_CAR);
      hold(word('車'));
      hold(word('今日'));
      expect(cards()).toEqual(['今', '日', '車']);
    });

    it('ne met aucune fiche dans les mots', () => {
      render(TEXT_CAR);
      hold(word('車'));
      expect(root.querySelector('.word app-kanji-card')).toBeNull();
    });

    it('ne révèle que le mot survolé quand un kanji est dans deux mots', () => {
      render(TEXT_DAILY);
      hold(word('毎日'));
      expect(word('今日').classList.contains('revealed')).toBe(false);
    });

    it('repart de zéro quand le texte change', () => {
      render(TEXT_CAR);
      hold(word('車'));
      render(TEXT_DAILY);
      expect(root.querySelector('.revealed')).toBeNull();
      expect(cards()).toEqual([]);
      finish();
      expect([...finished!]).toEqual([]);
    });
  });

  describe('mise en page', () => {
    it('pose les lignes et « Terminer la lecture » sur la feuille', () => {
      render(TEXT_CAR);
      const sheet = root.querySelector('.sheet')!;
      expect(sheet.querySelector('.text')).not.toBeNull();
      expect(sheet.querySelector('button.finish')).not.toBeNull();
    });

    it('pose la rangée de fiches hors de la feuille', () => {
      render(TEXT_CAR);
      hold(word('車'));
      expect(root.querySelector('.revealed-cards')).not.toBeNull();
      expect(root.querySelector('.sheet .revealed-cards')).toBeNull();
    });
  });

  describe('Terminer la lecture', () => {
    it('transmet un ensemble vide quand rien n’a été révélé', () => {
      render(TEXT_CAR);
      finish();
      expect([...finished!]).toEqual([]);
    });

    it('transmet les kanji révélés', () => {
      render(TEXT_DAILY);
      hold(word('毎日'));
      hold(word('水'));
      finish();
      expect([...finished!].sort()).toEqual(['毎', '日', '水'].sort());
    });
  });
});
