# Relevé hebdomadaire S51 (14/12 au 20/12/2026), points 1 et 2

Relevé du samedi 19/12/2026, vers 14 h UTC. Lecture seule : aucune écriture, aucun serveur local. Sources : curl public, `/api/health`, sitemap, Search Console (`sc-domain:deviens-marrant.fr`, API), API Bing Webmaster (`https://deviens-marrant.fr/`). Même protocole que S50.

## 1. Santé du blog

| Contrôle | Résultat |
|---|---|
| Pages clés `/`, `/blog`, `/abonnement`, `/lettre`, `/vannes`, `/quiz-humour` | 200 |
| `/quiz` | 404 (comme en S50 : l'URL du site est `/quiz-humour`) |
| Articles du relevé S50 : `comment-devenir-drole`, `meilleures-blagues-droles-2026`, `phrases-droles-conversations`, `autoderision-interactions`, `repondre-moqueries-avec-humour`, `comment-avoir-de-la-repartie`, `exercices-developper-humour`, `faire-rire-un-enfant-repas-de-fete` | 200 (8/8) |
| Autres : `citation-drole`, nouvel article `jeux-de-repartie-soiree-nouvel-an` | 200 |
| `/api/health` | `status: ok`, `contentStatus: ok`, base `up` (102 ms), Stripe `mode: live` (clé, webhook, 2 prix présents), Resend clé présente, DNS e-mails `ok`, `failures: []` |
| Contenu quotidien | mode `stock`, statut `ok`. Blague et astuce toujours `stale` (dernier vu le 14/10 et le 11/10), vidéo `stale`, `llmSuccess` `stale` (01/10) : sans incidence sur le statut global, identique à S50. Stock : 48 blagues, 27 astuces, 1 vidéo jamais utilisées, 12 jours planifiés d'avance (seuil `minDays` 14, statut `ok` : à ne pas laisser descendre) |
| Sitemap | 440 URL (439 en S50 : +1, conforme), dont 52 URL `/blog/` (51 en S50) |
| Article publié depuis le 13/12 | un seul : `jeux-de-repartie-soiree-nouvel-an` (lastmod sitemap 14/12 05:00 UTC, `blogArticle` vu pour la dernière fois le 14/12 à 05:00). Aucune publication visible du 15 au 19/12 dans le sitemap ni dans `/api/health` |
| Titres des pages du plan | `comment-devenir-drole` « Comment devenir drôle en 30 jours », `meilleures-blagues-droles-2026` « 50 blagues drôles à ressortir en 2026 », `repondre-moqueries-avec-humour` « Que répondre quand on se moque de toi : 6 techniques », `exercices-developper-humour` « 10 exercices pour développer ton humour », `citation-drole` « Citation drôle : 40 perles à ressortir au bon moment ». Canonicals absolus présents |
| Rupture à noter (19/12, après-midi) | « offre placée tôt » présente dans le HTML public (`data-blog-zone="offre-tot"`) sur `repondre-moqueries-avec-humour`, `exercices-developper-humour` et `citation-drole`. Absente de `comment-devenir-drole` (qui garde son bloc `offres` habituel). Aucun effet attendu cette semaine, aucune mesure possible avant le relevé suivant |

Limite : le lastmod des pages de listing reste à la date du jour, comme en S50 (à garder en tête pour Bing).

## 2. Search Console (Google)

Données `final` : dernier jour disponible **17/12** (`all` va jusqu'au 18/12, le 19/12 est partiel : 59 impressions, exclu). S51 n'a donc que 4 jours finaux (lun 14 au jeu 17), 5 en `all`. Comparaison sur les mêmes jours de semaine que S50.

### 2.1 À durée égale, 4 jours (dataState final)

| Semaine | Jours | Clics | Impressions | CTR | Position |
|---|---|---|---|---|---|
| S47 | 16 au 19/11 | 69 | 3 218 | 2,14 % | 9,55 |
| S48 | 23 au 26/11 | 75 | 3 423 | 2,19 % | 8,67 |
| S49 | 30/11 au 03/12 | 97 | 3 920 | 2,47 % | 8,6 |
| S50 | 07 au 10/12 | 115 | 5 316 | 2,16 % | 9,1 |
| **S51** | **14 au 17/12** | **94** | **4 616** | **2,04 %** | **7,88** |

S51 vs S50 : clics -21 (-18 %), impressions -700 (-13 %), CTR -0,12 pt, position 7,88 contre 9,1 (+1,2 place, la meilleure de la série). S51 reste au-dessus de S47 et S48, légèrement sous S49 (97) en clics, au-dessus en impressions (+18 %).

### 2.2 À 5 jours (dataState « all », jusqu'au 18/12)

| Semaine | Clics | Impressions | CTR | Position |
|---|---|---|---|---|
| S49 (30/11 au 04/12) | 118 | 4 965 | 2,38 % | 8,53 |
| S50 (07 au 11/12), relu | 142 | 6 507 | 2,18 % | 9,01 |
| **S51 (14 au 18/12)** | **116** | **5 872** | **1,98 %** | **7,82** |

S51 vs S50 : clics -26 (-18 %), impressions -635 (-10 %). S50 relu : 142 / 6 507 (141 / 6 486 relevé il y a une semaine, ajustement normal des données récentes).

### 2.3 Semaines complètes (7 jours, final)

| Semaine | Clics | Impressions | CTR | Position |
|---|---|---|---|---|
| S47 | 116 | 5 136 | 2,26 % | 9,77 |
| S48 | 142 | 6 036 | 2,35 % | 8,9 |
| S49 | 187 | 7 233 | 2,59 % | 8,75 |
| **S50 (complète)** | **197** | **8 755** | **2,25 %** | **8,70** |
| S51 | non disponible (4 jours finaux) | | | |

**S50 complète contre S49 : clics +10 (+5 %), impressions +1 522 (+21 %), CTR -0,34 pt, position 8,70 contre 8,75. S50 devient la meilleure semaine complète (197 clics), l'extrapolation du relevé S50 (~200) était juste.** Clics par jour sur S51 (14 au 18/12, `all`) : 22, 28, 22, 22, 22, contre 26 à 28 par jour du 10 au 13/12 : S51 tournera autour de 160 sur 7 jours si le rythme tient (simple extrapolation).

### 2.4 Top pages (4 jours : S51 14-17/12 contre S50 07-10/12)

| Page | S51 clics / impr. / pos. | S50 clics / impr. / pos. |
|---|---|---|
| meilleures-blagues-droles-2026 | 33 / 458 / 5,4 | 41 / 906 / 5,0 |
| phrases-droles-conversations | 9 / 411 / 7,1 | 15 / 621 / 7,6 |
| repondre-moqueries-avec-humour | 9 / 831 / 5,7 | 13 / 732 / 6,4 |
| mot-de-depart-collegue-drole | 7 / 350 / 7,9 | hors suivi |
| blagues-sur-l-ia-assistants-vocaux | 4 / 99 / 5,4 | hors suivi |
| citation-drole | 3 / 291 / 14,1 | 7 / 249 / 17,3 |
| exercices-developper-humour | 2 / 103 / 18,1 | 6 / 135 / 9,3 |

### 2.5 Top requêtes (mêmes 4 jours)

S51 : « blague humour noir 2026 » 5 clics / 189 impr. / pos. 8,3 (S50 : 11 / 278 / 8,5), « meilleur blague 2026 » 3 (pos. 2,6), « blague sur ia » 2, « texte départ collègue humour » 2 (pos. 10,3), « blague 2026 » 1, « blague à mourir de rire » 1 (10 impr. contre 76 en S50). Le trafic reste porté par les requêtes « blague 2026 » et « blague humour noir 2026 », sans requête de marque dominante. Le repli de S51 vient surtout de `meilleures-blagues-droles-2026` : ses impressions baissent de jour en jour (232 le 07/12, 134 le 14/12, 96 le 17/12) à position stable (4,8 à 6,6), donc moins de demande ou moins d'affichages sur ces requêtes, pas une perte de classement ; son CTR monte (7,2 % contre 4,5 %).

### 2.6 Pages suivies du plan s27 (4 jours, clics / impressions / position)

| Page | S47 | S48 | S49 | S50 | **S51** | Réf. J+14 post12 (12 j) |
|---|---|---|---|---|---|---|
| meilleures-blagues-droles-2026 | 60/815/4,8 | 74/1397/4,1 | 50/731/4,8 | 41/906/5,0 | **33/458/5,4** | 146 cl, pos. 4,6 |
| phrases-droles-conversations | 19/724/7,3 | 16/714/8,7 | 6/535/8,4 | 15/621/7,6 | **9/411/7,1** | 32 cl, pos. 8,3 |
| autoderision-interactions | 5/713/10,1 | 1/888/9,7 | 5/402/7,8 | 0/475/9,3 | **1/321/7,4** | 6 cl, pos. 9,0 |
| repondre-moqueries-avec-humour | 3/287/6,3 | 1/277/6,7 | 3/235/6,6 | 13/732/6,4 | **9/831/5,7** | 15 cl, pos. 6,7 |
| /vannes | 3/92/10,4 | 5/341/5,5 | 2/213/5,6 | 1/94/6,1 | **0/88/6,1** | 9 cl, pos. 5,7 |
| comment-devenir-drole | 2/112/10,5 | 1/134/10,2 | 1/73/17,1 | 0/84/10,5 | **0/77/9,7** | 3 cl, pos. 12,5 |
| comment-avoir-de-la-repartie | 1/95/10,1 | 1/82/13,4 | 2/64/10,6 | 3/89/10,6 | **1/23/14,9** | 4 cl, pos. 12,3 |
| exercices-developper-humour | 1/141/15,7 | 3/190/17,0 | 3/111/13,7 | 6/135/9,3 | **2/103/18,1** | 9 cl, pos. 14,5 |
| comment-faire-rire-un-homme | 4/200/5,8 | 0/120/7,3 | 2/108/7,5 | 0/140/6,3 | **1/92/7,1** | 2 cl, pos. 7,2 |
| comment-faire-rire-une-fille | 1/155/8,4 | 1/173/8,7 | 0/118/8,6 | 1/133/8,7 | **1/85/9,7** | 2 cl, pos. 8,6 |
| 5-types-humour-lequel-pour-toi | absent | 0/41/9,5 | 0/37/8,5 | 1/54/6,6 | **1/63/8,3** | 0 cl, pos. 9,1 |
| citation-drole | n/s | n/s | hors top 12 | 7/249/17,3 | **3/291/14,1** | n/s |
| / (accueil) | 0/91/13,1 | 5/105/12,2 | 1/70/13,5 | 2/23/19,3 | **4/24/9,4** | 5 cl, pos. 13,4 |

Faits : `repondre-moqueries-avec-humour` garde l'acquis de S50 (9 clics, 831 impressions, position 5,7, la meilleure de la série) ; `exercices-developper-humour` perd le gain de S50 (9,3 puis 18,1, 2 clics) et `comment-avoir-de-la-repartie` recule (10,6 puis 14,9, mais 23 impressions seulement, échantillon trop petit) ; `comment-devenir-drole` reste à ~9,7 avec 0 clic (77 impressions) ; `citation-drole` gagne 3 places (14,1) mais perd des clics (3 contre 7). Le nouvel article `jeux-de-repartie-soiree-nouvel-an` : 22 impressions, position 7,1, 0 clic (publié le 14/12, trop tôt). L'accueil remonte à 9,4 (échantillon de 24 impressions). Le lot SEO 2 du 12/12 (13 h 32 UTC) tombe dans cette fenêtre : tout effet reste non mesurable avant le 26/12.

## 3. Bing Webmaster (GetRankAndTrafficStats, dernier jour 17/12)

| Semaine | Jours | Clics | Impressions | CTR |
|---|---|---|---|---|
| S47 | 16 au 19/11 | 27 | 680 | 3,97 % |
| S48 | 23 au 26/11 | 33 | 898 | 3,67 % |
| S49 | 30/11 au 03/12 | 24 | 689 | 3,48 % |
| S50 | 07 au 10/12 | 26 | 609 | 4,27 % |
| **S51** | **14 au 17/12** | **25** | **546** | **4,58 %** |

S51 vs S50 : clics -1, impressions -10 %, CTR +0,3 pt. S50 complète (07 au 13/12) : 40 clics / 934 impressions (CTR 4,28 %) contre 38 / 1 071 en S49 (CTR 3,55 %) : +5 % de clics, -13 % d'impressions. Bing n'a pas de donnée au 18/12 (5 jours indisponibles). Position Bing et requêtes (GetQueryStats) non relevées cette semaine.

## 4. Contexte non mesurable

- 12/12 à 13 h 32 UTC : lot SEO 2 (title/meta et changements de conversion). Point de contrôle à partir du 26/12 ; les chiffres S51 sont à lire comme une période d'observation précoce, sans attribution.
- 19/12 après-midi : « offre placée tôt » sur 3 articles (voir section 1). Rupture à noter pour les relevés S52 et suivants ; le 19/12 est exclu des totaux de toute façon.

## 5. Limites

- S51 incomplète : 4 jours finaux (14 au 17/12), 5 en `all`. Pas de verdict sur la semaine entière.
- Search Console ne donne pas de volume de recherche ; pas d'extraction par appareil ni pays.
- Échantillons de pages à moins de 20 clics : variations non significatives statistiquement (la plupart des lignes du 2.6).
- Umami, Stripe et base non consultés (hors périmètre points 1 et 2).

## 6. Verdict

**OK, à surveiller.** Site en 200 (y compris le nouvel article), santé `ok`, sitemap à 440 comme attendu, une seule publication (14/12). S50 complète est la meilleure semaine du suivi : 197 clics (+5 % contre S49), 8 755 impressions (+21 %). S51 à durée égale recule : clics -18 %, impressions -13 %, mais la position moyenne s'améliore à 7,88 (+1,2 place) : le repli vient d'une baisse d'impressions sur `meilleures-blagues-droles-2026` (906 à 458, position stable, CTR en hausse), pas d'une perte de classement. Bing stable (25 clics contre 26).

Recommandation unique, d'observation : si les impressions de `meilleures-blagues-droles-2026` continuent de baisser en S52 (moins de 100 par jour), vérifier au relevé suivant la requête « blague humour noir 2026 » (278 puis 189 impressions) avant de conclure à une saisonnalité. Aucune action technique requise. À surveiller aussi : `exercices-developper-humour` (18,1 après 9,3) et le stock de contenu quotidien (12 jours planifiés pour un seuil de 14).
