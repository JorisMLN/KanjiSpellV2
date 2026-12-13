import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { LearningLoopService } from '../../core/learning-loop.service';
import { daysInARow } from '../../core/learning/streak';
import { REDUCED_MOTION } from '../../core/tokens';
import { AboutPage } from '../about/about-page';
import { KanaTables } from '../kana/kana-tables';
import { KanjiDex } from '../kanji-dex/kanji-dex';
import { ProfilePage } from '../profile/profile-page';
import { ReadingPage } from '../reading/reading-page';
import { CAMERA_MOVE_MS, JapanMap } from './japan-map';
import { PlaceSheet } from './place-sheet';
import { View } from './places';

/**
 * La page racine : la carte du Japon comme navigation. Elle tient le lieu où
 * l'on est et l'affiche sur la carte, avec le contenu du lieu. La lecture
 * commence directement à l'arrivée. Spec : `navigation-carte`.
 */
@Component({
  selector: 'app-map-page',
  imports: [AboutPage, JapanMap, KanaTables, KanjiDex, PlaceSheet, ProfilePage, ReadingPage],
  templateUrl: './map-page.html',
  styleUrl: './map-page.scss',
  // Une boucle d'apprentissage par session : détruite avec la page, à la déconnexion.
  providers: [LearningLoopService],
})
export class MapPage {
  private readonly loop = inject(LearningLoopService);
  private readonly reducedMotion = inject(REDUCED_MOTION);

  /** Le compteur de streak : le libellé à afficher, ou `null` quand la streak vaut 0. */
  protected readonly streakLabel = computed(() => {
    const streak = this.loop.streak();
    return streak > 0 ? daysInARow(streak) : null;
  });

  /** La personne vient de s'inscrire : la lecture commence par « Bienvenue ». */
  readonly firstVisit = input(false);

  /** Le minuteur du trajet en cours. */
  private trip: ReturnType<typeof setTimeout> | undefined;
  /** Où l'on est : un lieu, ou `overview` sur la carte de navigation. */
  protected readonly place = signal<View>('reading');
  /** Vrai pendant le trajet d'un lieu à un autre : la caméra dézoome, sans feuille ni étiquette. */
  private readonly travelling = signal(false);
  /** Ce que montre la carte : la lecture ne zoome que quand un texte est à lire. */
  protected readonly mapView = computed<View>(() => {
    const place = this.place();
    return place === 'reading' && !this.loop.reading() ? 'overview' : place;
  });
  /** Les étiquettes des sections, sur la carte de navigation. */
  protected readonly labels = computed(() => this.place() === 'overview' && !this.travelling());

  constructor() {
    // Un trajet en attente est annulé avec la page.
    inject(DestroyRef).onDestroy(() => clearTimeout(this.trip));
  }

  /**
   * Va à une vue. D'un lieu à un autre, la caméra passe par la carte entière :
   * le nouveau lieu s'affiche quand elle repart vers lui.
   */
  protected goTo(target: View): void {
    if (this.place() === 'overview' || target === 'overview' || this.reducedMotion) {
      this.place.set(target);
      return;
    }
    this.place.set('overview');
    this.travelling.set(true);
    this.trip = setTimeout(() => {
      this.travelling.set(false);
      this.place.set(target);
    }, CAMERA_MOVE_MS);
  }
}
