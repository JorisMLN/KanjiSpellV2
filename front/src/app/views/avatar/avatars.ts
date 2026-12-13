/** Un avatar au choix : son identifiant gardé, son image et son nom. */
export interface AvatarChoice {
  readonly id: number;
  readonly src: string;
  readonly label: string;
}

/** Les fichiers d'avatar, dans l'ordre d'EvenSpell, avec le nom de chacun. */
const FILES: readonly (readonly [file: string, label: string])[] = [
  ['bird1', 'Oiseau 1'],
  ['bird2', 'Oiseau 2'],
  ['cat1', 'Chat 1'],
  ['cat2', 'Chat 2'],
  ['dog1', 'Chien 1'],
  ['dog2', 'Chien 2'],
  ['fish1', 'Poisson 1'],
  ['fish2', 'Poisson 2'],
  ['insect1', 'Insecte 1'],
  ['insect2', 'Insecte 2'],
];

/**
 * Les dix avatars, dans l'ordre d'affichage. Cet ordre fixe l'identifiant (de 1 à
 * 10) que le navigateur garde : il ne change plus. Spec : `profil`.
 */
export const AVATARS: readonly AvatarChoice[] = FILES.map(([file, label], index) => ({
  id: index + 1,
  src: `avatars/avatar_${file}.jpg`,
  label,
}));

/** L'avatar d'un identifiant, ou `null` sans identifiant ou pour un identifiant inconnu. */
export function avatarById(id: number | null): AvatarChoice | null {
  return AVATARS.find((avatar) => avatar.id === id) ?? null;
}
