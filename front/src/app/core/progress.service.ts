import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { AccountService } from './account.service';
import { hasStored, readJson, writeJson } from './browser-storage';
import { validateProgressFormat } from './data-validation';
import { DATA_PATHS } from './data-source';
import { Progress } from './models';

/** Préfixe de la clé de la progression : la clé réelle est propre à chaque compte. */
export const PROGRESS_KEY = 'kanjispell.progress';

/**
 * La progression du compte connecté, gardée dans le navigateur faute de backend
 * (design.md, décision 6). À la première visite, elle part de la source de
 * données. Spec : `progression-apprenant`.
 *
 * Phase 5 : `get()` lira `GET /me/progress` et `save()` écrira `PUT /me/progress`.
 */
@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly http = inject(HttpClient);
  private readonly account = inject(AccountService);

  /**
   * La progression du navigateur si elle respecte le format, sinon celle de la
   * source de données. Une erreur de chargement de la source est propagée :
   * elle n'est jamais remplacée par une progression vide.
   */
  get(): Promise<Progress> {
    const saved = readJson(this.key());
    if (saved !== null) {
      const issues = validateProgressFormat(saved as Progress);
      if (issues.length === 0) {
        return Promise.resolve(saved as Progress);
      }
      console.warn('La progression gardée dans le navigateur ne respecte pas le format : elle est ignorée.', issues);
    }
    return firstValueFrom(this.http.get<Progress>(DATA_PATHS.progress));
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
