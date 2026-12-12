// Le stockage local du navigateur, en JSON (design.md, décision 6). Une erreur
// du navigateur (stockage refusé, quota dépassé) devient « rien de gardé », avec
// un avertissement, au lieu d'une exception : la lecture doit pouvoir continuer.

/** Lit une valeur gardée ; `null` si rien n'est gardé, ou si la valeur est illisible. */
export function readJson(key: string): unknown {
  let raw: string | null;
  try {
    raw = localStorage.getItem(key);
  } catch (error) {
    console.warn(`Le stockage du navigateur n'a pas pu être lu (${key}).`, error);
    return null;
  }
  if (raw === null) {
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`Valeur illisible dans le stockage du navigateur (${key}) : elle est ignorée.`, error);
    return null;
  }
}

/** Garde une valeur, en JSON. */
export function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Le stockage du navigateur n'a pas pu être écrit (${key}).`, error);
  }
}

/** Efface une valeur gardée. */
export function removeStored(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn(`Le stockage du navigateur n'a pas pu être effacé (${key}).`, error);
  }
}

/** Une valeur est-elle gardée sous cette clé ? */
export function hasStored(key: string): boolean {
  try {
    return localStorage.getItem(key) !== null;
  } catch (error) {
    console.warn(`Le stockage du navigateur n'a pas pu être lu (${key}).`, error);
    return false;
  }
}
