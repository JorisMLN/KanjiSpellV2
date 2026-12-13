import { JlptLevel, Progress } from '../models';

// Le niveau de départ d'un nouveau compte, déduit du nombre de kanji qu'il dit
// connaître. Spec : `inscription`.

/** Les réponses proposées à « Combien, à peu près ? ». */
export const KANJI_COUNT_CHOICES: readonly number[] = [10, 30, 50, 100, 300];

// Repères cumulés courants : environ 100 kanji pour le N5, et 300 en comptant
// le N4. Seul endroit où ils sont écrits.
const N4_FROM = 100;
const N3_FROM = 300;

/** Le niveau de départ de qui dit connaître ce nombre de kanji (0 pour « Non »). */
export function startLevelFor(kanjiCount: number): JlptLevel {
  if (kanjiCount >= N3_FROM) {
    return 'N3';
  }
  return kanjiCount >= N4_FROM ? 'N4' : 'N5';
}

/**
 * La progression d'un nouveau compte : aucun kanji rencontré, une streak à 0.
 * Les kanji des niveaux inférieurs sont acquis d'emblée par `isPastLevel`,
 * sans rien enregistrer.
 */
export function startingProgress(level: JlptLevel): Progress {
  return { level, startLevel: level, kanji: {}, streak: { current: 0, lastReadingDay: null } };
}
