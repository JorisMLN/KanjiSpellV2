# kana Specification

## Purpose

Donner à la personne une ressource pour réviser, se rappeler ou apprendre les hiragana et les katakana, que les textes supposent connus : des tableaux à consulter, sans jugement ni calcul.

## Requirements

### Requirement: Tableaux des kana
La section Kana SHALL présenter les kana en trois parties, chacune dans l'ordre traditionnel des lignes et des voyelles :
- les 46 kana de base, de あ à ん ;
- les 25 kana avec dakuten et handakuten, de が à ぽ ;
- les 33 combinaisons avec petit ゃ, ゅ ou ょ, de きゃ à ぴょ.

#### Scenario: Parties du tableau
- **WHEN** la section Kana est ouverte
- **THEN** elle montre les parties « Base », « Dakuten et handakuten » et « Combinaisons », avec 46, 25 et 33 kana

#### Scenario: Ordre des kana de base
- **WHEN** la section Kana montre les kana de base
- **THEN** ils commencent par あ, い, う, え, お, puis か, き, く, け, こ, et finissent par ん

### Requirement: Onglets hiragana et katakana
La section Kana SHALL proposer deux onglets, « Hiragana » et « Katakana », qui montrent un seul système d'écriture à la fois, avec les mêmes parties et le même ordre. L'onglet « Hiragana » SHALL être actif à l'ouverture de la section.

#### Scenario: Ouverture
- **WHEN** la section Kana est ouverte
- **THEN** l'onglet « Hiragana » est actif, et le tableau montre あ, か, きゃ

#### Scenario: Passage aux katakana
- **WHEN** la personne clique sur l'onglet « Katakana »
- **THEN** l'onglet « Katakana » est actif, et le tableau montre ア, カ, キャ aux mêmes places que あ, か, きゃ

### Requirement: Romaji sous chaque kana
Chaque kana SHALL être accompagné de son romaji, toujours visible, en transcription Hepburn.

#### Scenario: Transcriptions particulières
- **WHEN** la section Kana montre し, ち, つ, ふ, を et ん
- **THEN** leurs romaji sont shi, chi, tsu, fu, wo et n

#### Scenario: Combinaison
- **WHEN** la section Kana montre しゃ
- **THEN** son romaji est sha

### Requirement: Consultation passive
La section Kana SHALL ne poser aucune question et ne rien enregistrer. La progression de la personne SHALL rester la même après une consultation.

#### Scenario: Consultation sans effet
- **WHEN** la personne ouvre la section Kana, change d'onglet, puis revient à la carte
- **THEN** sa progression est la même qu'avant
