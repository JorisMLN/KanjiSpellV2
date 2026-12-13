import { Component, computed, inject, signal } from '@angular/core';
import { AccountService } from '../../core/account.service';
import { VeiledScreen } from '../veiled-screen/veiled-screen';

/**
 * La connexion simulée : sur l'écran voilé, un bloc vertical avec le logo, un
 * champ « Ton pseudo » et un bouton « Entrer ». Toute valeur non vide est
 * acceptée. Spec : `connexion`.
 */
@Component({
  selector: 'app-login-page',
  imports: [VeiledScreen],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private readonly account = inject(AccountService);

  protected readonly pseudo = signal('');
  /** Un pseudo fait seulement d'espaces compte comme vide. */
  protected readonly empty = computed(() => this.pseudo().trim() === '');

  protected enter(): void {
    if (!this.empty()) {
      this.account.login(this.pseudo());
    }
  }
}
