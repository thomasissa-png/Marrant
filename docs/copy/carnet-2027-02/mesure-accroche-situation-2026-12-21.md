# Mesure : reprise de l'accroche dans la situation (21/12/2026, session DM4)

Pourquoi : les relectures anti-IA se contredisaient sur ce point (plafond « recopie mot pour mot » à 3 en v5, à 1 en v6, puis reprise jugée normale en v8 ; les fiches 06 et 10 ont fait l'aller-retour). Mesure par script, identique pour tous les mois : part des mots du champ le plus court (accroche ou situation) retrouvés dans le même ordre dans l'autre (`difflib.SequenceMatcher` sur les mots, minuscules).

| Carnet | Reprise totale (1,0) | Reprise ≥ 0,9 | Reprise ≥ 0,8 |
|---|---|---|---|
| Décembre 2026 (référence 10/10) | 13 | 16 | 25 |
| Janvier 2027 (référence 10/10) | 8 | 16 | 23 |
| Février 2027 v8 | 5 | 9 | 15 |

Règle retenue pour les relectures suivantes : la situation qui reprend l'accroche **dans le même ordre**, en ajoutant un détail, est le format de référence, pas un tic. Le tic est la situation qui redit l'accroche **dans un autre ordre** (lieu ou heure déplacés, éléments permutés) sans rien ajouter (relecture v8, tic 4 : 12 en février contre 4 au plus en référence).
