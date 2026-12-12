# Relevé hebdomadaire S50 (07/12 au 13/12/2026), points 1 et 2

Relevé du samedi 12/12/2026, vers 14 h UTC. Lecture seule : aucune écriture, aucun serveur local. Sources : curl public, `/api/health`, sitemap, Search Console (`sc-domain:deviens-marrant.fr`, API), API Bing Webmaster (`https://deviens-marrant.fr/`).

## 1. Santé du blog

| Contrôle | Résultat |
|---|---|
| Pages clés `/`, `/blog`, `/abonnement`, `/lettre`, `/vannes`, `/quiz-humour` | 200 |
| `/quiz` | 404 (la page est `/quiz-humour`, présente au sitemap ; `/quiz` n'est pas une URL du site) |
| Articles : `comment-devenir-drole`, `meilleures-blagues-droles-2026`, `phrases-droles-conversations`, `autoderision-interactions`, `repondre-moqueries-avec-humour`, `comment-avoir-de-la-repartie`, `exercices-developper-humour`, `faire-rire-un-enfant-repas-de-fete` | 200 (8/8) |
| `/blog/phrases-droles` et `/blog/meilleures-blagues` | 404 : slugs du brief inexistants, les vrais slugs sont `phrases-droles-conversations` et `meilleures-blagues-droles-2026` (200). Pas une régression |
| `/api/health` | `status: ok`, `contentStatus: ok`, base `up` (100 ms), Stripe `mode: live` (clé, webhook, 2 prix présents), Resend clé présente, DNS e-mails `ok`, aucune défaillance critique |
| Contenu quotidien | mode `stock` ; blague et astuce marquées `stale` (dernier vu le 14/10 et le 11/10), sans incidence sur le statut global `ok` |
| Sitemap | 439 URL (438 en S49 : +1, conforme à l'attendu), dont 51 URL `/blog/` |
| Articles de la semaine | un seul article du sitemap porte un lastmod du 07/12 : `faire-rire-un-enfant-repas-de-fete`. Les autres lastmod `/blog/` sont antérieurs. L'URL ajoutée aujourd'hui n'est pas identifiable depuis le sitemap seul (pas de liste S49 conservée) |

Limite : le lastmod du sitemap `/blog` bouge au rythme des publications (05:00 UTC), les pages de listing (`/`, `/vannes`, `/conseils`, `/videos`, `/blague-du-jour`) affichent 12/12 00:00 (date du jour, pas une vraie modification : à garder en tête pour Bing, qui préfère un lastmod stable).

## 2. Search Console (Google)

Données `final` : dernier jour disponible 10/12. S50 n'a donc que 4 jours (lun 07 au jeu 10). Comparaison à durée égale sur les mêmes jours de semaine. Les chiffres S49 4 jours retrouvent bien les références de la revue précédente (97 / 3 920).

### 2.1 À durée égale, 4 jours (dataState final)

| Semaine | Jours | Clics | Impressions | CTR | Position |
|---|---|---|---|---|---|
| S47 | 16 au 19/11 | 69 | 3 218 | 2,14 % | 9,55 |
| S48 | 23 au 26/11 | 75 | 3 423 | 2,19 % | 8,67 |
| S49 | 30/11 au 03/12 | 97 | 3 920 | 2,47 % | 8,6 |
| **S50** | **07 au 10/12** | **115** | **5 316** | **2,16 %** | **9,1** |

S50 vs S49 : clics +18 (+19 %), impressions +1 396 (+36 %), CTR -0,31 pt, position 9,1 contre 8,6 (légère baisse, due à la hausse d'impressions sur des pages en position 9-10 comme `autoderision-interactions`, et à un 07/12 à position 11,7).

### 2.2 À 5 jours (dataState « all », jusqu'au 11/12, données récentes encore susceptibles d'être ajustées)

| Semaine | Clics | Impressions | CTR | Position |
|---|---|---|---|---|
| S47 (16 au 20/11) | 83 | 3 894 | 2,13 % | 9,7 |
| S48 (23 au 27/11) | 98 | 4 397 | 2,23 % | 8,76 |
| S49 (30/11 au 04/12) | 118 | 4 965 | 2,38 % | 8,53 |
| **S50 (07 au 11/12)** | **141** | **6 486** | **2,17 %** | **9,02** |

Le 12/12 est partiel dans `all` (1 clic / 35 impressions), exclu ici.

### 2.3 Semaines complètes de référence (7 jours, final)

| Semaine | Clics | Impressions | CTR | Position |
|---|---|---|---|---|
| S47 | 116 | 5 136 | 2,26 % | 9,77 |
| S48 | 142 | 6 036 | 2,35 % | 8,9 |
| S49 | 187 | 7 233 | 2,59 % | 8,75 |
| S50 | non disponible (4 jours finaux, 5 en `all`) | | | |

S49 est la meilleure semaine complète des quatre (187 clics). S50 devra dépasser 187 clics pour la battre ; au rythme de 28 à 29 clics/jour sur 4 jours, elle serait autour de 200 sur 7 jours (simple extrapolation, pas une prévision).

### 2.4 Top pages (4 jours : S50 07-10/12 contre S49 30/11-03/12)

| Page | S50 clics / impr. / pos. | S49 clics / impr. / pos. |
|---|---|---|
| meilleures-blagues-droles-2026 | 41 / 906 / 5,0 | 50 / 731 / 4,8 |
| phrases-droles-conversations | 15 / 621 / 7,6 | 6 / 535 / 8,4 |
| repondre-moqueries-avec-humour | 13 / 732 / 6,4 | 3 / 235 / 6,6 |
| citation-drole | 7 / 249 / 17,3 | hors top 12 |
| exercices-developper-humour | 6 / 135 / 9,3 | 3 / 111 / 13,7 |
| jeu-de-mots-drole-techniques-creer | 4 / 170 / 12,1 | hors top 12 |
| autoderision-interactions | 0 / 475 / 9,3 | 5 / 402 / 7,8 |

### 2.5 Top requêtes (mêmes 4 jours)

S50 : « blague humour noir 2026 » 11 clics / 278 impr. / pos. 8,5 (S49 : 3 clics / 105 impr.), « blagues 2026 » 5, « blague à mourir de rire » 3 (pos. 2,9), « blague à tiroir » 3, « blague 2026 » 1. S49 : « blague 2026 » 4, « blague à mourir de rire » 4, « blague à mourir de rire 2026 » 4, « blague humour noir 2026 » 3. Le trafic reste porté par les requêtes « blague 2026 », sans requête de marque dominante.

### 2.6 Pages suivies du plan s27 (4 jours, clics / impressions / position)

| Page | S47 | S48 | S49 | S50 | Réf. J+14 post12 (12 j) |
|---|---|---|---|---|---|
| meilleures-blagues-droles-2026 | 60/815/4,8 | 74/1397/4,1 | 50/731/4,8 | 41/906/5,0 | 146 cl, pos. 4,6 |
| phrases-droles-conversations | 19/724/7,3 | 16/714/8,7 | 6/535/8,4 | 15/621/7,6 | 32 cl, pos. 8,3 |
| autoderision-interactions | 5/713/10,1 | 1/888/9,7 | 5/402/7,8 | 0/475/9,3 | 6 cl, pos. 9,0 |
| repondre-moqueries-avec-humour | 3/287/6,3 | 1/277/6,7 | 3/235/6,6 | 13/732/6,4 | 15 cl, pos. 6,7 |
| /vannes | 3/92/10,4 | 5/341/5,5 | 2/213/5,6 | 1/94/6,1 | 9 cl, pos. 5,7 |
| comment-devenir-drole | 2/112/10,5 | 1/134/10,2 | 1/73/17,1 | 0/84/10,5 | 3 cl, pos. 12,5 |
| comment-avoir-de-la-repartie | 1/95/10,1 | 1/82/13,4 | 2/64/10,6 | 3/89/10,6 | 4 cl, pos. 12,3 |
| exercices-developper-humour | 1/141/15,7 | 3/190/17,0 | 3/111/13,7 | 6/135/9,3 | 9 cl, pos. 14,5 |
| comment-faire-rire-un-homme | 4/200/5,8 | 0/120/7,3 | 2/108/7,5 | 0/140/6,3 | 2 cl, pos. 7,2 |
| comment-faire-rire-une-fille | 1/155/8,4 | 1/173/8,7 | 0/118/8,6 | 1/133/8,7 | 2 cl, pos. 8,6 |
| 5-types-humour-lequel-pour-toi | absent | 0/41/9,5 | 0/37/8,5 | 1/54/6,6 | 0 cl, pos. 9,1 |
| / (accueil) | 0/91/13,1 | 5/105/12,2 | 1/70/13,5 | 2/23/19,3 | 5 cl, pos. 13,4 |

Faits : `repondre-moqueries-avec-humour` passe de 3 à 13 clics (impressions x3) ; `exercices-developper-humour` gagne 4,4 places (13,7 à 9,3) ; `comment-devenir-drole` reste à position ~10,5 avec 0 clic ; l'accueil perd des impressions (23 contre 70) et glisse à 19,3 sur 4 jours (échantillon petit). `meilleures-blagues-droles-2026` perd 9 clics malgré +24 % d'impressions (CTR 4,5 % contre 6,8 %).

## 3. Bing Webmaster (GetRankAndTrafficStats, dernier jour 10/12)

| Semaine | Jours | Clics | Impressions | CTR |
|---|---|---|---|---|
| S47 | 16 au 19/11 | 27 | 680 | 3,97 % |
| S48 | 23 au 26/11 | 33 | 898 | 3,67 % |
| S49 | 30/11 au 03/12 | 24 | 689 | 3,48 % |
| **S50** | **07 au 10/12** | **26** | **609** | **4,27 %** |

S49 3 jours (30/11 au 02/12) : 18 / 508, conforme à la référence. Semaines complètes : S47 42 / 1 180, S48 48 / 1 344, S49 38 / 1 071. S50 non disponible en entier. Le dernier jour (10/12) peut être incomplet côté Bing. Les requêtes (GetQueryStats) sont sur un autre périmètre d'agrégation (28 clics / 167 impr. du 07 au 11/12, requêtes citations dominantes) : indicatif, non rapprochable du total ci-dessus. Position Bing non relevée.

## 4. Contexte non mesurable

Le 12/12 à 13 h 32 UTC : lot SEO (title/meta de 4 pages, une phrase dans repondre-moqueries) et changements de conversion sur les articles. Aucun effet n'est mesurable avant 2 semaines (point de contrôle vers le 26/12). Les chiffres S50 ci-dessus sont tous antérieurs à ce lot (données jusqu'au 10/12 et 11/12).

## 5. Limites

- S50 incomplète : 4 jours finaux (07 au 10/12), 5 en `all`. Pas de verdict sur la semaine entière.
- Search Console ne donne pas de volume de recherche ; pas d'extraction par appareil ni pays dans ce relevé.
- Échantillons de pages à moins de 20 clics : variations non significatives statistiquement.
- Umami, Stripe et base non consultés (hors périmètre points 1 et 2).

## 6. Verdict

**OK.** Site en 200, santé `ok` (base, Stripe live, DNS e-mails), sitemap à 439 comme attendu. Google à durée égale : clics +19 %, impressions +36 % contre S49, position 9,1 (-0,5 place) et CTR en recul de 0,3 point : à surveiller, pas bloquant. Bing stable (26 clics contre 24). Aucune recommandation.
