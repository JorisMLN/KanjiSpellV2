import { DISPLAY_LANGUAGE, inDisplayLanguage, splitKunyomi } from './display';

describe('display', () => {
  describe('inDisplayLanguage', () => {
    it('affiche le français, langue provisoire', () => {
      expect(DISPLAY_LANGUAGE).toBe('fr');
      expect(inDisplayLanguage({ en: ['car'], fr: ['voiture'] })).toEqual(['voiture']);
    });

    it('affiche la première langue disponible quand le français manque', () => {
      expect(inDisplayLanguage({ en: 'A car.', de: 'Ein Auto.' })).toBe('A car.');
    });

    it('ne renvoie rien quand aucune langue n’est renseignée', () => {
      expect(inDisplayLanguage({})).toBeUndefined();
    });
  });

  describe('splitKunyomi', () => {
    it('sépare le radical des okurigana', () => {
      expect(splitKunyomi('た.べる')).toEqual({ stem: 'た', okurigana: 'べる' });
    });

    it('laisse un kun’yomi sans okurigana entier', () => {
      expect(splitKunyomi('くるま')).toEqual({ stem: 'くるま', okurigana: '' });
    });
  });
});
