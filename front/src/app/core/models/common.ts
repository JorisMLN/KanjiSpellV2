/** Niveaux JLPT, du plus facile au plus difficile. */
export const JLPT_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;

export type JlptLevel = (typeof JLPT_LEVELS)[number];

/**
 * Valeurs rangées par code de langue (`fr`, `en`…). Ajouter une langue ne
 * change pas le format. La langue du produit n'est pas encore tranchée.
 */
export type ByLanguage<T> = Readonly<Record<string, T>>;
