import { JLPT_LEVELS, JlptLevel } from '../models';

// Les niveaux JLPT, du plus facile (N5) au plus difficile (N1). Chaque niveau
// est un palier. Spec : `apprentissage-par-palier`.

/** Rang d'un niveau : 0 pour N5, 4 pour N1. */
export function levelRank(level: JlptLevel): number {
  return JLPT_LEVELS.indexOf(level);
}

/** Négatif si `a` est plus facile que `b`, nul s'ils sont égaux, positif sinon. */
export function compareLevels(a: JlptLevel, b: JlptLevel): number {
  return levelRank(a) - levelRank(b);
}

/** Le palier suivant. N1 reste N1 : il n'y a pas de palier après. */
export function nextLevel(level: JlptLevel): JlptLevel {
  return JLPT_LEVELS[Math.min(levelRank(level) + 1, JLPT_LEVELS.length - 1)];
}
