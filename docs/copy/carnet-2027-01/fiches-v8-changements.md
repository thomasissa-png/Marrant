# Carnet de janvier 2027 : v7 → v8, changements

Sources : `controle-v7-justesse.md` et `controle-v7-ia.md`. Les `reponse` sont inchangées (même texte, nouvel ordre pour 20 et 28). Aucun autre champ ni aucune autre fiche touchés.

## Champs modifiés (id v7 → champs)

| Fiche v7 (id v8) | Champs modifiés | Origine |
|---|---|---|
| intro | `intro` (chute « Ce carnet te donne la réplique. ») | IA |
| 06 (06) | `accroche`, `situation` (plus de « Un dimanche »), `siTendu` (« Prends ton temps »), `exercice` (main à plat sur l'étagère) | IA + justesse |
| 07 (07) | `titre` « Viser plus haut », `pourquoi` | IA |
| 09 (09) | `pourquoi` (ouverture « Devant une armoire pleine, on dit… ») | IA |
| 10 (10) | `pourquoi` (deux phrases, plus d'énumération) | IA |
| 13 (13) | `siTendu` (« ne pas tomber en même temps que les autres ») | justesse |
| 14 (14) | `siTendu`, `exercice` | justesse + IA |
| 16 (16) | `accroche`, `situation`, `exercice` | justesse |
| 19 (19) | `titre` « Pas tout d'un coup » | IA |
| 20 (28) | `situation` (raccourcie), `exercice` (vieux papier plié) | justesse + IA |
| 21 (21) | `pourquoi` (ouverture « Tu passes tes idées au filtre… ») | IA |
| 23 (23) | `accroche` (plus de « Un jeudi ») | IA |
| 24 (24) | `exercice` (« sans sourire » retiré) | IA |
| 27 (27) | `titre` « Des yeux de martyr » | IA |
| 29 (29) | `pourquoi` (« En six mois, ») | justesse |

Fusions (même champ corrigé par les deux contrôles) :
- **14 `exercice`** : fond de la justesse (plus de passant à regarder, plus de ton de deuil, geste du doigt sur les devantures, main qui retombe sur « fermé »). Forme IA : la fin « celle qu'on prend pour un voisin parti » disparaît, et la correction IA (« les yeux sur une devanture d'en face ») est absorbée par le geste vers les devantures. Texte retenu : « Hoche la tête avec assurance en disant « Du coin, oui ». Pour la suite, désigne du doigt une devanture, puis une autre, et laisse retomber la main sur « fermé ». Enchaîne aussitôt par un vrai sourire d'aide. » Deux écarts volontaires par rapport à la justesse : l'exercice n'ouvre plus sur « Dis « » (cela aurait fait 6 ouvertures, plafond 5) et « imaginaire » est retiré (déjà en 04).
- **06** : champs différents (justesse : `exercice`, `siTendu` ; IA : `situation`, `accroche`), pas de conflit.
- **20** : justesse sur `exercice`, IA sur `situation` : champs différents.

## Table ancien → nouvel id

Identiques : 2027-01-01 à 2027-01-19, 2027-01-21 à 2027-01-27, 2027-01-29, 2027-01-30.

| Ancien id | Nouvel id | Fiche |
|---|---|---|
| 2027-01-20 | 2027-01-28 | Après la voisine (AG du club) |
| 2027-01-28 | 2027-01-20 | Le milieu de la piste (repas dansant) |

## Compteurs v8 (calculés à la main sur le fichier écrit)

| Tic | v8 | Seuil | État |
|---|---|---|---|
| Exercices débutant par « Dis « » | 5 (01, 05, 18, 23, 27) | 5 au plus | OK |
| Deux « Dis « » à la suite | 0 | 0 | OK |
| Situations « Un + moment » en début | 1 (05) | 2 au plus | OK |
| Titres sur un gabarit déjà utilisé | 0 | 1 au plus | OK |
| `pourquoi` ouverts sur un mot cité | 3 (02, 05, 14) | 2 au plus | **DÉPASSE de 1** |
| `pourquoi` « X devient un Y » | 1 (17) | 0 | **DÉPASSE de 1** |
| « tout le monde » dans `pourquoi` | 1 (03) | 1 au plus | OK |
| Énumérations en trois temps | 0 | 0 | OK |
| Horodatages gratuits | 0 (02 justifié, 03 fait de calendrier) | 0 | OK |

Les deux dépassements viennent du contrôle IA lui-même, qui ne corrige que 07 (parmi 02, 05, 07, 14) et que 21 (parmi 17, 21). Ils ne sont pas créés par la fusion. Les corriger demanderait de toucher `pourquoi` de 14 (ou 02 ou 05) et de 17, hors du périmètre fixé. À arbitrer (suggestion : réécrire l'ouverture de 14 et de 17 en v9).

## Vérifications

- 30 fiches, ids 2027-01-01 à 2027-01-30 dans l'ordre, une seule `offerte` (06, la selle).
- Zéro « — » et « – » écrits dans le fichier. Accroches toutes sous 110 caractères (la plus longue, celle de 28, environ 104).
- `reponse` : identiques à la v7 fiche par fiche (v8-20 = v7-28, v8-28 = v7-20).
- Contrôle fait par relecture : aucune exécution de script possible dans cette session (pas d'outil shell), donc JSON à valider par un `python -m json.tool` ou la CI.
- Retouches de la session sur v8 : ouverture du pourquoi 14 (plus de mot cité en tête) et 17 (plus de « devient »).
