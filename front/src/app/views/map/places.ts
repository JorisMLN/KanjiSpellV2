import { Point } from './camera';

/** Les lieux de la carte : un par section du site. */
export type Place = 'reading' | 'profile' | 'kana' | 'kanji-dex' | 'about';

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
 * Les lieux. Points mesurés sur l'image, au centre de gravité des terres :
 * - le Kantō, au nord de la baie de Tokyo, avec l'étiquette sur Tokyo ;
 * - Hokkaido et Kyushu, avec l'étiquette en leur centre ;
 * - le Kansai et Shikoku, au centre des terres. Leurs étiquettes s'en écartent
 *   pour ne pas toucher « Lecture » ni « Kanji-dex » sur la carte entière :
 *   « Profil » au nord du Kansai, « À propos » au sud-est de Shikoku.
 */
export const PLACES: Readonly<Record<Place, PlaceInfo>> = {
  reading: { label: 'Lecture', focus: { x: 925, y: 520 }, zoom: 6, anchor: { x: 922, y: 528 } },
  profile: { label: 'Profil', focus: { x: 780, y: 568 }, zoom: 6, anchor: { x: 775, y: 520 } },
  kana: { label: 'Kana', focus: { x: 1076, y: 266 }, zoom: 6, anchor: { x: 1076, y: 266 } },
  'kanji-dex': { label: 'Kanji-dex', focus: { x: 577, y: 614 }, zoom: 6, anchor: { x: 577, y: 614 } },
  about: { label: 'À propos', focus: { x: 692, y: 600 }, zoom: 6, anchor: { x: 740, y: 650 } },
};

/** Tout le Japon : le centre des îles principales, sans Okinawa (cadre x 481 → 1230, y 184 → 716). */
export const OVERVIEW: Target = { focus: { x: 855, y: 450 }, zoom: 1 };

/** Les lieux qui ont des raccourcis, dans l'ordre où ils s'affichent. */
export const MAIN_PLACES: readonly Place[] = ['reading', 'kana', 'kanji-dex'];

/** Les lieux principaux, sauf celui-ci, dans l'ordre des lieux principaux. */
export function otherPlaces(place: Place): Place[] {
  return MAIN_PLACES.filter((other) => other !== place);
}
