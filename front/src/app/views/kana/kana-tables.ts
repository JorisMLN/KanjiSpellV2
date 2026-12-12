import { Component, signal } from '@angular/core';
import { KANA_SECTIONS } from './kana-data';

type Script = 'hiragana' | 'katakana';

/** Les parties du tableau, à plat : la grille CSS range les cases par colonnes. */
const SECTIONS = KANA_SECTIONS.map(({ title, columns, rows }) => ({ title, columns, cells: rows.flat() }));

/**
 * Les tableaux des hiragana et des katakana, un système d'écriture à la fois,
 * avec le romaji sous chaque kana. Consultation passive : rien n'est demandé,
 * rien n'est enregistré. Spec : `kana`.
 */
@Component({
  selector: 'app-kana-tables',
  templateUrl: './kana-tables.html',
  styleUrl: './kana-tables.scss',
})
export class KanaTables {
  protected readonly scripts: { id: Script; label: string }[] = [
    { id: 'hiragana', label: 'Hiragana' },
    { id: 'katakana', label: 'Katakana' },
  ];
  protected readonly sections = SECTIONS;
  protected readonly script = signal<Script>('hiragana');
}
