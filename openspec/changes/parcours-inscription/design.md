# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans la spec `inscription` et dans les deltas de `connexion`, `kanji-du-jour`, `progression-apprenant` et `paquet-textes`.

État du front :
- **`HomePage`** affiche `LoginPage` sans compte connecté, sinon `MapPage`.
- **`LoginPage`** porte tout son écran :
  - la carte en vue d'ensemble ;
  - le voile flou et nacré ;
  - le bloc vertical centré, avec le logo et le formulaire.

  Le voile et le bloc sont stylés dans `login-page.scss`.
- **`ProgressService`** (`core/progress.service.ts`) :
  - `get()` lit la progression du compte dans le navigateur, si elle respecte le format. Sinon, il la charge depuis `public/mock/progress.json` par `HttpClient` ;
  - `save()` l'écrit dans le navigateur ;
  - `hasSavedProgress()` dit si le navigateur en garde une.
- **`LearningLoopService`** décide « Bienvenue » ou « Re-bienvenue » au chargement, avec `hasSavedProgress()`. Comme la progression n'est écrite qu'au premier bilan, une personne qui n'a encore rien lu voit toujours « Bienvenue ».
- **`ReadingPage`** affiche « La bibliothèque n'a pas encore de texte pour ton niveau. » sans aucune sortie. Avec des mocks tous N5, un départ au N4 ou au N3 resterait bloqué sur ce message.
- **`data-validation.ts`** contrôle les trois mocks, dont `progress.json` face au catalogue. `mock-data.spec.ts` lance ces contrôles.
- **Les règles des paliers** : `isPastLevel` (`core/learning/levels.ts`) rend acquis les kanji des niveaux inférieurs, sans rien enregistrer. Le kanji-dex et le tirage s'en servent déjà.

## Goals / Non-Goals

**Goals:**
- **La règle du niveau de départ est une fonction pure**, testée sans composant.
- **La progression d'un compte a une seule origine : l'inscription.** Le front ne la remplace jamais par une autre.
- **L'écran voilé de la connexion est écrit une seule fois**, et l'inscription le réutilise.

**Non-Goals:**
- **Garder les réponses d'une inscription interrompue.** Elle reprend à la première étape.
- **Supprimer `progress.json`.** Il reste l'exemple vérifié du format de `GET /me/progress`, et ses contrôles face au catalogue restent utiles pour le futur backend.

## Decisions

### 1. Le niveau et la progression de départ : `core/learning/start-level.ts`

`start-level.ts` déclare :
- **`KANJI_COUNT_CHOICES`** : `[10, 30, 50, 100, 300]`, les réponses à « Combien, à peu près ? » ;
- **`startLevelFor(kanjiCount: number): JlptLevel`** : 0 et tout nombre sous 100 donnent `N5`, de 100 à moins de 300 `N4`, 300 et plus `N3`. La réponse « Non » vaut 0 ;
- **`startingProgress(level: JlptLevel): Progress`** : `{ level, startLevel: level, kanji: {}, streak: { current: 0, lastReadingDay: null } }`.

Les seuils sont les repères cumulés courants, environ 100 kanji pour le N5 et 300 en comptant le N4, écrits une seule fois avec un commentaire. Les kanji des niveaux inférieurs n'ont rien à enregistrer : `isPastLevel` les rend déjà acquis.

Alternative : une table qui associe chaque réponse à son niveau. Rejetée : la règle est un seuil sur un nombre, et la table répéterait les seuils pour chaque réponse.

### 2. L'écran voilé : `views/veiled-screen`

`VeiledScreen` (`app-veiled-screen`) reprend tel quel l'écran de `LoginPage` : la carte en vue d'ensemble, le voile, et le bloc vertical centré. Son contenu est projeté dans le bloc par `<ng-content />`. Les styles du voile et du bloc passent de `login-page.scss` à `veiled-screen.scss`.

`LoginPage` y projette le logo et le formulaire. Ses tests ne changent pas, sauf les sélecteurs que le déplacement rendrait faux.

Alternative : recopier le voile et le bloc dans l'inscription. Rejetée : le même écran serait écrit deux fois (règle DRY de CLAUDE.md).

### 3. L'inscription : `views/sign-up/sign-up-page`

`SignUpPage` (`app-sign-up-page`) affiche `<app-veiled-screen>` et une étape à la fois. Elle tient deux signaux :
- `step` : `'kana'`, `'level'` ou `'reveal'`, `'kana'` au départ ;
- `knowsKanji` : `null` tant que la personne n'a pas répondu à « Est-ce que tu connais des kanji ? », puis `true`.

Le niveau déduit est gardé dans un troisième signal, `level`.

Les étapes :
- **`kana`** : le texte de l'avertissement, puis « Continuer », qui passe à `level` ;
- **`level`** :
  - la question et deux boutons, « Oui » et « Non » ;
  - « Non » retient `startLevelFor(0)` et passe à `reveal` ;
  - « Oui » affiche « Combien, à peu près ? » et un bouton par nombre de `KANJI_COUNT_CHOICES`. Un nombre retient `startLevelFor(nombre)` et passe à `reveal` ;
- **`reveal`** : l'explication de la révélation, puis « Commencer ».

« Commencer » :
1. écrit `startingProgress(level)` par `ProgressService.save()` ;
2. émet la sortie `done`.

Rien n'est écrit avant : une inscription interrompue ne laisse aucune trace.

Chaque étape a un titre `<h1>`, ses paragraphes et ses boutons. La mise en page est celle du bloc de connexion.

