import { Injectable, signal } from '@angular/core';
import { readJson, removeStored, writeJson } from './browser-storage';

/** Clé du compte connecté dans le stockage local du navigateur. */
export const ACCOUNT_KEY = 'kanjispell.account';

/**
 * Le compte connecté, simulé dans le navigateur faute de backend. L'identifiant
 * est le pseudo sans les espaces autour, en minuscules. Rien n'est vérifié.
 * Spec : `connexion`.
 *
 * Phase 5 : ce service portera la vraie authentification.
 */
@Injectable({ providedIn: 'root' })
export class AccountService {
  private readonly _id = signal<string | null>(readStoredId());

  /** L'identifiant du compte connecté, ou `null` sans compte. */
  readonly id = this._id.asReadonly();

  /** Connecte le compte du pseudo. Le formulaire n'envoie jamais un pseudo vide. */
  login(pseudo: string): void {
    const id = pseudo.trim().toLowerCase();
    writeJson(ACCOUNT_KEY, id);
    this._id.set(id);
  }

  /** Déconnecte le compte. Ses données restent gardées dans le navigateur. */
  logout(): void {
    removeStored(ACCOUNT_KEY);
    this._id.set(null);
  }

  /** La clé de stockage du compte connecté : l'unique règle de nommage des clés par compte. */
  storageKey(base: string): string {
    const id = this._id();
    if (id === null) {
      throw new Error('Aucun compte connecté : la clé de stockage est celle d’un compte.');
    }
    return `${base}.${id}`;
  }
}

function readStoredId(): string | null {
  const saved = readJson(ACCOUNT_KEY);
  if (saved === null) {
    return null;
  }
  if (typeof saved !== 'string' || saved === '') {
    console.warn('Le compte gardé dans le navigateur est invalide : il est ignoré.', saved);
    return null;
  }
  return saved;
}
