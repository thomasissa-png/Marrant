# Relevé brut Umami du blog, 09/11 au 17/12/2026 (19:38 Paris)

Extraction en lecture seule par la session DM3 le 2026-12-17T18:46:08Z (API Umami Cloud, routes `events` et `event-data/<id>`, clé lue dans l'environnement, jamais écrite). Fenêtre : 09/11/2026 00:00 Paris au 17/12/2026 19:38 Paris. 6296 événements lus (pages vues + événements personnalisés), contrôle : pages vues lues = total `stats` Umami à une vue près.

**Événements de test retirés : 30** (12/12 09:31-09:37 UTC et 13/12 09:41-09:46 UTC, pays US, chrome, laptop ; liste de `docs/qa/lettre-test-production-2026-12-12.md`). Session réelle FR `5659de68…` du 13/12 conservée. Dates en heure de Paris. Le jour B s'arrête à l'heure d'extraction (17/12 incomplet).

## 1. Trafic

| Mesure | A (09/11-06/12, 28 j) | B (07/12-17/12, 11 j) | C (20/11-17/12, 28 j) |
|---|---|---|---|
| Pages vues, site | 1694 | 923 | 2017 |
| Visites, site | 1185 | 693 | 1467 |
| Pages vues, /blog/* | 974 | 423 | 1021 |
| Visites avec au moins un article | 844 | 380 | 898 |
| Pages vues par jour, /blog/* | 34.8 | 38.5 | 36.5 |

## 2. Articles : pages vues et entrées (première page de la visite)

| Article | vues A | entrées A | vues B | entrées B | vues C | entrées C |
|---|---|---|---|---|---|---|
| meilleures-blagues-droles-2026 | 491 | 449 | 164 | 148 | 471 | 425 |
| phrases-droles-conversations | 101 | 90 | 55 | 50 | 110 | 99 |
| citation-drole | 44 | 39 | 44 | 43 | 78 | 72 |
| exercices-developper-humour | 51 | 36 | 17 | 15 | 36 | 29 |
| repondre-moqueries-avec-humour | 26 | 24 | 33 | 24 | 52 | 41 |
| comment-avoir-de-la-repartie | 19 | 9 | 12 | 8 | 23 | 13 |
| autoderision-interactions | 19 | 15 | 11 | 10 | 25 | 21 |
| blagues-sur-l-ia-assistants-vocaux | 21 | 18 | 8 | 8 | 28 | 25 |
| se-presenter-avec-humour | 22 | 19 | 3 | 3 | 17 | 15 |
| voeux-drole-nouvelle-annee | 11 | 8 | 13 | 12 | 24 | 20 |
| comment-devenir-drole | 19 | 8 | 3 | 3 | 11 | 8 |
| jeu-de-mots-drole-techniques-creer | 8 | 7 | 11 | 11 | 15 | 14 |
| humour-quotidien-8-habitudes | 15 | 8 | 2 | 2 | 11 | 7 |
| comment-faire-rire-un-homme | 13 | 12 | 2 | 1 | 7 | 6 |
| comment-faire-rire-une-fille | 8 | 6 | 3 | 3 | 6 | 5 |
| je-suis-pas-drole-comment-changer | 9 | 8 | 1 | 1 | 3 | 3 |
| timidite-et-humour | 9 | 7 | 1 | 0 | 4 | 3 |
| mot-de-depart-collegue-drole | 0 | 0 | 10 | 10 | 10 | 10 |
| comment-raconter-une-blague-sans-la-rater | 9 | 9 | 0 | 0 | 9 | 9 |
| repas-de-famille-questions-genantes-humour | 7 | 6 | 1 | 1 | 8 | 7 |

## 3. Profondeur de lecture (`blog-scroll`, visites distinctes atteignant chaque palier)


### Fenêtre A (09/11-06/12, 28 j)

| Article | pages vues | 25 | 50 | 75 | 100 |
|---|---|---|---|---|---|
| meilleures-blagues-droles-2026 | 491 | 198 | 73 | 42 | 22 |
| phrases-droles-conversations | 101 | 61 | 38 | 24 | 17 |
| citation-drole | 44 | 38 | 29 | 20 | 13 |
| exercices-developper-humour | 51 | 26 | 21 | 16 | 12 |
| repondre-moqueries-avec-humour | 26 | 15 | 11 | 8 | 7 |
| comment-avoir-de-la-repartie | 19 | 11 | 9 | 6 | 5 |
| autoderision-interactions | 19 | 13 | 13 | 13 | 9 |
| blagues-sur-l-ia-assistants-vocaux | 21 | 16 | 13 | 10 | 5 |
| se-presenter-avec-humour | 22 | 15 | 7 | 7 | 2 |
| voeux-drole-nouvelle-annee | 11 | 7 | 5 | 4 | 4 |
| comment-devenir-drole | 19 | 11 | 5 | 4 | 3 |
| jeu-de-mots-drole-techniques-creer | 8 | 5 | 3 | 2 | 2 |
| humour-quotidien-8-habitudes | 15 | 8 | 7 | 4 | 4 |
| comment-faire-rire-un-homme | 13 | 7 | 4 | 3 | 3 |
| comment-faire-rire-une-fille | 8 | 6 | 4 | 4 | 2 |
| **tous les articles (visites)** | 974 | 464 | 266 | 188 | 126 |

### Fenêtre B (07/12-17/12, 11 j)

| Article | pages vues | 25 | 50 | 75 | 100 |
|---|---|---|---|---|---|
| meilleures-blagues-droles-2026 | 164 | 70 | 27 | 11 | 5 |
| phrases-droles-conversations | 55 | 32 | 17 | 13 | 12 |
| citation-drole | 44 | 32 | 13 | 9 | 4 |
| exercices-developper-humour | 17 | 11 | 7 | 6 | 3 |
| repondre-moqueries-avec-humour | 33 | 20 | 13 | 10 | 9 |
| comment-avoir-de-la-repartie | 12 | 7 | 6 | 5 | 2 |
| autoderision-interactions | 11 | 2 | 2 | 1 | 0 |
| blagues-sur-l-ia-assistants-vocaux | 8 | 6 | 4 | 3 | 0 |
| se-presenter-avec-humour | 3 | 2 | 1 | 1 | 1 |
| voeux-drole-nouvelle-annee | 13 | 10 | 6 | 4 | 3 |
| comment-devenir-drole | 3 | 1 | 1 | 1 | 1 |
| jeu-de-mots-drole-techniques-creer | 11 | 9 | 6 | 5 | 4 |
| humour-quotidien-8-habitudes | 2 | 1 | 1 | 1 | 1 |
| comment-faire-rire-un-homme | 2 | 1 | 1 | 1 | 1 |
| comment-faire-rire-une-fille | 3 | 3 | 2 | 2 | 1 |
| **tous les articles (visites)** | 423 | 225 | 115 | 79 | 49 |

### Fenêtre C (20/11-17/12, 28 j)

| Article | pages vues | 25 | 50 | 75 | 100 |
|---|---|---|---|---|---|
| meilleures-blagues-droles-2026 | 471 | 200 | 69 | 34 | 16 |
| phrases-droles-conversations | 110 | 61 | 34 | 23 | 19 |
| citation-drole | 78 | 62 | 34 | 22 | 13 |
| exercices-developper-humour | 36 | 24 | 19 | 16 | 9 |
| repondre-moqueries-avec-humour | 52 | 32 | 22 | 16 | 14 |
| comment-avoir-de-la-repartie | 23 | 14 | 12 | 9 | 6 |
| autoderision-interactions | 25 | 12 | 12 | 11 | 6 |
| blagues-sur-l-ia-assistants-vocaux | 28 | 21 | 16 | 13 | 5 |
| se-presenter-avec-humour | 17 | 14 | 6 | 6 | 3 |
| voeux-drole-nouvelle-annee | 24 | 17 | 11 | 8 | 7 |
| comment-devenir-drole | 11 | 6 | 3 | 3 | 2 |
| jeu-de-mots-drole-techniques-creer | 15 | 11 | 8 | 7 | 6 |
| humour-quotidien-8-habitudes | 11 | 6 | 6 | 4 | 4 |
| comment-faire-rire-un-homme | 7 | 4 | 3 | 3 | 3 |
| comment-faire-rire-une-fille | 6 | 6 | 5 | 5 | 3 |
| **tous les articles (visites)** | 1021 | 525 | 279 | 195 | 124 |

## 4. Encarts (`blog-cta-vu`, `blog-cta-clic`) par position et bouton


### Fenêtre A (09/11-06/12, 28 j)

| Position | vus (tous articles) |
|---|---|
| milieu-1 | 310 |
| fin | 121 |

| Clics : article, position, bouton | n |
|---|---|
| meilleures-blagues-droles-2026, milieu-1, demo-fiche | 4 |
| exercices-developper-humour, milieu-1, demo-fiche | 4 |
| comment-avoir-de-la-repartie, milieu-1, demo-fiche | 3 |
| comment-devenir-drole, milieu-1, demo-fiche | 3 |
| phrases-droles-conversations, milieu-1, demo-fiche | 2 |
| message-anniversaire-drole-par-situation, milieu-1, demo-fiche | 1 |
| autoderision-interactions, milieu-1, demo-fiche | 1 |
| comment-faire-rire-un-homme, milieu-1, demo-fiche | 1 |
| je-suis-pas-drole-comment-changer, milieu-1, demo-fiche | 1 |
| se-presenter-avec-humour, milieu-1, demo-fiche | 1 |

| Article | vu milieu-1 | vu fin |
|---|---|---|
| meilleures-blagues-droles-2026 | 127 | 18 |
| phrases-droles-conversations | 46 | 12 |
| citation-drole | 21 | 12 |
| exercices-developper-humour | 21 | 12 |
| repondre-moqueries-avec-humour | 6 | 6 |
| comment-avoir-de-la-repartie | 8 | 4 |
| autoderision-interactions | 8 | 10 |
| blagues-sur-l-ia-assistants-vocaux | 4 | 6 |
| se-presenter-avec-humour | 9 | 2 |
| voeux-drole-nouvelle-annee | 2 | 2 |
| comment-devenir-drole | 11 | 4 |
| jeu-de-mots-drole-techniques-creer | 2 | 1 |

### Fenêtre B (07/12-17/12, 11 j)

| Position | vus (tous articles) |
|---|---|
| milieu-1 | 160 |
| fin | 42 |

| Clics : article, position, bouton | n |
|---|---|
| repondre-moqueries-avec-humour, milieu-1, demo-fiche | 4 |
| comment-avoir-de-la-repartie, milieu-1, demo-fiche | 2 |
| comment-faire-rire-un-homme, milieu-1, demo-fiche | 1 |
| autoderision-interactions, milieu-1, demo-fiche | 1 |
| faire-rire-un-enfant-repas-de-fete, milieu-1, demo-fiche | 1 |
| phrases-droles-conversations, milieu-1, demo-fiche | 1 |
| comment-improviser-des-blagues, milieu-1, demo-fiche | 1 |
| exercices-developper-humour, milieu-1, demo-fiche | 1 |

| Article | vu milieu-1 | vu fin |
|---|---|---|
| meilleures-blagues-droles-2026 | 34 | 4 |
| phrases-droles-conversations | 22 | 8 |
| citation-drole | 21 | 4 |
| exercices-developper-humour | 8 | 3 |
| repondre-moqueries-avec-humour | 19 | 7 |
| comment-avoir-de-la-repartie | 9 | 2 |
| autoderision-interactions | 2 | 0 |
| blagues-sur-l-ia-assistants-vocaux | 2 | 0 |
| se-presenter-avec-humour | 1 | 1 |
| voeux-drole-nouvelle-annee | 9 | 1 |
| comment-devenir-drole | 1 | 1 |
| jeu-de-mots-drole-techniques-creer | 8 | 4 |

### Fenêtre C (20/11-17/12, 28 j)

| Position | vus (tous articles) |
|---|---|
| milieu-1 | 298 |
| fin | 113 |

| Clics : article, position, bouton | n |
|---|---|
| repondre-moqueries-avec-humour, milieu-1, demo-fiche | 4 |
| comment-avoir-de-la-repartie, milieu-1, demo-fiche | 3 |
| autoderision-interactions, milieu-1, demo-fiche | 2 |
| phrases-droles-conversations, milieu-1, demo-fiche | 2 |
| exercices-developper-humour, milieu-1, demo-fiche | 2 |
| comment-faire-rire-un-homme, milieu-1, demo-fiche | 1 |
| faire-rire-un-enfant-repas-de-fete, milieu-1, demo-fiche | 1 |
| comment-improviser-des-blagues, milieu-1, demo-fiche | 1 |
| meilleures-blagues-droles-2026, milieu-1, demo-fiche | 1 |
| message-anniversaire-drole-par-situation, milieu-1, demo-fiche | 1 |
| comment-devenir-drole, milieu-1, demo-fiche | 1 |

| Article | vu milieu-1 | vu fin |
|---|---|---|
| meilleures-blagues-droles-2026 | 90 | 12 |
| phrases-droles-conversations | 40 | 12 |
| citation-drole | 34 | 12 |
| exercices-developper-humour | 16 | 10 |
| repondre-moqueries-avec-humour | 23 | 11 |
| comment-avoir-de-la-repartie | 12 | 5 |
| autoderision-interactions | 7 | 7 |
| blagues-sur-l-ia-assistants-vocaux | 6 | 6 |
| se-presenter-avec-humour | 6 | 3 |
| voeux-drole-nouvelle-annee | 11 | 3 |
| comment-devenir-drole | 5 | 2 |
| jeu-de-mots-drole-techniques-creer | 9 | 5 |

## 5. Lettre et tunnel abonnement (tout le site)

| Événement | A (09/11-06/12, 28 j) | B (07/12-17/12, 11 j) | C (20/11-17/12, 28 j) |
|---|---|---|---|
| lettre-vu | 214 | 170 | 357 |
| blog-lettre-vu | 164 | 157 | 321 |
| lettre-focus | 0 | 0 | 0 |
| lettre-envoi | 1 | 0 | 0 |
| blog-lettre-envoi | 0 | 0 | 0 |
| lettre-confirmee | 0 | 0 | 0 |
| lettre-echec | 1 | 0 | 0 |
| abonnement-vu | 19 | 11 | 26 |
| abonnement-clic | 5 | 2 | 5 |
| checkout-ouvert | 2 | 1 | 2 |
| abonnement-reussi | 1 | 1 | 2 |
| mur-vu | 159 | 36 | 137 |

**abonnement-vu par `src` (09/11-17/12)** : header 17, direct 7, accueil-premium 2, exercice-conseil 1, mur-vannes 1, parcours-apercu 1, a-propos 1

**checkout-ouvert par `src` (09/11-17/12)** : exercice-conseil 1, header 1, parcours-apercu 1

**abonnement-clic par `src` (09/11-17/12)** : abonnement 7

**lettre-envoi par `emplacement` (09/11-17/12)** : quiz 1

**lettre-confirmee par `emplacement` (09/11-17/12)** : 

**abonnement-reussi par `formule` (09/11-17/12)** : mensuel 2
