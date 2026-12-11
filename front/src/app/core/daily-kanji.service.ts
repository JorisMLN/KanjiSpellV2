import { Injectable } from '@angular/core';
import { readJson, writeJson } from './browser-storage';
import { DailyKanji, JLPT_LEVELS } from './models';

/** Clé du kanji du jour dans le stockage local du navigateur. */
export const DAILY_KANJI_KEY = 'kanjispell.daily';

/**
 * Le kanji du jour gardé dans le navigateur, pour qu'il reste le même toute la
 * journée (design.md, décision 7). Spec : `kanji-du-jour`.
 */
@Injectable({ providedIn: 'root' })
export class DailyKanjiService {
  /** Le kanji du jour gardé, ou `null` si rien n'est gardé ou si la valeur n'a pas la bonne forme. */
  get(): DailyKanji | null {
    const saved = readJson(DAILY_KANJI_KEY);
    if (saved === null) {
      return null;
    }
    if (!isDailyKanji(saved)) {
      console.warn('Le kanji du jour gardé dans le navigateur est invalide : il est ignoré.', saved);
      return null;
    }
    return saved;
  }

  save(daily: DailyKanji): void {
    writeJson(DAILY_KANJI_KEY, daily);
  }
}

function isDailyKanji(value: unknown): value is DailyKanji {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const { day, level, character } = value as Record<string, unknown>;
  return (
    typeof day === 'string' &&
    typeof character === 'string' &&
    (JLPT_LEVELS as readonly unknown[]).includes(level)
  );
}
