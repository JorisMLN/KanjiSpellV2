// Le cadrage de la carte : où placer l'image et à quelle échelle pour viser un
// point, sans jamais laisser de zone vide dans la fenêtre. Fonction pure.

export interface Size {
  readonly width: number;
  readonly height: number;
}

/** Un point de l'image, en pixels de l'image. */
export interface Point {
  readonly x: number;
  readonly y: number;
}

/** L'image à l'échelle `scale`, son coin haut gauche en (`x`, `y`) dans la fenêtre. */
export interface Camera {
  readonly scale: number;
  readonly x: number;
  readonly y: number;
}

/**
 * Cadre l'image dans la fenêtre :
 * - à `zoom` = 1, l'image couvre juste la fenêtre, calée sur la dimension la
 *   plus contraignante ; au-delà, elle est grossie d'autant ;
 * - le point `focus` va au centre de la fenêtre, autant que possible sans que
 *   l'image laisse de vide sur un bord.
 */
export function frame(viewport: Size, image: Size, focus: Point, zoom: number): Camera {
  const scale = Math.max(viewport.width / image.width, viewport.height / image.height) * zoom;
  return {
    scale,
    x: towardCenter(viewport.width, image.width * scale, focus.x * scale),
    y: towardCenter(viewport.height, image.height * scale, focus.y * scale),
  };
}

/** La position dans la fenêtre d'un point de l'image cadrée par `camera`. */
export function project(camera: Camera, point: Point): Point {
  return { x: camera.x + point.x * camera.scale, y: camera.y + point.y * camera.scale };
}

/** Le décalage qui centre `focus`, borné entre (fenêtre − image) et 0. */
function towardCenter(viewport: number, image: number, focus: number): number {
  return Math.min(0, Math.max(viewport - image, viewport / 2 - focus));
}
