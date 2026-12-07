# Fiches v6 : changements par rapport à la v5

Les 28 fiches de la v5 sont reprises champ pour champ (seul `id` change). Deux fiches sont ajoutées, pour arriver à 30. Une seule `offerte` (la selle, 2027-01-06). Les crêpes restent en dernier (2027-01-30).

## Table ancien → nouvel id

| Ancien id (v5) | Nouvel id (v6) | Titre |
|---|---|---|
| 2027-01-01 à 2027-01-08 | identiques | La première sonnerie … Le tour du propriétaire |
| (nouvelle) | 2027-01-09 | Au fond de l'étagère |
| 2027-01-09 | 2027-01-10 | Le billet de vingt |
| 2027-01-10 | 2027-01-11 | La couronne de la salle de pause |
| 2027-01-11 | 2027-01-12 | Une nuit à découvert |
| 2027-01-12 | 2027-01-13 | Le tableau des congés |
| (nouvelle) | 2027-01-14 | Le 14 ou le 41 |
| 2027-01-13 | 2027-01-15 | Le séjour en stories |
| 2027-01-14 | 2027-01-16 | Le service au gymnase |
| 2027-01-15 | 2027-01-17 | Le dessert repoussé |
| 2027-01-16 | 2027-01-18 | La dent contre la fève |
| 2027-01-17 | 2027-01-19 | L'enveloppe dans la main |
| 2027-01-18 | 2027-01-20 | Après la voisine |
| 2027-01-19 | 2027-01-21 | Un plaid et des yeux de martyr |
| 2027-01-20 | 2027-01-22 | Le dossier de l'année |
| 2027-01-21 | 2027-01-23 | Le bonnet sur les oreilles |
| 2027-01-22 | 2027-01-24 | Dix secondes de refrain |
| 2027-01-23 | 2027-01-25 | La fourchette reposée |
| 2027-01-24 | 2027-01-26 | Avant de souffler |
| 2027-01-25 | 2027-01-27 | La surprise sur commande |
| 2027-01-26 | 2027-01-28 | Le milieu de la piste |
| 2027-01-27 | 2027-01-29 | La dette de l'été |
| 2027-01-28 | 2027-01-30 | La poêle de la bénévole |

## Fiches ajoutées

- **2027-01-09, « Au fond de l'étagère »** (couple, V5-D n°2). Réplique : « Si on le jette, je n'aurai plus rien à ne pas mettre. » Placée après la crémaillère, avant le billet de vingt : tri de janvier, entre deux décors différents. Exercice sur le mot « rien ».
- **2027-01-14, « Le 14 ou le 41 »** (quotidien, V5-C n°2). Réplique : « Du coin, oui. Je ne connais que les adresses qui ont fermé. » Placée après le tableau des congés. Réserve des critiques (plaisanter avec quelqu'un qui cherche son chemin) traitée : `siTendu` et fin de l'exercice vont vers une vraie offre d'aide. Exercice sur le mot « fermé ».

Pas de décor agenda, gymnase, café, canapé ou lit. Pas de « — » ni « – ». Aucun exercice des deux fiches ne commence par « Dis « ».

## Contrôles

Faits par relecture manuelle (pas d'exécution possible dans cette session) : 30 fiches, ids 2027-01-01 à 2027-01-30 uniques et dans l'ordre, accroches des deux nouvelles à moins de 110 caractères (environ 97 et 92), 28 fiches copiées sans modification hors `id`, une seule `offerte`, série maximale de 2 exercices « Dis « » consécutifs (fiches 24 et 25).
À rejouer côté session principale : validation JSON (`python3 -c "import json; json.load(open(...))"`) et diff champ à champ avec la v5.
