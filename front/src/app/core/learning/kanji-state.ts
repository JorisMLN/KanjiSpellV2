import { KanjiEntry, Progress, ReviewRating } from '../models';

// L'état d'un kanji se déduit de la progression, il ne se stocke pas : les
// kanji nouveaux du palier et les kanji à revoir. Les kanji d'un palier passé
// relèvent de `isPastLevel` (levels.ts). Spec : `apprentissage-par-palier`.

/** Un kanji à revoir, avec sa dernière note. */
export interface KanjiToReview {
  readonly character: string;
  readonly lastRating: ReviewRating;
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
