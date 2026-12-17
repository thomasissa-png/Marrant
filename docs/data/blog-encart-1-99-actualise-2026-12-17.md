# Blog : encart à 1,99 €, chiffres Umami actualisés au 17/12/2026

Source unique : `docs/data/umami-blog-releve-2026-12-17.md` (09/11 au 17/12 19:38 Paris, 30 événements de test du 12/12 et 13/12 exclus). Lecture seule, aucun autre fichier touché. Fenêtres : A = 09/11-06/12 (28 j), B = 07/12-17/12 (11 j, dernier jour incomplet), C = 20/11-17/12 (28 j). Comparaison au jour : B est la fenêtre la plus récente, mais courte, donc plus bruitée.

## 1. Trafic ramené au jour

| Mesure par jour | A | B | C |
|---|---|---|---|
| Pages vues site | 60,5 | 83,9 | 72,0 |
| Visites site | 42,3 | 63,0 | 52,4 |
| Pages vues /blog/* | 34,8 | 38,5 | 36,5 |
| Visites avec au moins un article | 30,1 | 34,5 | 32,1 |

Lecture : le site monte (+39 % de pages vues par jour entre A et B), mais le blog est stable (+11 %). Le blog pèse 58 % des pages vues en A, 46 % en B. Le trafic blog reste faible (environ 36 pages vues par jour, environ 900 visites avec article sur 28 jours).

## 2. Articles clés (fenêtre C, 28 j ; paliers en % des pages vues)

Les paliers `blog-scroll` comptent des visites distinctes, rapportées ici aux pages vues du même article (approximation : une visite qui recharge la page compte plusieurs vues, le taux réel est donc légèrement sous-estimé). Les encarts sont rapportés aussi aux pages vues.

| Article | Vues | Entrées | 25 % | 50 % | 75 % | 100 % | Encart milieu vu | Encart fin vu |
|---|---|---|---|---|---|---|---|---|
| repondre-moqueries-avec-humour | 52 | 41 | 32 (62 %) | 22 (42 %) | 16 (31 %) | 14 (27 %) | 23 (44 %) | 11 (21 %) |
| exercices-developper-humour | 36 | 29 | 24 (67 %) | 19 (53 %) | 16 (44 %) | 9 (25 %) | 16 (44 %) | 10 (28 %) |
| citation-drole | 78 | 72 | 62 (79 %) | 34 (44 %) | 22 (28 %) | 13 (17 %) | 34 (44 %) | 12 (15 %) |
| **3 articles du test** | **166** | **142** | **118 (71 %)** | **75 (45 %)** | **54 (33 %)** | **36 (22 %)** | **73 (44 %)** | **33 (20 %)** |
| meilleures-blagues-droles-2026 | 471 | 425 | 200 (42 %) | 69 (15 %) | 34 (7 %) | 16 (3 %) | 90 (19 %) | 12 (3 %) |
| phrases-droles-conversations | 110 | 99 | 61 (55 %) | 34 (31 %) | 23 (21 %) | 19 (17 %) | 40 (36 %) | 12 (11 %) |
| Tous les articles | 1021 | 898 visites | 525 (51 %) | 279 (27 %) | 195 (19 %) | 124 (12 %) | 298 (29 %) | 113 (11 %) |

Tendance en B (11 j), vues par jour : repondre-moqueries 3,0 (contre 1,9 en C), citation-drole 4,0 (2,8), exercices 1,5 (1,3). Les 3 articles font 8,5 vues par jour en B contre 5,9 en C. meilleures-blagues-droles-2026 pèse 46 % des pages vues du blog mais seulement 3 % de ses lecteurs vont au bout : c'est l'article qui rapporte le moins pour une offre de fin.

## 3. Réponse à Thomas : qui voit le bouton à 1,99 € ?

- **Encart de fin (offre 1,99 €)** : 121 vues en A, 42 en B, 113 en C, soit 11 % des pages vues du blog en C (3 articles du test : 20 %). **Clics sur l'offre de fin : 0 dans les trois fenêtres** (les seuls clics `blog-cta-clic` sont `demo-fiche` en `milieu-1` : 21 en A, 12 en B, 19 en C). Aucun `abonnement-vu` n'a pour source un article du blog (sources : header 17, direct 7, accueil-premium 2, exercice-conseil, mur-vannes, parcours-apercu, a-propos 1 chacune).
- **Le constat DM2 tient** : 121 vues, 0 clic en A est confirmé, et B ajoute 42 vues, 0 clic (163 vues cumulées, 0 clic). Note : DM2 citait 534 passages à 25 % et 147 à 100 % ; le relevé donne 464 et 126 en A, je ne retrouve pas leur fenêtre. Vues de fin sur passages à 25 % en A : 121 sur 464 = 26 % (DM2 : 23 %), conclusion identique.
- **Offre placée tôt [ESTIMATION]**, sur les 3 articles du test en 28 j, d'après les paliers (118 à 25 %, 75 à 50 %) et le repère que l'encart du milieu (vu 73 fois) correspond en pratique au palier 50 % (75) :
  - vers 25 % du texte : environ 118 lecteurs, soit 3,6 fois l'encart de fin (33) ;
  - vers 35-40 % : environ 85 à 100 lecteurs (interpolation entre 118 et 75), soit 2,6 à 3 fois ;
  - sur meilleures-blagues, un bouton à 25 % toucherait 200 lecteurs contre 12, mais c'est le public le moins engagé (3 % vont au bout).
- Repère de comparaison : l'encart du milieu (demo-fiche) convertit 6 clics sur 73 vues (8 %) sur les 3 articles en C, dont 4 sur repondre-moqueries (17 % de 23 vues), 2 sur exercices, 0 sur citation-drole. Le taux de clic d'une offre payante à 1,99 € n'est pas mesuré, il sera inférieur à celui d'une démo gratuite.

## 4. Lettre et tunnel abonnement (tout le site, tests exclus)

| Événement | A (28 j) | B (11 j) | C (28 j) |
|---|---|---|---|
| lettre-vu | 214 | 170 | 357 |
| blog-lettre-vu | 164 | 157 | 321 |
| lettre-envoi / blog-lettre-envoi | 1 / 0 | 0 / 0 | 0 / 0 |
| lettre-confirmee | 0 | 0 | 0 |
| lettre-echec | 1 | 0 | 0 |
| abonnement-vu | 19 | 11 | 26 |
| abonnement-clic | 5 | 2 | 5 |
| checkout-ouvert | 2 | 1 | 2 |
| abonnement-reussi | 1 | 1 | 2 |

- Depuis le 07/12 : lettre-vu passe de 7,6 à 15,5 par jour (les encarts lettre sont plus vus), mais **0 inscription réelle** (1 `lettre-envoi` au total depuis le 09/11, emplacement quiz, en A) et **0 confirmation**. 0 sur 157 `blog-lettre-vu` en B. Le découpage fin du 12/12 13:32 UTC (mise en ligne des chantiers 1 et 2) à aujourd'hui n'est pas dans le relevé : non mesuré, extraction par jour nécessaire.
- Tunnel B : 11 `abonnement-vu`, 2 `abonnement-clic`, 1 `checkout-ouvert`, 1 `abonnement-reussi`. Sur 28 j : 26 vus, 5 clics (19 %), 2 checkouts (8 %), 2 réussis (formule mensuelle). Aucune de ces entrées ne vient du blog, sauf à ce que `direct` (7) en cache.
- Les 30 événements de test du 12/12 et 13/12 sont exclus de tous les chiffres ci-dessus.

## 5. Conclusion pour le test « offre précoce sur 3 articles après le J+28 »

1. Les chiffres confirment Thomas : l'offre de fin n'est vue que par 20 % des lecteurs des 3 articles (33 en 28 j) et n'a produit aucun clic en 163 vues cumulées.
2. Une offre vers 25-40 % serait vue par 85 à 118 lecteurs en 28 j [ESTIMATION], soit 3 fois plus.
3. Volume en 2 à 3 semaines : environ 45 à 60 vues (2 sem) et 65 à 90 vues (3 sem) au rythme C, jusqu'à 1,4 fois plus au rythme B. Trop peu pour un A/B classique (le site fait moins de 1000 visites blog par mois) : test avant/après sur les mêmes articles, lecture qualitative.
4. Indicateur de succès à retenir : taux de clic de l'offre précoce sur ses vues (`blog-cta-clic` avec une position dédiée, ex. `offre-tot`), comparé au 0 sur 33 de l'encart de fin ; seuil [HYPOTHÈSE] : au moins 3 clics sur 60 vues (5 %). `abonnement-reussi` (2 en 28 j sur tout le site) ne sera pas exploitable seul ; ajouter un `src` blog distinct sur `abonnement-vu`.
5. À mesurer avant : le taux de clic payant n'existe pas encore, et il faudra une visibilité de l'encart (vu à l'écran) pour que 25 % ne compte pas des lecteurs qui n'ont pas encore vu le bloc.

## Handoff
- Destinataire : @ux pour la conception de l'emplacement (25 % vs 35-40 %, 3 articles, bouton à 1,99 €).
- Fichier : `docs/data/blog-encart-1-99-actualise-2026-12-17.md`.
- Points d'attention : position `offre-tot` et `src` blog à instrumenter, tests exclus, rien en ligne sans le go de Thomas.
