import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { DATA_PATHS } from './data-source';
import { KanjiEntry } from './models';

/** Accès au catalogue des kanji. Spec : `catalogue-kanji`. */
@Injectable({ providedIn: 'root' })
export class KanjiCatalogService {
  private readonly http = inject(HttpClient);

  /**
   * Le catalogue complet. Une erreur de chargement est propagée : elle n'est
   * jamais remplacée par un catalogue vide.
   */
  getAll(): Promise<KanjiEntry[]> {
    return firstValueFrom(this.http.get<KanjiEntry[]>(DATA_PATHS.kanji));
  }
}
