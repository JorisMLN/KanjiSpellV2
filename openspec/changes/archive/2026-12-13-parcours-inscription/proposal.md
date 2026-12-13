# Proposal

## Why

Le concept prévoit une inscription en trois étapes avant le premier texte : un avertissement sur les kana, une question de niveau sans jargon JLPT, et l'explication de la révélation. Aujourd'hui, un nouveau compte part directement de la progression de test, au N5, avec des kanji déjà à revoir : il ne choisit pas son niveau et ne sait ni ce qu'on attend de lui, ni ce que coûte une révélation. C'est le troisième morceau de la phase 4 de la roadmap.

## What Changes

- **Un nouveau compte passe par l'inscription.** Après « Entrer », un compte dont le navigateur ne garde aucune progression voit l'inscription, dans un bloc centré sur la carte voilée, comme la connexion. Un compte déjà inscrit va directement à la carte d'accueil.
- **Étape 1, l'avertissement sur les kana** : il faut lire les hiragana et les katakana pour utiliser l'application. Les tableaux des kana sont sur Hokkaido, dans la section Kana de la carte.
- **Étape 2, la question de niveau** : « Est-ce que tu connais des kanji ? ». Si oui : « Combien, à peu près ? », avec 10, 30, 50, 100 ou 300. Les niveaux JLPT ne sont jamais nommés.
- **Le niveau de départ se déduit de la réponse**, d'après les repères courants : environ 100 kanji pour le N5, et 300 en comptant le N4.
  - « Non », 10, 30 ou 50 donnent le N5 ;
  - 100 donne le N4 ;
  - 300 donne le N3.
- **Étape 3, l'explication de la révélation** : révéler un kanji, en gardant la souris une seconde sur son mot, montre qu'on a eu besoin de vérifier. Un texte avec ce kanji reviendra, et le kanji ne sera pas validé.
- **La progression du nouveau compte part de zéro, au niveau déduit** : aucun kanji rencontré, une streak à 0. Les kanji des niveaux inférieurs sont acquis d'emblée, comme le veut la règle des paliers. La progression de test ne sert plus aux nouveaux comptes.
- **« Bienvenue » juste après l'inscription**, « Re-bienvenue » aux visites suivantes.
- **Un niveau sans texte n'est plus une impasse.** Les mocks n'ont que des textes N5 : après un départ au N4 ou au N3, la page de lecture annonce qu'il n'y a pas encore de texte pour ce niveau. Un bouton « Revenir à la carte » mène alors à la carte de navigation, pour aller aux kana, au kanji-dex ou se déconnecter.

Hors périmètre :
- un retour à l'étape précédente, ou un changement de pseudo pendant l'inscription ;
- des choix au-delà de 300 kanji, et les niveaux N2 et N1 au départ ;
- un test de placement ;
- le daily et la streak, le profil et l'à-propos, qui sont les autres morceaux de la phase 4 ;
- le responsive et le tactile ;
- la direction artistique définitive : l'inscription n'a qu'à être utilisable.

## Capabilities

### New Capabilities
- `inscription` : le parcours d'un nouveau compte, ses trois étapes, la déduction du niveau de départ et la création de sa progression.

### Modified Capabilities
- `connexion` :
  - « Entrer » mène à l'inscription pour un nouveau compte ;
  - un nouveau compte ne part plus de la progression de la source de données.
- `kanji-du-jour` : « Bienvenue » juste après l'inscription, « Re-bienvenue » quand le compte arrive avec une progression déjà gardée.
- `progression-apprenant` : le front lit la progression dans le navigateur, où l'inscription l'a créée. Il ne la lit plus dans le fichier mocké.
- `paquet-textes` : le palier sans texte propose de revenir à la carte.

## Impact

- `front/src/app/core/learning/` : le niveau de départ et la progression de départ, en fonctions pures.
- `front/src/app/core/progress.service.ts` : plus de lecture du fichier mocké.
- `front/src/app/views/` :
  - l'écran de l'inscription ;
  - un écran voilé partagé avec la connexion ;
  - la page d'accueil, qui choisit entre la connexion, l'inscription et la carte ;
  - la carte d'accueil et la page de lecture, pour « Bienvenue » et le palier sans texte.
- `front/public/mock/progress.json` : il n'est plus lu par le front. Il reste un exemple vérifié du format de `GET /me/progress`.
- `front/README.md` : l'inscription, la progression de départ et les mocks.
