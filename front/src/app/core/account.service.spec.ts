import { TestBed } from '@angular/core/testing';
import { ACCOUNT_KEY, AccountService } from './account.service';

describe('AccountService', () => {
  const create = () => {
    TestBed.resetTestingModule();
    return TestBed.inject(AccountService);
  };

  beforeEach(() => localStorage.clear());

  afterEach(() => vi.restoreAllMocks());

  it('n’a pas de compte quand rien n’est gardé', () => {
    expect(create().id()).toBeNull();
  });

  it('garde le pseudo sans espaces ni majuscules, et met le compte à jour', () => {
    const service = create();
    service.login('  Kenji ');
    expect(service.id()).toBe('kenji');
    expect(ACCOUNT_KEY).toBe('kanjispell.account');
    expect(JSON.parse(localStorage.getItem('kanjispell.account') ?? 'null')).toBe('kenji');
  });

  it('relit le compte gardé à la création du service', () => {
    create().login('Kenji');
    expect(create().id()).toBe('kenji');
  });

  it.each([42, '', null, { id: 'kenji' }])('ignore, avec un avertissement, la valeur gardée %j', (value) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    localStorage.setItem('kanjispell.account', JSON.stringify(value));
    expect(create().id()).toBeNull();
    // `null` JSON se lit comme « rien de gardé » : seul le reste avertit.
    if (value !== null) {
      expect(warn).toHaveBeenCalled();
    }
  });

  it('retire le compte à la déconnexion, mais laisse sa progression', () => {
    const service = create();
    service.login('Kenji');
    localStorage.setItem('kanjispell.progress.kenji', '{}');
    service.logout();
    expect(service.id()).toBeNull();
    expect(localStorage.getItem('kanjispell.account')).toBeNull();
    expect(localStorage.getItem('kanjispell.progress.kenji')).toBe('{}');
  });

  describe('storageKey', () => {
    it('donne la clé du compte connecté', () => {
      const service = create();
      service.login('Kenji');
      expect(service.storageKey('kanjispell.progress')).toBe('kanjispell.progress.kenji');
    });

    it('lève une erreur sans compte connecté', () => {
      expect(() => create().storageKey('kanjispell.progress')).toThrow();
    });
  });
});
