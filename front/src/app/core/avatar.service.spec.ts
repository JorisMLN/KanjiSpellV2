import { TestBed } from '@angular/core/testing';
import { AccountService } from './account.service';
import { AVATAR_KEY, AvatarService } from './avatar.service';

describe('AvatarService', () => {
  let service: AvatarService;
  let account: AccountService;

  beforeEach(() => {
    localStorage.clear();
    account = TestBed.inject(AccountService);
    account.login('Kenji');
    service = TestBed.inject(AvatarService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('vaut null sans avatar gardé', () => {
    expect(service.avatarId()).toBeNull();
  });

  it('garde l’avatar choisi sous la clé du compte et met le signal à jour', () => {
    service.choose(3);
    expect(AVATAR_KEY).toBe('kanjispell.avatar');
    expect(JSON.parse(localStorage.getItem('kanjispell.avatar.kenji') ?? 'null')).toBe(3);
    expect(service.avatarId()).toBe(3);
  });

  it('donne à chaque compte son avatar', () => {
    service.choose(3);
    account.login('Aiko');
    expect(service.avatarId()).toBeNull();
    service.choose(7);
    account.login('Kenji');
    expect(service.avatarId()).toBe(3);
    account.login('aiko');
    expect(service.avatarId()).toBe(7);
  });

  it('vaut null sans compte connecté', () => {
    service.choose(3);
    account.logout();
    expect(service.avatarId()).toBeNull();
  });

  it('lit l’avatar gardé par une session précédente', () => {
    localStorage.setItem('kanjispell.avatar.kenji', '5');
    TestBed.resetTestingModule();
    localStorage.setItem('kanjispell.account', JSON.stringify('kenji'));
    expect(TestBed.inject(AvatarService).avatarId()).toBe(5);
  });

  it('vaut null quand la valeur gardée n’est pas un entier', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    for (const saved of ['"chat"', '2.5', 'null', '{"id":3}']) {
      localStorage.setItem('kanjispell.avatar.aiko', saved);
      account.login('Aiko');
      expect(service.avatarId()).toBeNull();
      account.login('Kenji');
    }
  });
});
