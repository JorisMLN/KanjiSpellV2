import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlaceSheet } from './place-sheet';
import { View } from './places';

@Component({
  imports: [PlaceSheet],
  template: `<app-place-sheet place="kana" (leave)="left.push($event)"><p class="content">Contenu du lieu</p></app-place-sheet>`,
})
class Host {
  left: View[] = [];
}

describe('PlaceSheet', () => {
  let fixture: ComponentFixture<PlaceSheet>;
  let host: HTMLElement;
  let left: View[];

  const buttons = () => [...host.querySelectorAll<HTMLButtonElement>('button')];
  const button = (name: string) => buttons().find((b) => b.textContent?.trim() === name)!;

  beforeEach(() => {
    fixture = TestBed.createComponent(PlaceSheet);
    fixture.componentRef.setInput('place', 'kana');
    left = [];
    fixture.componentInstance.leave.subscribe((view) => left.push(view));
    fixture.detectChanges();
    host = fixture.nativeElement;
  });

  it('affiche le nom de la section sur une feuille', () => {
    expect(host.querySelector('.sheet h1')?.textContent?.trim()).toBe('Kana');
  });

  it('place le contenu projeté entre le titre et les actions', () => {
    const projected = TestBed.createComponent(Host);
    projected.detectChanges();
    const sheet = projected.nativeElement.querySelector('.sheet') as HTMLElement;
    const order = [...sheet.children].map((child) => child.tagName === 'H1' ? 'titre' : child.classList.contains('actions') ? 'actions' : child.textContent?.trim());
    expect(order).toEqual(['titre', 'Contenu du lieu', 'actions']);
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
