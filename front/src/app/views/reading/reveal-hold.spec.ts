import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { REVEAL_HOLD_MS, RevealHold } from './reveal-hold';

@Component({
  imports: [RevealHold],
  template: `<span [appRevealHold]="revealed()" (reveal)="reveals = reveals + 1">車</span>`,
})
class Host {
  readonly revealed = signal(false);
  reveals = 0;
}

describe('RevealHold', () => {
  let fixture: ComponentFixture<Host>;
  let word: HTMLElement;

  const enter = () => {
    word.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
  };
  const leave = () => {
    word.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
  };
  const wait = (ms: number) => {
    vi.advanceTimersByTime(ms);
    fixture.detectChanges();
  };
  const holding = () => word.classList.contains('holding');

  beforeEach(() => {
    vi.useFakeTimers();
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    word = fixture.nativeElement.querySelector('span');
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('dure une seconde', () => {
    expect(REVEAL_HOLD_MS).toBe(1000);
  });

  it('passe le mot en « survol en cours » quand le pointeur entre', () => {
    enter();
    expect(holding()).toBe(true);
  });

  it('ne révèle rien si le pointeur part après 0,5 seconde', () => {
    enter();
    wait(500);
    leave();
    expect(holding()).toBe(false);
    wait(2000);
    expect(fixture.componentInstance.reveals).toBe(0);
  });

  it('révèle une seule fois au bout d’une seconde de survol, puis arrête le survol', () => {
    enter();
    wait(999);
    expect(fixture.componentInstance.reveals).toBe(0);
    wait(1);
    expect(fixture.componentInstance.reveals).toBe(1);
    expect(holding()).toBe(false);
    wait(5000);
    expect(fixture.componentInstance.reveals).toBe(1);
  });

  it('ne révèle rien quand le survol est interrompu puis repris (0,6 s + 0,6 s)', () => {
    enter();
    wait(600);
    leave();
    enter();
    wait(600);
    expect(fixture.componentInstance.reveals).toBe(0);
    expect(holding()).toBe(true);
  });

  it('ne relance pas de minuteur sur un mot déjà révélé', () => {
    fixture.componentInstance.revealed.set(true);
    fixture.detectChanges();
    enter();
    expect(holding()).toBe(false);
    wait(2000);
    expect(fixture.componentInstance.reveals).toBe(0);
  });

  it('annule le minuteur quand le mot disparaît', () => {
    enter();
    fixture.destroy();
    vi.advanceTimersByTime(2000);
    expect(fixture.componentInstance.reveals).toBe(0);
  });
});
