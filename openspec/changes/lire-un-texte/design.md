# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans les specs `lecture-texte` et `ecran-fin-lecture`.

État du front après la phase 0 (change `socle-front-donnees-mockees`) :
- projet Angular 22 dans `front/`, avec SCSS et Vitest, sans SSR. Aucun `provideZoneChangeDetection` n'est déclaré : l'application tourne sans zone.js, et l'affichage se met à jour par les signaux ;
- aucune route (`routes = []`) : le composant racine ne contient que le `router-outlet` ;
- dans `core/` : les types (`KanjiEntry`, `ReadingText`, `Segment`, `Progress`), `KanjiCatalogService.getAll()`, `TextLibraryService.getAll()` et `ProgressService.get()`, qui renvoient des promesses ;
- un segment à kanji ne contient que la partie en kanji du mot, et porte sa lecture en contexte : les okurigana sont dans le segment en kana qui suit (phase 0, design.md, décision 6) ;
- `public/mock/` : 13 kanji N5 et 2 textes. Un test vérifie leur cohérence à chaque `npm test`.

`72kou/solstice`, de la même personne, range ses pages dans `views/<page>/`.

Deux choix ont été faits avec la personne avant d'écrire ce change :
- dans un mot de plusieurs kanji, c'est le mot entier qui se révèle, et tous ses kanji comptent comme révélés ;
- après l'écran de fin, un bouton provisoire « Texte suivant » parcourt la bibliothèque dans l'ordre.

## Goals / Non-Goals

**Goals:**
- Une lecture jugeable à l'usage : texte confortable à lire, révélation fiable, sans déclenchement accidentel.
- La logique de la lecture (kanji révélés, notes, bilan) séparée de l'affichage, en fonctions pures testées, pour que la phase 2 la reprenne sans toucher aux composants.
- Un seul endroit où brancher plus tard l'appui long, pour l'agent qui s'occupe du mobile.

**Non-Goals:**
- Garder la lecture en cours quand on recharge la page.
- Le clavier comme moyen de révéler un mot.
- Fixer la direction artistique : le style de cette phase est provisoire.

## Decisions

### 1. Une page de lecture, sur la route par défaut

La lecture vit dans `views/reading/`, comme les pages de `solstice`, et s'affiche sur la route par défaut (`''`). La page charge les textes et le catalogue en parallèle, puis passe par quatre états : chargement, erreur, lecture, écran de fin.
- Raison : la phase 3 refera toute la navigation autour de la carte. Une seule route suffit d'ici là.
- Alternative : une route `lecture/:id`. Rejetée : il faudrait rediriger la route par défaut vers le premier texte, connu seulement après le chargement, pour une navigation qui sera remplacée.
- L'index du texte courant est un signal de la page. « Texte suivant » l'avance, et revient à 0 après le dernier texte.
- Une bibliothèque vide affiche un message, comme une erreur de chargement.

### 2. Le segment est l'unité de révélation

On survole et on révèle un segment à kanji, c'est-à-dire la partie en kanji d'un mot. Révéler 今日 révèle 今 et 日 ensemble. Révéler 行 (dans 行きます) ne concerne que 行 : les okurigana きます sont un segment en kana, qui ne réagit pas.

La lecture retient deux choses distinctes :
- **les segments révélés**, repérés par leur position (ligne, segment), pour savoir quelles lectures afficher. Un même mot présent deux fois n'est révélé qu'à l'endroit survolé ;
- **les kanji révélés**, un ensemble de caractères, pour l'écran de fin. Révéler 毎日 rend 日 révélé, même si la lecture de 今日 reste masquée.

### 3. La logique de lecture en fonctions pures

Un module pur, `views/reading/reading-session.ts`, sans Angular :
- révéler un segment : ajoute sa position et ses kanji à l'état de la lecture ;
- notes de départ de l'écran de fin : « je le connais » pour chaque kanji non révélé, aucune note pour chaque kanji révélé ;
- noter un kanji ;
- savoir si tous les kanji sont notés ;
- produire le bilan de lecture.

