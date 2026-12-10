import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { inDisplayLanguage } from '../../core/display';
import { KanjiEntry, KanjiRating, ReadingResult, ReadingText } from '../../core/models';
import { KanjiCard } from './kanji-card';
import { allRated, initialRatings, rate, readingResult } from './reading-session';

/** Les trois notes, dans l'ordre affiché. */
const RATING_OPTIONS: readonly { value: KanjiRating; label: string }[] = [
  { value: 'known', label: 'Je le connais' },
  { value: 'medium', label: 'Moyen' },
  { value: 'unknown', label: 'Je ne le connais pas' },
];

/**
 * L'écran de fin : chaque kanji du texte avec sa fiche et sa note, la
 * traduction en récapitulatif, et « Texte suivant », qui transmet le bilan.
 * Spec : `ecran-fin-lecture`.
 */
@Component({
  selector: 'app-end-screen',
  imports: [KanjiCard],
  templateUrl: './end-screen.html',
  styleUrl: './end-screen.scss',
})
export class EndScreen {
  readonly text = input.required<ReadingText>();
  /** Les fiches du catalogue, par caractère. */
  readonly catalogue = input.required<ReadonlyMap<string, KanjiEntry>>();
  /** Les kanji révélés pendant la lecture. */
  readonly revealed = input.required<ReadonlySet<string>>();
  /** « Texte suivant » : le bilan de la lecture. */
  readonly next = output<ReadingResult>();

  protected readonly options = RATING_OPTIONS;
  /** Les notes, reparties des notes de départ à chaque nouvelle lecture. */
  protected readonly ratings = linkedSignal({
    source: () => ({ text: this.text(), revealed: this.revealed() }),
    computation: ({ text, revealed }) => initialRatings(text, revealed),
  });
  protected readonly complete = computed(() => allRated(this.ratings()));
  protected readonly translation = computed(() => inDisplayLanguage(this.text().translation) ?? '');

  protected rate(character: string, rating: KanjiRating): void {
    this.ratings.update((ratings) => rate(ratings, character, rating));
  }

  protected goNext(): void {
    const result = readingResult(this.text(), this.ratings(), this.revealed());
    if (result) {
      this.next.emit(result);
    }
  }
}
