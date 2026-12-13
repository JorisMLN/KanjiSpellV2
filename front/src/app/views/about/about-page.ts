import { Component } from '@angular/core';

/** Une carte de l'à-propos : titre japonais, nom et texte français, aquarelle. */
interface AboutCard {
  readonly kanji: string;
  readonly hiragana: string;
  readonly name: string;
  readonly text: string;
  /** Le fichier d'aquarelle, dans `public/about/`. */
  readonly image: string;
}

/**
 * L'à-propos : une introduction, puis quatre cartes étroites sur des
 * aquarelles, sur le modèle de l'à-propos de 72kou. Consultation passive.
 * Spec : `a-propos`.
 */
@Component({
  selector: 'app-about-page',
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {
  protected readonly cards: readonly AboutCard[] = [
    {
      kanji: '読む',
      hiragana: 'よむ',
      name: 'La méthode',
      text: "Tu lis d'abord sans aide. En cas de doute, garde la souris une seconde sur un mot pour le révéler. Un kanji lu sans aide est acquis ; un kanji révélé reviendra dans un autre texte.",
      image: 'about/about1.png',
    },
    {
      kanji: '仕組み',
      hiragana: 'しくみ',
      name: 'Le fonctionnement',
      text: "Les kanji avancent par paliers, du N5 au N1. Les textes arrivent par trois, choisis pour mêler des kanji à revoir et des kanji nouveaux. Un texte lu valide ta journée, et la streak compte les jours d'affilée.",
      image: 'about/about2.png',
    },
    {
      kanji: '開発中',
      hiragana: 'かいはつちゅう',
      name: 'Le projet',
      text: "KanjiSpell est en cours de développement. Les textes actuels sont des exemples écrits pour le développement : ils n'ont pas encore été relus par des Japonais. Ta progression reste dans ce navigateur.",
      image: 'about/about3.png',
    },
    {
      kanji: '謝辞',
      hiragana: 'しゃじ',
      name: 'Les crédits',
      text: 'Une application Blue Lavender Software. Les textes japonais s\'affichent en Noto Serif JP, sous licence SIL Open Font License.',
      image: 'about/about4.png',
    },
  ];
}
