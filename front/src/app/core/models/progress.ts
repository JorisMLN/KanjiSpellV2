import { JlptLevel } from './common';

/**
 * Statut d'un kanji du palier en cours déjà rencontré :
 * - `acquired` : « acquis » ;
 * - `toReview` : « à revoir ».
 *
 * Un kanji du palier sans ligne n'a jamais été rencontré : il est nouveau.
 */
export const KANJI_STATUSES = ['acquired', 'toReview'] as const;

/**
 * Dernière note d'un kanji à revoir : `medium` (« moyen ») ou `unknown`
 * (« je ne le connais pas »). Elle pondère le tirage des textes.
 */
export const REVIEW_RATINGS = ['medium', 'unknown'] as const;

export type ReviewRating = (typeof REVIEW_RATINGS)[number];

/** Une ligne de la progression : un kanji acquis, ou à revoir avec sa dernière note. */
export type KanjiProgress =
  | { readonly status: 'acquired' }
  | { readonly status: 'toReview'; readonly lastRating: ReviewRating };

export interface Streak {
  /** Jours de lecture consécutifs. */
  readonly current: number;
  /** Dernier jour de lecture (AAAA-MM-JJ), ou `null` si la personne n'a jamais lu. */
  readonly lastReadingDay: string | null;
}

/**
 * Progression de la personne, créée par l'inscription et gardée dans le
 * navigateur (futur `GET /me/progress`). `mock/progress.json` en est un exemple
 * vérifié, que le front ne lit pas. Seul le palier en cours est stocké : les
 * kanji des niveaux inférieurs sont acquis définitivement et n'y figurent pas.
 * Spec : `progression-apprenant`.
 */
export interface Progress {
  readonly level: JlptLevel;
  readonly startLevel: JlptLevel;
  /** Kanji du palier en cours déjà rencontrés, par caractère. */
  readonly kanji: Readonly<Record<string, KanjiProgress>>;
  readonly streak: Streak;
}
