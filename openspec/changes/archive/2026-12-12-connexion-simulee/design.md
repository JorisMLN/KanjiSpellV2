# Design

## Context

La motivation est dans proposal.md, section « Why ». Les exigences sont dans la spec `connexion` et dans les deltas de :
- `progression-apprenant` ;
- `kanji-du-jour` ;
- `carte-japon` ;
- `navigation-carte`.

État du front à la fin du change `navigation-par-la-carte` :
- **La route par défaut ouvre `MapPage`**, qui tient le lieu où l'on est. Elle part du lieu de lecture et lit `LearningLoopService` pour choisir la caméra.
- **`LearningLoopService` est fourni à la racine.** Il charge la bibliothèque, la progression et le kanji du jour dès sa création, puis tient la carte d'accueil et le paquet.
- **Le stockage local passe par deux services :**
  - `ProgressService` écrit et lit la progression sous la clé fixe `kanjispell.progress`. C'est par cette clé que `hasSavedProgress()` décide entre « Bienvenue » et « Re-bienvenue » ;
  - `DailyKanjiService` fait de même avec le kanji du jour, sous `kanjispell.daily`.
- **`JapanMap`** pose les étiquettes des lieux aux points projetés.

Le logo est fourni par la personne dans `Assets/logo_full_1024.png` : un PNG carré de 1024 px, à fond transparent, de 168 Ko. Le dossier `Assets` est ignoré par git.

## Goals / Non-Goals

**Goals:**
- **La durée de vie de l'état de lecture suit celle de la session.** Se déconnecter puis se connecter sous un autre pseudo repart d'un état neuf, sans rien remettre à zéro à la main.
- **Le compte est lu à un seul endroit.** Les clés du stockage en découlent.

**Non-Goals:**
- **Afficher le pseudo**, par exemple dans la salutation.
- **Reprendre les anciennes données sans compte.** Elles ne sont plus lues.
- **Limiter la longueur du pseudo ou ses caractères.**

## Decisions

### 1. Le compte connecté : `core/account.service.ts`

`AccountService` est fourni à la racine. Il tient le signal en lecture seule `id`, qui vaut `string | null` :
- **L'identifiant** est le pseudo sans les espaces autour, en minuscules. « Kenji » et «  kenji  » donnent le même compte, `kenji`.
- **`login(pseudo)`** calcule l'identifiant, le garde sous la clé `kanjispell.account` et met `id` à jour. Le service ne valide pas le pseudo : le formulaire n'envoie jamais un pseudo vide.
- **`logout()`** retire la clé `kanjispell.account` et remet `id` à `null`. Les données du compte restent gardées.
- **Une valeur gardée invalide est ignorée**, avec un avertissement dans la console, comme pour la progression et le kanji du jour. C'est le cas d'une valeur qui n'est pas une chaîne non vide.
- **`storageKey(base)`** renvoie `` `${base}.${id}` ``. C'est l'unique règle de nommage des clés par compte. Elle lève une erreur s'il n'y a pas de compte connecté. C'est une erreur de programmation : la boucle de lecture n'existe que pendant une session (décision 3).

On garde l'identifiant seul, et non le pseudo tel qu'il a été saisi. Rien n'affiche le pseudo pour l'instant.

En phase 5, ce service portera la vraie authentification.

### 2. Les clés du stockage par compte

`ProgressService` et `DailyKanjiService` injectent `AccountService` et lisent leur clé par `storageKey(PROGRESS_KEY)` et `storageKey(DAILY_KANJI_KEY)`. Les constantes gardent leurs valeurs, qui deviennent des préfixes. Pour le compte `kenji`, les clés sont :
- `kanjispell.progress.kenji` ;
- `kanjispell.daily.kenji`.

`hasSavedProgress()` regarde donc la progression du compte connecté. « Bienvenue » et « Re-bienvenue » suivent le compte sans autre changement.

Les anciennes clés, `kanjispell.progress` et `kanjispell.daily` sans compte, ne correspondent plus à aucune lecture. Elles restent dans le navigateur, inutilisées. Le README donne la commande pour tout effacer.

### 3. Une boucle d'apprentissage par session

`LearningLoopService` n'est plus fourni à la racine : son décorateur devient `@Injectable()`. `MapPage` le fournit dans ses `providers`. `ReadingPage`, enfant de `MapPage`, reçoit la même instance.

Une nouvelle page racine, `views/home-page.ts`, que la route par défaut ouvre, choisit selon `AccountService.id()` :
- **sans compte** : `<app-login-page />` ;
- **avec un compte** : `<app-map-page />`.

Ce que cela donne :
- **à la connexion**, `MapPage` est créée, avec une boucle neuve qui charge les données du compte : la carte d'accueil, puis la lecture ;
- **à la déconnexion**, `MapPage` et sa boucle sont détruites, avec un éventuel minuteur de trajet. La page de connexion revient ;
- **à l'ouverture avec un compte gardé**, `MapPage` est créée tout de suite. On ne voit pas le champ de connexion.

Alternative : garder la boucle à la racine et la faire réagir aux changements de compte par un `effect`. Rejetée : il faudrait remettre son état à zéro à la main, et un `effect` est plus difficile à suivre et à tester qu'une page créée puis détruite.

