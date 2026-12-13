import {
  couverture,
  formatJson,
  incoherencesDuLot,
  premierIdentifiantLibre,
  reglesBibliotheque,
  textesAssembles,
// Module JavaScript sans déclaration de types : ses fonctions sont typées any ici.
// @ts-expect-error TS7016
} from '../../../scripts/bibliotheque-regles.mjs';

// Le texte minimal : le test ne regarde que l'identifiant, le niveau, les
// traductions, les kanji et le thème.
function texte(id: string, extra: Record<string, unknown> = {}) {
  return {
    id,
    jlpt: 'N5',
    theme: 'quotidien',
    kanji: ['日'],
    lines: [[{ text: '日', reading: 'ひ', kanji: ['日'] }]],
    translation: { fr: 'Le jour.', en: 'The day.' },
    ...extra,
  };
}

function lot(nom: string, etat: string, textes: unknown[], niveau = 'N5') {
  return { nom, niveau, etat, textes };
}

describe('reglesBibliotheque', () => {
  it('ne signale rien pour un lot correct', () => {
    expect(reglesBibliotheque(lot('n5/lot-01', 'brouillon', [texte('n5-0001')]))).toEqual([]);
  });

  it('signale une traduction anglaise manquante, en nommant le texte', () => {
    const t = texte('n5-0002', { translation: { fr: 'Le jour.' } });
    const problemes = reglesBibliotheque(lot('n5/lot-01', 'brouillon', [t]));
    expect(problemes).toEqual([{ element: 'n5-0002', message: 'traduction en en manquante' }]);
  });

  it('signale une traduction française vide', () => {
    const t = texte('n5-0003', { translation: { fr: '  ', en: 'The day.' } });
    const problemes = reglesBibliotheque(lot('n5/lot-01', 'brouillon', [t]));
    expect(problemes).toEqual([{ element: 'n5-0003', message: 'traduction en fr manquante' }]);
  });

  it("signale un texte dont le niveau n'est pas celui du lot", () => {
    const t = texte('n5-0004', { jlpt: 'N4' });
    const problemes = reglesBibliotheque(lot('n5/lot-01', 'brouillon', [t]));
    expect(problemes).toEqual([{ element: 'n5-0004', message: 'niveau N4 différent de celui du lot (N5)' }]);
  });
});

describe('incoherencesDuLot', () => {
  const issues = [
    { source: 'texts', element: 'n5-0001', message: 'thème manquant' },
    { source: 'texts', element: 'n5-0100', message: 'thème manquant' },
    { source: 'kanji', element: '日', message: 'aucune lecture' },
    { source: 'progress', element: '日', message: 'kanji absent du catalogue' },
    { source: 'texts', element: 'n5-0002', message: 'identifiant de texte en double' },
  ];

  it('ne garde que les incohérences des textes du lot', () => {
    const lotVerifie = lot('n5/lot-01', 'brouillon', [texte('n5-0001'), texte('n5-0002')]);
    expect(incoherencesDuLot(issues, lotVerifie).map((i: { element: string }) => i.element)).toEqual([
      'n5-0001',
      'n5-0002',
    ]);
  });
});

describe('identifiants en double entre lots', () => {
  it('sont signalés pour chacun des deux lots', () => {
    const a = lot('n5/lot-01', 'brouillon', [texte('n5-0001')]);
    const b = lot('n5/lot-02', 'brouillon', [texte('n5-0001'), texte('n5-0002')]);
    expect(reglesBibliotheque(a, [a, b])).toEqual([
      { element: 'n5-0001', message: 'identifiant déjà pris par le lot n5/lot-02' },
    ]);
    expect(reglesBibliotheque(b, [a, b])).toEqual([
      { element: 'n5-0001', message: 'identifiant déjà pris par le lot n5/lot-01' },
    ]);
  });
});

