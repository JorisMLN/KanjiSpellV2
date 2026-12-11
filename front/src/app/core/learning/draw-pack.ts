import { KanjiEntry, Progress, ReadingText, ReviewRating } from '../models';
import { kanjiToReview, newKanjiOfLevel } from './kanji-state';

// Tirer le paquet de textes à lire (design.md, décision 5). Spec : `paquet-textes`.

/** Nombre de textes d'un paquet. */
export const PACK_SIZE = 3;

/**
 * Poids d'un kanji à revoir dans le tirage, selon sa dernière note : un kanji
 * « je ne le connais pas » revient plus vite qu'un kanji « moyen ». Les valeurs
 * se régleront à l'usage.
 */
export const REVIEW_WEIGHTS: Readonly<Record<ReviewRating, number>> = { unknown: 2, medium: 1 };

/**
 * Tire un paquet parmi les textes du palier de la personne, sans historique
 * des textes lus :
 * - un texte convient s'il contient un kanji à revoir (quand la personne en a)
 *   et un kanji nouveau (quand il en reste dans le palier) ;
 * - parmi eux, le tirage est pondéré par la somme des poids des kanji à revoir ;
 * - s'il en manque, le paquet est complété par d'autres textes du palier.
 *
 * @param random au contrat de `Math.random`.
 * @returns au plus `size` textes distincts ; aucun si le palier n'a pas de texte.
 */
export function drawPack(
  progress: Progress,
  texts: readonly ReadingText[],
  catalogue: ReadonlyMap<string, KanjiEntry>,
  random: () => number,
  size: number = PACK_SIZE,
): ReadingText[] {
  const levelTexts = texts.filter((text) => text.jlpt === progress.level);
  const reviewWeights = new Map(kanjiToReview(progress).map((k) => [k.character, REVIEW_WEIGHTS[k.lastRating]]));
  const newKanji = new Set(newKanjiOfLevel(progress, catalogue));

  const suits = (text: ReadingText) =>
    (reviewWeights.size === 0 || text.kanji.some((c) => reviewWeights.has(c))) &&
    (newKanji.size === 0 || text.kanji.some((c) => newKanji.has(c)));
  const weight = (text: ReadingText) =>
    reviewWeights.size === 0 ? 1 : text.kanji.reduce((sum, c) => sum + (reviewWeights.get(c) ?? 0), 0);

  const pack = weightedSample(levelTexts.filter(suits), weight, size, random);
  const others = levelTexts.filter((text) => !pack.includes(text));
  return [...pack, ...weightedSample(others, () => 1, size - pack.length, random)];
}

/** Tire `count` éléments distincts, chacun avec une chance proportionnelle à son poids. */
function weightedSample<T>(items: readonly T[], weight: (item: T) => number, count: number, random: () => number): T[] {
  const pool = items.map((item) => ({ item, weight: weight(item) }));
  const picked: T[] = [];
  while (picked.length < count && pool.length > 0) {
    const total = pool.reduce((sum, entry) => sum + entry.weight, 0);
    let remaining = random() * total;
    let index = pool.findIndex((entry) => (remaining -= entry.weight) < 0);
    if (index < 0) {
      index = pool.length - 1;
    }
    picked.push(pool[index].item);
    pool.splice(index, 1);
  }
  return picked;
}
