// Règles de la bibliothèque de textes : des fonctions pures, qui prennent des
// données et rendent des données. La lecture et l'écriture des fichiers sont
// dans bibliotheque.mjs.
//
// Un « lot » est : { nom: 'n5/lot-01', niveau: 'N5', etat: 'brouillon', textes: [...] }.

/** États dont les textes sont servis au front et comptés dans la couverture. */
const ETATS_PUBLIES = ['exemple', 'accepte', 'relu-humain'];
const LANGUES_EXIGEES = ['fr', 'en'];

const estRempli = (valeur) => typeof valeur === 'string' && valeur.trim().length > 0;

/**
 * Règles propres à la bibliothèque, en plus des règles de format des données :
 * traductions en français et en anglais, niveau du lot, identifiants uniques
 * parmi les autres lots.
 *
 * @returns les problèmes, chacun avec l'identifiant du texte fautif.
 */
export function reglesBibliotheque(lot, tousLesLots = [lot]) {
  const problemes = [];
  const identifiantsAilleurs = new Map();
  for (const autre of tousLesLots) {
    if (autre.nom === lot.nom) continue;
    for (const texte of autre.textes) identifiantsAilleurs.set(texte.id, autre.nom);
  }

  for (const texte of lot.textes) {
    const probleme = (message) => problemes.push({ element: texte.id, message });
    for (const langue of LANGUES_EXIGEES) {
      if (!estRempli(texte.translation?.[langue])) probleme(`traduction en ${langue} manquante`);
    }
    if (texte.jlpt !== lot.niveau) probleme(`niveau ${texte.jlpt} différent de celui du lot (${lot.niveau})`);
    if (identifiantsAilleurs.has(texte.id)) probleme(`identifiant déjà pris par le lot ${identifiantsAilleurs.get(texte.id)}`);
  }
  return problemes;
}

/** Garde, parmi les incohérences de `validateData`, celles des textes du lot. */
export function incoherencesDuLot(incoherences, lot) {
  const identifiants = new Set(lot.textes.map((texte) => texte.id));
  return incoherences.filter((i) => i.source === 'texts' && identifiants.has(i.element));
}

/**
 * Couverture d'un niveau : nombre de textes par kanji du catalogue (du moins
 * au plus couvert, à égalité dans l'ordre du catalogue) et par thème. Seuls
 * les lots publiés comptent.
 */
export function couverture(catalogue, lots, niveau) {
  const textes = lots
    .filter((lot) => lot.niveau === niveau && ETATS_PUBLIES.includes(lot.etat))
    .flatMap((lot) => lot.textes);

  const kanji = catalogue
    .filter((entree) => entree.jlpt === niveau)
    .map((entree) => ({
      character: entree.character,
      count: textes.filter((texte) => texte.kanji.includes(entree.character)).length,
    }))
    .sort((a, b) => a.count - b.count);

  const parTheme = new Map();
  for (const texte of textes) parTheme.set(texte.theme, (parTheme.get(texte.theme) ?? 0) + 1);
  const themes = [...parTheme]
    .map(([theme, count]) => ({ theme, count }))
    .sort((a, b) => b.count - a.count || a.theme.localeCompare(b.theme));

  return { kanji, themes };
}

/** Premier identifiant libre du niveau (`n5-0016`), brouillons compris. */
export function premierIdentifiantLibre(lots, niveau) {
  const prefixe = niveau.toLowerCase();
  const motif = new RegExp(`^${prefixe}-(\\d+)$`);
  const plusGrand = lots
    .flatMap((lot) => lot.textes)
    .map((texte) => motif.exec(texte.id))
    .filter(Boolean)
    .reduce((max, trouve) => Math.max(max, Number(trouve[1])), 0);
  return `${prefixe}-${String(plusGrand + 1).padStart(4, '0')}`;
}

/** Textes à servir au front : lots publiés, rangés par identifiant. */
export function textesAssembles(lots) {
  return lots
    .filter((lot) => ETATS_PUBLIES.includes(lot.etat))
    .flatMap((lot) => lot.textes)
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

const estPrimitif = (valeur) => valeur === null || typeof valeur !== 'object';
const estPlat = (valeur) =>
  estPrimitif(valeur) ||
  (Array.isArray(valeur)
    ? valeur.every(estPrimitif)
    : Object.values(valeur).every((v) => estPrimitif(v) || (Array.isArray(v) && v.every(estPrimitif))));

/**
 * JSON indenté de 2 espaces, où les listes de valeurs simples, les segments et
 * les traductions tiennent sur une ligne. C'est le format de `texts.json`.
 */
export function formatJson(valeur) {
  return `${formater(valeur, 0)}\n`;
}

function formater(valeur, profondeur) {
  if (estPrimitif(valeur)) return JSON.stringify(valeur);
  const marge = '  '.repeat(profondeur + 1);
  const fin = '  '.repeat(profondeur);

  if (Array.isArray(valeur)) {
    if (valeur.length === 0) return '[]';
    if (estPlat(valeur)) return `[${valeur.map((v) => JSON.stringify(v)).join(', ')}]`;
    return `[\n${valeur.map((v) => marge + formater(v, profondeur + 1)).join(',\n')}\n${fin}]`;
  }

  const entrees = Object.entries(valeur);
  if (estPlat(valeur)) {
    return `{ ${entrees.map(([cle, v]) => `${JSON.stringify(cle)}: ${formater(v, profondeur)}`).join(', ')} }`;
  }
  return `{\n${entrees.map(([cle, v]) => `${marge}${JSON.stringify(cle)}: ${formater(v, profondeur + 1)}`).join(',\n')}\n${fin}}`;
}
