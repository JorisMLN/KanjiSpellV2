import { DailyKanji, KanjiEntry, Progress } from '../models';
import { newKanjiOfLevel } from './kanji-state';

// Choisir le kanji du jour (design.md, décision 7). Spec : `kanji-du-jour`.

/**
 * Le kanji du jour :
 * - le kanji gardé, s'il a été tiré aujourd'hui au niveau actuel de la personne ;
 * - sinon, un kanji nouveau du palier, tiré au hasard.
 *
 * @param today le jour, AAAA-MM-JJ en heure locale.
 * @param random au contrat de `Math.random`.
 * @returns le kanji du jour à garder, ou `null` s'il ne reste aucun kanji nouveau.
 */
export function dailyKanji(
  progress: Progress,
  catalogue: ReadonlyMap<string, KanjiEntry>,
  today: string,
  saved: DailyKanji | null,
  random: () => number,
): DailyKanji | null {
  if (saved && saved.day === today && saved.level === progress.level && catalogue.has(saved.character)) {
    return saved;
  }
  const candidates = newKanjiOfLevel(progress, catalogue);
  if (candidates.length === 0) {
    return null;
  }
  const index = Math.min(Math.floor(random() * candidates.length), candidates.length - 1);
  return { day: today, level: progress.level, character: candidates[index] };
}
