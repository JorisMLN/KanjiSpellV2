/**
 * Source des données du front : seul endroit où sont définis l'URL de base et
 * les chemins.
 *
 * Phase mockée : des fichiers JSON servis en statique depuis `public/mock/`.
 * Phase 5 (backend) : on remplace l'URL de base et les chemins par ceux de
 * l'API. Les services et les types ne changent pas.
 */
export const DATA_BASE_URL = 'mock';

export const DATA_PATHS = {
  /** Catalogue des kanji — futur `GET /kanji`. */
  kanji: `${DATA_BASE_URL}/kanji.json`,
  /** Bibliothèque de textes — futur `GET /texts`. */
  texts: `${DATA_BASE_URL}/texts.json`,
  /** Progression de la personne — futur `GET /me/progress`. */
  progress: `${DATA_BASE_URL}/progress.json`,
} as const;
