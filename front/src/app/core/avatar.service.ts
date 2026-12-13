import { Injectable, inject, linkedSignal } from '@angular/core';
import { AccountService } from './account.service';
import { readJson, writeJson } from './browser-storage';

/** Préfixe de la clé de l'avatar : la clé réelle est propre à chaque compte. */
export const AVATAR_KEY = 'kanjispell.avatar';

/**
 * L'avatar du compte connecté, gardé dans le navigateur faute de backend.
 * Spec : `profil`.
 *
 * Phase 5 : il passera par l'API du compte.
 */
@Injectable({ providedIn: 'root' })
export class AvatarService {
  private readonly account = inject(AccountService);

  /** L'identifiant de l'avatar choisi, ou `null` sans compte, sans avatar gardé ou si la valeur gardée est invalide. */
  readonly avatarId = linkedSignal<number | null>(() => (this.account.id() === null ? null : this.readSaved()));

  /** Choisit l'avatar du compte connecté et le garde. */
  choose(id: number): void {
    writeJson(this.account.storageKey(AVATAR_KEY), id);
    this.avatarId.set(id);
  }

  private readSaved(): number | null {
    const saved = readJson(this.account.storageKey(AVATAR_KEY));
    return Number.isInteger(saved) ? (saved as number) : null;
  }
}
