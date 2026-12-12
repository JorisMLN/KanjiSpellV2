import { hasStored, readJson, removeStored, writeJson } from './browser-storage';

describe('browser-storage', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('relit en JSON ce qui a été écrit', () => {
    writeJson('cle', { level: 'N5', kanji: { 日: { status: 'acquired' } } });
    expect(readJson('cle')).toEqual({ level: 'N5', kanji: { 日: { status: 'acquired' } } });
  });

  it('ne rend rien quand rien n’est gardé', () => {
    expect(readJson('absente')).toBeNull();
    expect(hasStored('absente')).toBe(false);
  });

  it('dit si une valeur est gardée', () => {
    writeJson('cle', 1);
    expect(hasStored('cle')).toBe(true);
  });

  it('ne rend rien, avec un avertissement, pour une valeur illisible', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    localStorage.setItem('cle', '{pas du json');
    expect(readJson('cle')).toBeNull();
    expect(warn).toHaveBeenCalled();
  });

  it('ne plante pas quand le stockage refuse la lecture', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('stockage refusé');
    });
    expect(readJson('cle')).toBeNull();
    expect(hasStored('cle')).toBe(false);
    expect(warn).toHaveBeenCalled();
  });

  it("ne plante pas quand le stockage refuse l'écriture", () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota dépassé');
    });
    expect(() => writeJson('cle', 1)).not.toThrow();
    expect(warn).toHaveBeenCalled();
  });

  it('efface une valeur gardée, sans toucher aux autres', () => {
    writeJson('cle', 1);
    writeJson('autre', 2);
    removeStored('cle');
    expect(hasStored('cle')).toBe(false);
    expect(readJson('autre')).toBe(2);
  });

  it("ne plante pas quand le stockage refuse l'effacement", () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('stockage refusé');
    });
    expect(() => removeStored('cle')).not.toThrow();
    expect(warn).toHaveBeenCalled();
  });
});
