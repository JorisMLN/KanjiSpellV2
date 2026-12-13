import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CAMERA_MOVE_MS, JapanMap } from './japan-map';
import { Place, View } from './places';

// jsdom ouvre une fenêtre de 1024 × 768.
describe('JapanMap', () => {
  let fixture: ComponentFixture<JapanMap>;
  let host: HTMLElement;
  const image = () => host.querySelector('img')!;

  const render = (view: View) => {
    fixture.componentRef.setInput('view', view);
    fixture.detectChanges();
  };
  const setWindow = (width: number, height: number) => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: height });
  };

  beforeEach(() => {
    setWindow(1024, 768);
    fixture = TestBed.createComponent(JapanMap);
    host = fixture.nativeElement;
  });

  afterEach(() => setWindow(1024, 768));

  it('affiche la carte comme une image décorative', () => {
    render('overview');
    expect(image().getAttribute('src')).toBe('map/japan-with-okinawa.png');
    expect(image().getAttribute('alt')).toBe('');
    expect(image().getAttribute('aria-hidden')).toBe('true');
  });

  it('montre tout le Japon en vue d’ensemble : la carte couvre la fenêtre, sans flou', () => {
    render('overview');
    // Le navigateur note translate(-128px, 0px) sous sa forme courte.
    expect(image().style.transform).toBe('translate(-128px) scale(0.75)');
    expect(host.classList.contains('zoomed')).toBe(false);
  });

  it.each<[Place, string]>([
    ['reading', 'translate(-3650.5px, -1956px) scale(4.5)'],
    ['kana', 'translate(-4330px, -813px) scale(4.5)'],
    ['kanji-dex', 'translate(-2084.5px, -2379px) scale(4.5)'],
  ])('zoome sur le lieu %s et floute la carte', (place, transform) => {
    render(place);
    expect(image().style.transform).toBe(transform);
    expect(host.classList.contains('zoomed')).toBe(true);
  });

  it('expose la durée du mouvement de caméra en propriété CSS', () => {
    render('overview');
    expect(host.style.getPropertyValue('--camera-move')).toBe(`${CAMERA_MOVE_MS}ms`);
  });

  it('se recadre quand la fenêtre change de taille', () => {
    render('overview');
    setWindow(1920, 1080);
    window.dispatchEvent(new Event('resize'));
    fixture.detectChanges();
    expect(image().style.transform).toBe('translate(0px, -22.5px) scale(1.25)');
  });

  describe('étiquettes', () => {
    const labels = () => [...host.querySelectorAll<HTMLButtonElement>('button')];
    const label = (name: string) => labels().find((b) => b.textContent?.trim() === name)!;
    const showLabels = () => {
      fixture.componentRef.setInput('labels', true);
      render('overview');
    };

    it('pose un bouton par section à l’ancre projetée de son île, en vue d’ensemble', () => {
      showLabels();
      expect(labels().map((b) => b.textContent?.trim())).toEqual(['Lecture', 'Profil', 'Kana', 'Kanji-dex', 'À propos']);
      // Tokyo (922, 528), Hokkaido (1076, 266) et Kyushu (577, 614), Kansai (780, 568) et Shikoku (692, 600), à l'échelle 0,75, décalés de -128 px.
      expect([label('Lecture').style.left, label('Lecture').style.top]).toEqual(['563.5px', '396px']);
      expect([label('Kana').style.left, label('Kana').style.top]).toEqual(['679px', '199.5px']);
      expect([label('Kanji-dex').style.left, label('Kanji-dex').style.top]).toEqual(['304.75px', '460.5px']);
    });

    it('émet le lieu au clic sur une étiquette', () => {
      showLabels();
      const opened: Place[] = [];
      fixture.componentInstance.open.subscribe((place) => opened.push(place));
      label('Kana').click();
      expect(opened).toEqual(['kana']);
    });

    it('n’affiche aucune étiquette par défaut', () => {
      render('overview');
      expect(labels()).toEqual([]);
    });
  });
});
