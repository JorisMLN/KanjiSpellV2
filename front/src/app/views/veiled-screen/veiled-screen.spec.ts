import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VeiledScreen } from './veiled-screen';

@Component({
  imports: [VeiledScreen],
  template: `<app-veiled-screen><p class="projected">Bonjour</p></app-veiled-screen>`,
})
class Host {}

describe('VeiledScreen', () => {
  let fixture: ComponentFixture<Host>;
  let root: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    root = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('montre tout le Japon en vue d’ensemble, sans zoom ni étiquette', () => {
    expect(root.querySelector('app-japan-map')!.classList.contains('zoomed')).toBe(false);
    expect(root.querySelector<HTMLElement>('app-japan-map img')!.style.transform).toBe('translate(-128px) scale(0.75)');
    expect(root.querySelectorAll('app-japan-map .label')).toHaveLength(0);
  });

  it('pose un voile sur la carte, hors de la carte elle-même', () => {
    const veil = root.querySelector('.veil');
    expect(veil).not.toBeNull();
    expect(root.querySelector('app-japan-map')!.contains(veil)).toBe(false);
  });

  it('projette son contenu dans le bloc', () => {
    expect(root.querySelector('.block .projected')?.textContent).toBe('Bonjour');
  });
});
