import { Component, inject, linkedSignal } from '@angular/core';
import { AccountService } from '../core/account.service';
import { ProgressService } from '../core/progress.service';
import { LoginPage } from './login/login-page';
import { MapPage } from './map/map-page';
import { SignUpPage } from './sign-up/sign-up-page';

/**
 * La page racine : le champ de connexion sans compte connecté, l'inscription
 * pour un compte sans progression gardée, la carte de navigation sinon. La
 * carte est créée à la connexion et détruite à la déconnexion, avec la boucle
 * d'apprentissage de la session. Specs : `connexion`, `inscription`.
 */
@Component({
  selector: 'app-home-page',
  imports: [LoginPage, MapPage, SignUpPage],
  template: `
    @if (!account.id()) {
      <app-login-page />
    } @else if (signingUp()) {
      <app-sign-up-page (done)="finishSignUp()" />
    } @else {
      <app-map-page [firstVisit]="justSignedUp()" />
    }
  `,
})
export class HomePage {
  protected readonly account = inject(AccountService);
  private readonly progress = inject(ProgressService);

  /** Vrai quand un compte est connecté sans progression gardée ; recalculé à chaque changement de compte. */
  protected readonly signingUp = linkedSignal(() => this.account.id() !== null && !this.progress.hasSavedProgress());
  /** Vrai juste après l'inscription : la carte d'accueil dit « Bienvenue ». */
  protected readonly justSignedUp = linkedSignal({ source: this.account.id, computation: () => false });

  protected finishSignUp(): void {
    this.signingUp.set(false);
    this.justSignedUp.set(true);
  }
}
