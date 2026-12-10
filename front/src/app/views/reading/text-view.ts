import { Component, input, linkedSignal, output } from '@angular/core';
import { KanjiEntry, ReadingText, Segment } from '../../core/models';
import { KanjiCard } from './kanji-card';
import { EMPTY_READING, SegmentPosition, isSegmentRevealed, revealSegment } from './reading-session';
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
  /** Le mot à kanji sous le pointeur. */
  protected readonly hovered = linkedSignal<ReadingText, SegmentPosition | null>({
    source: this.text,
    computation: () => null,
  });

  protected isRevealed(line: number, segment: number): boolean {
    return isSegmentRevealed(this.reading(), { line, segment });
  }

  protected isHovered(line: number, segment: number): boolean {
    const hovered = this.hovered();
    return hovered?.line === line && hovered.segment === segment;
  }

  protected reveal(line: number, segment: number, content: Segment): void {
    this.reading.update((state) => revealSegment(state, { line, segment }, content));
  }

  /** Les fiches des kanji d'un mot, dans l'ordre du mot. */
  protected entries(content: Segment): KanjiEntry[] {
    return (content.kanji ?? []).flatMap((character) => this.catalogue().get(character) ?? []);
  }

  protected finishReading(): void {
    this.finish.emit(this.reading().revealedKanji);
  }
}
