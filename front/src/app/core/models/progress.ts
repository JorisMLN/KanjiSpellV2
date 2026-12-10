import { JlptLevel } from './common';

/**
 * Statut d'un kanji déjà présenté :
 * - `learning` : « en cours » ;
 * - `toReview` : « à revoir » (la table des kanji à revoir) ;
 * - `acquired` : « acquis ».
 */
export const KANJI_STATUSES = ['learning', 'toReview', 'acquired'] as const;

export type KanjiStatus = (typeof KANJI_STATUSES)[number];

/** Nombre de présentations sans révélation qui rend un kanji acquis. */
export const ACQUISITION_COUNT = 3;

export interface KanjiProgress {
  readonly status: KanjiStatus;
  /** Présentations sans révélation : 0 si à revoir, 0 à 2 si en cours, 3 si acquis. */
  readonly count: number;
}

export interface Streak {
  /** Jours de lecture consécutifs. */
  readonly current: number;
  /** Dernier jour de lecture (AAAA-MM-JJ), ou `null` si la personne n'a jamais lu. */
  readonly lastReadingDay: string | null;
}

/**
 * Progression de la personne (`mock/progress.json`, futur `GET /me/progress`).
 * Spec : `progression-apprenant`.
 */
export interface Progress {
  readonly level: JlptLevel;
  readonly startLevel: JlptLevel;
  /** Kanji déjà présentés, par caractère. Un kanji jamais présenté est absent. */
  readonly kanji: Readonly<Record<string, KanjiProgress>>;
  readonly streak: Streak;
}
