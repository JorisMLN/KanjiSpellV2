import { InjectionToken } from '@angular/core';

// Le hasard et la date du jour, injectés pour que la page de lecture se teste
// de façon déterministe (design.md, décision 8).

/** Le hasard, au contrat de `Math.random`. */
export const RANDOM = new InjectionToken<() => number>('RANDOM', {
  providedIn: 'root',
  factory: () => Math.random,
});

/** Le jour en cours, AAAA-MM-JJ en heure locale. */
export const TODAY = new InjectionToken<() => string>('TODAY', {
  providedIn: 'root',
  factory: () => () => localDay(new Date()),
});

/** Le système demande de réduire les animations. Lu une fois ; faux sans `matchMedia`. */
export const REDUCED_MOTION = new InjectionToken<boolean>('REDUCED_MOTION', {
  providedIn: 'root',
  factory: () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
});

/** Une date, en AAAA-MM-JJ dans l'heure locale. */
export function localDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
