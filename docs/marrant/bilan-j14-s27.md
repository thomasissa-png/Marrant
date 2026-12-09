# Bilan J+14 de la mise en ligne SEO s27 (09/12/2026)

Sources : `docs/marrant/releves-j14-s27.md` (seule source de chiffres), `docs/seo/plan-pages-qui-vendent-s27.md` (§3 actions, §4 seuils), `docs/marrant/plan-conversion-2026-12.md`. Fenêtres : ref28 = 26/10 → 22/11 ; pre12 = 13/11 → 24/11 ; post12 = 26/11 → 07/12 (le 25/11 exclu).

## 1. Verdict

- A marché : site pre12 → post12 : 203 → 311 clics, 8 960 → 12 103 impressions, CTR 2,27 % → 2,57 %, position 9,9 → 9,2. `repondre-moqueries-avec-humour` (CTR 0,84 → 1,53 % à position égale) et `phrases-droles-conversations` (2,16 % contre un seuil de 1,9 %) passent leur seuil.
- N'a pas marché : les pages cibles qui vendent. `comment-devenir-drole` perd en position (10,6 → 12,5 sur la page, 9,5 → 19,6 sur la requête), la cannibalisation par `/` et `exercices-developper-humour` persiste, « autodérision def » fait 0 clic sur 526 impressions, `5-types-humour` 0 clic.
- Pas concluant : le gain de clics vient pour 40 sur 108 d'une seule page (`meilleures-blagues-droles-2026`, 146 clics sur 311, 47 % du site) en pleine saison blagues et vœux ; lot 1 et actions 1, 2, 5 sont en ligne ensemble ; la plupart des pages comptent 2 à 9 clics.
- Conversion blog : 192 vues de la lettre, 0 inscription ; 149 vues de l'encart payant, 5 clics ; 1 abonnement. Le trafic gagné n'arrive pas encore jusqu'à l'abonnement.
- Lecture globale : lot 1 sans effet mesurable sur les requêtes visées, signal plutôt positif sur les liens (action 1), rien d'attribuable avec certitude.

## 2. Seuils du §4, page par page

