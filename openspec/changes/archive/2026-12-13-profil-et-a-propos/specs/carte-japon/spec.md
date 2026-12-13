## RENAMED Requirements

- FROM: `### Requirement: Zoom sur Hokkaido et Kyushu`
- TO: `### Requirement: Zoom sur les lieux`

## MODIFIED Requirements

### Requirement: Zoom sur les lieux
Dans chaque lieu hors de la lecture, la caméra SHALL zoomer sur sa région, au centre de la fenêtre :
- Kana sur Hokkaido ;
- Kanji-dex sur Kyushu ;
- Profil sur le Kansai ;
- À propos sur Shikoku.

Dans ces lieux, la carte SHALL être floutée, comme en lecture.

#### Scenario: Lieu Kana
- **WHEN** le lieu Kana est ouvert
- **THEN** la caméra zoome sur Hokkaido et la carte est floutée

#### Scenario: Lieu Kanji-dex
- **WHEN** le lieu Kanji-dex est ouvert
- **THEN** la caméra zoome sur Kyushu et la carte est floutée

#### Scenario: Lieu Profil
- **WHEN** le lieu Profil est ouvert
- **THEN** la caméra zoome sur le Kansai et la carte est floutée

#### Scenario: Lieu À propos
- **WHEN** le lieu À propos est ouvert
- **THEN** la caméra zoome sur Shikoku et la carte est floutée
