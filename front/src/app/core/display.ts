import { ByLanguage } from './models';

/**
 * Langue des sens et des traductions affichés. Provisoire : la langue du
 * produit est un point ouvert de concept.md, et les mocks ne remplissent que
 * le français. C'est le seul endroit à changer.
 */
export const DISPLAY_LANGUAGE = 'fr';

/** La valeur dans la langue d'affichage, sinon dans la première langue disponible. */
export function inDisplayLanguage<T>(values: ByLanguage<T>): T | undefined {
  return values[DISPLAY_LANGUAGE] ?? Object.values(values)[0];
}

export interface KunyomiParts {
  readonly stem: string;
  /** Les okurigana, après le point (べる dans た.べる), ou une chaîne vide. */
  readonly okurigana: string;
}

/** Sépare un kun'yomi en radical et okurigana, sans le point. */
export function splitKunyomi(kunyomi: string): KunyomiParts {
  const [stem, okurigana = ''] = kunyomi.split('.');
  return { stem, okurigana };
}