| Page | Seuil J+14 | Mesure (pre12 → post12, ref28 si c'est le seuil écrit) | Verdict |
|---|---|---|---|
| `autoderision-interactions` | CTR « autodérision def » > 0,4 % | Requête : 2 clics / 683 imp. (0,29 %) → 0 / 526 (0,00 %) ; ref28 0,27 % (le 0,4 % du plan venait d'une autre fenêtre). Page : CTR 0,47 → 0,49 %, position 10,1 → 9,0 | Non atteint. Position de la page en hausse (J+28 : < 9) |
| `5-types-humour-lequel-pour-toi` | au moins 1 clic | 0 clic (ref28 : 1). « humour observationnel » : 594 imp. en ref28, 2 en post12 | Non atteint, cause hors s27 (chute dès le 07/11) |
| `comment-faire-rire-une-fille` | CTR en hausse à position égale | Page : 0,74 → 0,67 %, position 8,6 → 8,6, 2 clics des deux côtés. « femme/fille » : 0 / 106 → 0 / 79 | Non atteint, non concluant (2 clics) |
| `comment-faire-rire-un-homme` | idem | Page : 1,40 → 0,70 %, position 6,3 → 7,2, clics 4 → 2. « faire rire quelqu'un » : 0 / 39 → 0 / 35, position 14,0 → 11,6 | Non atteint (position dégradée, 2 clics) |
| `phrases-droles-conversations` | CTR > 1,9 % | 2,06 → 2,16 % (ref28 : 1,99 %), 26 → 32 clics, position 7,5 → 8,3 | Atteint, marge mince (déjà 2,06 % avant) |
| `repondre-moqueries-avec-humour` | CTR en hausse | 0,84 → 1,53 % (ref28 : 0,68 %), 4 → 15 clics, position 6,5 → 6,7 | Atteint, le seul net. Impressions ×2 (476 → 979) : saison possible. Non vérifié ici : si son title est dans les 7 pages du lot 1 |
| `/vannes` | CTR en hausse | 1,89 → 1,67 % (ref28 : 1,26 %), clics 6 → 9, position 7,8 → 5,7. « faire des vannes » : 1 → 5 clics | Non concluant : baisse contre pre12, hausse contre ref28 ; le gain vient de la position |
| Cibles qui vendent | la page cible reste seule sur la requête | « comment devenir drôle » : `devenir-drole` 27 imp. pos 19,6 (avant 35 imp. pos 9,5), `/` 22 imp. pos 13,1, `exercices` 21 imp. pos 33,3. « avoir de la répartie » : page cible pos 32,1 → 28,3, 38 imp., 1 clic | Non atteint |

Biais à garder en tête :
- Volumes faibles : une différence de 1 à 3 clics ne démontre rien (lignes une-fille, un-homme, cibles).
- Saisonnalité de décembre (blagues, vœux, repas de famille) : pas de N-1 (le site date de 2026), donc aucun contrôle saisonnier possible. `voeux-drole-nouvelle-annee` (7 clics) et `blagues-sur-l-ia` (15) entrent dans le top 15 post12.
- Lot 1 + actions 1, 2, 5 sont en ligne ensemble (25/11, 10:52 et 13:02 UTC) : aucune attribution à un seul changement.
- `5-types-humour` chute dès le 07/11, avant toute mise en ligne ; son retour à 3-16 impressions/jour coïncide avec le 25/11 sans rien prouver.
- `meilleures-blagues` : CTR 6,92 → 6,03 à position égale (4,5 → 4,6) avec +58 % d'impressions. Dilution saisonnière probable [HYPOTHÈSE], à surveiller.
- Signal d'action 1 (liens depuis `meilleures-blagues`), non attribuable : `exercices-developper-humour` 4 → 9 clics, position 19,3 → 14,5 ; `comment-avoir-de-la-repartie` 2 → 4 clics, CTR 1,36 → 2,20 %.

## 3. Conversion côté blog (Umami, Stripe, base)

| Mesure (25/11 → 09/12) | Valeur | Lecture |
|---|---|---|
| Lettre vue / envoyée | 192 / 0 (210 / 0 sur tout le site) | 0 sur 192 : taux réel probablement sous ~1,6 % (règle des trois), loin du seuil du plan conversion (≥ 4 pour ~160 vues) |
| Encart payant vu / cliqué | 149 / 5 (tous « milieu-1 » ; « fin » 58 vues, 0 clic) | 3,4 %. Le plan s27 citait 36 clics pour 658 vues (5,5 %) sur 28 j : définition d'événement non vérifiée, ne pas conclure à une baisse |
| Clics encart par page | `exercices` 2 sur 13 vues, `meilleures-blagues` 1 sur 34 | Chiffres trop petits ; `exercices` convertit le mieux de loin (indice, pas preuve) |
| Abonnement | 1 (26/11, 1,99 €, premier paiement refusé puis payé) ; abonnement-vu 7, clic 2, checkout 1 | Origine blog non établie |
| Résiliations | 0 nouvelle demande ; 2 fins d'abonnement demandées avant le 25/11 ; `CancellationFeedback` 0 ligne | Aucun motif ne peut exister : l'écran n'a eu aucune occasion de servir |

Ce que cela implique :
- La lettre n'attire pas, ou ne fonctionne pas : 0 sur 210 ne distingue pas le désintérêt d'une panne. 122 des 192 vues sont sur `meilleures-blagues` (visiteurs venus pour des blagues, pas pour s'entraîner : [HYPOTHÈSE], à confirmer).
- Les clics gagnés viennent surtout de requêtes blagues/vœux, à faible intention d'entraînement ; les requêtes « qui vendent » (devenir drôle, répartie) pèsent quelques dizaines d'impressions. Plus de trafic SEO ne suffira pas sans passage sur la page suivante.
- Il manque : `lettre-focus` (en ligne depuis le 07/12 seulement), un test d'envoi réel de la lettre en production (relais @qa, `docs/qa/lettre-formulaire-2026-12-07.md`), la part de visites internes dans les 192 et 149 (les relevés l'indiquent sans la chiffrer), l'origine des abonnements.
- Périmètre : les chantiers 1 (suite du même thème) et 2 (bloc lettre) du plan conversion restent le levier. Je ne les réécris pas.
- Feu vert SEO demandé par le plan conversion (ligne du 09/12) : oui pour toucher `meilleures-blagues` et `phrases-droles` au chantier 1, à condition de ne modifier ni title, ni H1, ni H2, ni FAQ, ni les 2 liens ajoutés par l'action 1 (ajout sous la ligne de flottaison uniquement). Aucun chiffre J+14 ne s'y oppose. Contrepartie : la page porte 47 % des clics, donc contrôle de la position 4,6 et du CTR à J+28.

## 4. Lot suivant proposé à Thomas

Ordre : 6, puis 3 dans la même mise en ligne, 4 en attente. Dater la mise en ligne pour lire le lot à part.

| Action | Décision | Raison chiffrée | Pages |
|---|---|---|---|
| 6. Ancres exactes « comment devenir drôle » | GO en premier | La page cible est à la position 19,6 sur sa requête alors que `/` est à 13,1 ; les articles à impressions pointent déjà vers elle (plan §2), donc on change l'ancre, pas le nombre de liens. Coût de lecture nul pour le visiteur. Un lien par article | `autoderision-interactions` (1 233 imp.), `repondre-moqueries-avec-humour` (979), `5-types-humour` (119). Pas `meilleures-blagues` ni `phrases-droles` (chantiers conversion) |
| 3. Title/description sur l'intention | GO, avec la 6 | `comment-devenir-drole` a perdu en position malgré « En bref » (page 12,5 ; requête 19,6) et `comment-avoir-de-la-repartie` est à 28,3 : la requête exacte dans le title est le levier restant. Vérifier d'abord les titles actuels dans le code. CTR non mesurable (27 imp. en 12 j) : on lira la position | `comment-devenir-drole`, `comment-avoir-de-la-repartie` |
| 4. Différencier `exercices-developper-humour` | Attendre (J+28) | La page monte : 4 → 9 clics, position 19,3 → 14,5, devant la page cible sur « comment être drôle » (19,3 contre 26,5), meilleure conversion de l'encart (2 clics sur 13). L'affaiblir avant de savoir si la 6 et la 3 relèvent la page cible ferait perdre la page qui convertit le mieux | `exercices-developper-humour` |

Autres points urgents dans le périmètre SEO, une ligne chacun :
- Cannibalisation de « comment devenir drôle » : confirmée et plus marquée (`/` 13,1 devant la cible 19,6) ; traitée par les actions 6 et 3, pas par une page nouvelle.
- Perte de « humour observationnel » (594 → 2 impressions, dès le 07/11) : vérifier que title, H1 et phrase de tête de `5-types-humour` gardent le terme exact, contrôler l'indexation (inspection d'URL Search Console, Bing Webmaster) ; pas de nouvel article.
- `/vannes?page=4` classé à 4,9 sur « faire des vannes » (70 imp., 3 clics) devant `/vannes` pour une partie des clics : vérifier la canonical des pages paginées.
- `comment-faire-rire-un-homme` : CTR divisé par 2, position 6,3 → 7,2, 2 clics : surveiller, aucune action.

Prochaine mesure : J+28, 23/12 (données finales jusqu'au 21/12 environ). A relire :
- Comparaison de deux fenêtres de même longueur (28 j se terminant le 24/11, contre 26/11 → dernier jour dispo), plus ref28 pour les seuils écrits.
- J+28 du plan : `autoderision-interactions` position < 9 (9,0 aujourd'hui) ; `comment-devenir-drole` position < 10 sur sa requête ; `5-types` CTR > 2 % à position égale (peu plausible sans les impressions de la requête).
- Contrôle de saison : pages non retouchées et non saisonnières (`comment-faire-rire-une-fille`) contre les pages blagues ; baisse attendue du 24/12 au 01/01.
- Lot 2 (6 + 3) : position seulement, ne pas conclure sur le CTR.
- Umami : `blog-lettre-envoi`, `lettre-focus`, `blog-cta-clic` ; Stripe : abonnements et résiliations ; `CancellationFeedback`.

## 5. Handoff

- Fichier : `docs/marrant/bilan-j14-s27.md`. Rien d'autre écrit, aucun commit, aucun code modifié.
- Décisions proposées : GO actions 6 et 3 (même lot), attendre action 4. Feu vert SEO conditionnel au chantier 1 conversion.
- Points d'attention : @fullstack/@copywriter pour 6 et 3 (diff réel mesuré, intouchables P0 s11, relecture à l'aveugle P0 s18) ; @qa pour le test d'envoi de la lettre ; @geo non concerné (aucun changement de structure de réponse).