Les composants gardent cet état dans des signaux et n'appellent que ces fonctions.
- Raison : la phase 2 enregistrera le bilan et en tirera la progression. Elle reprendra ces fonctions telles quelles, et le backend de la phase 5 aussi.
- Alternative : l'état dans les composants. Rejetée, car il faudrait le réécrire en phase 2.

Les types partagés vont dans `core/models/reading.ts`, puisque la phase 2 les consommera :

```ts
type KanjiRating = 'known' | 'medium' | 'unknown';

interface ReadingResult {
  textId: string;
  kanji: { character: string; rating: KanjiRating; revealed: boolean }[];
}
```

`known` correspond à « je le connais », `medium` à « moyen », `unknown` à « je ne le connais pas ». Les kanji du bilan suivent l'ordre de la liste `kanji` du texte.

### 4. Tenir une seconde : une directive et un minuteur

Une directive posée sur chaque segment à kanji porte la révélation :
- `mouseenter` lance un minuteur de 1 000 ms (constante `REVEAL_HOLD_MS`) et passe le segment en « survol en cours », ce qui déclenche la vibration ;
- `mouseleave` annule le minuteur et arrête la vibration ;
- au bout du minuteur, la directive émet un événement de révélation ;
- sur un segment déjà révélé, elle ne lance plus de minuteur.

L'état « survol en cours » est un signal, pour que l'affichage suive sans zone.js.
- Raison : la directive est le seul endroit qui connaît la source du geste. L'agent mobile y ajoutera l'appui long sans toucher au reste.
- Alternative : déduire la seconde de la fin de l'animation CSS. Rejetée : le temps dépendrait de l'animation, et le mode « mouvement réduit » la supprime.
- Alternative : les événements `pointer*`. Rejetée pour cette phase : ils mélangent souris et tactile, alors que le tactile est hors périmètre.
- Tests : faux minuteurs de Vitest (`vi.useFakeTimers`, `vi.advanceTimersByTime`), pour vérifier 0,5 s, 1 s, et le survol interrompu puis repris, sans attente réelle.

### 5. La lecture en `<ruby>`, place réservée

Chaque segment à kanji est un `<ruby>` dont le `<rt>` contient la lecture. Tant que le segment n'est pas révélé, le `<rt>` est en `visibility: hidden`, et non retiré du DOM.
- Raison : la place de la lecture est réservée dès le départ, en hauteur et en largeur. La révélation ne déplace ni les lignes ni les mots. `visibility: hidden` retire aussi la lecture de l'arbre d'accessibilité.
- Alternative : n'insérer le `<rt>` qu'à la révélation. Rejetée : la ligne grandirait et le mot s'élargirait quand la lecture est plus large que les kanji (まいにち sur 毎日).
- Les segments en kana sont du texte simple, sans directive.

### 6. La fiche des kanji, en surimpression

Pendant que le pointeur est sur un mot révélé, une fiche s'affiche sous le mot, en position absolue, pour ne pas déplacer le texte. Elle montre chaque kanji du mot : caractère, on'yomi, kun'yomi et sens. Dans un kun'yomi, la partie après le point (les okurigana) est affichée en plus clair, sans le point.

Les fiches viennent du catalogue, chargé une fois par la page et rangé par caractère.

### 7. Une langue d'affichage provisoire

Les sens et la traduction s'affichent en `fr`, défini à un seul endroit. Si une donnée n'a pas de `fr`, la première langue disponible est affichée.
- Raison : la langue du produit est un point ouvert de concept.md, et les mocks ne remplissent que `fr`. Ce choix ne tranche rien et se change en une ligne.

### 8. L'écran de fin

Un composant reçoit le texte, les fiches de ses kanji et les kanji révélés :
- une rangée par kanji, dans l'ordre de la liste `kanji` du texte : le caractère, sa fiche, la mention « révélé » s'il l'a été, et trois boutons radio natifs pour la note ;
- la traduction, sous la liste ;
- « Texte suivant », désactivé tant qu'un kanji n'a pas de note. Le clic produit le bilan et le transmet à la page, qui passe au texte suivant.

