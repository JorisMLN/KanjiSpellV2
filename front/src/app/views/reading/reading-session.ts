import { KanjiRating, ReadingResult, ReadingText, Segment } from '../../core/models';

// La logique d'une lecture, en fonctions pures et sans Angular : la phase 2 la
// reprendra pour enregistrer le bilan (design.md, décision 3).
// Specs : `lecture-texte` et `ecran-fin-lecture`.

/** Position d'un segment dans un texte. */
export interface SegmentPosition {
  readonly line: number;
  readonly segment: number;
}

/** Ce que la lecture en cours a révélé. */
export interface ReadingState {
  /** Segments révélés, en clés `ligne:segment` : seuls ceux-là montrent leur lecture. */
  readonly revealedSegments: ReadonlySet<string>;
  /** Kanji révélés, quel que soit le mot où ils l'ont été. */
  readonly revealedKanji: ReadonlySet<string>;
}

/** Notes de l'écran de fin, par kanji. `null` : pas encore de note. */
export type Ratings = Readonly<Record<string, KanjiRating | null>>;

export const EMPTY_READING: ReadingState = {
  revealedSegments: new Set(),
  revealedKanji: new Set(),
};

const key = (position: SegmentPosition) => `${position.line}:${position.segment}`;

export function isSegmentRevealed(state: ReadingState, position: SegmentPosition): boolean {
  return state.revealedSegments.has(key(position));
}

/**
 * Révèle un segment : sa lecture s'affiche, et tous ses kanji comptent comme
 * révélés. Un segment en kana ne change rien.
 */
export function revealSegment(state: ReadingState, position: SegmentPosition, segment: Segment): ReadingState {
  if (!segment.kanji?.length) {
    return state;
  }
  return {
    revealedSegments: new Set(state.revealedSegments).add(key(position)),
    revealedKanji: new Set([...state.revealedKanji, ...segment.kanji]),
  };
}

/**
 * Les kanji des fiches affichées : ceux du mot révélé le plus récent d'abord,
 * dans l'ordre du mot, puis ceux des mots plus anciens. Un kanji n'a qu'une
 * fiche, à sa première place.
 */
export function recentKanji(state: ReadingState, text: ReadingText): string[] {
  const kanji = [...state.revealedSegments].reverse().flatMap((segmentKey) => {
    const [line, segment] = segmentKey.split(':').map(Number);
    return text.lines[line][segment].kanji ?? [];
  });
  return [...new Set(kanji)];
}

/**
 * Notes de départ de l'écran de fin, pour les kanji à noter (ceux du palier en
 * cours) : « je le connais » pour un kanji non révélé, aucune note pour un
 * kanji révélé.
 */
export function initialRatings(ratedKanji: readonly string[], revealedKanji: ReadonlySet<string>): Ratings {
  return Object.fromEntries(ratedKanji.map((character) => [character, revealedKanji.has(character) ? null : 'known']));
}

/** Donne une note à un kanji, à la place de la précédente. */
export function rate(ratings: Ratings, character: string, rating: KanjiRating): Ratings {
  return { ...ratings, [character]: rating };
}

export function allRated(ratings: Ratings): boolean {
  return Object.values(ratings).every((rating) => rating !== null);
}

/**
 * Le bilan de la lecture : les kanji notés, dans l'ordre des kanji du texte, ou
 * `null` tant qu'un kanji n'a pas de note. Les kanji sans note à donner (ceux
 * des paliers passés) n'y figurent pas.
 */
export function readingResult(
  text: ReadingText,
  ratings: Ratings,
  revealedKanji: ReadonlySet<string>,
): ReadingResult | null {
  if (!allRated(ratings)) {
    return null;
  }
  return {
    textId: text.id,
    kanji: text.kanji
      .filter((character) => character in ratings)
      .map((character) => ({
        character,
        rating: ratings[character] as KanjiRating,
        revealed: revealedKanji.has(character),
      })),
  };
}
