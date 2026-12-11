import { Component, computed, input, output, signal } from '@angular/core';
import { Size, frame, project } from './camera';
import { OVERVIEW, PLACES, Place, View } from './places';

/** L'image de la carte et ses dimensions en pixels. */
const MAP_IMAGE = { src: 'map/japan-with-okinawa.png', width: 1536, height: 1024 } as const;

/** La durée d'un mouvement de caméra, en millisecondes. Le CSS et les trajets s'y calent. */
export const CAMERA_MOVE_MS = 900;

/**
 * La carte du Japon, fixe derrière l'interface. Elle couvre toujours toute la
 * fenêtre et se recadre quand celle-ci change de taille. La caméra montre tout
 * le Japon, ou zoome sur un lieu en floutant la carte. Elle peut poser une
 * étiquette par section sur son île : un clic sur l'une d'elles ouvre le lieu.
 */
@Component({
  selector: 'app-japan-map',
  templateUrl: './japan-map.html',
  styleUrl: './japan-map.scss',
  host: {
    '[class.zoomed]': "view() !== 'overview'",
    '[style.--camera-move]': 'cameraMove',
    '(window:resize)': 'measure()',
  },
})
export class JapanMap {
  readonly view = input.required<View>();
  /** Pose une étiquette par section sur son île. */
  readonly labels = input(false);
  /** Une étiquette a été cliquée. */
  readonly open = output<Place>();

  protected readonly src = MAP_IMAGE.src;
  protected readonly cameraMove = `${CAMERA_MOVE_MS}ms`;
  private readonly viewport = signal<Size>(windowSize());
  private readonly camera = computed(() => {
    const view = this.view();
    const { focus, zoom } = view === 'overview' ? OVERVIEW : PLACES[view];
    return frame(this.viewport(), MAP_IMAGE, focus, zoom);
  });
  protected readonly transform = computed(() => {
    const { scale, x, y } = this.camera();
    return `translate(${x}px, ${y}px) scale(${scale})`;
  });

  protected readonly placedLabels = computed(() =>
    (Object.keys(PLACES) as Place[]).map((place) => ({ place, text: PLACES[place].label, ...project(this.camera(), PLACES[place].anchor) })),
  );

  protected measure(): void {
    this.viewport.set(windowSize());
  }
}

function windowSize(): Size {
  return { width: window.innerWidth, height: window.innerHeight };
}
