import { Component, computed, input, output } from '@angular/core';
import { KanjiEntry } from '../../core/models';
import { KanjiCard } from './kanji-card';

/**
 * La carte d'accueil : une salutation et la fiche du kanji du jour. Ce n'est
 * pas une flashcard : rien à répondre, un clic la fait partir (design.md,
 * décision 7). Spec : `kanji-du-jour`.
 */
@Component({
  selector: 'app-welcome-card',
  imports: [KanjiCard],
  templateUrl: './welcome-card.html',
  styleUrl: './welcome-card.scss',
  host: {
    role: 'button',
    tabindex: '0',
    '(click)': 'dismiss.emit()',
    '(keydown.enter)': 'dismiss.emit()',
    '(keydown.space)': 'onSpace($event)',
  },
})
export class WelcomeCard {
  /** Le kanji du jour. */
  readonly entry = input.required<KanjiEntry>();
  /** `true` si la personne est déjà venue : le navigateur garde sa progression. */
  readonly returning = input.required<boolean>();
  /** La carte part : la lecture commence. */
  readonly dismiss = output<void>();

  protected readonly greeting = computed(() => (this.returning() ? 'Re-bienvenue' : 'Bienvenue'));

  protected onSpace(event: Event): void {
    // Espace ferait défiler la page.
    event.preventDefault();
    this.dismiss.emit();
  }
}
