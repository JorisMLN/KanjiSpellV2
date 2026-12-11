import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WelcomeCard } from './welcome-card';
import { CATALOGUE } from './testing/fixtures';

describe('WelcomeCard', () => {
  let fixture: ComponentFixture<WelcomeCard>;
  let host: HTMLElement;
  let dismissed: number;

  const render = (returning: boolean, character = '水') => {
    fixture.componentRef.setInput('returning', returning);
    fixture.componentRef.setInput('entry', CATALOGUE.find((k) => k.character === character));
    fixture.detectChanges();
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(WelcomeCard);
    host = fixture.nativeElement;
    dismissed = 0;
    fixture.componentInstance.dismiss.subscribe(() => dismissed++);
  });

  it('dit « Bienvenue » à la première visite', () => {
    render(false);
    expect(host.querySelector('.greeting')?.textContent?.trim()).toBe('Bienvenue');
  });

  it('dit « Re-bienvenue » aux visites suivantes', () => {
    render(true);
    expect(host.querySelector('.greeting')?.textContent?.trim()).toBe('Re-bienvenue');
  });

  it('présente la fiche du kanji du jour', () => {
    render(false, '水');
    expect(host.querySelector('app-kanji-card .card-kanji')?.textContent).toBe('水');
    expect(host.querySelector('.meanings')?.textContent).toContain('eau');
  });

  it('part au clic, sans rien demander', () => {
    render(false);
    host.click();
    expect(dismissed).toBe(1);
    expect(host.querySelector('input, select, textarea')).toBeNull();
  });

  it('part avec Entrée ou Espace, pour le clavier', () => {
    render(false);
    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    host.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    expect(dismissed).toBe(2);
  });

  it('se présente comme un bouton atteignable au clavier', () => {
    render(false);
    expect(host.getAttribute('role')).toBe('button');
    expect(host.getAttribute('tabindex')).toBe('0');
  });
});
