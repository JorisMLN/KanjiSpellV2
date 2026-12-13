import { Component, computed, input } from '@angular/core';
import { avatarById } from './avatars';

/**
 * Un avatar rond : l'image de l'avatar, ou un cercle vide sans avatar. C'est
 * le seul endroit où un avatar se dessine ; sa taille vient de son hôte.
 * Spec : `profil`.
 */
@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class Avatar {
  /** L'identifiant de l'avatar ; `null`, ou un identifiant inconnu, donne un cercle vide. */
  readonly avatarId = input.required<number | null>();

  protected readonly avatar = computed(() => avatarById(this.avatarId()));
}
