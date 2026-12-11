import { Component, computed, inject, signal } from '@angular/core';
import { DailyKanjiService } from '../../core/daily-kanji.service';
import { KanjiCatalogService } from '../../core/kanji-catalog.service';
import { dailyKanji } from '../../core/learning/daily-kanji';
import { drawPack } from '../../core/learning/draw-pack';
import { recordReading } from '../../core/learning/record-reading';
import { KanjiEntry, Progress, ReadingResult, ReadingText } from '../../core/models';
import { ProgressService } from '../../core/progress.service';
import { TextLibraryService } from '../../core/text-library.service';
import { RANDOM, TODAY } from '../../core/tokens';
import { JapanMap, MapMode } from '../map/japan-map';
import { EndScreen } from './end-screen';
import { TextView } from './text-view';
import { WelcomeCard } from './welcome-card';

interface Library {
  readonly texts: readonly ReadingText[];
  /** Les fiches du catalogue, par caractère. */
  readonly catalogue: ReadonlyMap<string, KanjiEntry>;
}

interface Welcome {
  readonly entry: KanjiEntry;
  /** La personne est déjà venue : le navigateur gardait sa progression. */
  readonly returning: boolean;
}

/**
 * La page de lecture : la carte d'accueil du kanji du jour, puis les textes du
 * paquet, chacun suivi de son écran de fin. Chaque bilan est enregistré, et un
 * nouveau paquet est tiré après le dernier texte (design.md, décision 8).
 * Provisoire jusqu'à la carte de la phase 3, où la lecture deviendra un lieu.
 */
@Component({
  selector: 'app-reading-page',
  imports: [EndScreen, JapanMap, TextView, WelcomeCard],
  templateUrl: './reading-page.html',
  styleUrl: './reading-page.scss',
})
export class ReadingPage {
  private readonly textLibrary = inject(TextLibraryService);
  private readonly kanjiCatalog = inject(KanjiCatalogService);
  private readonly progressService = inject(ProgressService);
  private readonly dailyKanjiService = inject(DailyKanjiService);
  private readonly random = inject(RANDOM);
  private readonly today = inject(TODAY);

  protected readonly library = signal<Library | null>(null);
  protected readonly progress = signal<Progress | null>(null);
  protected readonly error = signal<string | null>(null);
  /** La carte d'accueil, tant qu'elle n'est pas partie. */
  protected readonly welcome = signal<Welcome | null>(null);
  /** Le paquet en cours, et la position du texte affiché. */
  protected readonly pack = signal<readonly ReadingText[]>([]);
  protected readonly position = signal(0);
  /** `null` pendant la lecture ; les kanji révélés une fois la lecture terminée. */
  protected readonly revealed = signal<ReadonlySet<string> | null>(null);
  /** Pause sur la carte, après « Revenir à la carte » : un bouton à Tokyo reprend la lecture. */
  protected readonly paused = signal(false);
  /** Le texte affiché, ou `null` quand le palier n'a aucun texte. */
  protected readonly currentText = computed(() => this.pack()[this.position()] ?? null);
  /** En lecture, texte ou écran de fin : la carte zoome sur le Kantō et se floute. */
  protected readonly mapMode = computed<MapMode>(() =>
    !this.error() && this.library() && !this.welcome() && !this.paused() && this.currentText() ? 'reading' : 'overview',
  );

  constructor() {
    void this.load();
  }

  protected dismissWelcome(): void {
    this.welcome.set(null);
  }

  protected finishReading(revealed: ReadonlySet<string>): void {
    this.revealed.set(revealed);
  }

  /** Enregistre le bilan, puis passe au texte suivant. */
  protected nextText(result: ReadingResult): void {
    this.record(result);
  }

  /** Enregistre le bilan, puis fait une pause sur la carte, dézoomée. */
  protected backToMap(result: ReadingResult): void {
    this.record(result);
    this.paused.set(true);
  }

  /** Le bouton de Tokyo : la lecture reprend au texte suivant. */
  protected resume(): void {
    this.paused.set(false);
  }

  /** Enregistre le bilan, puis avance dans le paquet, ou tire un nouveau paquet après le dernier texte. */
  private record(result: ReadingResult): void {
    const library = this.library();
    const progress = this.progress();
    if (!library || !progress) {
      return;
    }
    const updated = recordReading(progress, result, library.catalogue);
    this.progress.set(updated);
    this.progressService.save(updated);
    this.revealed.set(null);

    if (this.position() + 1 < this.pack().length) {
      this.position.update((position) => position + 1);
    } else {
      this.pack.set(drawPack(updated, library.texts, library.catalogue, this.random));
      this.position.set(0);
    }
  }

  private async load(): Promise<void> {
    // Avant tout enregistrement : la carte d'accueil en tire sa salutation.
    const returning = this.progressService.hasSavedProgress();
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
      this.error.set('La bibliothèque ne contient aucun texte.');
    } else {
      this.start({ texts: texts.value, catalogue: new Map(kanji.value.map((e) => [e.character, e])) }, progress.value, returning);
    }
  }

  private start(library: Library, progress: Progress, returning: boolean): void {
    const daily = dailyKanji(progress, library.catalogue, this.today(), this.dailyKanjiService.get(), this.random);
    const entry = daily && library.catalogue.get(daily.character);
    if (daily && entry) {
      this.dailyKanjiService.save(daily);
      this.welcome.set({ entry, returning });
    }
    this.pack.set(drawPack(progress, library.texts, library.catalogue, this.random));
    this.position.set(0);
    this.progress.set(progress);
    this.library.set(library);
  }

  private fail(message: string, reason: unknown): void {
    console.error(message, reason);
    this.error.set(message);
  }
}
