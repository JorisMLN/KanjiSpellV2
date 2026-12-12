import { Component, ElementRef, computed, inject, input, output } from '@angular/core';
import { PLACES, Place, View, otherPlaces } from './places';

/**
 * La feuille d'un lieu : le titre, le contenu du lieu projeté, puis les sorties.
 * On en revient à la carte par le bouton, par un clic sur la carte autour de la
 * feuille, ou par Échap. Spec : `navigation-carte`.
 */
@Component({
  selector: 'app-place-sheet',
  templateUrl: './place-sheet.html',
  styleUrl: './place-sheet.scss',
  host: {
    '(click)': 'leaveOnBackdrop($event)',
    '(document:keydown.escape)': 'leave.emit(\'overview\')',
  },
})
export class PlaceSheet {
  readonly place = input.required<Place>();
  /** La personne part vers la vue donnée : la carte, ou un autre lieu. */
  readonly leave = output<View>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly title = computed(() => PLACES[this.place()].label);
  protected readonly shortcuts = computed(() =>
    otherPlaces(this.place()).map((place) => ({ place, label: PLACES[place].label })),
  );

  /** Seul un clic sur l'hôte lui-même, autour de la feuille, quitte le lieu. */
  protected leaveOnBackdrop(event: Event): void {
    if (event.target === this.host.nativeElement) {
      this.leave.emit('overview');
    }
  }
}
