import { Injectable, inject } from '@angular/core';
import { AccountService } from './account.service';
import { readJson, writeJson } from './browser-storage';
import { isJlptLevel } from './learning/levels';
import { DailyKanji } from './models';

/** Préfixe de la clé du kanji du jour : la clé réelle est propre à chaque compte. */
export const DAILY_KANJI_KEY = 'kanjispell.daily';

/**
 * Le kanji du jour gardé dans le navigateur, pour qu'il reste le même toute la
 * journée (design.md, décision 7). Spec : `kanji-du-jour`.
 */
@Injectable({ providedIn: 'root' })
export class DailyKanjiService {
  private readonly account = inject(AccountService);

  /** Le kanji du jour gardé, ou `null` si rien n'est gardé ou si la valeur n'a pas la bonne forme. */
  get(): DailyKanji | null {
    const saved = readJson(this.key());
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
    writeJson(this.key(), daily);
  }

  private key(): string {
    return this.account.storageKey(DAILY_KANJI_KEY);
  }
}

function isDailyKanji(value: unknown): value is DailyKanji {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const { day, level, character } = value as Record<string, unknown>;
  return typeof day === 'string' && typeof character === 'string' && isJlptLevel(level);
}
