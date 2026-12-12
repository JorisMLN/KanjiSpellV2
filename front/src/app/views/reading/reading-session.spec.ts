import {
  EMPTY_READING,
  allRated,
  initialRatings,
  isSegmentRevealed,
  rate,
  readingResult,
  recentKanji,
  revealSegment,
} from './reading-session';
import { AT, TEXT_CAR, TEXT_DAILY } from './testing/fixtures';

const segmentAt = (text: typeof TEXT_CAR, at: { line: number; segment: number }) =>
  text.lines[at.line][at.segment];

describe('reading-session', () => {
  describe('révélation', () => {
    it('part d’une lecture où rien n’est révélé', () => {
      expect(EMPTY_READING.revealedKanji.size).toBe(0);
      expect(isSegmentRevealed(EMPTY_READING, AT.car.kuruma)).toBe(false);
    });

    it('révéler un segment retient sa position et ses kanji', () => {
      const state = revealSegment(EMPTY_READING, AT.car.kuruma, segmentAt(TEXT_CAR, AT.car.kuruma));
      expect(isSegmentRevealed(state, AT.car.kuruma)).toBe(true);
      expect([...state.revealedKanji]).toEqual(['車']);
    });

    it('révéler un mot de plusieurs kanji les rend tous révélés', () => {
      const state = revealSegment(EMPTY_READING, AT.car.kyou, segmentAt(TEXT_CAR, AT.car.kyou));
      expect([...state.revealedKanji].sort()).toEqual(['今', '日'].sort());
    });

    it('révéler 毎日 rend 日 révélé sans révéler la lecture de 今日', () => {
      const state = revealSegment(EMPTY_READING, AT.daily.mainichi, segmentAt(TEXT_DAILY, AT.daily.mainichi));
      expect(state.revealedKanji.has('毎')).toBe(true);
      expect(state.revealedKanji.has('日')).toBe(true);
      expect(state.revealedKanji.has('今')).toBe(false);
      expect(isSegmentRevealed(state, AT.daily.mainichi)).toBe(true);
      expect(isSegmentRevealed(state, AT.daily.kyou)).toBe(false);
    });

    it('un segment en kana ne se révèle pas', () => {
      const state = revealSegment(EMPTY_READING, AT.car.wa, segmentAt(TEXT_CAR, AT.car.wa));
      expect(state).toBe(EMPTY_READING);
    });

    it('ne modifie pas l’état de départ', () => {
      revealSegment(EMPTY_READING, AT.car.kuruma, segmentAt(TEXT_CAR, AT.car.kuruma));
      expect(EMPTY_READING.revealedKanji.size).toBe(0);
      expect(isSegmentRevealed(EMPTY_READING, AT.car.kuruma)).toBe(false);
    });
  });

  describe('fiches des kanji révélés', () => {
    const revealAll = (text: typeof TEXT_CAR, ...positions: { line: number; segment: number }[]) =>
      positions.reduce((state, at) => revealSegment(state, at, segmentAt(text, at)), EMPTY_READING);

    it('ne donne aucun kanji quand aucun mot n’est révélé', () => {
      expect(recentKanji(EMPTY_READING, TEXT_CAR)).toEqual([]);
    });

    it('met les kanji du mot le plus récent en premier, dans l’ordre du mot', () => {
      const state = revealAll(TEXT_CAR, AT.car.kuruma, AT.car.kyou);
      expect(recentKanji(state, TEXT_CAR)).toEqual(['今', '日', '車']);
    });

    it('ne donne qu’une fois un kanji révélé dans deux mots', () => {
      const state = revealAll(TEXT_DAILY, AT.daily.mainichi, AT.daily.kyou);
      expect(recentKanji(state, TEXT_DAILY)).toEqual(['今', '日', '毎']);
    });
  });

  describe('notes', () => {
    it('note « je le connais » chaque kanji non révélé, et laisse sans note chaque kanji révélé', () => {
      const ratings = initialRatings(TEXT_CAR.kanji, new Set(['車']));
      expect(ratings).toEqual({ 今: 'known', 日: 'known', 車: null, 山: 'known', 行: 'known' });
    });

    it('ne note que les kanji reçus : ceux du palier en cours', () => {
      expect(initialRatings(['車', '山'], new Set(['車', '今']))).toEqual({ 車: null, 山: 'known' });
    });

    it('changer une note n’en garde qu’une', () => {
      let ratings = initialRatings(TEXT_CAR.kanji, new Set(['車']));
      ratings = rate(ratings, '車', 'medium');
      ratings = rate(ratings, '車', 'unknown');
      expect(ratings['車']).toBe('unknown');
    });

    it('permet de changer la note d’un kanji non révélé', () => {
      const ratings = rate(initialRatings(TEXT_CAR.kanji, new Set()), '山', 'medium');
      expect(ratings['山']).toBe('medium');
    });

    it('sait si tous les kanji sont notés', () => {
      const ratings = initialRatings(TEXT_CAR.kanji, new Set(['車']));
      expect(allRated(ratings)).toBe(false);
      expect(allRated(rate(ratings, '車', 'known'))).toBe(true);
    });
  });

  describe('bilan', () => {
    it('donne chaque kanji dans l’ordre du texte, avec sa note et sa révélation', () => {
      const revealed = new Set(['車']);
      const ratings = rate(initialRatings(TEXT_CAR.kanji, revealed), '車', 'medium');
      expect(readingResult(TEXT_CAR, ratings, revealed)).toEqual({
        textId: 'n5-0001',
        kanji: [
          { character: '今', rating: 'known', revealed: false },
          { character: '日', rating: 'known', revealed: false },
          { character: '車', rating: 'medium', revealed: true },
          { character: '山', rating: 'known', revealed: false },
          { character: '行', rating: 'known', revealed: false },
        ],
      });
    });

    it('ne garde que les kanji notés, dans l’ordre du texte', () => {
      const revealed = new Set(['車', '今']);
      const ratings = rate(initialRatings(['行', '今', '車'], revealed), '車', 'medium');
      expect(readingResult(TEXT_CAR, rate(ratings, '今', 'known'), revealed)).toEqual({
        textId: 'n5-0001',
        kanji: [
          { character: '今', rating: 'known', revealed: true },
          { character: '車', rating: 'medium', revealed: true },
          { character: '行', rating: 'known', revealed: false },
        ],
      });
    });

    it('n’existe pas tant qu’un kanji n’a pas de note', () => {
      const revealed = new Set(['車']);
      expect(readingResult(TEXT_CAR, initialRatings(TEXT_CAR.kanji, revealed), revealed)).toBeNull();
    });
  });
});
