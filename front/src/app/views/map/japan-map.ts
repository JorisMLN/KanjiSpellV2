import { Component, computed, input, signal } from '@angular/core';
import { Point, Size, frame, project } from './camera';

/** `overview` : tout le Japon. `reading` : zoom sur le Kantō, carte floutée. */
export type MapMode = 'overview' | 'reading';

/** L'image de la carte et ses dimensions en pixels. */
const MAP_IMAGE = { src: 'map/japan-with-okinawa.png', width: 1536, height: 1024 } as const;

/**
 * Ce que vise la caméra dans chaque mode, en pixels de l'image :
 * - le centre des îles principales, sans Okinawa (cadre x 481 → 1230, y 184 → 716) ;
 * - le Kantō, au nord de la baie de Tokyo, trois fois plus près.
 */
const VIEWS: Readonly<Record<MapMode, { readonly focus: Point; readonly zoom: number }>> = {
  overview: { focus: { x: 855, y: 450 }, zoom: 1 },
  reading: { focus: { x: 925, y: 520 }, zoom: 6 },
};

/** Tokyo, au fond de la baie, en pixels de l'image. */
const TOKYO: Point = { x: 922, y: 528 };

/**
 * La carte du Japon, fixe derrière l'interface. Elle couvre toujours toute la
 * fenêtre et se recadre quand celle-ci change de taille. Son contenu, comme le
 * bouton de reprise de la lecture, est posé à l'emplacement de Tokyo.
 */
@Component({
  selector: 'app-japan-map',
  templateUrl: './japan-map.html',
  styleUrl: './japan-map.scss',
  host: {
    '[class.reading]': "mode() === 'reading'",
    '(window:resize)': 'measure()',
  },
})
export class JapanMap {
  readonly mode = input.required<MapMode>();

  protected readonly src = MAP_IMAGE.src;
  private readonly viewport = signal<Size>(windowSize());
  private readonly camera = computed(() => {
    const { focus, zoom } = VIEWS[this.mode()];
    return frame(this.viewport(), MAP_IMAGE, focus, zoom);
  });
  protected readonly transform = computed(() => {
    const { scale, x, y } = this.camera();
    return `translate(${x}px, ${y}px) scale(${scale})`;
  });
  protected readonly tokyo = computed(() => project(this.camera(), TOKYO));

  protected measure(): void {
    this.viewport.set(windowSize());
  }
}

function windowSize(): Size {
  return { width: window.innerWidth, height: window.innerHeight };
}
