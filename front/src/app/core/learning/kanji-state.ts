import { KanjiEntry, Progress, ReviewRating } from '../models';
import { compareLevels } from './levels';

// L'état d'un kanji se déduit, il ne se stocke pas (design.md, décision 3).
// Spec : `apprentissage-par-palier`.

/** État d'un kanji pour une personne. */
export type KanjiState = 'acquired' | 'toReview' | 'new';

/** Un kanji à revoir, avec sa dernière note. */
export interface KanjiToReview {
  readonly character: string;
  readonly lastRating: ReviewRating;
}

/**
 * L'état d'un kanji : acquis s'il est d'un palier passé ; selon sa ligne s'il
 * est du palier en cours, et nouveau sans ligne ; nouveau s'il est d'un
 * palier supérieur.
 */
export function kanjiState(progress: Progress, entry: Pick<KanjiEntry, 'character' | 'jlpt'>): KanjiState {
  const comparison = compareLevels(entry.jlpt, progress.level);
  if (comparison < 0) {
    return 'acquired';
  }
  if (comparison > 0) {
    return 'new';
  }
  return progress.kanji[entry.character]?.status ?? 'new';
}

/** Les kanji du palier en cours jamais rencontrés, dans l'ordre du catalogue. */
export function newKanjiOfLevel(progress: Progress, catalogue: ReadonlyMap<string, KanjiEntry>): string[] {
  return [...catalogue.values()]
    .filter((entry) => entry.jlpt === progress.level && !(entry.character in progress.kanji))
    .map((entry) => entry.character);
}

/** Les kanji à revoir, avec leur dernière note. Spec : `progression-apprenant`. */
export function kanjiToReview(progress: Progress): KanjiToReview[] {
  return Object.entries(progress.kanji).flatMap(([character, line]) =>
    line.status === 'toReview' ? [{ character, lastRating: line.lastRating }] : [],
  );
}
