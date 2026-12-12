import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KanaTables } from './kana-tables';

describe('KanaTables', () => {
  let fixture: ComponentFixture<KanaTables>;
  let host: HTMLElement;

  const tabs = () => [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const tab = (name: string) => tabs().find((t) => t.textContent?.trim() === name)!;
  const sections = () => [...host.querySelectorAll<HTMLElement>('.section')];
  /** Le kana de la première case de chaque partie. */
  const firstKana = () => sections().map((s) => s.querySelector('.kana')?.textContent?.trim());
  const kanaOf = (glyph: string) =>
    [...host.querySelectorAll<HTMLElement>('.cell')].find((cell) => cell.querySelector('.kana')?.textContent?.trim() === glyph);

  beforeEach(() => {
    fixture = TestBed.createComponent(KanaTables);
    fixture.detectChanges();
    host = fixture.nativeElement;
  });

  it('propose les onglets « Hiragana » et « Katakana », le premier actif', () => {
    expect(tabs().map((t) => t.textContent?.trim())).toEqual(['Hiragana', 'Katakana']);
    expect(host.querySelector('[role="tablist"]')).not.toBeNull();
    expect(tab('Hiragana').getAttribute('aria-selected')).toBe('true');
    expect(tab('Katakana').getAttribute('aria-selected')).toBe('false');
  });

  it('montre les hiragana à l’ouverture', () => {
    expect(firstKana()).toEqual(['あ', 'が', 'きゃ']);
  });

  it('montre les mêmes cases en katakana après un clic sur « Katakana »', () => {
    tab('Katakana').click();
    fixture.detectChanges();
    expect(tab('Katakana').getAttribute('aria-selected')).toBe('true');
    expect(tab('Hiragana').getAttribute('aria-selected')).toBe('false');
    expect(firstKana()).toEqual(['ア', 'ガ', 'キャ']);
  });

  it('revient aux hiragana après un clic sur « Hiragana »', () => {
    tab('Katakana').click();
    fixture.detectChanges();
    tab('Hiragana').click();
    fixture.detectChanges();
    expect(firstKana()).toEqual(['あ', 'が', 'きゃ']);
  });

  it('affiche les titres des trois parties', () => {
    expect(sections().map((s) => s.querySelector('h2')?.textContent?.trim())).toEqual([
      'Base',
      'Dakuten et handakuten',
      'Combinaisons',
    ]);
  });

  it('affiche le romaji sous chaque kana, dans les deux écritures', () => {
    expect(kanaOf('し')?.querySelector('.romaji')?.textContent?.trim()).toBe('shi');
    tab('Katakana').click();
    fixture.detectChanges();
    expect(kanaOf('シ')?.querySelector('.romaji')?.textContent?.trim()).toBe('shi');
  });

  it('marque le kana en japonais', () => {
    expect(kanaOf('あ')?.querySelector('.kana')?.getAttribute('lang')).toBe('ja');
  });

  it('garde les cases vides pour aligner les colonnes', () => {
    const base = sections()[0];
    expect(base.querySelectorAll('.cell').length).toBe(55);
    expect(base.querySelectorAll('.cell.empty').length).toBe(9);
  });
});
