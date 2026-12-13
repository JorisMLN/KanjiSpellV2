import { Component, inject, input, output, signal } from '@angular/core';
import { LearningLoopService } from '../../core/learning-loop.service';
import { ReadingResult } from '../../core/models';
import { View } from '../map/places';
import { Departure, EndScreen } from './end-screen';
import { TextView } from './text-view';
import { WelcomeCard } from './welcome-card';

/**
 * La page de lecture : la carte d'accueil du kanji du jour, puis les textes du
 * paquet, chacun suivi de son écran de fin. Chaque bilan est enregistré, et un
 * nouveau paquet est tiré après le dernier texte (design.md, décision 8).
 * C'est le lieu de lecture de la carte : l'état vit dans `LearningLoopService`.
 */
@Component({
  selector: 'app-reading-page',
  imports: [EndScreen, TextView, WelcomeCard],
  templateUrl: './reading-page.html',
  styleUrl: './reading-page.scss',
})
export class ReadingPage {
  private readonly loop = inject(LearningLoopService);

  /** La personne vient de s'inscrire : la carte d'accueil dit « Bienvenue ». */
  readonly firstVisit = input(false);

  protected readonly library = this.loop.library;
  protected readonly progress = this.loop.progress;
  protected readonly dayToValidate = this.loop.dayToValidate;
  protected readonly error = this.loop.error;
  protected readonly welcome = this.loop.welcome;
  protected readonly currentText = this.loop.currentText;
  /** `null` pendant la lecture ; les kanji révélés une fois la lecture terminée. */
  protected readonly revealed = signal<ReadonlySet<string> | null>(null);
  /** La personne quitte la lecture, vers la vue donnée, une fois le bilan enregistré. */
  readonly leave = output<View>();

  protected dismissWelcome(): void {
    this.loop.dismissWelcome();
  }

  protected finishReading(revealed: ReadonlySet<string>): void {
    this.revealed.set(revealed);
  }

  /** Enregistre le bilan, puis passe au texte suivant. */
  protected nextText(result: ReadingResult): void {
    this.record(result);
  }

  /** Enregistre le bilan, puis quitte la lecture vers la destination. */
  protected leaveTo(departure: Departure): void {
    this.record(departure.result);
    this.leave.emit(departure.to);
  }

  private record(result: ReadingResult): void {
    this.loop.record(result);
    this.revealed.set(null);
  }
}
