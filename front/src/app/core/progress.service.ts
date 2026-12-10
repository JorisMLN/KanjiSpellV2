import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { DATA_PATHS } from './data-source';
import { Progress } from './models';

/**
 * La table des kanji à revoir : exactement les kanji au statut `toReview`.
 * Elle est déduite des statuts, sans liste séparée (design.md, décision 7).
 */
export function kanjiToReview(progress: Progress): string[] {
  return Object.entries(progress.kanji)
    .filter(([, kanji]) => kanji.status === 'toReview')
    .map(([character]) => character);
}

/**
 * Accès à la progression de la personne, en lecture seule pendant la phase
 * mockée. Spec : `progression-apprenant`.
 */
@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly http = inject(HttpClient);

  /**
   * La progression. Une erreur de chargement est propagée : elle n'est jamais
   * remplacée par une progression vide.
   */
  get(): Promise<Progress> {
    return firstValueFrom(this.http.get<Progress>(DATA_PATHS.progress));
  }
}
