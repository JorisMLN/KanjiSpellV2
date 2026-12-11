import { TestBed } from '@angular/core/testing';
import { KanjiCard } from './kanji-card';
import { CATALOGUE } from './testing/fixtures';

describe('KanjiCard', () => {
  const render = (character: string) => {
    const fixture = TestBed.createComponent(KanjiCard);
    fixture.componentRef.setInput('entry', CATALOGUE.find((k) => k.character === character));
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('affiche le caractère, les on’yomi, les kun’yomi et les sens', () => {
    const card = render('食');
    expect(card.querySelector('.card-kanji')?.textContent).toBe('食');
    expect(card.querySelector('.onyomi')?.textContent).toContain('ショク');
    expect(card.querySelector('.kunyomi')?.textContent).toContain('たべる');
    expect(card.querySelector('.meanings')?.textContent).toContain('manger, nourriture');
  });

  it('affiche les okurigana à part, sans le point', () => {
    const card = render('食');
    expect(card.querySelector('.kunyomi')?.textContent).not.toContain('.');
    expect([...card.querySelectorAll('.okurigana')].map((o) => o.textContent)).toEqual(['べる', 'う']);
  });

  it('n’affiche pas de ligne de kun’yomi pour un kanji qui n’en a pas', () => {
    const fixture = TestBed.createComponent(KanjiCard);
    fixture.componentRef.setInput('entry', { ...CATALOGUE[0], kunyomi: [] });
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.kunyomi')).toBeNull();
  });

  it('se resserre en variante compacte, pour les tuiles du récapitulatif', () => {
    const fixture = TestBed.createComponent(KanjiCard);
    fixture.componentRef.setInput('entry', CATALOGUE[0]);
    fixture.componentRef.setInput('compact', true);
    fixture.detectChanges();
    const card = fixture.nativeElement as HTMLElement;
    expect(card.classList.contains('compact')).toBe(true);
    expect(card.querySelector('.card-kanji')?.textContent).toBe(CATALOGUE[0].character);
  });

  it('garde sa forme habituelle par défaut', () => {
    expect(render('食').classList.contains('compact')).toBe(false);
  });
});
