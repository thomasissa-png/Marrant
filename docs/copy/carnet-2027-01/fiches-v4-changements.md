# Carnet de janvier 2027 : fiches-v4 (30 fiches), changements depuis fiches-v3

Les 25 fiches de la v3 sont reprises à l'identique (tous les champs, hors `id`). Cinq fiches sont insérées dans l'ordre du mois (crêpes en dernier), puis les 30 fiches sont renumérotées de 2027-01-01 à 2027-01-30. Une seule `offerte` : la selle (2027-01-06, inchangée).

## Table ancien id → nouvel id

| Ancien id (v3) | Nouvel id (v4) | Titre |
|---|---|---|
| 2027-01-01 à 2027-01-09 | 2027-01-01 à 2027-01-09 | inchangés |
| nouvelle (V3-B n°9) | 2027-01-10 | Le manteau déjà enfilé |
| 2027-01-10 | 2027-01-11 | La couronne de la salle de pause |
| 2027-01-11 | 2027-01-12 | Une nuit à découvert |
| 2027-01-12 | 2027-01-13 | Le tableau des congés |
| 2027-01-13 | 2027-01-14 | Le séjour en stories |
| 2027-01-14 | 2027-01-15 | Le service au gymnase |
| nouvelle (V3-F n°8) | 2027-01-16 | Le dessert repoussé |
| 2027-01-15 | 2027-01-17 | La dent contre la fève |
| 2027-01-16 | 2027-01-18 | L'enveloppe dans la main |
| nouvelle (V4-B n°9) | 2027-01-19 | Après la voisine |
| nouvelle (V4-D n°3) | 2027-01-20 | Deux billets sur l'écran |
| 2027-01-17 | 2027-01-21 | Un plaid et des yeux de martyr |
| 2027-01-18 | 2027-01-22 | Le dossier de l'année |
| 2027-01-19 | 2027-01-23 | Le bonnet sur les oreilles |
| nouvelle (V4-E n°5) | 2027-01-24 | Dix secondes de refrain |
| 2027-01-20 | 2027-01-25 | La fourchette reposée |
| 2027-01-21 | 2027-01-26 | Avant de souffler |
| 2027-01-22 | 2027-01-27 | La surprise sur commande |
| 2027-01-23 | 2027-01-28 | Le milieu de la piste |
| 2027-01-24 | 2027-01-29 | La dette de l'été |
| 2027-01-25 | 2027-01-30 | La poêle qui attend |

## Les 5 fiches ajoutées

| Candidate | Réplique (inchangée) | Nouvel id | Contexte | Décor |
|---|---|---|---|---|
| V3-B n°9 | « Tu verras ? Ceux qui disent « tu verras » partent toujours très vite. » | 2027-01-10 | famille | **Changé** : samedi chez ton frère (au lieu du dimanche chez la sœur, déjà 2027-01-02). Les neveux restent. |
| V3-F n°8 | « Couchons-nous vite, avant que mon deuxième souffle arrive. » | 2027-01-16 | couple | **Changé** : fin de dîner, devant l'agenda de la semaine (hors du lit, la couette et le rhume étant déjà pris par 12 et 21). |
| V4-B n°9 | « Je reprends ma phrase de l'an dernier. Personne ne l'avait retenue, elle est neuve. » | 2027-01-19 | sport | **Changé** : assemblée générale de janvier d'un club de sport (au lieu de la réunion d'équipe, doublon de 07 et 22). Phrase reçue identique à l'originale, « pour finir » y tient naturellement. |
| V4-D n°3 | « S'il monte, je dirai toute ma vie que j'y étais, même si je n'ai pas ri. » | 2027-01-20 | amis | Terrasse chauffée d'un café, comme dans la candidate. Phrase reçue du départage : « J'ai pris deux places pour jeudi, un humoriste qui monte. Tu vas voir, on va bien rire. » |
| V4-E n°5 | « Elle est sur le bout de ma langue. Elle y est depuis l'été. » | 2027-01-24 | soirée | Soirée blind test chez des amis, comme dans la candidate. |

## Points de vigilance

- Seul changement de ponctuation sur les répliques : « Tu verras ? » en tête de V3-B (déjà dans la candidate), rien d'autre.
- `siTendu` des 5 fiches : aucune ne reprend un siTendu de la v3 ni de novembre-décembre.
- Espacement des contextes : couple à 05, 12, 16, 21, 27 ; sport à 15 et 19 (le repas dansant 28 est classé « soirée ») ; boulot sans fiche supplémentaire.
- Contrôles faits : 30 ids de 2027-01-01 à 2027-01-30 dans l'ordre, une seule `offerte`, toutes les `accroche` ≤ 110 caractères, zéro « — » et « – », aucun « lâche », « Laisse un temps avant » ni « ton de [métier] ». Pas de shell dans cette session : la validité JSON et l'identité des 25 fiches v3 sont vérifiées par relecture et par Grep, pas par `JSON.parse` ni par diff. À confirmer par un `node -e` et un diff champ à champ avant intégration.
- Calendrier : 2027-01-19 (assemblée générale) est une scène de janvier sans date précise, 2027-01-20 a lieu « jeudi », rien de contradictoire avec les fiches voisines.
