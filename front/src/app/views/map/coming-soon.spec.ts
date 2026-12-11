import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComingSoon } from './coming-soon';
import { View } from './places';

describe('ComingSoon', () => {
  let fixture: ComponentFixture<ComingSoon>;
  let host: HTMLElement;
  let left: View[];

  const buttons = () => [...host.querySelectorAll<HTMLButtonElement>('button')];
  const button = (name: string) => buttons().find((b) => b.textContent?.trim() === name)!;

  beforeEach(() => {
    fixture = TestBed.createComponent(ComingSoon);
    fixture.componentRef.setInput('place', 'kana');
    left = [];
    fixture.componentInstance.leave.subscribe((view) => left.push(view));
    fixture.detectChanges();
    host = fixture.nativeElement;
  });

  it('affiche le nom de la section et « Bientôt » sur une feuille', () => {
    expect(host.querySelector('.sheet h1')?.textContent?.trim()).toBe('Kana');
    expect(host.querySelector('.sheet')?.textContent).toContain('Bientôt');
  });

  it('propose de revenir à la carte et d’aller vers les deux autres lieux', () => {
    expect(buttons().map((b) => b.textContent?.trim())).toEqual(['Revenir à la carte', 'Lecture', 'Kanji-dex']);
  });

  it('émet « overview » au bouton « Revenir à la carte »', () => {
    button('Revenir à la carte').click();
    expect(left).toEqual(['overview']);
  });

  it('émet le lieu choisi à son bouton', () => {
    button('Kanji-dex').click();
    button('Lecture').click();
    expect(left).toEqual(['kanji-dex', 'reading']);
  });

  it('émet « overview » au clic sur l’hôte, hors de la feuille', () => {
    host.click();
    expect(left).toEqual(['overview']);
  });

  it('n’émet rien au clic dans la feuille, hors des boutons', () => {
    host.querySelector<HTMLElement>('.sheet')!.click();
    host.querySelector<HTMLElement>('h1')!.click();
    expect(left).toEqual([]);
  });

  it('émet « overview » à la touche Échap', () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(left).toEqual(['overview']);
  });

  it('ignore les autres touches', () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(left).toEqual([]);
  });
});
