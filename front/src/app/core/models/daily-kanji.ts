import { JlptLevel } from './common';

/**
 * Le kanji du jour gardé dans le navigateur : le même toute la journée, tant
 * que la personne reste au même niveau. Spec : `kanji-du-jour`.
 */
export interface DailyKanji {
  /** Le jour du tirage (AAAA-MM-JJ, heure locale). */
  readonly day: string;
  /** Le niveau de la personne au moment du tirage. */
  readonly level: JlptLevel;
  readonly character: string;
}
