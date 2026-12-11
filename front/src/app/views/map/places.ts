import { Point } from './camera';

/** Les lieux de la carte : un par section du site. */
export type Place = 'reading' | 'kana' | 'kanji-dex';

/** Ce que la carte montre : un lieu, ou tout le Japon. */
export type View = Place | 'overview';

/** Ce que vise la caméra dans une vue, en pixels de l'image de la carte. */
interface Target {
  readonly focus: Point;
  readonly zoom: number;
}

interface PlaceInfo extends Target {
  /** Le nom de la section, écrit sur l'étiquette. */
  readonly label: string;
  /** Où l'étiquette est posée sur la carte. */
  readonly anchor: Point;
}

/**
 * Les lieux, dans l'ordre où leurs raccourcis s'affichent. Points mesurés sur
 * l'image, au centre de gravité des terres :
 * - le Kantō, au nord de la baie de Tokyo, avec l'étiquette sur Tokyo ;
 * - Hokkaido et Kyushu, avec l'étiquette en leur centre.
 */
export const PLACES: Readonly<Record<Place, PlaceInfo>> = {
  reading: { label: 'Lecture', focus: { x: 925, y: 520 }, zoom: 6, anchor: { x: 922, y: 528 } },
  kana: { label: 'Kana', focus: { x: 1076, y: 266 }, zoom: 6, anchor: { x: 1076, y: 266 } },
  'kanji-dex': { label: 'Kanji-dex', focus: { x: 577, y: 614 }, zoom: 6, anchor: { x: 577, y: 614 } },
};

/** Tout le Japon : le centre des îles principales, sans Okinawa (cadre x 481 → 1230, y 184 → 716). */
export const OVERVIEW: Target = { focus: { x: 855, y: 450 }, zoom: 1 };

const ORDER = Object.keys(PLACES) as Place[];

/** Les deux autres lieux, dans l'ordre des lieux. */
export function otherPlaces(place: Place): Place[] {
  return ORDER.filter((other) => other !== place);
}
