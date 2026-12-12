import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LearningLoopService } from '../../core/learning-loop.service';
import { ACQUIRED, MEDIUM, UNKNOWN, catalogueOf, progressOf } from '../../core/learning/testing/builders';
import { KanjiEntry, Progress } from '../../core/models';
import { CATALOGUE } from '../reading/testing/fixtures';
import { KanjiDex } from './kanji-dex';

// Le catalogue d'essai range 今 日 車 山 … : la progression de départ du change.
const START = progressOf({ 日: UNKNOWN, 車: MEDIUM, 人: ACQUIRED, 今: ACQUIRED });
const JIN: KanjiEntry = { character: '人', onyomi: ['ジン'], kunyomi: ['ひと'], meanings: { fr: ['personne'] }, jlpt: 'N5' };

describe('KanjiDex', () => {
  let fixture: ComponentFixture<KanjiDex>;
  let host: HTMLElement;
  let library: ReturnType<typeof signal<{ texts: never[]; catalogue: ReadonlyMap<string, KanjiEntry> } | null>>;
  let progress: ReturnType<typeof signal<Progress | null>>;
  let error: ReturnType<typeof signal<string | null>>;

  const setUp = (options: { library?: boolean; progress?: Progress | null; error?: string | null } = {}) => {
    library = signal(
      options.library === false ? null : { texts: [], catalogue: catalogueOf(...CATALOGUE.slice(0, 4), JIN) },
    );
    progress = signal('progress' in options ? (options.progress ?? null) : START);
    error = signal(options.error ?? null);
    TestBed.configureTestingModule({
      providers: [{ provide: LearningLoopService, useValue: { library, progress, error } }],
    });
    fixture = TestBed.createComponent(KanjiDex);
    fixture.detectChanges();
    host = fixture.nativeElement;
  };
  const cells = () => [...host.querySelectorAll<HTMLButtonElement>('.grid button')];
  const cell = (character: string) => cells().find((c) => c.textContent?.trim() === character)!;
  const click = (character: string) => {
    cell(character).click();
    fixture.detectChanges();
  };

  describe('états', () => {
    it('dit « Chargement… » tant que la bibliothèque n’est pas chargée', () => {
      setUp({ library: false });
      expect(host.textContent).toContain('Chargement…');
      expect(host.querySelector('.grid')).toBeNull();
    });

    it('dit « Chargement… » tant que la progression n’est pas chargée', () => {
      setUp({ progress: null });
      expect(host.textContent).toContain('Chargement…');
      expect(host.querySelector('.grid')).toBeNull();
    });

    it('affiche le message d’erreur dans un role="alert", sans grille', () => {
      setUp({ error: "Le catalogue des kanji n'a pas pu être chargé.", library: false, progress: null });
      expect(host.querySelector('[role="alert"]')?.textContent?.trim()).toBe("Le catalogue des kanji n'a pas pu être chargé.");
      expect(host.querySelector('.grid')).toBeNull();
      expect(host.textContent).not.toContain('Chargement…');
    });

    it("dit « Tu n'as encore rencontré aucun kanji. » pour une collection vide, sans grille ni légende", () => {
      setUp({ progress: progressOf() });
      expect(host.textContent).toContain("Tu n'as encore rencontré aucun kanji.");
      expect(host.querySelector('.grid')).toBeNull();
      expect(host.querySelector('.legend')).toBeNull();
    });
  });

  describe('grille', () => {
    beforeEach(() => setUp());

    it('montre la légende avec les trois statuts', () => {
      const items = [...host.querySelectorAll('.legend li')].map((li) => li.textContent?.trim());
      expect(items).toEqual(['Je ne le connais pas', 'Moyen', 'Acquis']);
    });

    it('range les cases dans l’ordre de la collection', () => {
      expect(cells().map((c) => c.textContent?.trim())).toEqual(['日', '車', '今', '人']);
    });

    it('donne à chaque case lang="ja", la classe de son statut et un aria-label', () => {
      expect(cells().map((c) => c.getAttribute('lang'))).toEqual(['ja', 'ja', 'ja', 'ja']);
      expect(cells().map((c) => ['unknown', 'medium', 'acquired'].find((s) => c.classList.contains(s)))).toEqual([
        'unknown',
        'medium',
        'acquired',
        'acquired',
      ]);
      expect(cells().map((c) => c.getAttribute('aria-label'))).toEqual([
        '日, je ne le connais pas',
        '車, moyen',
        '今, acquis',
        '人, acquis',
      ]);
    });

    it('suit la progression quand elle change', () => {
      progress.set(progressOf({ 日: ACQUIRED, 山: UNKNOWN }));
      fixture.detectChanges();
      expect(cells().map((c) => c.textContent?.trim())).toEqual(['山', '日']);
      expect(cell('日').classList).toContain('acquired');
    });
  });

  describe('fiche au clic', () => {
    beforeEach(() => setUp());

    it('invite à choisir un kanji avant tout choix', () => {
      expect(host.textContent).toContain('Choisis un kanji pour voir sa fiche.');
      expect(host.querySelector('app-kanji-card')).toBeNull();
      expect(cells().every((c) => c.getAttribute('aria-pressed') === 'false')).toBe(true);
    });

    it('affiche la fiche du kanji cliqué et le met en évidence', () => {
      click('車');
      const card = host.querySelector('app-kanji-card')!;
      expect(card.textContent).toContain('車');
      expect(card.textContent).toContain('シャ');
      expect(card.textContent).toContain('くるま');
      expect(host.textContent).not.toContain('Choisis un kanji');
      expect(cell('車').classList).toContain('selected');
      expect(cell('車').getAttribute('aria-pressed')).toBe('true');
    });

    it('remplace la fiche au clic sur un autre kanji, et seul celui-ci est en évidence', () => {
      click('車');
      click('日');
      expect(host.querySelectorAll('app-kanji-card')).toHaveLength(1);
      expect(host.querySelector('app-kanji-card')?.textContent).toContain('ニチ');
      expect(cells().filter((c) => c.classList.contains('selected')).map((c) => c.textContent?.trim())).toEqual(['日']);
    });
  });
});
