import { Component, inject } from '@angular/core';
import { AccountService } from '../core/account.service';
import { LoginPage } from './login/login-page';
import { MapPage } from './map/map-page';

/**
 * La page racine : le champ de connexion sans compte connecté, la carte de
 * navigation avec un compte. La carte est créée à la connexion et détruite à la
 * déconnexion, avec la boucle d'apprentissage de la session. Spec : `connexion`.
 */
@Component({
  selector: 'app-home-page',
  imports: [LoginPage, MapPage],
  template: `
    @if (account.id()) {
      <app-map-page />
    } @else {
      <app-login-page />
    }
  `,
})
export class HomePage {
  protected readonly account = inject(AccountService);
}
