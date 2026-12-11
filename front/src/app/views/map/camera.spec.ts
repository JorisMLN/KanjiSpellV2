import { Size, frame, project } from './camera';

const IMAGE: Size = { width: 1536, height: 1024 };
const MAIN_ISLANDS = { x: 855, y: 450 };
const KANTO = { x: 925, y: 520 };

describe('frame', () => {
  it('cale l’image sur la hauteur dans une fenêtre plus étroite que 3:2, en décalant au plus vers les îles', () => {
    expect(frame({ width: 1024, height: 768 }, IMAGE, MAIN_ISLANDS, 1)).toEqual({ scale: 0.75, x: -128, y: 0 });
  });

  it('cale l’image sur la largeur dans une fenêtre 16:9, et centre les îles en hauteur', () => {
    expect(frame({ width: 1920, height: 1080 }, IMAGE, MAIN_ISLANDS, 1)).toEqual({ scale: 1.25, x: 0, y: -22.5 });
  });

  it('met le point visé au centre quand l’image dépasse assez', () => {
    const camera = frame({ width: 900, height: 1000 }, IMAGE, MAIN_ISLANDS, 1);
    expect(camera.x + MAIN_ISLANDS.x * camera.scale).toBeCloseTo(450);
  });

  it('ne laisse jamais de zone vide', () => {
    const viewports = [
      { width: 1024, height: 768 },
      { width: 1920, height: 1080 },
      { width: 1200, height: 800 },
      { width: 900, height: 1000 },
      { width: 2560, height: 600 },
      { width: 500, height: 1400 },
    ];
    const foci = [MAIN_ISLANDS, KANTO, { x: 0, y: 0 }, { x: 1536, y: 1024 }];
    for (const viewport of viewports) {
      for (const focus of foci) {
        for (const zoom of [1, 3]) {
          const { scale, x, y } = frame(viewport, IMAGE, focus, zoom);
          expect(x).toBeLessThanOrEqual(0);
          expect(y).toBeLessThanOrEqual(0);
          expect(x + IMAGE.width * scale).toBeGreaterThanOrEqual(viewport.width - 1e-9);
          expect(y + IMAGE.height * scale).toBeGreaterThanOrEqual(viewport.height - 1e-9);
        }
      }
    }
  });

  it('grossit l’image du facteur de zoom et met le point visé au centre : le Kantō, zoom 3', () => {
    const camera = frame({ width: 1600, height: 900 }, IMAGE, KANTO, 3);
    expect(camera.scale).toBeCloseTo((1600 / 1536) * 3);
    expect(camera.x + KANTO.x * camera.scale).toBeCloseTo(800);
    expect(camera.y + KANTO.y * camera.scale).toBeCloseTo(450);
  });
});

describe('project', () => {
  it('donne la position à l’écran d’un point de l’image', () => {
    expect(project({ scale: 0.75, x: -128, y: 0 }, { x: 922, y: 528 })).toEqual({ x: 563.5, y: 396 });
  });
});