describe('couverture', () => {
  const catalogue = [
    { character: '日', jlpt: 'N5' },
    { character: '月', jlpt: 'N5' },
    { character: '火', jlpt: 'N5' },
    { character: '犬', jlpt: 'N4' },
  ];

  it('liste les kanji du niveau du moins au plus couvert, ceux à 0 en premier', () => {
    const lots = [
      lot('n5/lot-00', 'exemple', [
        texte('n5-0001', { kanji: ['日', '月'] }),
        texte('n5-0002', { kanji: ['日'] }),
        texte('n5-0003', { kanji: ['日'] }),
      ]),
    ];
    expect(couverture(catalogue, lots, 'N5').kanji).toEqual([
      { character: '火', count: 0 },
      { character: '月', count: 1 },
      { character: '日', count: 3 },
    ]);
  });

  it('compte les textes par thème, du plus fourni au moins fourni', () => {
    const lots = [
      lot('n5/lot-00', 'accepte', [
        texte('n5-0001', { theme: 'repas' }),
        texte('n5-0002', { theme: 'ville' }),
        texte('n5-0003', { theme: 'repas' }),
      ]),
    ];
    expect(couverture(catalogue, lots, 'N5').themes).toEqual([
      { theme: 'repas', count: 2 },
      { theme: 'ville', count: 1 },
    ]);
  });

  it("ne compte pas les brouillons, ni les lots d'un autre niveau", () => {
    const lots = [
      lot('n5/lot-01', 'brouillon', [texte('n5-0001', { kanji: ['日'] })]),
      lot('n4/lot-01', 'accepte', [texte('n4-0001', { kanji: ['日'], jlpt: 'N4' })], 'N4'),
      lot('n5/lot-02', 'relu-humain', [texte('n5-0002', { kanji: ['月'] })]),
    ];
    const { kanji, themes } = couverture(catalogue, lots, 'N5');
    expect(kanji).toEqual([
      { character: '日', count: 0 },
      { character: '火', count: 0 },
      { character: '月', count: 1 },
    ]);
    expect(themes).toEqual([{ theme: 'quotidien', count: 1 }]);
  });
});

describe('premierIdentifiantLibre', () => {
  it('suit le plus grand identifiant du niveau, brouillons compris', () => {
    const lots = [
      lot('n5/lot-00', 'exemple', [texte('n5-0015')]),
      lot('n5/lot-01', 'brouillon', [texte('n5-0020'), texte('n5-0003')]),
      lot('n4/lot-01', 'brouillon', [texte('n4-0090')], 'N4'),
    ];
    expect(premierIdentifiantLibre(lots, 'N5')).toBe('n5-0021');
  });

  it("commence à 0001 quand le niveau n'a aucun texte", () => {
    expect(premierIdentifiantLibre([], 'N4')).toBe('n4-0001');
  });
});

describe('textesAssembles', () => {
  it('garde exemple, accepte et relu-humain, exclut les brouillons, et range par identifiant', () => {
    const lots = [
      lot('n5/lot-02', 'accepte', [texte('n5-0030'), texte('n5-0016')]),
      lot('n5/lot-03', 'brouillon', [texte('n5-0040')]),
      lot('n5/lot-00', 'exemple', [texte('n5-0002'), texte('n5-0001')]),
      lot('n4/lot-01', 'relu-humain', [texte('n4-0001', { jlpt: 'N4' })], 'N4'),
    ];
    expect(textesAssembles(lots).map((t: { id: string }) => t.id)).toEqual([
      'n4-0001',
      'n5-0001',
      'n5-0002',
      'n5-0016',
      'n5-0030',
    ]);
  });
});

describe('formatJson', () => {
  it('écrit une valeur plate sur une ligne et ouvre les structures imbriquées', () => {
    const valeur = [{ id: 'a', kanji: ['日', '月'], lines: [[{ text: 'は' }]], translation: { fr: 'x' } }];
    expect(formatJson(valeur)).toBe(
      [
        '[',
        '  {',
        '    "id": "a",',
        '    "kanji": ["日", "月"],',
        '    "lines": [',
        '      [',
        '        { "text": "は" }',
        '      ]',
        '    ],',
        '    "translation": { "fr": "x" }',
        '  }',
        ']',
        '',
      ].join('\n'),
    );
  });

  it("relit ce qu'elle écrit", () => {
    const valeur = [texte('n5-0001'), texte('n5-0002')];
    expect(JSON.parse(formatJson(valeur))).toEqual(valeur);
  });
});
