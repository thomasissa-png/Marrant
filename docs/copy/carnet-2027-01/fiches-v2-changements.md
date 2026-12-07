# Carnet de janvier 2027 : changements v1 vers v2

Source : `fiches-v1.json` (30 fiches). Résultat : `fiches-v2.json` (26 fiches, ids 2027-01-01 à 2027-01-26). Les 26 `reponse` sont identiques à la v1 (vérifié par comparaison ligne à ligne). Retirées : 10 (jeudis), 13 (galette chez l'oncle), 20 (cabine d'essayage), 27 (piscine). Corrections issues des relectures justesse (J), mobile (M) et IA (I), fusionnées.

## Table ancien id vers nouvel id

| Ancien | Nouveau | Titre |
|---|---|---|
| 01 | 01 | La première sonnerie |
| 09 | 02 | La veille de la reprise (déplacée juste après la 01) |
| 02 | 03 | L'agenda sous plastique |
| 03 | 04 | Sous l'abri à moins deux |
| 04 | 05 | Le relevé ouvert |
| 05 | 06 | Trois marches (offerte) |
| 06 | 07 | La flèche qui monte |
| 07 | 08 | Le tour du propriétaire |
| 08 | 09 | Le billet de vingt |
| 11 | 10 | La couronne de la salle de pause |
| 12 | 11 | Une nuit à découvert |
| 14 | 12 | Le tableau des congés |
| 15 | 13 | Le séjour en stories |
| 16 | 14 | Le service au gymnase |
| 17 | 15 | La dent contre la fève |
| 18 | 16 | L'enveloppe dans la main |
| 19 | 17 | Un plaid et des yeux de martyr |
| 21 | 18 | Le message du 1er |
| 22 | 19 | Le dossier de l'année |
| 23 | 20 | Le bonnet sur les oreilles |
| 24 | 21 | La fourchette reposée (ex « Le silence de l'assiette ») |
| 25 | 22 | Avant de souffler |
| 26 | 23 | La surprise sur commande |
| 28 | 24 | Le milieu de la piste |
| 29 | 25 | La dette de l'été (ex « L'addition de l'été ») |
| 30 | 26 | La poêle qui attend |

Intro : « Du X au Y » abandonné, remplacé par « En janvier, on te souhaite la bonne année jusqu'au 31 et on te tend une couronne à la moindre galette. De quoi répondre. »

## Champs modifiés par fiche (nouvel id)

- 01 : situation (« voix pâteuse »), pourquoi (deux morceaux, sans « service/dossier »).
- 02 : situation allégée (sac d'ordinateur retiré), pourquoi (modem : plus de « tu réponds par » ni « position exacte »), exercice refait (plus de calque de 2026-11-02).
- 03 : pourquoi (le 15 août 2027 tombe un dimanche, vérifié : 1er janvier 2027 = vendredi), exercice (plus de « contrôleur des impôts », plus de « dis seulement alors »).
- 04 : pourquoi (accord corrigé, orteils = seuls témoins sur place), siTendu (« J'espère bien »), exercice (plus de « statisticien »).
- 05 : accroche et situation (« Un soir », « début janvier » retiré), pourquoi (3 phrases ramenées à 2), situation allégée (souris retirée).
- 06 (offerte) : pourquoi corrigé, le sens n'est plus inversé : petit, tu demandais « tu me tiens ? » et ton père lâchait la selle ; aujourd'hui il est sur l'escabeau.
- 07 : pourquoi (« viser » au sens du tir, chute chez la compta), exercice (« comme un manager » retiré).
- 08 : pourquoi (3e phrase supprimée, « par excellence » retiré), exercice (« lâche » retiré).
- 09 : pourquoi (proche disparu), exercice (« Laisse un silence » remplacé).
- 10 : accroche et situation (c'est toi qui as trouvé la fève, la collègue tend la couronne), pourquoi, exercice (dessous-de-plat, « lâche » et « délégué syndical » retirés).
- 11 : pourquoi (plus d'écho de 2026-11-04), exercice (plus de plaid, de « loueur de voitures », de « Laisse un temps avant »).
- 12 : pourquoi (fin claire), exercice reformulé.
- 13 : pourquoi (plus de « décompte »), exercice (« huissier » retiré, écho de 2026-11-08).
- 14 : inchangée.
- 15 : onTeDit (« La fève est dans ta part, sire ! Choisis ta reine. »), pourquoi, siTendu (distinct de la 10), exercice (« confidence de cour » retirée).
- 16 : pourquoi (plus de « en effet », « jolie régularité »), exercice (« Fais une pause » remplacé).
- 17 : accroche (« martyr » ne reste que dans titre et situation), pourquoi (plus de contradiction : tu as cédé ton tour, donc tu partages le plaid), exercice.
- 18 : pourquoi (plus de « en bonne et due forme »), exercice (reflet/ami absent remplacé par « comme quelqu'un qui consulte son agenda », « Laisse un temps » retiré).
- 19 : inchangée (10/10 en J et I).
- 20 : pourquoi (plus de « Tu constates que », « décret »), exercice.
- 21 : titre, pourquoi (la méthode devient les cartons), exercice (« lâche » retiré, geste simplifié).
- 22 : pourquoi (plus de « toute éloquence »), exercice (« lâche » et « orateur » retirés).
- 23 : accroche (faux lien de cause du deux-points supprimé), pourquoi (plus de déduction non fondée), exercice (« chef de projet » retiré).
- 24 : situation allégée (tables poussées retirées), pourquoi (plus de « prétend X, mais »), exercice (« lâche » retiré).
- 25 : titre, accroche, situation (la péniche devient une péniche-restaurant, lien avec la dette), pourquoi (plus de « renégociation », « signé »).
- 26 : situation allégée, pourquoi (plus de « mission/organisation », symétrie supprimée), exercice (poêle seule, casserole retirée, « geste de chef » retiré).

## Compteurs avant / après

| Contrôle | Plafond | v1 (30 fiches) | v2 (26 fiches) |
|---|---|---|---|
| « ton/sérieux d'un [métier] » dans les exercices | 3 | 13 | 2 (08 agent immobilier, 19 guide de musée) |
| `pourquoi` qui finit par une phrase de commentaire | 4 | 11 | 4 (01, 03, 04, 06) |
| Vocabulaire administratif plaqué | 2 | 8 | 2 (« fait foi » en 04, « vérification » en 03) |
| « lâche » dans les exercices | 2 | 6 | 0 |
| « Laisse un temps avant » | 2 | 3 | 0 |
| Moule « geste, puis dis la réplique sur « mot » » | 9 | 15 environ | 8 (03, 04, 06, 07, 09, 14, 18, 26) |
| Écho de formule ou d'exercice de nov./déc. | 0 | 8 | 0 (exercice 02 refait, « huissier », « confidence », titre 21, intro) |
| `siTendu` distincts | tous | 29 sur 30 (11 et 17 quasi identiques) | 26 sur 26 |
| « début janvier » (fiches) | n.a. | 4 | 2 (06, 12) |
| `accroche` > 110 caractères | 0 | 0 | 0 (maximum environ 106) |
| « — » ou « – » | 0 | 0 | 0 |
| Fiches `offerte` | 1 | 1 | 1 (selle, 06) |

Remarques :
- Les comptes v2 sont faits à la main faute d'exécution de script dans cette session. JSON vérifié par comptage (26 `id`, 52 accolades de fiche, aucune virgule finale) mais pas par un parseur : à passer au `JSON.parse` avant intégration.
- Deux fiches galette restent (10 boulot, 15 amis) avec des `onTeDit` différents. Les 4 fiches de remplacement viendront d'une autre vague : éviter galette, report daté (« février », « mars », « printemps », « après-midi ») et reprise par étapes.
- Les corrections ne sont pas relues à l'aveugle : règle d'or P0 s18, relecture avant mise en ligne.
