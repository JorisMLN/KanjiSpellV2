import { ByLanguage, JlptLevel } from './common';

/**
 * Fiche d'un kanji du catalogue (`mock/kanji.json`, futur `GET /kanji`).
 * Spec : `catalogue-kanji`.
 */
export interface KanjiEntry {
  /** Le caractère, qui sert d'identifiant. */
  readonly character: string;
  /** On'yomi, en katakana. */
  readonly onyomi: readonly string[];
  /** Kun'yomi, en hiragana ; les okurigana sont séparés par un point (た.べる). */
  readonly kunyomi: readonly string[];
  /** Sens, par code de langue. */
  readonly meanings: ByLanguage<readonly string[]>;
  readonly jlpt: JlptLevel;
}
