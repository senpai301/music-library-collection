# Music Library Collection

Catalogue musical et médiathèque organisée : VANO BABY, KIZZ DANIEL, FIRST KING, SLM, RICO'S CAMPOS, BÉBI PHILIP et KÉROZEN.
Recensement des discographies, clips officiels, métadonnées et sources musicales vérifiées.

- Dépôt : https://github.com/senpai301/music-library-collection
- Dernière mise à jour : 2026-12-26
- État : catalogues des cinq artistes en place, vérification continue

## Objectif

Centraliser dans un dépôt public les informations vérifiées sur sept artistes :
identité, discographie, clips officiels, collaborations et sources.
La médiathèque audio locale (MP3) reste sur le PC de l'utilisateur et n'est jamais publiée ici.

## Les cinq artistes

| Artiste | Pays | Genre | Chaîne YouTube officielle |
|---|---|---|---|
| VANO BABY | Bénin | rap / afrosounds | https://www.youtube.com/@VANOBABY |
| KIZZ DANIEL | Nigeria | afrobeats | https://www.youtube.com/@KizzDanielchannel |
| FIRST KING | Bénin | rap / afrosounds | https://www.youtube.com/@FirstKingOfficiel |
| SLM | France | rap / pop-rap / RnB | https://www.youtube.com/@SLMOfficiel |
| RICO'S CAMPOS | Bénin | tradi-moderne / afro-pop | https://www.youtube.com/@ricoscamposofficiel1152 |
| BÉBI PHILIP | Côte d'Ivoire | coupé-décalé / afropop | https://www.youtube.com/@BebiPhilipofficiel |
| KÉROZEN | Côte d'Ivoire | coupé-décalé | https://www.youtube.com/channel/UCopDgkwllT6D-I9lEUSbJsA |
| TOOFAN | Togo | afropop / coupé-décalé | https://www.youtube.com/@Toofan |
| TAZEBOY | Non confirmé | rap / afrobeats | https://www.youtube.com/results?search_query=TAZEBOY+Matata |

## Chiffres

| Artiste | Chansons et titres recensés | Clips et vidéos officiels vérifiés | Albums et EP |
|---|---|---|---|
| VANO BABY | 26 | 34 | 0 |
| KIZZ DANIEL | 18 | 14 | 7 |
| FIRST KING | 41 | 13 | 3 |
| SLM | 7 | 6 | 0 |
| RICO'S CAMPOS | 27 | 12 | 7 |
| BÉBI PHILIP | 77 | 27 | 4 |
| KÉROZEN | 39 | 33 | 1 |
| TOOFAN | 1 | 1 | 0 |
| TAZEBOY | 1 | 1 | 0 |
| **Total** | **237** | **141** | **22** |

- Fichiers MP3 dans ce dépôt public : 0. Les MP3 restent dans la bibliothèque locale.
- Titres restants à vérifier : voir `research/missing-tracks.md`.

## Albums et projets identifiés

- VANO BABY : aucun album studio publié. 26 singles.
- KIZZ DANIEL : New Era (2016), No Bad Songz (2018), King of Love (2020), Maverick (2023), Barnabas EP (2021), TZA EP (2024), Uncle K: Lemon Chase EP (2025).
- FIRST KING : ALPHA (2026), New Paradise EP (2024), Double Trône EP avec Fanicko (2025).
- SLM : aucun album ni EP identifié.
- RICO'S CAMPOS : Silence (1998), Gbèmin (1998), Ascension (2000), Sémadjoukpa (2010), L'avenir (2021), Amour finit au tombeau (2021), Yao Yooweee (2025).
- BÉBI PHILIP : Joie de vivre (2013), On the Track (2020), Le Secret EP (2021), Babi Pop EP (2024).
- KÉROZEN : PUISSANCE 10 (2023).

## Organisation des données

```
artists/<artiste>/discography.json        identité + albums + singles + sources
artists/<artiste>/songs.csv               chansons et titres d'album
artists/<artiste>/official-videos.csv     clips officiels vérifiés
artists/slm/artist-identity.json          identité détaillée de SLM
catalog/all-artists.json                  résumé des cinq artistes
catalog/all-songs.csv                     toutes les chansons
catalog/all-official-videos.csv           tous les clips officiels
catalog/albums.csv                        tous les albums et EP
catalog/collaborations.csv                collaborations
catalog/sources.csv                       sources consultées
research/                                 méthodologie, vérification, titres manquants
scripts/                                  outils de contrôle
reports/                                  avancement et rapport final
```

## Méthodologie de vérification

1. Chaîne YouTube officielle d'abord : page `/videos` et page watch de chaque clip.
2. Recoupement avec le site officiel, les plateformes de streaming et la presse.
3. Aucun identifiant vidéo inventé. Les clips non officiels, les chaînes « - Topic » et les audios générés sont exclus.
4. Les homonymes sont signalés.

Détails : `research/research-methodology.md` et `research/verification-report.md`.

## Sources musicales

- YouTube (chaînes officielles et VEVO)
- Spotify, Apple Music, Deezer, Qobuz, Audiomack
- Wikipédia, MusicBrainz, AllMusic, Discogs
- Presse musicale et culturelle

Liste complète : `catalog/sources.csv`.

## Scripts

- `node scripts/scan-youtube.js` : contrôle les URL et identifiants des clips. Avec `--live`, vérifie chaque vidéo via YouTube oEmbed.
- `node scripts/verify-catalog.js` : vérifie la cohérence des CSV et JSON.
- `node scripts/detect-duplicates.js` : cherche les doublons de clips et de chansons.
- `node scripts/generate-report.js` : régénère `reports/final-report.md`.

## État d'avancement

Voir `reports/progress.md` et `reports/final-report.md`.

| Artiste | Discographie | Clips | Vérification |
|---|---|---|---|
| VANO BABY | Faite | Faite | Faite |
| KIZZ DANIEL | Partielle (tracklists à compléter) | Faite | Faite |
| FIRST KING | Faite | Faite | Faite |
| SLM | Partielle (aucun album identifié) | Faite | Identité vérifiée |
| RICO'S CAMPOS | Partielle (anciens albums incomplets) | Faite | Faite |
| BÉBI PHILIP | Faite (2 albums, 2 EP, 71 singles) | Faite | Faite |
| KÉROZEN | Faite (1 album, 28 singles) | Faite | Faite |

## Licence

Code et données : licence MIT (`LICENSE`). Les marques, titres et vidéos appartiennent à leurs ayants droit.
