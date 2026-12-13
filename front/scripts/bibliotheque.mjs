// Outils de la bibliothèque de textes, à lancer depuis front/ :
//   npm run bibliotheque -- verifier <niveau>/lot-NN
//   npm run bibliotheque -- couverture <niveau>
//   npm run bibliotheque -- assembler
// Les règles sont dans bibliotheque-regles.mjs ; ce fichier lit et écrit les
// fichiers, et affiche les résultats.

import { build } from 'esbuild';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  couverture,
  formatJson,
  incoherencesDuLot,
  premierIdentifiantLibre,
  reglesBibliotheque,
  textesAssembles,
} from './bibliotheque-regles.mjs';

const front = join(dirname(fileURLToPath(import.meta.url)), '..');
const dossierBibliotheque = join(front, '..', 'bibliotheque');
const dossierMocks = join(front, 'public', 'mock');

const lireJson = (chemin) => JSON.parse(readFileSync(chemin, 'utf8'));

/** Tous les lots de la bibliothèque, rangés par nom (`n5/lot-01`). */
function lireLots() {
  const lots = [];
  for (const niveau of readdirSync(dossierBibliotheque, { withFileTypes: true })) {
    if (!niveau.isDirectory()) continue;
    const dossier = join(dossierBibliotheque, niveau.name);
    for (const fichier of readdirSync(dossier).sort()) {
      const nom = /^(lot-\d+)\.json$/.exec(fichier)?.[1];
      if (nom) lots.push({ ...lireJson(join(dossier, fichier)), nom: `${niveau.name}/${nom}` });
    }
  }
  return lots;
}

/** Charge `validateData`, en transpilant data-validation.ts avec l'esbuild du front. */
async function chargerValidateData() {
  const { outputFiles } = await build({
    entryPoints: [join(front, 'src', 'app', 'core', 'data-validation.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    write: false,
  });
  const source = Buffer.from(outputFiles[0].text).toString('base64');
  const module = await import(`data:text/javascript;base64,${source}`);
  return module.validateData;
}

async function verifier(nom) {
  const lots = lireLots();
  const lot = lots.find((l) => l.nom === nom);
  if (!lot) return echec(`lot introuvable : ${nom}`);

  const validateData = await chargerValidateData();
  const incoherences = validateData({
    kanji: lireJson(join(dossierMocks, 'kanji.json')),
    texts: lots.flatMap((l) => l.textes),
    progress: lireJson(join(dossierMocks, 'progress.json')),
  });
  const problemes = [...incoherencesDuLot(incoherences, lot), ...reglesBibliotheque(lot, lots)];

  for (const probleme of problemes) console.log(`${probleme.element} : ${probleme.message}`);
  console.log(problemes.length === 0 ? `${nom} : aucun problème` : `${nom} : ${problemes.length} problème(s)`);
  return problemes.length === 0 ? 0 : 1;
}

function lancerCouverture(niveauSaisi) {
  const niveau = niveauSaisi?.toUpperCase();
  if (!niveau) return echec('niveau manquant (exemple : N5)');
  const lots = lireLots();
  const { kanji, themes } = couverture(lireJson(join(dossierMocks, 'kanji.json')), lots, niveau);

  console.log(`Kanji ${niveau}, du moins couvert au plus couvert :`);
  for (const { character, count } of kanji) console.log(`${character} : ${count}`);
  console.log('Thèmes :');
  for (const { theme, count } of themes) console.log(`${theme} : ${count}`);
  console.log(`Premier identifiant libre : ${premierIdentifiantLibre(lots, niveau)}`);
  return 0;
}

function assembler() {
  const textes = textesAssembles(lireLots());
  writeFileSync(join(dossierMocks, 'texts.json'), formatJson(textes));
  console.log(`texts.json écrit : ${textes.length} textes`);
  return 0;
}

function echec(message) {
  console.error(message);
  return 2;
}

const [commande, argument] = process.argv.slice(2);
const commandes = {
  verifier: () => verifier(argument),
  couverture: () => lancerCouverture(argument),
  assembler: () => assembler(),
};

process.exitCode = commandes[commande]
  ? await commandes[commande]()
  : echec('commande inconnue : verifier <niveau>/lot-NN, couverture <niveau> ou assembler');