En phase 1, la page ne fait rien du bilan : c'est le point où la phase 2 branchera l'enregistrement.
- Raison des boutons radio natifs : une note unique par kanji, le clavier et l'accessibilité sans code en plus.

### 9. Pas de traduction dans le DOM pendant la lecture

Pendant la lecture, la traduction n'est rendue nulle part, même masquée. Le composant de lecture ne la reçoit pas : seul l'écran de fin y a accès.

### 10. Vibration et mouvement réduit en CSS

La vibration est une animation CSS courte et en boucle (quelques pixels de déplacement), active pendant le « survol en cours ». Sous `prefers-reduced-motion: reduce`, l'animation est supprimée et remplacée par un repère immobile : un soulignement qui apparaît sous le mot. La seconde est comptée par la directive, donc elle ne change pas.

### 11. Un style sobre et provisoire

Papier blanc et encre indigo, en écho à la carte, sans la carte. Texte grand et centré.
- Raison : la direction artistique des textes et de l'écran de fin est un point ouvert. Ce style sert seulement à juger la lecture.

**Police : Noto Serif JP, hébergée avec le front.** Le japonais s'affiche en Noto Serif JP, une police à empattements (mincho), installée par le paquet npm `@fontsource-variable/noto-serif-jp` (licence OFL-1.1) et servie avec le front. Les mincho du système (`"Yu Mincho"`, `"Hiragino Mincho ProN"`) ne servent que de secours.
- Raison : à l'essai, aucun mincho n'était installé sur la machine de développement. Windows n'a que Yu Gothic sans les polices japonaises supplémentaires, et le texte s'affichait donc en gothique. Une police hébergée donne le même rendu partout.
- Version variable : un seul jeu de fichiers pour toutes les graisses, 7,8 Mo au total contre 100 Mo pour la version statique.
- La police est découpée en 124 morceaux par plages de caractères. Le navigateur ne télécharge que ceux dont le texte affiché a besoin : 7 morceaux et 242 ko pour le premier texte mocké.
- Alternative : les mincho du système seuls, choix d'abord retenu. Abandonnée, car le rendu dépendait des polices installées.
- Alternative : Google Fonts. Rejetée : chaque visite enverrait une requête à un service tiers.

### 12. Une poignée de textes N5 de plus

Trois ou quatre textes N5 s'ajoutent aux deux de la phase 0, sur d'autres thèmes, de 2 ou 3 lignes, avec au moins un autre mot de plusieurs kanji. Les kanji qui manquent au catalogue y sont ajoutés. Le test de cohérence de la phase 0 les contrôle.

### 13. Tests d'abord

Comme en phase 0 : TDD pour le module pur, la directive, les composants de lecture et de fin, et la page. Les composants sont testés avec des services remplacés par des doubles qui renvoient des promesses.

## Risks / Trade-offs

- **[La personne n'a pas de souris]** → Sur écran tactile, rien ne se révèle en phase 1. C'est assumé : le tactile revient à l'agent mobile, et la directive est son point d'entrée.
- **[La fiche cache la ligne du dessous]** → Elle n'apparaît que pendant le survol d'un mot révélé, et disparaît dès que le pointeur part. Sa place exacte sera revue avec la direction artistique.
- **[Un rechargement de page perd la lecture en cours]** → Accepté en phase 1, sans enregistrement. La phase 2 garde l'état dans le navigateur.
- **[Les textes mockés ne sont pas relus par des Japonais]** → Ils restent signalés comme non relus dans le README. La vraie bibliothèque passe par la relecture.
- **[Le style provisoire fausse le jugement sur le confort de lecture]** → La police, la taille et l'interligne sont regroupés dans quelques variables SCSS, faciles à ajuster pendant les essais.

## Migration Plan

Aucune : c'est le premier écran. En phase 3, la route par défaut passera à la carte, et la lecture deviendra un lieu de la carte (Honshu).

## Open Questions

- Le détail visuel de la fiche et de l'écran de fin sera revu avec la direction artistique, sans changer leur contenu.
