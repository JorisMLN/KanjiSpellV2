import { KanjiEntry, KanjiProgress, Progress, ReadingResult } from '../models';
import { nextLevel } from './levels';

// Enregistrer le bilan d'une lecture dans la progression (design.md,
// décision 4). Spec : `apprentissage-par-palier`.

/**
 * La progression après une lecture, sans modifier celle reçue :
 * - seuls les kanji du palier en cours sont enregistrés. Un palier passé est
 *   verrouillé, et un palier supérieur n'apparaît pas dans les textes proposés ;
 * - « je le connais » rend le kanji acquis tout de suite. « Moyen » et « je ne
 *   le connais pas » le rendent à revoir, avec cette note comme dernière note ;
 * - quand tous les kanji du palier sont acquis, le niveau passe au suivant et
 *   les lignes du palier quitté sont retirées. N1 reste N1, avec ses lignes.
 */
export function recordReading(
  progress: Progress,
  result: ReadingResult,
  catalogue: ReadonlyMap<string, KanjiEntry>,
): Progress {
  const kanji: Record<string, KanjiProgress> = { ...progress.kanji };
  for (const { character, rating } of result.kanji) {
    if (catalogue.get(character)?.jlpt !== progress.level) {
      continue;
    }
    kanji[character] = rating === 'known' ? { status: 'acquired' } : { status: 'toReview', lastRating: rating };
  }

  const next = nextLevel(progress.level);
  if (next !== progress.level && levelComplete(progress, kanji, catalogue)) {
    return { ...progress, level: next, kanji: {} };
  }
  return { ...progress, kanji };
}

/** Tous les kanji du catalogue du niveau de la personne sont-ils acquis ? */
function levelComplete(
  progress: Progress,
  kanji: Readonly<Record<string, KanjiProgress>>,
  catalogue: ReadonlyMap<string, KanjiEntry>,
): boolean {
  return [...catalogue.values()]
    .filter((entry) => entry.jlpt === progress.level)
    .every((entry) => kanji[entry.character]?.status === 'acquired');
}
