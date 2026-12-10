import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { DATA_PATHS } from './data-source';
import { ReadingText } from './models';

/** Accès à la bibliothèque de textes. Spec : `bibliotheque-textes`. */
@Injectable({ providedIn: 'root' })
export class TextLibraryService {
  private readonly http = inject(HttpClient);

  /**
   * Les textes de la bibliothèque. Une erreur de chargement est propagée :
   * elle n'est jamais remplacée par une liste vide.
   */
  getAll(): Promise<ReadingText[]> {
    return firstValueFrom(this.http.get<ReadingText[]>(DATA_PATHS.texts));
  }
}
