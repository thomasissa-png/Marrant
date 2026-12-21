# Carnet de février 2027 : changements v6 vers v7

Sources : `controle-v6-justesse.md` (J6, 4 corrections) et `controle-v6-ia.md` (IA6, 5 corrections). 9 champs édités sur 8 fiches distinctes (01, 06, 10, 11, 16, 25, 26, 27 ; la 16 est touchée deux fois : `pourquoi` par J6, `exercice` par IA6). `reponse`, `onTeDit`, ids, ordre, structure, intro, `apercu` et `offerte` recopiés de la v6. Grep des tirets cadratin, demi-cadratin et « devien » sur `fiches-v7.json` : vide. Pas d'espace insécable ni d'apostrophe typographique dans la v6 (Grep), donc recopie en caractères identiques.

## Corrections appliquées

### Rapport justesse v6 (4)

| Fiche | Champ | Avant | Après | Ligne du rapport |
|---|---|---|---|---|
| 01 | situation | « …a expiré. Le technicien du support, debout derrière toi, regarde l'écran. » | « …a expiré. Tu appelles le support, et le technicien vient voir, debout derrière toi. » | J6, § 01 |
| 16 | pourquoi | « …Le secret de ta collègue est en sécurité chez le dernier rescapé de l'équipe. » | « …Le secret de ta collègue ne risque rien avec toi, faute de destinataire. » | J6, § 16 |
| 26 | exercice | « …Dis la réplique d'un ton très sérieux, en témoin à la barre. » | « …Dis la réplique d'un ton très sérieux, comme on soulève un point de procédure. » | J6, § 26 |
| 27 | titre | « Le vocal trop long » | « Le vocal d'hier » | J6, § 27 |

### Rapport anti-IA v6 (5)

| Fiche | Champ | Avant | Après | Ligne du rapport |
|---|---|---|---|---|
| 06 | situation | « Samedi, dans la cuisine, huit jours avant la Saint-Valentin. Ton ou ta partenaire range les courses. » | « Dans la cuisine, ton ou ta partenaire range les courses et s'arrête devant le calendrier : la Saint-Valentin tombe dans huit jours. » | IA6, § 02-06 |
| 10 | situation | « Vers 18 h, à un feu piéton, le ciel encore clair. Une inconnue attend à côté de toi et lève les yeux. » | « À un feu piéton, vers 18 h, tu attends à côté d'une inconnue. Au-dessus des toits, il fait encore jour, et elle lève les yeux. » | IA6, § 02-10 |
| 11 | situation | « Un collègue passe la tête dans ton bureau, son ordinateur sous le bras. » | « La porte de ton bureau est restée ouverte, et un collègue passe la tête dans l'embrasure, son ordinateur sous le bras. » | IA6, § 02-11 |
| 16 | exercice | « …en haussant les épaules, puis laisse un silence avant « il ne me reste plus personne ». » | « …en haussant les épaules, et la suite en ouvrant la main vers les bureaux vides autour de toi. » | IA6, § 02-16 |
| 25 | situation | « Le soir, au lit, ton ou ta partenaire règle le réveil sur son téléphone. » | « Au lit, la lumière est déjà éteinte quand ton ou ta partenaire attrape son téléphone pour régler le réveil. » | IA6, § 02-25 |

Toutes les formules sont celles des rapports, mot pour mot. Aucune n'a dû être reformulée.

## Fiche offerte (25) : `apercu`

Inchangé : « Le soir, au lit, ton ou ta partenaire attrape son téléphone : « Je mets le réveil à 6 h 30, ça ne te dérange pas ? » Tu réponds quoi ? ». Il reste cohérent avec la nouvelle situation (lit, téléphone attrapé, réveil). Le « Le soir » de l'aperçu n'est plus dans la situation, mais l'extinction de la lumière le suppose : pas de contradiction.

## Recomptage des plafonds (30 fiches de la v7, à la main, sauf les tirets par Grep)

