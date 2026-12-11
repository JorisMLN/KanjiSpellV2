// Hasard reproductible pour les tests : même graine, même suite de nombres.

/** Générateur à graine (mulberry32), au même contrat que `Math.random`. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Une suite de valeurs fixées, reprise depuis le début une fois épuisée. */
export function sequence(...values: number[]): () => number {
  let index = 0;
  return () => values[index++ % values.length];
}
