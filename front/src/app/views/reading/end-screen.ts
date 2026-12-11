import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { inDisplayLanguage } from '../../core/display';
import { compareLevels } from '../../core/learning/levels';
import { JlptLevel, KanjiEntry, KanjiRating, ReadingResult, ReadingText } from '../../core/models';
import { KanjiCard } from './kanji-card';
import { allRated, initialRatings, rate, readingResult } from './reading-session';

/** Les trois notes, dans l'ordre affiché. */
const RATING_OPTIONS: readonly { value: KanjiRating; label: string }[] = [
  { value: 'known', label: 'Je le connais' },
  { value: 'medium', label: 'Moyen' },
  { value: 'unknown', label: 'Je ne le connais pas' },
];

/**
 * L'écran de fin : chaque kanji du palier en cours avec sa fiche et sa note,
 * les kanji des paliers passés en plus petit et sans note, la traduction en
 * récapitulatif, et « Texte suivant », qui transmet le bilan.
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
  /** Le niveau de la personne : les kanji d'un niveau inférieur ne sont pas notés. */
  readonly level = input.required<JlptLevel>();
  /** « Texte suivant » : le bilan de la lecture. */
  readonly next = output<ReadingResult>();

  protected readonly options = RATING_OPTIONS;
  /** Les kanji des paliers passés : acquis définitivement, ils ne sont pas notés. */
  protected readonly pastKanji = computed(() => this.text().kanji.filter((c) => this.isPast(c)));
  /** Les kanji à noter : ceux du palier en cours. */
  protected readonly ratedKanji = computed(() => this.text().kanji.filter((c) => !this.isPast(c)));
  /** Les notes, reparties des notes de départ à chaque nouvelle lecture. */
  protected readonly ratings = linkedSignal({
    source: () => ({ rated: this.ratedKanji(), revealed: this.revealed() }),
    computation: ({ rated, revealed }) => initialRatings(rated, revealed),
  });
  protected readonly complete = computed(() => allRated(this.ratings()));
  protected readonly translation = computed(() => inDisplayLanguage(this.text().translation) ?? '');

  protected rate(character: string, rating: KanjiRating): void {
    this.ratings.update((ratings) => rate(ratings, character, rating));
  }

  private isPast(character: string): boolean {
    const entry = this.catalogue().get(character);
    return entry !== undefined && compareLevels(entry.jlpt, this.level()) < 0;
  }

  protected goNext(): void {
    const result = readingResult(this.text(), this.ratings(), this.revealed());
    if (result) {
      this.next.emit(result);
    }
  }
}
