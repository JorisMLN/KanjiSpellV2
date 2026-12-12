import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountService } from '../../core/account.service';
import { LoginPage } from './login-page';

describe('LoginPage', () => {
  let fixture: ComponentFixture<LoginPage>;
  let root: HTMLElement;
  let account: AccountService;

  const input = () => root.querySelector<HTMLInputElement>('input')!;
  const enter = () => root.querySelector<HTMLButtonElement>('button')!;
  const type = (value: string) => {
    input().value = value;
    input().dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };

  beforeEach(() => {
    localStorage.clear();
    fixture = TestBed.createComponent(LoginPage);
    root = fixture.nativeElement;
    account = TestBed.inject(AccountService);
    fixture.detectChanges();
  });

  it('relie le libellé « Ton pseudo » à son champ', () => {
    const label = root.querySelector('label')!;
    expect(label.textContent?.trim()).toBe('Ton pseudo');
    expect(label.control).toBe(input());
  });

  it('rend « Entrer » indisponible avec un champ vide', () => {
    expect(enter().textContent?.trim()).toBe('Entrer');
    expect(enter().disabled).toBe(true);
  });

  it('rend « Entrer » indisponible avec un champ fait d’espaces', () => {
    type('   ');
    expect(enter().disabled).toBe(true);
  });

  it('rend « Entrer » disponible avec « Kenji »', () => {
    type('Kenji');
    expect(enter().disabled).toBe(false);
  });

  it('connecte le compte kenji au clic sur « Entrer »', () => {
    type('Kenji');
    enter().click();
    expect(account.id()).toBe('kenji');
  });

  it('connecte aussi le compte à la soumission du formulaire, comme la touche Entrée', () => {
    type('Kenji');
    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    expect(account.id()).toBe('kenji');
  });

  it('ne connecte personne à la soumission d’un champ vide', () => {
    type('  ');
    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    expect(account.id()).toBeNull();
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

  it('porte dans le bloc le logo, puis le champ et le bouton', () => {
    const block = root.querySelector('.block')!;
    const logo = block.querySelector<HTMLImageElement>('img')!;
    expect(logo.alt).toBe('KanjiSpell');
    expect(logo.getAttribute('src')).toBe('brand/logo-full.png');
    expect(block.contains(input())).toBe(true);
    expect(block.contains(enter())).toBe(true);
    expect(logo.compareDocumentPosition(input()) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
