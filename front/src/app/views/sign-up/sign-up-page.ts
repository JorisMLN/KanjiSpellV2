import { Component, inject, output, signal } from '@angular/core';
import { KANJI_COUNT_CHOICES, startLevelFor, startingProgress } from '../../core/learning/start-level';
import { JlptLevel } from '../../core/models';
import { ProgressService } from '../../core/progress.service';
import { VeiledScreen } from '../veiled-screen/veiled-screen';

type Step = 'kana' | 'level' | 'reveal';

/**
 * L'inscription d'un nouveau compte, en trois étapes sur l'écran voilé : un
 * avertissement sur les kana, la question de niveau, puis l'explication de la
 * révélation. « Commencer » garde la progression de départ ; rien n'est gardé
 * avant. Spec : `inscription`.
 */
@Component({
  selector: 'app-sign-up-page',
  imports: [VeiledScreen],
  templateUrl: './sign-up-page.html',
  styleUrl: './sign-up-page.scss',
})
export class SignUpPage {
  private readonly progress = inject(ProgressService);

  /** L'inscription est terminée : la progression est gardée. */
  readonly done = output<void>();

  protected readonly step = signal<Step>('kana');
  /** `null` tant que la personne n'a pas répondu à « Est-ce que tu connais des kanji ? », puis `true`. */
  protected readonly knowsKanji = signal<boolean | null>(null);
  /** Le niveau de départ déduit de la réponse. */
  private readonly level = signal<JlptLevel>('N5');
  protected readonly counts = KANJI_COUNT_CHOICES;

  protected toLevelQuestion(): void {
    this.step.set('level');
  }

  protected answerNo(): void {
    this.reveal(0);
  }

  protected answerYes(): void {
    this.knowsKanji.set(true);
  }

  protected answerCount(count: number): void {
    this.reveal(count);
  }

  protected start(): void {
    this.progress.save(startingProgress(this.level()));
    this.done.emit();
  }

  private reveal(kanjiCount: number): void {
    this.level.set(startLevelFor(kanjiCount));
    this.step.set('reveal');
  }
}
