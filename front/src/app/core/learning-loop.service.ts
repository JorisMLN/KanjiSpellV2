import { Injectable, computed, inject, signal } from '@angular/core';
import { DailyKanjiService } from './daily-kanji.service';
import { KanjiCatalogService } from './kanji-catalog.service';
import { dailyKanji } from './learning/daily-kanji';
import { drawPack } from './learning/draw-pack';
import { recordReading } from './learning/record-reading';
import { currentStreak, streakAfterReading, validatesDay } from './learning/streak';
import { KanjiEntry, Progress, ReadingResult, ReadingText } from './models';
import { ProgressService } from './progress.service';
import { TextLibraryService } from './text-library.service';
import { RANDOM, TODAY } from './tokens';

interface Library {
  readonly texts: readonly ReadingText[];
  /** Les fiches du catalogue, par caractère. */
  readonly catalogue: ReadonlyMap<string, KanjiEntry>;
}

interface Welcome {
  readonly entry: KanjiEntry;
}

/**
 * La boucle d'apprentissage : le chargement, la carte d'accueil du kanji du
 * jour, le paquet de textes et l'enregistrement de chaque bilan. Un nouveau
 * paquet est tiré après le dernier texte. L'état vit ici, et non dans la page
 * de lecture, pour survivre aux allers-retours entre les lieux de la carte.
 */
@Injectable()
export class LearningLoopService {
  private readonly textLibrary = inject(TextLibraryService);
  private readonly kanjiCatalog = inject(KanjiCatalogService);
  private readonly progressService = inject(ProgressService);
  private readonly dailyKanjiService = inject(DailyKanjiService);
  private readonly random = inject(RANDOM);
  private readonly today = inject(TODAY);

  private readonly _library = signal<Library | null>(null);
  private readonly _progress = signal<Progress | null>(null);
  private readonly _error = signal<string | null>(null);
  private readonly _welcome = signal<Welcome | null>(null);
  /** Le paquet en cours, et la position du texte affiché. */
  private readonly pack = signal<readonly ReadingText[]>([]);
  private readonly position = signal(0);

  readonly library = this._library.asReadonly();
  readonly progress = this._progress.asReadonly();
  readonly error = this._error.asReadonly();
  /** La carte d'accueil, tant qu'elle n'est pas partie. */
  readonly welcome = this._welcome.asReadonly();
  /** Le texte affiché, ou `null` quand le palier n'a aucun texte. */
  readonly currentText = computed(() => this.pack()[this.position()] ?? null);
  /** Un texte est à lire : bibliothèque chargée, sans erreur, sans carte d'accueil. */
  readonly reading = computed(() => !this.error() && !!this.library() && !this.welcome() && !!this.currentText());
  /** La streak en cours, 0 sans progression ou une fois perdue. */
  readonly streak = computed(() => {
    const progress = this.progress();
    return progress ? currentStreak(progress.streak, this.today()) : 0;
  });
  /** La streak que donnera le prochain bilan, tant qu'il valide la journée ; sinon `null`. */
  readonly dayToValidate = computed(() => {
    const progress = this.progress();
    return progress && validatesDay(progress.streak, this.today())
      ? streakAfterReading(progress.streak, this.today()).current
      : null;
  });

  constructor() {
    void this.load();
  }

  dismissWelcome(): void {
    this._welcome.set(null);
  }

  /** Enregistre le bilan, puis avance dans le paquet, ou tire un nouveau paquet après le dernier texte. */
  record(result: ReadingResult): void {
    const library = this.library();
    const progress = this.progress();
    if (!library || !progress) {
      return;
    }
    const updated = {
      ...recordReading(progress, result, library.catalogue),
      streak: streakAfterReading(progress.streak, this.today()),
    };
    this._progress.set(updated);
    this.progressService.save(updated);

    if (this.position() + 1 < this.pack().length) {
      this.position.update((position) => position + 1);
    } else {
      this.pack.set(drawPack(updated, library.texts, library.catalogue, this.random));
      this.position.set(0);
    }
  }

  private async load(): Promise<void> {
    const [texts, kanji, progress] = await Promise.allSettled([
      this.textLibrary.getAll(),
      this.kanjiCatalog.getAll(),
      this.progressService.get(),
    ]);
    if (texts.status === 'rejected') {
      this.fail("Les textes n'ont pas pu être chargés.", texts.reason);
    } else if (kanji.status === 'rejected') {
      this.fail("Le catalogue des kanji n'a pas pu être chargé.", kanji.reason);
    } else if (progress.status === 'rejected') {
      this.fail("La progression n'a pas pu être chargée.", progress.reason);
    } else if (texts.value.length === 0) {
      this._error.set('La bibliothèque ne contient aucun texte.');
    } else {
      this.start({ texts: texts.value, catalogue: new Map(kanji.value.map((e) => [e.character, e])) }, progress.value);
    }
  }

  private start(library: Library, progress: Progress): void {
    const daily = dailyKanji(progress, library.catalogue, this.today(), this.dailyKanjiService.get(), this.random);
    const entry = daily && library.catalogue.get(daily.character);
    if (daily && entry) {
      this.dailyKanjiService.save(daily);
      this._welcome.set({ entry });
    }
    this.pack.set(drawPack(progress, library.texts, library.catalogue, this.random));
    this.position.set(0);
    this._progress.set(progress);
    this._library.set(library);
  }

  private fail(message: string, reason: unknown): void {
    console.error(message, reason);
    this._error.set(message);
  }
}
