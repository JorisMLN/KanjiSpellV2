import {
  ACQUISITION_COUNT,
  ByLanguage,
  JLPT_LEVELS,
  KANJI_STATUSES,
  KanjiEntry,
  KanjiProgress,
  Progress,
  ReadingText,
} from './models';

/** Les trois jeux de données, tels que servis par la source (mocks ou API). */
export interface DataSet {
  readonly kanji: readonly KanjiEntry[];
  readonly texts: readonly ReadingText[];
  readonly progress: Progress;
}

/** Une incohérence, qui nomme l'élément fautif (caractère, identifiant de texte…). */
export interface DataIssue {
  readonly source: 'kanji' | 'texts' | 'progress';
  readonly element: string;
  readonly message: string;
}

const KATAKANA = /^[ァ-ヺー]+$/;
const HIRAGANA = /^[ぁ-ゖ]+$/;
/** Kun'yomi : hiragana, avec les okurigana éventuels après un point (た.べる). */
const KUNYOMI = /^[ぁ-ゖ]+(\.[ぁ-ゖ]+)?$/;
/** Idéogrammes CJK (blocs unifié et extension A). */
const KANJI_CHAR = /[㐀-䶿一-鿿]/g;

/**
 * Vérifie la cohérence des données au regard des specs `catalogue-kanji`,
 * `bibliotheque-textes` et `progression-apprenant`. Fonction pure : elle
 * servira aussi à contrôler la bibliothèque générée par IA.
 *
 * @returns la liste des incohérences, vide si tout est cohérent.
 */
export function validateData(data: DataSet): DataIssue[] {
  const catalogue = new Set(data.kanji.map((k) => k.character));
  return [
    ...validateKanji(data.kanji),
    ...validateTexts(data.texts, catalogue),
    ...validateProgress(data.progress, catalogue),
  ];
}

function validateKanji(entries: readonly KanjiEntry[]): DataIssue[] {
  const issues: DataIssue[] = [];
  const issue = (element: string, message: string) => issues.push({ source: 'kanji', element, message });
  const seen = new Set<string>();

  for (const entry of entries) {
    const c = entry.character;
    if (seen.has(c)) issue(c, 'kanji en double dans le catalogue');
    seen.add(c);

    if (!isJlptLevel(entry.jlpt)) issue(c, `niveau JLPT inconnu : ${entry.jlpt}`);

    const onyomi = entry.onyomi ?? [];
    const kunyomi = entry.kunyomi ?? [];
    if (onyomi.length + kunyomi.length === 0) issue(c, 'aucune lecture');
    for (const r of onyomi) if (!KATAKANA.test(r)) issue(c, `on'yomi qui n'est pas en katakana : ${r}`);
    for (const r of kunyomi) {
      if (!KUNYOMI.test(r)) issue(c, `kun'yomi qui n'est pas en hiragana (okurigana après un point) : ${r}`);
    }

    if (!hasValueInSomeLanguage(entry.meanings, (list) => Array.isArray(list) && list.some(isFilled))) {
      issue(c, 'aucun sens');
    }
  }
  return issues;
}

function validateTexts(texts: readonly ReadingText[], catalogue: ReadonlySet<string>): DataIssue[] {
  const issues: DataIssue[] = [];
  const ids = new Set<string>();

  for (const text of texts) {
    const id = text.id;
    const issue = (message: string) => issues.push({ source: 'texts', element: id, message });

    if (ids.has(id)) issue('identifiant de texte en double');
    ids.add(id);

    if (!isJlptLevel(text.jlpt)) issue(`niveau JLPT inconnu : ${text.jlpt}`);
    if (!isFilled(text.theme)) issue('thème manquant');

    const lines = text.lines ?? [];
    if (lines.length < 1 || lines.length > 3) issue(`${lines.length} lignes : il en faut de 1 à 3`);

    const inSegments = new Set<string>();
    lines.forEach((line, index) => {
      if (line.length === 0) issue(`ligne ${index + 1} vide`);
      for (const segment of line) {
        const chars = kanjiIn(segment.text);
        chars.forEach((c) => inSegments.add(c));
        if (chars.length > 0) {
          if (!segment.reading || !HIRAGANA.test(segment.reading)) {
            issue(`segment « ${segment.text} » : lecture en hiragana manquante`);
          }
          if (!sameSet(chars, segment.kanji ?? [])) issue(`segment « ${segment.text} » : liste de kanji incorrecte`);
        } else if (segment.reading !== undefined || segment.kanji !== undefined) {
          issue(`segment « ${segment.text} » sans kanji : il ne doit avoir ni lecture ni kanji`);
        }
      }
    });

    const listed = new Set(text.kanji ?? []);
    for (const c of listed) if (!inSegments.has(c)) issue(`kanji ${c} listé mais absent du texte`);
    for (const c of inSegments) {
      if (!listed.has(c)) issue(`kanji ${c} présent dans le texte mais absent de sa liste`);
      if (!catalogue.has(c)) issue(`kanji ${c} absent du catalogue`);
    }

    if (!hasValueInSomeLanguage(text.translation, isFilled)) issue('aucune traduction');
  }
  return issues;
}

function validateProgress(progress: Progress, catalogue: ReadonlySet<string>): DataIssue[] {
  const issues: DataIssue[] = [];
  const issue = (element: string, message: string) => issues.push({ source: 'progress', element, message });

  if (!isJlptLevel(progress.level)) issue('level', `niveau actuel inconnu : ${progress.level}`);
  if (!isJlptLevel(progress.startLevel)) issue('startLevel', `niveau de départ inconnu : ${progress.startLevel}`);

  for (const [c, kanjiProgress] of Object.entries(progress.kanji ?? {})) {
    if (!catalogue.has(c)) issue(c, 'kanji absent du catalogue');
    if (!(KANJI_STATUSES as readonly string[]).includes(kanjiProgress.status)) {
      issue(c, `statut inconnu : ${kanjiProgress.status}`);
    } else if (!countMatchesStatus(kanjiProgress)) {
      issue(c, `compteur ${kanjiProgress.count} incohérent avec le statut ${kanjiProgress.status}`);
    }
  }
  return issues;
}

/** 0 si à revoir, 0 à 2 si en cours, 3 si acquis. */
function countMatchesStatus({ status, count }: KanjiProgress): boolean {
  if (!Number.isInteger(count)) return false;
  switch (status) {
    case 'toReview':
      return count === 0;
    case 'learning':
      return count >= 0 && count < ACQUISITION_COUNT;
    case 'acquired':
      return count === ACQUISITION_COUNT;
  }
}

function isJlptLevel(value: unknown): boolean {
  return (JLPT_LEVELS as readonly unknown[]).includes(value);
}

function isFilled(value: unknown): boolean {
  return typeof value === 'string' && value.trim() !== '';
}

function hasValueInSomeLanguage<T>(values: ByLanguage<T> | undefined, isValid: (value: T) => boolean): boolean {
  return Object.values(values ?? {}).some(isValid);
}

/** Les kanji distincts d'une chaîne, dans l'ordre d'apparition. */
function kanjiIn(text: string): string[] {
  return [...new Set(text.match(KANJI_CHAR) ?? [])];
}

function sameSet(a: readonly string[], b: readonly string[]): boolean {
  const setA = new Set(a);
  const setB = new Set(b);
  return setA.size === setB.size && [...setA].every((x) => setB.has(x));
}
