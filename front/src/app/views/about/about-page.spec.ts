import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AboutPage } from './about-page';

describe('AboutPage', () => {
  let fixture: ComponentFixture<AboutPage>;
  let host: HTMLElement;

  const cards = () => [...host.querySelectorAll<HTMLElement>('.card')];
  const part = (card: HTMLElement, selector: string) => card.querySelector(selector)?.textContent?.trim();

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutPage);
    fixture.detectChanges();
    host = fixture.nativeElement;
  });

  it('commence par une introduction qui présente l’application', () => {
    const intro = host.querySelector('.intro')?.textContent ?? '';
    expect(intro).toContain('KanjiSpell t\'apprend les kanji en lisant de courts textes japonais.');
    expect(intro).toContain('Pas de flashcards');
  });

  it('place l’introduction avant les cartes', () => {
    const intro = host.querySelector('.intro')!;
    const first = cards()[0];
    expect(intro.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('montre quatre cartes dans l’ordre : la méthode, le fonctionnement, le projet et les crédits', () => {
    expect(cards().map((card) => part(card, '.kanji'))).toEqual(['読む', '仕組み', '開発中', '謝辞']);
    expect(cards().map((card) => part(card, '.hiragana'))).toEqual(['よむ', 'しくみ', 'かいはつちゅう', 'しゃじ']);
    expect(cards().map((card) => part(card, '.name'))).toEqual(['La méthode', 'Le fonctionnement', 'Le projet', 'Les crédits']);
  });

  it('écrit le titre de chaque carte en japonais, avec kanji et hiragana', () => {
    for (const card of cards()) {
      expect(card.querySelector('h2')).not.toBeNull();
      expect(card.querySelector('.kanji')?.getAttribute('lang')).toBe('ja');
      expect(card.querySelector('.hiragana')?.getAttribute('lang')).toBe('ja');
    }
  });

  it('dit, dans la carte de la méthode, de lire sans aide, de révéler et ce que devient un kanji révélé', () => {
    const text = part(cards()[0], '.text')!;
    expect(text).toContain('Tu lis d\'abord sans aide.');
    expect(text).toContain('un kanji révélé reviendra dans un autre texte');
  });

  it('parle, dans la carte du fonctionnement, des paliers, des paquets de trois, de la journée et de la streak', () => {
    const text = part(cards()[1], '.text')!;
    expect(text).toContain('paliers, du N5 au N1');
    expect(text).toContain('par trois');
    expect(text).toContain('valide ta journée');
    expect(text).toContain('la streak');
  });

  it('dit, dans la carte du projet, que les textes d’exemple ne sont pas relus par des Japonais', () => {
    const text = part(cards()[2], '.text')!;
    expect(text).toContain('en cours de développement');
    expect(text).toContain('exemples écrits pour le développement');
    expect(text).toContain('pas encore été relus par des Japonais');
    expect(text).toContain('dans ce navigateur');
  });

  it('nomme, dans la carte des crédits, Blue Lavender Software et Noto Serif JP', () => {
    const text = part(cards()[3], '.text')!;
    expect(text).toContain('Blue Lavender Software');
    expect(text).toContain('Noto Serif JP');
  });

  it('donne à chaque carte son aquarelle en image de fond', () => {
    cards().forEach((card, index) => {
      expect(card.style.backgroundImage).toContain(`about/about${index + 1}.png`);
    });
  });
});
