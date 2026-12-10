import { Component, computed, input } from '@angular/core';
import { inDisplayLanguage, splitKunyomi } from '../../core/display';
import { KanjiEntry } from '../../core/models';

/**
 * La fiche d'un kanji : caractère, on'yomi, kun'yomi et sens. Elle sert à la
 * révélation pendant la lecture et à l'écran de fin.
 */
@Component({
  selector: 'app-kanji-card',
  templateUrl: './kanji-card.html',
  styleUrl: './kanji-card.scss',
})
export class KanjiCard {
  readonly entry = input.required<KanjiEntry>();

  protected readonly kunyomi = computed(() => this.entry().kunyomi.map(splitKunyomi));
  protected readonly meanings = computed(() => inDisplayLanguage(this.entry().meanings)?.join(', ') ?? '');
}
