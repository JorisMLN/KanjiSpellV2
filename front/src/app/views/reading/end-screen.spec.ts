import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JlptLevel, KanjiRating, ReadingResult, ReadingText } from '../../core/models';
import { Departure, EndScreen } from './end-screen';
import { CATALOGUE, TEXT_CAR, TEXT_DAILY, TEXT_MEET } from './testing/fixtures';

describe('EndScreen', () => {
  let fixture: ComponentFixture<EndScreen>;
  let root: HTMLElement;
  let result: ReadingResult | undefined;
  let left: Departure | undefined;

  const render = (text: ReadingText, revealed: string[], level: JlptLevel = 'N5') => {
    fixture.componentRef.setInput('level', level);
    fixture.componentRef.setInput('text', text);
    fixture.componentRef.setInput('revealed', new Set(revealed));
    fixture.detectChanges();
  };
  const rows = () => [...root.querySelectorAll<HTMLElement>('.kanji-row')];
  const row = (character: string) => rows().find((r) => r.querySelector('.card-kanji')?.textContent === character)!;
  const radio = (character: string, rating: KanjiRating) =>
    row(character).querySelector<HTMLInputElement>(`input[type="radio"][value="${rating}"]`)!;
  const checked = (character: string) =>
    [...row(character).querySelectorAll<HTMLInputElement>('input[type="radio"]')].filter((r) => r.checked).map((r) => r.value);
  const choose = (character: string, rating: KanjiRating) => {
    radio(character, rating).click();
    fixture.detectChanges();
  };
  const next = () => root.querySelector<HTMLButtonElement>('button.next')!;
  const backToMap = () => root.querySelector<HTMLButtonElement>('button.to-map')!;
  const shortcut = (label: string) =>
    [...root.querySelectorAll<HTMLButtonElement>('button.shortcut')].find((b) => b.textContent?.trim() === label)!;

  beforeEach(() => {
    fixture = TestBed.createComponent(EndScreen);
    fixture.componentRef.setInput('catalogue', new Map(CATALOGUE.map((k) => [k.character, k])));
    fixture.componentInstance.next.subscribe((r) => (result = r));
    fixture.componentInstance.leave.subscribe((departure) => (left = departure));
    result = undefined;
    left = undefined;
    root = fixture.nativeElement;
  });

  it('présente chaque kanji du texte une seule fois, avec sa fiche', () => {
    render(TEXT_DAILY, []);
    expect(rows().map((r) => r.querySelector('.card-kanji')?.textContent)).toEqual(['毎', '日', '水', '今', '食']);
    expect(row('日').querySelector('.meanings')?.textContent).toContain('jour');
  });

  it('propose trois notes, « je le connais », « moyen », « je ne le connais pas »', () => {
    render(TEXT_CAR, []);
    const labels = [...row('山').querySelectorAll('label')].map((l) => l.textContent?.trim());
    expect(labels).toEqual(['Je le connais', 'Moyen', 'Je ne le connais pas']);
  });

  it('note d’avance « je le connais » un kanji non révélé, et permet de changer la note', () => {
    render(TEXT_CAR, ['車']);
    expect(checked('山')).toEqual(['known']);
    choose('山', 'medium');
    expect(checked('山')).toEqual(['medium']);
  });

  it('signale un kanji révélé et le laisse sans note', () => {
    render(TEXT_CAR, ['車']);
    expect(row('車').querySelector('.revealed-badge')?.textContent).toContain('Révélé');
    expect(row('山').querySelector('.revealed-badge')).toBeNull();
    expect(checked('車')).toEqual([]);
  });

  it('permet de noter « je le connais » un kanji révélé par erreur', () => {
    render(TEXT_CAR, ['車']);
    choose('車', 'known');
    expect(checked('車')).toEqual(['known']);
    expect(row('車').querySelector('.revealed-badge')).not.toBeNull();
  });

  it('ne garde qu’une note par kanji', () => {
    render(TEXT_CAR, ['車']);
    choose('車', 'medium');
    choose('車', 'unknown');
    expect(checked('車')).toEqual(['unknown']);
  });

  it('affiche la traduction', () => {
    render(TEXT_CAR, []);
    expect(root.querySelector('.translation')?.textContent).toContain(TEXT_CAR.translation['fr']);
  });

  it('garde « Texte suivant » indisponible tant qu’un kanji n’a pas de note', () => {
    render(TEXT_CAR, ['車']);
    expect(next().disabled).toBe(true);
    choose('車', 'medium');
    expect(next().disabled).toBe(false);
  });

  it('transmet le bilan de la lecture au clic sur « Texte suivant »', () => {
    render(TEXT_CAR, ['車']);
    choose('車', 'medium');
    next().click();
    expect(result).toEqual({
      textId: 'n5-0001',
      kanji: [
        { character: '今', rating: 'known', revealed: false },
        { character: '日', rating: 'known', revealed: false },
        { character: '車', rating: 'medium', revealed: true },
        { character: '山', rating: 'known', revealed: false },
        { character: '行', rating: 'known', revealed: false },
      ],
    });
  });

  describe('kanji des paliers passés', () => {
    const pastRows = () => [...root.querySelectorAll<HTMLElement>('.past-row')];
    const pastRow = (character: string) =>
      pastRows().find((r) => r.querySelector('.card-kanji')?.textContent === character)!;

    it('présente en plus petit les kanji N5 d’un texte lu par une personne N4, avec leur fiche et « acquis N5 »', () => {
      render(TEXT_MEET, [], 'N4');
      expect(root.querySelector('.past-list')).not.toBeNull();
      expect(pastRows().map((r) => r.querySelector('.card-kanji')?.textContent)).toEqual(['今', '日']);
      expect(pastRow('日').querySelector('.meanings')?.textContent).toContain('jour');
      expect(pastRow('日').querySelector('.acquired-badge')?.textContent?.trim()).toBe('acquis N5');
    });

    it('ne leur propose aucune note : seuls les kanji du palier en cours sont notés', () => {
      render(TEXT_MEET, ['日'], 'N4');
      expect(pastRow('日').querySelector('input[type="radio"]')).toBeNull();
      expect(rows().map((r) => r.querySelector('.card-kanji')?.textContent)).toEqual(['会']);
    });

    it('n’attend que les kanji du palier en cours pour « Texte suivant »', () => {
      render(TEXT_MEET, ['日', '会'], 'N4');
      expect(next().disabled).toBe(true);
      choose('会', 'unknown');
      expect(next().disabled).toBe(false);
    });

    it('les laisse hors du bilan', () => {
      render(TEXT_MEET, ['日'], 'N4');
      next().click();
      expect(result).toEqual({ textId: 'n4-0001', kanji: [{ character: '会', rating: 'known', revealed: false }] });
    });

    it('n’affiche pas la liste quand le texte n’a aucun kanji d’un palier passé', () => {
      render(TEXT_CAR, []);
      expect(root.querySelector('.past-list')).toBeNull();
    });
  });

  describe('récapitulatif en tuiles et actions', () => {
    it('présente chaque kanji noté dans une tuile, avec sa fiche compacte', () => {
      render(TEXT_CAR, []);
      expect(rows().every((r) => r.querySelector('app-kanji-card.compact') !== null)).toBe(true);
    });

    it('place les actions sous le récapitulatif, après la traduction', () => {
      render(TEXT_CAR, []);
      const translation = root.querySelector('.translation')!;
      const actions = root.querySelector('.actions')!;
      expect(translation.compareDocumentPosition(actions) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(actions.contains(next())).toBe(true);
      expect(actions.contains(backToMap())).toBe(true);
    });

    it('garde « Revenir à la carte » indisponible tant qu’un kanji n’a pas de note', () => {
      render(TEXT_CAR, ['車']);
      expect(backToMap().disabled).toBe(true);
      choose('車', 'medium');
      expect(backToMap().disabled).toBe(false);
    });
    it('transmet le bilan et la destination « overview » au clic sur « Revenir à la carte »', () => {
      render(TEXT_CAR, ['車']);
      choose('車', 'unknown');
      backToMap().click();
      expect(left?.to).toBe('overview');
      expect(left?.result.kanji.find((k) => k.character === '車')).toEqual({ character: '車', rating: 'unknown', revealed: true });
      expect(result).toBeUndefined();
    });

    it('range les actions dans l’ordre : « Revenir à la carte », « Kana », « Kanji-dex », « Texte suivant »', () => {
      render(TEXT_CAR, []);
      const labels = [...root.querySelectorAll('.actions button')].map((b) => b.textContent?.trim());
      expect(labels).toEqual(['Revenir à la carte', 'Kana', 'Kanji-dex', 'Texte suivant']);
    });

    it('garde les raccourcis indisponibles tant qu’un kanji n’a pas de note', () => {
      render(TEXT_CAR, ['車']);
      expect(shortcut('Kana').disabled).toBe(true);
      expect(shortcut('Kanji-dex').disabled).toBe(true);
      choose('車', 'medium');
      expect(shortcut('Kana').disabled).toBe(false);
      expect(shortcut('Kanji-dex').disabled).toBe(false);
    });

    it('transmet le bilan et le lieu au clic sur un raccourci', () => {
      render(TEXT_CAR, ['車']);
      choose('車', 'medium');
      shortcut('Kana').click();
      expect(left?.to).toBe('kana');
      expect(left?.result.kanji.find((k) => k.character === '車')).toEqual({ character: '車', rating: 'medium', revealed: true });
      shortcut('Kanji-dex').click();
      expect(left?.to).toBe('kanji-dex');
      expect(result).toBeUndefined();
    });
  });

  describe('journée validée', () => {
    const announcement = () => root.querySelector('.day-validated');

    it('annonce la journée validée sous le titre quand une streak est donnée', () => {
      fixture.componentRef.setInput('validatedStreak', 5);
      render(TEXT_CAR, []);
      expect(announcement()?.textContent?.trim()).toBe("Journée validée · 5 jours d'affilée");
      expect(root.querySelector('.title')!.nextElementSibling).toBe(announcement());
    });

    it('n’annonce rien sans streak à valider', () => {
      fixture.componentRef.setInput('validatedStreak', null);
      render(TEXT_CAR, []);
      expect(announcement()).toBeNull();
    });
  });
});
