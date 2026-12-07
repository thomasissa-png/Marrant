# Carnet de janvier 2027 : changements v6 → v7

Sources : `controle-v6-justesse.md` et `controle-v6-ia.md`. Les 30 `reponse` sont inchangées (texte identique, nouvel ordre). Fusion des correctifs : fond de la justesse, forme anti-tic de l'IA, version la plus courte.

## Table ancien → nouvel id et champs modifiés

| v6 | v7 | Champs modifiés |
|---|---|---|
| 01 | 01 | titre (« Les vœux au réveil ») |
| 02 | 02 | pourquoi |
| 03 | 03 | situation |
| 04 | 04 | aucun |
| 05 | 05 | pourquoi |
| 06 (offerte) | 06 | pourquoi (dernière phrase) |
| 07 | 07 | accroche |
| 08 | 08 | aucun |
| 09 | 09 | situation, pourquoi, exercice (geste rendu faisable, justesse + IA fusionnés) |
| 10 à 13 | 10 à 13 | aucun |
| 14 | 14 | titre, accroche, situation, pourquoi, exercice (scène reconstruite : rue commerçante, passant qui cherche une boutique sur son téléphone) |
| 23 | 15 | id seul (permutation) |
| 16, 17 | 16, 17 | aucun |
| 18 | 18 | pourquoi, accroche (retrait de « Dimanche » pour tenir le compteur) |
| 19 | 19 | situation |
| 20 | 20 | accroche, situation, onTeDit, pourquoi, exercice (c'est le président qui pose la question, au tour de table de fin d'assemblée, après la voisine) |
| 27 | 21 | id seul (permutation) |
| 22 | 22 | accroche, onTeDit (« changerais », pour ne plus doubler « autrement » de la 25) |
| 15 | 23 | situation, pourquoi, + permutation |
| 24 | 24 | accroche, pourquoi, exercice (la langue sortie retirée ; ouverture « En claquant » pour éviter deux « Dis « » d'affilée avec la 23) |
| 25 | 25 | titre, accroche, situation, exercice |
| 26 | 26 | aucun |
| 21 | 27 | id seul (permutation) |
| 28 | 28 | aucun |
| 29 | 29 | pourquoi (fusion : « de la nappe au papier d'emballage »), exercice (ouverture changée pour tenir le compteur « Dis « ») |
| 30 | 30 | accroche |

Hors contrôles, modifiés pour tenir les compteurs : 18 accroche, 29 exercice, 24 ouverture d'exercice. Fiche 14 : `onTeDit`, `reponse`, `siTendu` inchangés (« Excusez-moi, vous êtes du coin ? » conservé).

## Compteurs sur les 30 (vérifiés à la lecture)

| Motif | v6 | v7 | Cible |
|---|---|---|---|
| Accroches « Nom : proposition » | 6 (07, 20, 22, 24, 25, 30) | 0 | ≤ 1 |
| « appuie sur » | 3 (09, 14, 20) | 0 | ≤ 1 |
| Situations « Un + moment » | 5 | 2 (05, 06) | ≤ 2 |
| « dimanche » en horodatage | 6 (02, 06, 09, 18, 19, 25) | 2 (02, 06) | ≤ 2 |
| Exercices « Dis « » | 8 | 5 (01, 05, 18, 23, 27) | ≤ 6 |
| Deux « Dis « » d'affilée | 1 (24-25 v6) | 0 | 0 |
| Accroche la plus longue | n/a | 105 car. (20, 25) | ≤ 110 |
| Tirets cadratins et demi-cadratins | 0 | 0 | 0 |
| Titres sur gabarit nov., déc. ou autre fiche de janvier | 01 (écho « La première bise »), 25 (jumeau de 17), 14 (sans appui) | 0 | 0 |

Vérifications structurelles : 30 fiches, ids 2027-01-01 à 2027-01-30 uniques et dans l'ordre, une seule `offerte` (06, la selle), 30 `reponse` identiques à la v6. Ces vérifications ont été faites à la lecture (pas d'exécution de script possible dans cette session) : à rejouer avec un validateur JSON avant intégration.

## À faire avant mise en ligne (règle d'or s18)

La nouvelle scène de la 14 et les fiches 20, 24, 25, 06 repassent la relecture à l'aveugle (justesse + IA). La 14 : la réplique n'a pas changé, c'est la scène qui porte désormais « adresses » au sens de commerces.
