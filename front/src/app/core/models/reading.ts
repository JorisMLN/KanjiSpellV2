/**
 * Note d'un kanji sur l'écran de fin :
 * - `known` : « je le connais » ;
 * - `medium` : « moyen » ;
 * - `unknown` : « je ne le connais pas ».
 */
export const KANJI_RATINGS = ['known', 'medium', 'unknown'] as const;

export type KanjiRating = (typeof KANJI_RATINGS)[number];

/** Ce que la lecture retient d'un kanji du texte. */
export interface KanjiReadingResult {
  readonly character: string;
  readonly rating: KanjiRating;
  /** Le kanji a été révélé pendant la lecture. */
  readonly revealed: boolean;
}

/**
 * Bilan d'une lecture, produit par l'écran de fin. Les kanji suivent l'ordre de
 * la liste `kanji` du texte. La phase 2 l'enregistrera pour faire avancer la
 * progression. Spec : `ecran-fin-lecture`.
 */
export interface ReadingResult {
  readonly textId: string;
  readonly kanji: readonly KanjiReadingResult[];
}
