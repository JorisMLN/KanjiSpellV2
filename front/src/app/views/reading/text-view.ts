import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { KanjiEntry, ReadingText, Segment } from '../../core/models';
import { KanjiCard } from './kanji-card';
import { EMPTY_READING, isSegmentRevealed, recentKanji, revealSegment } from './reading-session';
import { RevealHold } from './reveal-hold';

/**
 * La lecture d'un texte : les lignes, la révélation d'un mot en tenant une
 * seconde, et « Terminer la lecture ». La traduction n'est jamais reçue ici.
 * Spec : `lecture-texte`.
 */
@Component({
  selector: 'app-text-view',
  imports: [KanjiCard, RevealHold],
  templateUrl: './text-view.html',
  styleUrl: './text-view.scss',
})
export class TextView {
  readonly text = input.required<ReadingText>();
  /** Les fiches du catalogue, par caractère. */
  readonly catalogue = input.required<ReadonlyMap<string, KanjiEntry>>();
  /** « Terminer la lecture » : les kanji révélés pendant la lecture. */
  readonly finish = output<ReadonlySet<string>>();

  /** Ce que la lecture a révélé. Repart de zéro à chaque nouveau texte. */
  protected readonly reading = linkedSignal({ source: this.text, computation: () => EMPTY_READING });
  /** Les fiches des kanji révélés, au-dessus de la feuille : la plus récente d'abord. */
  protected readonly shownCards = computed(() =>
    recentKanji(this.reading(), this.text()).flatMap((character) => this.catalogue().get(character) ?? []),
  );

  protected isRevealed(line: number, segment: number): boolean {
    return isSegmentRevealed(this.reading(), { line, segment });
  }

  protected reveal(line: number, segment: number, content: Segment): void {
    this.reading.update((state) => revealSegment(state, { line, segment }, content));
  }

  protected finishReading(): void {
    this.finish.emit(this.reading().revealedKanji);
  }
}
