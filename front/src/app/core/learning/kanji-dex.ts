import { KanjiEntry, Progress, ReviewRating } from '../models';
import { isPastLevel } from './levels';

// La collection du kanji-dex se déduit de la progression et du catalogue, elle
// ne se stocke pas. Spec : `kanji-dex`.

/** Le statut d'un kanji rencontré : sa dernière note s'il est à revoir, sinon acquis. */
export type KanjiStanding = ReviewRating | 'acquired';

export interface KanjiDexEntry {
  readonly entry: KanjiEntry;
  readonly standing: KanjiStanding;
}

/** L'ordre des groupes dans la collection. */
const STANDING_ORDER: readonly KanjiStanding[] = ['unknown', 'medium', 'acquired'];

/**
 * Les kanji rencontrés : ceux de la progression et ceux des paliers passés.
 * Rangés par groupe (« je ne le connais pas », « moyen », acquis), puis dans
 * l'ordre du catalogue.
 */
export function kanjiDex(progress: Progress, catalogue: ReadonlyMap<string, KanjiEntry>): KanjiDexEntry[] {
  const standingOf = (entry: KanjiEntry): KanjiStanding | null => {
    if (isPastLevel(entry.jlpt, progress.level)) {
      return 'acquired';
    }
    const line = progress.kanji[entry.character];
    if (!line) {
      return null;
    }
    return line.status === 'acquired' ? 'acquired' : line.lastRating;
  };

  return [...catalogue.values()]
    .flatMap((entry) => {
      const standing = standingOf(entry);
      return standing ? [{ entry, standing }] : [];
    })
    .sort((a, b) => STANDING_ORDER.indexOf(a.standing) - STANDING_ORDER.indexOf(b.standing));
}
