import { Component, inject, signal } from '@angular/core';
import { KanjiCatalogService } from '../../core/kanji-catalog.service';
import { KanjiEntry, ReadingResult, ReadingText } from '../../core/models';
import { TextLibraryService } from '../../core/text-library.service';
import { EndScreen } from './end-screen';
import { TextView } from './text-view';

interface Library {
  readonly texts: readonly ReadingText[];
  /** Les fiches du catalogue, par caractère. */
  readonly catalogue: ReadonlyMap<string, KanjiEntry>;
}

/**
 * La page de lecture : un texte de la bibliothèque, puis son écran de fin, puis
 * le texte suivant. Provisoire jusqu'à la carte de la phase 3, où la lecture
 * deviendra un lieu (design.md, décision 1).
 */
@Component({
  selector: 'app-reading-page',
  imports: [EndScreen, TextView],
  templateUrl: './reading-page.html',
  styleUrl: './reading-page.scss',
})
export class ReadingPage {
  private readonly textLibrary = inject(TextLibraryService);
  private readonly kanjiCatalog = inject(KanjiCatalogService);

  protected readonly library = signal<Library | null>(null);
  protected readonly error = signal<string | null>(null);
  /** Position du texte affiché dans la bibliothèque. */
  protected readonly index = signal(0);
  /** `null` pendant la lecture ; les kanji révélés une fois la lecture terminée. */
  protected readonly revealed = signal<ReadonlySet<string> | null>(null);

  constructor() {
    void this.load();
  }

  protected finishReading(revealed: ReadonlySet<string>): void {
    this.revealed.set(revealed);
  }

  /** Passe au texte suivant, et au premier après le dernier. */
  protected nextText(_result: ReadingResult): void {
    // Phase 2 : c'est ici que le bilan sera enregistré pour faire avancer la
    // progression. En phase 1, il n'est pas gardé.
    const count = this.library()?.texts.length ?? 1;
    this.index.update((index) => (index + 1) % count);
    this.revealed.set(null);
  }

  private async load(): Promise<void> {
    const [texts, kanji] = await Promise.allSettled([this.textLibrary.getAll(), this.kanjiCatalog.getAll()]);
    if (texts.status === 'rejected') {
      this.fail("Les textes n'ont pas pu être chargés.", texts.reason);
    } else if (kanji.status === 'rejected') {
      this.fail("Le catalogue des kanji n'a pas pu être chargé.", kanji.reason);
    } else if (texts.value.length === 0) {
      this.error.set('La bibliothèque ne contient aucun texte.');
    } else {
      this.library.set({
        texts: texts.value,
        catalogue: new Map(kanji.value.map((entry) => [entry.character, entry])),
      });
    }
  }

  private fail(message: string, reason: unknown): void {
    console.error(message, reason);
    this.error.set(message);
  }
}
