import { JlptLevel, KanjiEntry, KanjiProgress, Progress, ReadingText } from '../../models';

// Petits constructeurs pour les tests de la logique d'apprentissage : chaque
// test monte un catalogue réduit et dit exactement ce qu'il attend.

/** Une fiche de kanji minimale. */
export function kanji(character: string, jlpt: JlptLevel = 'N5'): KanjiEntry {
  return { character, onyomi: ['オン'], kunyomi: [], meanings: { fr: [character] }, jlpt };
}

/** Un catalogue rangé par caractère. */
export function catalogueOf(...entries: KanjiEntry[]): ReadonlyMap<string, KanjiEntry> {
  return new Map(entries.map((entry) => [entry.character, entry]));
}

/** Un catalogue de kanji d'un seul niveau, un par caractère de la chaîne. */
export function levelCatalogue(characters: string, jlpt: JlptLevel = 'N5'): KanjiEntry[] {
  return [...characters].map((c) => kanji(c, jlpt));
}

/** Un texte d'une ligne, un segment par kanji. */
export function text(id: string, characters: string, jlpt: JlptLevel = 'N5'): ReadingText {
  const chars = [...characters];
  return {
    id,
    jlpt,
    theme: 'test',
    kanji: chars,
    lines: [chars.map((c) => ({ text: c, reading: 'か', kanji: [c] }))],
    translation: { fr: id },
  };
}

/** Une progression, au N5 par défaut. */
export function progressOf(
  kanji: Record<string, KanjiProgress> = {},
  level: JlptLevel = 'N5',
  startLevel: JlptLevel = 'N5',
): Progress {
  return { level, startLevel, kanji, streak: { current: 0, lastReadingDay: null } };
}

export const ACQUIRED: KanjiProgress = { status: 'acquired' };
export const MEDIUM: KanjiProgress = { status: 'toReview', lastRating: 'medium' };
export const UNKNOWN: KanjiProgress = { status: 'toReview', lastRating: 'unknown' };
