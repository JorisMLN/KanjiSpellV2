import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KanjiCatalogService } from '../../core/kanji-catalog.service';
import { KanjiEntry, ReadingText } from '../../core/models';
import { ProgressService } from '../../core/progress.service';
import { TextLibraryService } from '../../core/text-library.service';
import { ReadingPage } from './reading-page';
import { REVEAL_HOLD_MS } from './reveal-hold';
import { CATALOGUE, TEXT_CAR, TEXT_DAILY } from './testing/fixtures';

describe('ReadingPage', () => {
  let fixture: ComponentFixture<ReadingPage>;
  let root: HTMLElement;
  const progressGet = vi.fn();

  const setUp = (texts: () => Promise<ReadingText[]>, catalogue: () => Promise<KanjiEntry[]>) => {
    progressGet.mockClear();
    TestBed.configureTestingModule({
      providers: [
        { provide: TextLibraryService, useValue: { getAll: texts } },
        { provide: KanjiCatalogService, useValue: { getAll: catalogue } },
        { provide: ProgressService, useValue: { get: progressGet } },
      ],
    });
    fixture = TestBed.createComponent(ReadingPage);
    root = fixture.nativeElement;
  };
  const load = async () => {
    fixture.detectChanges();
    // Laisse les promesses des services se résoudre avant de regarder la page.
    await new Promise((resolve) => setTimeout(resolve));
    fixture.detectChanges();
  };
  const loadLibrary = async (texts: ReadingText[] = [TEXT_CAR, TEXT_DAILY]) => {
    setUp(
      () => Promise.resolve(texts),
      () => Promise.resolve(CATALOGUE),
    );
    await load();
  };
  /** Le texte affiché, sans les lectures ni les fiches. */
  const shownText = () => {
    const clone = root.querySelector('app-text-view .text')?.cloneNode(true) as HTMLElement | undefined;
    clone?.querySelectorAll('rt, .cards').forEach((hidden) => hidden.remove());
    return clone?.textContent ?? null;
  };
  const click = (selector: string) => {
    root.querySelector<HTMLButtonElement>(selector)!.click();
    fixture.detectChanges();
  };
  const word = (base: string) =>
    [...root.querySelectorAll<HTMLElement>('.word')].find((w) => w.querySelector('ruby')?.firstChild?.textContent === base)!;
  /** Termine la lecture puis passe au texte suivant, sans rien révéler. */
  const readAndGoNext = () => {
    click('button.finish');
    click('button.next');
  };

  afterEach(() => {
    vi.useRealTimers();
  });

  it('affiche un message pendant le chargement', () => {
    setUp(
      () => new Promise(() => undefined),
      () => Promise.resolve(CATALOGUE),
    );
    fixture.detectChanges();
    expect(root.textContent).toContain('Chargement');
  });

  it('affiche le premier texte de la bibliothèque une fois chargée', async () => {
    await loadLibrary();
    expect(shownText()).toBe('今日は車で山へ行きます。');
    expect(root.querySelector('.revealed')).toBeNull();
  });

  it('affiche un message si les textes ne se chargent pas', async () => {
    setUp(
      () => Promise.reject(new Error('404')),
      () => Promise.resolve(CATALOGUE),
    );
    await load();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain("Les textes n'ont pas pu être chargés");
    expect(root.querySelector('app-text-view')).toBeNull();
  });

  it('affiche un message si le catalogue ne se charge pas', async () => {
    setUp(
      () => Promise.resolve([TEXT_CAR]),
      () => Promise.reject(new Error('404')),
    );
    await load();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain("Le catalogue des kanji n'a pas pu être chargé");
    expect(root.querySelector('app-text-view')).toBeNull();
  });

  it('affiche un message si la bibliothèque est vide', async () => {
    await loadLibrary([]);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('aucun texte');
  });

  it('ouvre l’écran de fin avec les kanji révélés quand la lecture est terminée', async () => {
    await loadLibrary();
    vi.useFakeTimers();
    word('車').dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(REVEAL_HOLD_MS);
    fixture.detectChanges();
    click('button.finish');
    expect(root.querySelector('app-text-view')).toBeNull();
    const revealedRows = [...root.querySelectorAll('.kanji-row.revealed .card-kanji')].map((c) => c.textContent);
    expect(revealedRows).toEqual(['車']);
  });

  it('passe au texte suivant, sans mot révélé', async () => {
    await loadLibrary();
    readAndGoNext();
    expect(root.querySelector('app-end-screen')).toBeNull();
    expect(shownText()).toBe('毎日、水をのみます。今日は食べます。');
    expect(root.querySelector('.revealed')).toBeNull();
  });

  it('revient au premier texte après le dernier', async () => {
    await loadLibrary();
    readAndGoNext();
    readAndGoNext();
    expect(shownText()).toBe('今日は車で山へ行きます。');
  });

  it('ne touche pas à la progression', async () => {
    await loadLibrary();
    readAndGoNext();
    expect(progressGet).not.toHaveBeenCalled();
  });
});
