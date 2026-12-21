# Carnet de février 2027 : changements v8 vers v9

Sources : `controle-v8-justesse.md` (J8, 27/30, fiches 01, 15, 23) et `controle-v8-ia.md` (IA8, 21/30, 9 corrections). 12 champs édités sur 12 fiches (01, 06, 07, 09, 10, 12, 13, 15, 16, 17, 21, 23), un champ par fiche. `reponse`, `onTeDit`, ids, ordre, structure JSON, intro, `apercu` et `offerte` recopiés de la v8. Règle de reprise accroche/situation : celle de `mesure-accroche-situation-2026-12-21.md` (même ordre avec ajout d'un détail = format de référence).

Contrôles : Grep des tirets cadratin, demi-cadratin, « devien », « devenu » sur `fiches-v9.json` : 0. Cette session n'avait pas d'outil d'exécution : un `diff` des champs `reponse` et `onTeDit` contre la v8 et un `JSON.parse` restent à faire avant toute mise en ligne. Une relecture à l'aveugle de la v9 reste obligatoire (règle d'or P0 s18).

## Corrections appliquées

| Fiche | Champ | Avant | Après | Rapport |
|---|---|---|---|---|
| 01 | exercice | « … Tourne à peine la tête vers le technicien pour la seconde phrase … » | « … Tourne à peine la tête par-dessus ton épaule pour la seconde phrase … » | J8, formule exacte |
| 06 | situation | « Dans la cuisine, ton ou ta partenaire note un rendez-vous sur le calendrier, puis entoure le 14 au stylo. La Saint-Valentin tombe dans huit jours. » | « Huit jours avant la Saint-Valentin, ton ou ta partenaire entoure le 14 en rouge sur le calendrier de la cuisine, puis se tourne vers toi, le stylo encore levé. » | IA8, formule exacte |
| 07 | situation | « Dimanche matin, sur le parking du club de course. Un coéquipier consulte la météo avant le départ. » | « Avant la sortie du dimanche matin, sur le parking, un coéquipier du club de course consulte la météo sur son téléphone, déjà en short. » | IA8, formule exacte |
| 09 | situation | « Vacances d'hiver, en fin d'après-midi. Ta sœur t'appelle, les enfants crient derrière elle. » | « Pendant les vacances d'hiver, ta sœur t'appelle en fin d'après-midi, et tu entends les enfants se disputer derrière elle. » | IA8, formule exacte |
| 10 | situation | « À un feu piéton, vers 18 h, tu attends à côté d'une inconnue. Au-dessus des toits, il fait encore jour, et elle lève les yeux. » | « Vers 18 h, tu attends à un feu piéton, et le ciel est encore clair au-dessus des toits. Une inconnue à côté de toi lève les yeux. » | IA8, formule exacte |
| 12 | exercice (fin) | « … et marque un temps avant « blanc cassé ». » | « … et lâche « blanc cassé » du bout des lèvres. » | IA8, formule exacte |
| 13 | situation | « Samedi matin, la veille de la Saint-Valentin, tu hésites chez la fleuriste devant l'étiquette des roses. Elle te prévient sans lever les yeux de son bouquet. » | « Samedi matin chez la fleuriste, la veille de la Saint-Valentin, tu hésites devant l'étiquette des roses rouges. Elle te prévient sans lever les yeux de son bouquet. » | IA8, formule exacte |
| 15 | exercice | « Prends le téléphone de ton ami entre deux doigts … » | « Prends un téléphone entre deux doigts … » | J8, formule exacte |
| 16 | situation | « Une collègue s'arrête à ton bureau et parle à mi-voix en surveillant le couloir. » | « À ton bureau, une collègue se penche vers toi et parle à mi-voix, sans quitter le couloir des yeux. » | IA8, formule exacte |
| 17 | situation | « La veille d'un départ à la montagne, ton père vient voir la voiture chargée dans le garage. » | « Dans le garage, ton père vient inspecter ta voiture, chargée jusqu'au toit pour la montagne. Tu pars demain matin. » | IA8, formule exacte |
| 21 | situation | « Au moment du café, en fin de déjeuner entre amis, un ami raconte sa semaine, un papier d'assurance plié près de sa tasse. » | « En fin de déjeuner entre amis, le café vient d'être servi. Un ami raconte sa semaine en tapotant du doigt un papier d'assurance plié. » | IA8, formule exacte |
| 23 | exercice | « Garde la bouche entrouverte et dis la première phrase en articulant à peine, la lampe dans les yeux. Pour la fin, retrouve une diction normale et dis « mon manager », … » | « Renverse la tête en arrière, la nuque appuyée sur un dossier, et dis la première phrase sur le ton d'une demande d'expertise. Pour la fin, redresse-toi et dis « mon manager », … » | J8, reformulée (ci-dessous) |

## Reformulation

- **23 exercice** : la formule J8 (« Renverse la tête en arrière comme dans le fauteuil, … ») ajoute un « comme » à un compte déjà à 24 (plafond rapporté : 23 en v8, 25 en référence). « comme dans le fauteuil » est remplacé par « la nuque appuyée sur un dossier » : même geste, qui cale la scène (fauteuil incliné) sans « comme » ni objet absent. Le reste de la formule est inchangé. Les 11 autres corrections sont les formules exactes des rapports.

## Recomptages (30 fiches, colonne « après corrections » de IA8)

| Tic | Plafond (réf.) | v9 |
|---|---|---|
| Tirets cadratin / demi-cadratin ; « devient » | 0 | 0 (Grep) |
| 3. Accroche lisible dans la situation (même ordre) | 15 | 13 (02, 03, 05, 06, 07, 08, 09, 10, 15, 21, 26, 28, 29) |
| 4. Situation qui redit l'accroche dans un autre ordre | 4 | 4 (11, 14, 22, 25) |
| 5. Titre dont tous les mots pleins sont dans l'accroche | 8 / 10 en lemmes | 8 / 9 (10) |
| 7. Situation ouverte sur un fragment sans verbe | 10 | 6 (02, 03, 18, 23, 26, 29) |
| 8. Ouverture « lieu, moment, détail » sans verbe | 13 | 12 (accroches 01, 02, 19, 20, 21, 26 ; situations 02, 03, 18, 23, 26, 29) |
| 10. Accroche « fragment. Proposition » | 11 | 9 |
| 11. Jour de la semaine posé | 8 | 7 (01, 04, 07, 13, 26, 28, 29) ; aucune fiche corrigée n'en ajoute (07 et 13 déjà comptées) |
| 13. Pause « avant « X » » dans un exercice | 2 | 2 (02, 08) ; 12 sort, « marque un temps » passe à 0 |
| 16. « comme » (tous emplois) | 25 | 24 inchangé (aucune correction n'en ajoute : 23 reformulée sans « comme », 01 et 15 inchangés sur ce point) |
| 16. « promis » / « le temps de » / « comme on » | 3 / 1 / 4 | 1 / 1 / 1 |
| 20. Ouverture « Ton/Ta + personne » | 5 | 5 (17 ouvre sur « Dans le garage » ; 06 et 16 ouvrent sur « Huit jours » et « À ton bureau ») |
| 21. « Toi, tu » en tête de phrase | 3 | 2 |
| 22. Énumération en trois temps | 0 | 0 (16 : deux verbes) |
| 23. Longueurs | | situation max 29 (185 à 188), 06 environ 150 ; exercice max 23, environ 225 à 230 mesure non faite, la nouvelle formule est plus courte que la v8 (-2 car.) donc sous le 215 à 219 du rapport |

Remarques : tic 8, 07 et 09 gagnent un verbe en première phrase, ce qui ramène le compte à 12. Accords genrés sur « tu » : aucun ajouté (« la nuque appuyée » accorde avec « nuque »). Comptages faits à la main d'après les tableaux de IA8, à ±1 : une relecture à l'aveugle de la v9 doit les trancher.
