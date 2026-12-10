import { ByLanguage, JlptLevel } from './common';

/**
 * Un segment de texte, au niveau du mot.
 * - Avec des kanji : `reading` (lecture en contexte, en hiragana) et `kanji`.
 * - En kana seulement : ni `reading` ni `kanji`.
 */
export interface Segment {
  readonly text: string;
  readonly reading?: string;
  readonly kanji?: readonly string[];
}

/** Une ligne de texte : une suite de segments. */
export type Line = readonly Segment[];

/**
 * Un texte de la bibliothèque (`mock/texts.json`, futur `GET /texts`).
 * Spec : `bibliotheque-textes`.
 */
export interface ReadingText {
  readonly id: string;
  readonly jlpt: JlptLevel;
  readonly theme: string;
  /** Les kanji du texte : exactement ceux présents dans ses segments. */
  readonly kanji: readonly string[];
  /** De 1 à 3 lignes. */
  readonly lines: readonly Line[];
  /** Traduction, par code de langue. */
  readonly translation: ByLanguage<string>;
}