### 4. Le logo servi avec le front

Le logo est copié dans `front/public/brand/logo-full.png` et servi tel quel.
- Raison : le dossier `Assets` est ignoré par git. Le front doit avoir sa copie pour la servir et la versionner, comme l'image de la carte.
- Alternative : déclarer `../Assets` dans les assets d'`angular.json`. Rejetée : le build échouerait sur toute machine qui n'a pas ce dossier.

### 5. La page de connexion : `views/login/login-page`

`LoginPage` superpose trois couches :
- **la carte**, `<app-japan-map view="overview" />`, en vue d'ensemble ;
- **un voile**, fixe sur toute la fenêtre, au-dessus de la carte. Il floute ce qu'il couvre (`backdrop-filter: blur`) et le teinte d'un dégradé nacré : un blanc translucide avec des reflets rose, lilas et bleu pâle ;
- **un bloc rectangulaire vertical**, centré dans la fenêtre par l'hôte de la page, en `flex` sur toute la hauteur. Il porte de haut en bas :
  - le logo, avec le texte de remplacement « KanjiSpell » ;
  - un libellé « Ton pseudo », relié à son champ texte ;
  - un bouton de soumission « Entrer », indisponible tant que le pseudo, sans ses espaces autour, est vide.

La soumission du formulaire, au clic ou par Entrée, appelle `AccountService.login`.

Le bloc est sur un papier, avec le mixin `sheet`. Il est plus haut que large. Les couleurs du voile et du bloc sont provisoires, en attendant la direction artistique.

Pourquoi le voile est dans la page de connexion, et non dans la carte : il n'existe que pendant la connexion. La carte n'a pas à connaître cet écran.

### 6. La déconnexion sur la carte de navigation

`MapPage` affiche un bouton « Se déconnecter » dans les mêmes conditions que les étiquettes, c'est-à-dire `labels()`. Le bouton :
- est fixé dans le coin bas droit de la fenêtre ;
- utilise le mixin `button`, sur fond papier, pour rester lisible sur la carte ;
- appelle `AccountService.logout()` au clic.

La place est provisoire : celle du profil sur la carte est un point ouvert de concept.md.

### 7. Tests d'abord

Comme dans les phases précédentes, chaque comportement a son test, écrit d'abord.

**`AccountService`** :
- sans clé gardée, `id` vaut `null` ;
- `login('  Kenji ')` garde `kenji` et met `id` à jour ;
- un compte gardé est relu à la création du service ;
- une valeur gardée invalide est ignorée ;
- `logout()` retire la clé, mais pas la progression du compte ;
- `storageKey` donne la clé du compte, et lève une erreur sans compte.

**`ProgressService` et `DailyKanjiService`** : leurs tests existants passent, avec un compte connecté. S'y ajoutent :
- les clés du compte ;
- l'ancienne clé sans compte, qui n'est pas lue ;
- deux comptes, chacun avec sa progression et son kanji du jour ;
- `hasSavedProgress()` par compte.

**`LoginPage`** :
- le voile ;
- le bloc, avec le logo, son texte de remplacement et sa source ;
- le libellé et le champ ;
- le bouton indisponible quand le champ est vide ou fait d'espaces ;
- la connexion au clic et par Entrée ;
- la carte en vue d'ensemble, nette et sans étiquette.

**`HomePage`**, avec les doublures de `map-page.spec.ts` et un vrai `AccountService` sur un stockage vidé :
- sans compte, le champ de connexion ;
- après la connexion, la carte d'accueil ;
- avec un compte gardé, la carte d'accueil directement ;
- après « Se déconnecter » sur la carte de navigation, le champ revient.

**`MapPage`** : le bouton « Se déconnecter » est présent sur la carte de navigation, et absent pendant la lecture et dans un lieu.

**`ReadingPage` et `LearningLoopService`** : leurs tests fournissent `LearningLoopService` eux-mêmes, et passent sans autre modification.

Le voile, le centrage du bloc et la place du bouton « Se déconnecter » se vérifient dans le navigateur, par la session principale.

## Risks / Trade-offs

- **[Les anciennes données sans compte sont perdues pour l'interface]** → Ce sont des données de test de la phase mockée. Le README dit comment tout effacer.
- **[Un pseudo saisi avec une autre casse retombe sur le même compte]** → C'est voulu par la spec. Deux personnes qui veulent des comptes distincts choisissent deux pseudos distincts.
- **[`storageKey` lève une erreur sans compte]** → Seule la boucle de lecture appelle les services de stockage, et elle n'existe que pendant une session. Une erreur révèle un défaut de structure, au lieu d'écrire sous une clé sans compte.
- **[Le flou du voile coûte du calcul]** → Il ne s'applique que pendant la connexion, sur une image fixe. Sans prise en charge de `backdrop-filter`, le dégradé nacré reste et voile la carte.
- **[Le logo pèse 168 Ko pour une image de 1024 px]** → Il est affiché bien plus petit, et chargé une fois. Une version allégée pourra venir avec la direction artistique.
