import { Component, computed, inject, signal } from '@angular/core';
import { LearningLoopService } from '../../core/learning-loop.service';
import { KanjiStanding, kanjiDex } from '../../core/learning/kanji-dex';
import { KanjiCard } from '../reading/kanji-card';

/** Le libellé de chaque statut, en légende et pour les technologies d'assistance. */
const STANDING_LABELS: Readonly<Record<KanjiStanding, string>> = {
  unknown: 'Je ne le connais pas',
  medium: 'Moyen',
  acquired: 'Acquis',
};

/**
 * La collection des kanji rencontrés : une grille rangée par statut, une
 * légende, et la fiche du kanji choisi à côté. Elle lit la progression de la
 * boucle d'apprentissage. Consultation passive : rien n'est enregistré.
 * Spec : `kanji-dex`.
 */
@Component({
  selector: 'app-kanji-dex',
  imports: [KanjiCard],
  templateUrl: './kanji-dex.html',
  styleUrl: './kanji-dex.scss',
})
export class KanjiDex {
  private readonly loop = inject(LearningLoopService);

  protected readonly error = this.loop.error;
  protected readonly standings = (Object.keys(STANDING_LABELS) as KanjiStanding[]).map((standing) => ({
    standing,
    label: STANDING_LABELS[standing],
  }));
  /** Le caractère choisi, ou `null` avant tout choix. */
  protected readonly selected = signal<string | null>(null);

  /** La collection, ou `null` tant que les données ne sont pas là. */
  protected readonly collection = computed(() => {
    const library = this.loop.library();
    const progress = this.loop.progress();
    return library && progress ? kanjiDex(progress, library.catalogue) : null;
  });
  protected readonly selectedEntry = computed(
    () => this.collection()?.find(({ entry }) => entry.character === this.selected())?.entry ?? null,
  );

  protected label(standing: KanjiStanding): string {
    return STANDING_LABELS[standing];
  }
}
