import { otherPlaces } from './places';

describe('places', () => {
  it('donne les deux autres lieux, dans l’ordre des lieux', () => {
    expect(otherPlaces('reading')).toEqual(['kana', 'kanji-dex']);
    expect(otherPlaces('kana')).toEqual(['reading', 'kanji-dex']);
    expect(otherPlaces('kanji-dex')).toEqual(['reading', 'kana']);
  });
});
