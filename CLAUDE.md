# KanjiSpell V2

## Principes de développement

- **TDD** : le test s'écrit d'abord, on le voit échouer, puis on écrit le code
  qui le fait passer. Pas de code de production sans un test qui le demande.
- **SRP**, une seule responsabilité : chaque fonction, composant, service ou
  fichier n'a qu'une raison de changer. La logique métier ne vit pas dans un
  composant d'affichage.
- **KISS** : la solution la plus simple qui répond à la spec. Pas d'abstraction
  tant qu'un cas concret ne la demande pas.
- **DRY** : une règle n'est écrite qu'à un seul endroit. Avant d'écrire une
  fonction, chercher si elle existe déjà. Deux bouts de code qui se ressemblent
  sans porter la même règle ne sont pas des doublons.
- **YAGNI** : on n'écrit que ce que la phase en cours demande. Pas de code
  « pour plus tard », ni d'export, de paramètre ou d'option sans usage.