### 4. La page d'accueil choisit entre trois écrans

`HomePage` affiche :
- sans compte : `LoginPage` ;
- avec un compte sans progression gardée : `SignUpPage` ;
- sinon : `MapPage`.

Deux signaux, recalculés à chaque changement de compte par `linkedSignal` sur `account.id()` :
- **`signingUp`** : vrai quand un compte est connecté et que `ProgressService.hasSavedProgress()` est faux ;
- **`justSignedUp`** : faux au départ.

À la sortie `done` de `SignUpPage`, `signingUp` passe à faux et `justSignedUp` à vrai. `MapPage` reçoit `justSignedUp` par une entrée `firstVisit`.

### 5. « Bienvenue » vient de l'inscription

`hasSavedProgress()` ne peut plus distinguer une première visite : l'inscription garde la progression avant la carte. L'information descend donc par les entrées :
1. `HomePage` passe `[firstVisit]` à `MapPage` ;
2. `MapPage` la passe à `ReadingPage` ;
3. `ReadingPage` passe `[returning]="!firstVisit()"` à `WelcomeCard`.

`LearningLoopService` n'appelle plus `hasSavedProgress()`, et son `Welcome` perd `returning`.

Alternative : un service racine qui retiendrait l'inscription récente. Rejetée : un état global caché pour une information qui suit le chemin des composants.

### 6. La progression ne vient plus du fichier mocké

`ProgressService.get()` :
- renvoie la progression gardée si elle respecte le format ;
- sinon, rejette avec une erreur, après l'avertissement dans la console s'il y avait une progression illisible.

`ProgressService` n'injecte plus `HttpClient`, et `DATA_PATHS.progress` disparaît de `data-source.ts`. La boucle affiche déjà « La progression n'a pas pu être chargée. » quand `get()` échoue.

`public/mock/progress.json` reste, contrôlé par `mock-data.spec.ts` au format de `GET /me/progress`. Le commentaire du modèle `Progress` et le README le disent.

### 7. Le palier sans texte : « Revenir à la carte »

Sous l'annonce « La bibliothèque n'a pas encore de texte pour ton niveau. », `ReadingPage` ajoute un bouton « Revenir à la carte », avec la classe `to-map`. Il émet `leave` vers `overview`. Le bouton est stylé comme les autres boutons à l'encre (`theme.button`).

### 8. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord.

**`core/learning/start-level.spec.ts`** :
- `startLevelFor` : 0, 10, 30 et 50 donnent `N5` ; 100 donne `N4` ; 300 donne `N3` ;
- `KANJI_COUNT_CHOICES` vaut `[10, 30, 50, 100, 300]` ;
- `startingProgress('N4')` donne N4 en niveau et en départ, aucun kanji, une streak à 0 sans dernier jour, et respecte `validateProgressFormat`.

**`views/veiled-screen/veiled-screen.spec.ts`** :
- la carte en vue d'ensemble ;
- le voile ;
- le contenu projeté dans le bloc.

**`views/sign-up/sign-up-page.spec.ts`**, avec un faux `ProgressService` :
- la première étape et « Continuer » ;
- « Non » mène à l'explication ;
- « Oui » propose les cinq nombres ;
- aucun des mots N5, N4, N3, N2, N1 ou JLPT dans la deuxième étape ;
- « Commencer » après « Non » écrit une progression N5, après 100 une progression N4, après 300 une progression N3, puis émet `done` ;
- rien n'est écrit avant « Commencer ».

**`core/progress.service.spec.ts`** :
- les tests « sans progression gardée » deviennent : `get()` rejette sans rien charger ;
- une progression illisible fait aussi rejeter, avec l'avertissement.

**`views/home-page.spec.ts`** :
- un nouveau compte voit l'inscription après « Entrer » ;
- à la fin de l'inscription, la carte d'accueil dit « Bienvenue » ;
- un compte avec une progression gardée va directement à la carte d'accueil, qui dit « Re-bienvenue » ;
- les tests existants sont adaptés : leur faux `ProgressService` garde une progression.

**`core/learning-loop.service.spec.ts`**, **`views/reading/reading-page.spec.ts`** et **`views/map/map-page.spec.ts`** :
- la carte d'accueil dit « Bienvenue » quand `firstVisit` est vrai, « Re-bienvenue » sinon ;
- le palier sans texte propose « Revenir à la carte », qui émet `leave` vers `overview` ;
- dans `MapPage`, ce bouton mène à la carte de navigation avec ses étiquettes.

**`core/mock-data.spec.ts`** : inchangé. `progress.json` reste contrôlé.

La mise en page de l'inscription se vérifie dans le navigateur, par la session principale.

## Risks / Trade-offs

- **[Un départ au N4 ou au N3 n'a aucun texte dans les mocks]** → La page le dit, et « Revenir à la carte » ouvre les kana, le kanji-dex et la déconnexion. Le kanji-dex montre les kanji N5 comme acquis.
- **[Une progression illisible bloque le compte sur un message d'erreur]** → C'est voulu : remplacer une progression en silence ferait perdre des données. Le README garde la commande pour repartir de zéro.
- **[Une faute de frappe dans le pseudo mène à l'inscription d'un autre compte]** → Il faut finir l'inscription, puis se déconnecter. Un retour à la connexion pourra venir avec le profil.
- **[Les comptes créés avant ce change sans avoir rien lu n'ont pas de progression gardée]** → Ils passent par l'inscription à leur prochaine connexion, ce qui est le comportement attendu pour eux.
