import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JapanMap, MapMode } from './japan-map';

// jsdom ouvre une fenêtre de 1024 × 768.
describe('JapanMap', () => {
  let fixture: ComponentFixture<JapanMap>;
  let host: HTMLElement;
  const image = () => host.querySelector('img')!;

  const render = (mode: MapMode) => {
    fixture.componentRef.setInput('mode', mode);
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

  it('montre tout le Japon hors lecture : la carte couvre la fenêtre, sans flou', () => {
    render('overview');
    // Le navigateur note translate(-128px, 0px) sous sa forme courte.
    expect(image().style.transform).toBe('translate(-128px) scale(0.75)');
    expect(host.classList.contains('reading')).toBe(false);
  });

  it('zoome sur le Kantō et floute la carte pendant la lecture', () => {
    render('reading');
    expect(image().style.transform).toBe('translate(-3650.5px, -1956px) scale(4.5)');
    expect(host.classList.contains('reading')).toBe(true);
  });

  it('se recadre quand la fenêtre change de taille', () => {
    render('overview');
    setWindow(1920, 1080);
    window.dispatchEvent(new Event('resize'));
    fixture.detectChanges();
    expect(image().style.transform).toBe('translate(0px, -22.5px) scale(1.25)');
  });

  it('pose son contenu à l’emplacement de Tokyo sur la carte', () => {
    render('overview');
    // Tokyo est en (922, 528) dans l'image : à l'échelle 0,75, décalée de -128 px.
    const tokyo = host.querySelector<HTMLElement>('.tokyo')!;
    expect(tokyo.style.left).toBe('563.5px');
    expect(tokyo.style.top).toBe('396px');
  });
});
