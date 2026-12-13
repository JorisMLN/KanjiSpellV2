import { Injectable, inject } from '@angular/core';
import { AccountService } from './account.service';
import { hasStored, readJson, writeJson } from './browser-storage';
import { validateProgressFormat } from './data-validation';
import { Progress } from './models';

/** Préfixe de la clé de la progression : la clé réelle est propre à chaque compte. */
export const PROGRESS_KEY = 'kanjispell.progress';

/**
 * La progression du compte connecté, gardée dans le navigateur faute de backend
 * (design.md, décision 6). C'est l'inscription qui la crée, jamais la source de
 * données. Spec : `progression-apprenant`.
 *
 * Phase 5 : `get()` lira `GET /me/progress` et `save()` écrira `PUT /me/progress`.
 */
@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly account = inject(AccountService);

  /**
   * La progression du navigateur, si elle respecte le format. Sinon, rejette :
   * une progression illisible n'est jamais remplacée en silence, ce qui ferait
   * perdre des données.
   */
  get(): Promise<Progress> {
    const saved = readJson(this.key());
    if (saved === null) {
      return Promise.reject(new Error('Aucune progression gardée dans le navigateur.'));
    }
    const issues = validateProgressFormat(saved as Progress);
    if (issues.length > 0) {
      console.warn('La progression gardée dans le navigateur ne respecte pas le format.', issues);
      return Promise.reject(new Error('La progression gardée dans le navigateur est illisible.'));
    }
    return Promise.resolve(saved as Progress);
  }

  /** Garde la progression mise à jour dans le navigateur. */
  save(progress: Progress): void {
    writeJson(this.key(), progress);
  }

  /** Le navigateur garde-t-il déjà une progression pour ce compte ? Sinon, c'est la première visite. */
  hasSavedProgress(): boolean {
    return hasStored(this.key());
  }

  private key(): string {
    return this.account.storageKey(PROGRESS_KEY);
  }
}
