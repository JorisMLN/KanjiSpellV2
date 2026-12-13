import { PLACES, otherPlaces } from './places';

describe('places', () => {
  it('compte cinq lieux, dont « Profil » et « À propos »', () => {
    expect(Object.keys(PLACES)).toHaveLength(5);
    expect(PLACES.profile.label).toBe('Profil');
    expect(PLACES.about.label).toBe('À propos');
  });

  it('donne les autres lieux principaux, dans l’ordre des lieux', () => {
    expect(otherPlaces('reading')).toEqual(['kana', 'kanji-dex']);
    expect(otherPlaces('kana')).toEqual(['reading', 'kanji-dex']);
    expect(otherPlaces('kanji-dex')).toEqual(['reading', 'kana']);
  });

  it('propose les trois lieux principaux depuis le profil et l’à-propos', () => {
    expect(otherPlaces('profile')).toEqual(['reading', 'kana', 'kanji-dex']);
    expect(otherPlaces('about')).toEqual(['reading', 'kana', 'kanji-dex']);
  });
});
