import { AVATARS, avatarById } from './avatars';

describe('avatars', () => {
  it('compte dix avatars, d’identifiants 1 à 10', () => {
    expect(AVATARS.map((avatar) => avatar.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('range les fichiers dans l’ordre d’EvenSpell', () => {
    expect(AVATARS.map((avatar) => avatar.src)).toEqual(
      ['bird1', 'bird2', 'cat1', 'cat2', 'dog1', 'dog2', 'fish1', 'fish2', 'insect1', 'insect2'].map(
        (name) => `avatars/avatar_${name}.jpg`,
      ),
    );
  });

  it('donne à chaque avatar un libellé différent', () => {
    expect(new Set(AVATARS.map((avatar) => avatar.label)).size).toBe(10);
  });

  it('retrouve un avatar par son identifiant', () => {
    expect(avatarById(3)?.label).toBe('Chat 1');
  });

  it('ne trouve rien pour un identifiant inconnu ou absent', () => {
    expect(avatarById(11)).toBeNull();
    expect(avatarById(0)).toBeNull();
    expect(avatarById(null)).toBeNull();
  });
});
