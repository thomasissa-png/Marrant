# Carnet de décembre : fiches v4, changements depuis la v3

Source : `fiches-v3.json` + corrections exactes de `controle-v3-final.md`. Sortie : `fiches-v4.json`. Les `reponse` sont inchangées (30 sur 30). Les 14 autres fiches sont reprises à l'identique.

## Champs modifiés par fiche (16 fiches, 24 champs)

| Fiche | Champs modifiés |
|---|---|
| 06 | `onTeDit` (« hein » retiré), `pourquoi` (« il » devient « le rappel ») |
| 08 | `pourquoi` (fin réécrite) |
| 09 | `titre` |
| 10 | `titre` |
| 13 | `pourquoi` (fin réécrite) |
| 15 | `pourquoi` (fin réécrite) |
| 17 | `pourquoi` (symétrie à point-virgule supprimée) |
| 18 | `onTeDit` (« hein » retiré) |
| 20 | `titre`, `pourquoi`, `exercice` |
| 21 | `pourquoi` (ouverture) |
| 22 | `exercice` |
| 25 | `exercice` (fin) |
| 26 | `pourquoi` (ouverture) |
| 27 | `exercice` |
| 28 | `accroche`, `situation` (cuisine, courses, boîte de chocolats) |
| 29 | `siTendu` (relance retirée) |

La fiche 01 est intacte (« On se voit avant les fêtes, hein ? » conservé). La 25 garde son « hein » (validé par le contrôle : naturel dans la bouche d'une mère, et la réplique ne le reprend pas).

## Compteurs avant (v3) / après (v4)

Vérification faite à la main sur les 30 fiches (pas d'exécution de script possible dans cette session).

| Compteur | v3 | v4 | Seuil |
|---|---|---|---|
| Moule strict « geste, puis dis la réplique ... sur « mot » » (11, 12, 20, 21, 22, 23, 25, 26, 27 en v3 ; 11, 12, 21, 23, 25, 26 en v4) | 9 | 6 | 10 au plus : OK |
| « dis la réplique » au sens large (`exercice`) | 15 | 12 | repère indicatif |
| `pourquoi` ouverts par « Tu prends « X » » (05, 12, 21, 26 en v3 ; 05, 12 en v4) | 4 | 2 | 2 au plus : OK |
| `siTendu` finissant par « Et toi ? » exact | 0 | 0 | 1 au plus : OK |
| `siTendu` finissant par « Et toi, ... ? » (19, 22, 29 en v3 ; 19, 22 en v4) | 3 | 2 | voir point d'attention |
| « hein » dans `onTeDit` | 4 (01, 06, 18, 25) | 2 (01, 25) | cible du contrôle atteinte |
| Scènes de couple sur le canapé (08, 28 en v3 ; 08 en v4) | 2 | 1 | 1 : OK |
| `pourquoi` à point-virgule | 1 (17) | 0 | 0 : OK |

## Vérifications

- 30 fiches, ids 2026-12-01 à 2026-12-30 dans le même ordre, JSON écrit à la main sur la structure de la v3.
- Une seule `offerte` : la 01.
- Accroches ≤ 110 caractères (la plus longue modifiée, 28, fait environ 102).
- Aucun « — » ni « – » ajouté ; les textes de remplacement sont ceux du contrôle, à l'identique.

## Point d'attention

Le contrôle ne corrige que la 29 pour les `siTendu` en « Et toi, ... ? ». Les fiches 19 (« Et toi, tu pars quelque part ? ») et 22 (« Et toi, qu'est-ce que tu t'es offert ? ») en gardent donc une chacune. Au sens strict de la règle (« Et toi ? » seul), le compteur est à 0. Au sens large, il reste à 2 : si Thomas veut 1 au plus, il faut une correction sur la 19 ou la 22, non prévue par le contrôle et donc non appliquée ici.
