import { DestroyRef, Directive, inject, input, output, signal } from '@angular/core';

/** Temps à tenir sur un mot pour le révéler. Spec : `lecture-texte`. */
export const REVEAL_HOLD_MS = 1000;

/**
 * Révèle un mot quand le pointeur de la souris reste dessus pendant
 * `REVEAL_HOLD_MS`, sans interruption. Pendant l'attente, l'élément porte la
 * classe `holding`, qui fait vibrer le mot.
 *
 * C'est le seul endroit qui connaît le geste : l'appui long sur écran tactile
 * s'ajoutera ici (design.md, décision 4).
 */
@Directive({
  selector: '[appRevealHold]',
  host: {
    '(mouseenter)': 'start()',
    '(mouseleave)': 'stop()',
    '[class.holding]': 'holding()',
  },
})
export class RevealHold {
  /** Le mot est déjà révélé : plus d'attente ni de vibration. */
  readonly alreadyRevealed = input(false, { alias: 'appRevealHold' });
  /** Émis une fois, au bout de la seconde. */
  readonly reveal = output<void>();
  /** Le pointeur est sur le mot, et la seconde n'est pas écoulée. */
  readonly holding = signal(false);

  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  start(): void {
    if (this.alreadyRevealed() || this.timer !== undefined) {
      return;
    }
    this.holding.set(true);
    this.timer = setTimeout(() => {
      this.timer = undefined;
      this.holding.set(false);
      this.reveal.emit();
    }, REVEAL_HOLD_MS);
  }

  stop(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    this.holding.set(false);
  }
}
