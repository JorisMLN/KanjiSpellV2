import { JLPT_LEVELS, JlptLevel } from '../models';

// Les niveaux JLPT, du plus facile (N5) au plus difficile (N1). Chaque niveau
// est un palier. Seul endroit où se comparent les niveaux.
// Spec : `apprentissage-par-palier`.

/** La valeur est-elle un niveau JLPT : N5, N4, N3, N2 ou N1 ? */
export function isJlptLevel(value: unknown): value is JlptLevel {
  return (JLPT_LEVELS as readonly unknown[]).includes(value);
}

/** Rang d'un niveau : 0 pour N5, 4 pour N1. */
export function levelRank(level: JlptLevel): number {
  return JLPT_LEVELS.indexOf(level);
}

/** Négatif si `a` est plus facile que `b`, nul s'ils sont égaux, positif sinon. */
export function compareLevels(a: JlptLevel, b: JlptLevel): number {
  return levelRank(a) - levelRank(b);
}

/**
 * Un kanji de ce niveau est-il d'un palier passé pour une personne de ce
 * niveau ? Il est alors acquis définitivement, et rien n'est enregistré pour lui.
 */
export function isPastLevel(kanjiLevel: JlptLevel, personLevel: JlptLevel): boolean {
  return compareLevels(kanjiLevel, personLevel) < 0;
}

/** Le palier suivant. N1 reste N1 : il n'y a pas de palier après. */
export function nextLevel(level: JlptLevel): JlptLevel {
  return JLPT_LEVELS[Math.min(levelRank(level) + 1, JLPT_LEVELS.length - 1)];
}