| Plafond | Source | Plafond | v7 |
|---|---|---|---|
| Tirets cadratin, demi-cadratin | règle 12 | 0 | 0 (Grep) |
| « devient / devenu » hors `reponse` | v4-v6 IA | 0 | 0 (Grep) |
| Accroche et situation : le champ le plus court se lit mot pour mot dans l'autre | IA6 | 1 | 1 (26) |
| Même tic à un mot près | IA6 | 2 | 2 (05, 28) |
| Titres dont tous les mots pleins sont dans l'accroche | IA6, v5 | 11 | 10 (01, 03, 09, 10, 12, 19, 20, 24, 25, 26) ; 27 n'y est pas (« vocal » absent de l'accroche) |
| Titres qui révèlent la chute | v4 | 0 | 0 (« d'hier » reprend l'`onTeDit`, comme « Une petite part » en décembre) |
| Titres « Le + nom + participe/adjectif » | v4, v5 | 2 | 2 (01, 06) ; 27 sort (adjectif « long » retiré) |
| Situations ouvertes sur un fragment sans verbe | IA6, v4 | 8 | 8 (02, 03, 07, 09, 18, 23, 26, 29) |
| Accroches sans verbe | IA6 | 1 | 1 (18) |
| Accroches « fragment. Proposition » | IA6 | 9 | 9 |
| Jours de la semaine (fiches) | IA6, v5 | 7 (max 8) | 7 (01, 04, 07, 13, 26, 28, 29) |
| dont accroches ouvertes sur un jour | IA6 | 4 | 4 (01, 04, 13, 28) |
| « dimanche » horodatage | v5 | 2 | 2 (07, 28) |
| Exercices ouverts sur une construction absolue | IA6 | 2 (max 3 v5) | 2 (19, 27) ; 30 compte aussi en v5 (« Face à un miroir »), total v5 : 3, inchangé |
| « promis » en fin de champ | IA6 | 1 | 1 (16 siTendu) |
| « le temps de / le temps que » | IA6, v5 | 1 | 1 (02) |
| « laisse un silence avant » | IA6 | 0 | 0 |
| « marque un temps » | v5 | 1 | 1 (12) |
| Exercices « pause avant « X » » | IA6 | 3 | 3 (02, 08, 12) |
| `pourquoi` ouverts sur un infinitif repris de l'`onTeDit` | IA6 | 2 | 2 (26, 28) |
| Mot cité entre guillemets dans la 1re phrase du `pourquoi` | IA6, v4 | 7 | 7 (01, 03, 11, 12, 17, 18, 26) ; 16 n'en cite pas |
| `pourquoi` ouverts sur « Ton/Ta + personne » | IA6 | 4 | 4 (02, 03, 07, 22) |
| Accroches « Ton/Ta + personne » | IA6 | 1 | 1 (17) |
| Situations « Ton/Ta + personne » | IA6 | 0 | 0 (06 : « Dans la cuisine, ton ou ta partenaire » ouvre sur un complément) |
| `pourquoi` ouverts en « Tu + verbe » | v4 | 8 | 6 (05, 11, 12, 16, 23, 27) |
| Triplet de compléments sans verbe | IA6 | 2 | 2 (18 accroche, 23 situation) |
| Négation-correction dans `pourquoi` | IA6 | 1 | 1 (09) |
| Accroches finissant sur « te regarde » | IA6 | 2 | 2 (12, 20) |
| Symétries dans `pourquoi` | IA6 | 2 | 2 (17, 22) |
| « comme on » dans les exercices | v5 | 2 | 1 (26, nouveau) |
| « imaginaire » / « appuie » | v5 | 1 / 0 | 1 (10) / 0 |
| « comme » dans les exercices (fiches) | v4 | 18 | 13, inchangé (26 en avait déjà) |
| Exercices ouverts par « Dis » / « Dis « » | v5 | 7 / 6 | 4 / 3, inchangé |
| Exercices ouverts par « Pose » | v5 | 2 | 2 (04, 09) |
| « Pour la suite / la fin » en 2e phrase | v4 | 2 | 1 (23) |
| Énumérations en trois temps | IA6 | 0 | 0 |

### Longueurs maximales (caractères, à ±2 près)

| Champ | Plafond | v7 |
|---|---|---|
| titre | 32 | 27 (22) |
| accroche | 105 | 99 (02, 13) |
| situation | 193 | 186 (29). Corrigées : 01 environ 172, 06 environ 131, 10 environ 130, 11 environ 118, 25 environ 108 |
| pourquoi | 258 | 252 (20). 16 raccourcit à environ 197 |
| exercice | environ 260 | environ 245 (12), 16 raccourcit |
| intro | 134 | 124 |

Tous les comptages sont au plafond ou en dessous, aucun dépassement.

## Corrections reformulées

Aucune. Chaque formule des rapports a été appliquée telle quelle après vérification contre les défauts que l'autre rapport traque : pas d'accord genré sur « tu » (01, 16 le supprime), pas d'ouverture sans verbe nouvelle, pas de titre révélateur, pas de dépassement de plafond.

## Doutes

- **10 situation** : la formule du rapport redistribue les éléments de l'accroche (feu piéton, 18 h, inconnue, yeux levés) sans les recopier. Elle ne tombe pas dans le tic « mot pour mot » ni « à un mot près », mais l'écho de contenu reste fort. Appliquée telle quelle.
- **11 situation** : la phrase partage « un collègue passe la tête dans », « son ordinateur sous le bras » avec l'accroche, qui garde « ton bureau » et « et te parle d'un mail » : pas de recopie mot pour mot, pas de « un mot près » (compté 2, pas 3). À surveiller à la relecture à l'aveugle.
- **06 situation** : « huit jours » est répété dans l'accroche et dans la situation (sans recopie de phrase).
- **26 exercice** : « comme on soulève un point de procédure » est un 1er « comme on » du mois (plafond v5 : 2).
- **Contrôle d'intégrité** : cette session n'avait pas d'outil d'exécution. L'égalité octet pour octet de `reponse` et `onTeDit` avec la v6 repose sur la recopie, pas sur un `diff` automatique. Un `diff` et un `JSON.parse` sont à faire avant toute mise en ligne.
- **Ids 2027-02-29 et 2027-02-30** : point @fullstack déjà signalé en J6, texte inchangé.
- Les textes corrigés doivent repasser une relecture à l'aveugle avant mise en ligne (règle d'or P0 s18).
