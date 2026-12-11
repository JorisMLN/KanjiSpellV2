import { ByLanguage, JLPT_LEVELS, KANJI_STATUSES, KanjiEntry, Progress, REVIEW_RATINGS, ReadingText } from './models';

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
  const catalogue = new Map(data.kanji.map((k) => [k.character, k]));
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

function validateTexts(texts: readonly ReadingText[], catalogue: ReadonlyMap<string, KanjiEntry>): DataIssue[] {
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

    // Le niveau d'un texte est celui de son kanji le plus difficile.
    if (isJlptLevel(text.jlpt)) {
      const textRank = JLPT_LEVELS.indexOf(text.jlpt);
      for (const c of inSegments) {
        const level = catalogue.get(c)?.jlpt;
        if (level && JLPT_LEVELS.indexOf(level) > textRank) {
          issue(`kanji ${c} (${level}) plus difficile que le niveau du texte (${text.jlpt})`);
        }
      }
      if (![...inSegments].some((c) => catalogue.get(c)?.jlpt === text.jlpt)) {
        issue(`aucun kanji ${text.jlpt} : le niveau d'un texte est celui de son kanji le plus difficile`);
      }
    }

    if (!hasValueInSomeLanguage(text.translation, isFilled)) issue('aucune traduction');
  }
  return issues;
}

function validateProgress(progress: Progress, catalogue: ReadonlyMap<string, KanjiEntry>): DataIssue[] {
  const issues = validateProgressFormat(progress);
  if (issues.length > 0 && !isRecord(progress?.kanji)) {
    return issues;
  }
  for (const c of Object.keys(progress.kanji)) {
    const entry = catalogue.get(c);
    if (!entry) {
      issues.push({ source: 'progress', element: c, message: 'kanji absent du catalogue' });
    } else if (entry.jlpt !== progress.level) {
      issues.push({
        source: 'progress',
        element: c,
        message: `kanji ${entry.jlpt} hors du palier en cours (${progress.level}) : seul le palier en cours est stocké`,
      });
    }
  }
  return issues;
}

/**
 * Vérifie le format de la progression, sans le catalogue : niveaux, statuts,
 * dernière note des kanji à revoir, streak. Sert aussi à contrôler une
 * progression gardée dans le navigateur avant de s'en servir.
 *
 * @returns la liste des incohérences, vide si le format est respecté.
 */
export function validateProgressFormat(progress: Progress): DataIssue[] {
  const issues: DataIssue[] = [];
  const issue = (element: string, message: string) => issues.push({ source: 'progress', element, message });

  if (!isRecord(progress)) {
    issue('progress', "la progression n'est pas un objet");
    return issues;
  }

  const levelOk = isJlptLevel(progress.level);
  const startOk = isJlptLevel(progress.startLevel);
  if (!levelOk) issue('level', `niveau actuel inconnu : ${progress.level}`);
  if (!startOk) issue('startLevel', `niveau de départ inconnu : ${progress.startLevel}`);
  if (levelOk && startOk && JLPT_LEVELS.indexOf(progress.level) < JLPT_LEVELS.indexOf(progress.startLevel)) {
    issue('level', `niveau actuel ${progress.level} inférieur au niveau de départ ${progress.startLevel}`);
  }

  if (!isRecord(progress.kanji)) {
    issue('kanji', "la liste des kanji n'est pas un objet");
  } else {
    for (const [c, line] of Object.entries(progress.kanji as Record<string, unknown>)) {
      const status: unknown = isRecord(line) ? line['status'] : undefined;
      const lastRating: unknown = isRecord(line) ? line['lastRating'] : undefined;
      if (!(KANJI_STATUSES as readonly unknown[]).includes(status)) {
        issue(c, `statut inconnu : ${String(status)}`);
      } else if (status === 'toReview' && !(REVIEW_RATINGS as readonly unknown[]).includes(lastRating)) {
        issue(c, `kanji à revoir sans dernière note valide (« moyen » ou « je ne le connais pas ») : ${String(lastRating)}`);
      } else if (status === 'acquired' && lastRating !== undefined) {
        issue(c, 'kanji acquis avec une note : seul un kanji à revoir garde sa dernière note');
      }
    }
  }

  const streak: unknown = progress.streak;
  if (
    !isRecord(streak) ||
    !Number.isInteger(streak['current']) ||
    (streak['current'] as number) < 0 ||
    !(streak['lastReadingDay'] === null || typeof streak['lastReadingDay'] === 'string')
  ) {
    issue('streak', 'streak invalide');
  }
  return issues;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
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
