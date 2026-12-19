# Umami hebdo S51 (14/12 au 20/12/2026), relevé du samedi 19/12/2026

Source : API Umami Cloud, lecture seule, extraction brute du 19/12/2026 à 14:11 UTC (15:11 Paris). Périodes à durée égale = lundi 00h Paris + 135,2 h écoulées (soit lundi au samedi 15:11 Paris). Les 30 événements de test des 12 et 13/12 sont retirés. Brut conservé dans le scratchpad de session (non versionné). Unité des tableaux « sources » et « entrées » : valeurs Umami `y` (visiteurs ou visites selon la métrique, non précisé par l'API ; lecture en ordre de grandeur, hypothèse `y` = visiteurs pour les sources).

Rectification S50 : la colonne S50 de ce document est S50 relue le 19/12 (371 visiteurs, 384 visites, 508 pages vues, 228 rebonds), contre 368 / 381 / 505 / 226 dans le relevé du 12/12. Écart de 2 à 3 unités : arrivée tardive d'événements ou retrait des 30 événements de test, cause non établie [À VÉRIFIER]. Les comparaisons S51 vs S50 se font sur la colonne relue.

## 1. Trafic à durée égale (lundi 00h au samedi 15h Paris)

| Mesure | S46 | S47 | S48 | S49 | S50 | S51 | S51 vs S50 |
|---|---|---|---|---|---|---|---|
| Visiteurs | 194 | 198 | 233 | 269 | 371 | 297 | -20 % |
| Visites | 205 | 204 | 241 | 279 | 384 | 315 | -18 % |
| Pages vues | 310 | 301 | 353 | 368 | 508 | 442 | -13 % |
| Rebonds (taux sur visites) | 103 (50 %) | 108 (53 %) | 116 (48 %) | 136 (49 %) | 228 (59 %) | 163 (52 %) | -7 pts |
| Pages vues par visiteur | 1,60 | 1,52 | 1,52 | 1,37 | 1,37 | 1,49 | +0,12 |

Première baisse depuis S46. S51 reste au-dessus de S49 (+10 % de visiteurs) et de S48 (+27 %). Les pages vues reculent moins (-13 %) que les visiteurs (-20 %) : les visiteurs restants lisent un peu plus (1,49 page par visiteur contre 1,37 en S49 et S50).

## 2. Semaines complètes (7 jours)

| Mesure | S46 | S47 | S48 | S49 | S50 |
|---|---|---|---|---|---|
| Visiteurs | 241 | 251 | 302 | 351 | 462 |
| Pages vues | 382 | 395 | 449 | 476 | 635 |

S50 complète (relue le 19/12) : 462 visiteurs, 635 pages vues, soit +32 % et +33 % sur S49 complète. Visites S50 complète non extraites. S51 complète non disponible (semaine en cours), à relever à la revue de S52. S50 complète confirme que le pic était réel dans Umami, mais sa nature reste à expliquer (voir § 3).

## 3. Sources (durée égale)

| Source | S49 | S50 | S51 | S51 vs S50 |
|---|---|---|---|---|
| Google | 120 | 152 | 129 | -23 |
| Bing | 25 | 31 | 20 | -11 |
| IA | 1 (chatgpt) | 0 | 0 (duck.ai 1, hors décompte) | 0 |
| X | 2 | 4 | 4 | 0 |
| Facebook | 1 | 1 | 0 | -1 |
| Instagram | 1 | 0 | 0 | 0 |
| TikTok, LinkedIn | non lu | 0 | 0 | 0 |
| ecosia | 7 | 6 | 6 | 0 |
| duckduckgo | 5 | 6 | 6 | 0 |
| yahoo | 6 | non listé | 9 | n/c |

Part sans référent (visiteurs moins somme des référents listés, hypothèse `y` = visiteurs) : S51 environ 122 sur 297 (41 %), contre environ 171 sur 371 (46 %) en S50 et 96 sur 269 (36 %) en S49 (le calcul S50 ignore les petits référents du relevé du 12/12 : qwant 2, Teams 2, lilo 1, Quora 1, donc légèrement surestimé). Décomposition de la baisse de visiteurs S50 à S51 (-74) : sans référent environ -49, Google -23, Bing -11, yahoo +9 (non listé en S50), reste nul. La baisse vient donc surtout du trafic sans référent qui avait porté la hausse S50 (+68 sur +99 visiteurs), puis de Google et Bing.
Réseaux sociaux : X 4, tout le reste à 0. IA : 0 pour la 2e semaine consécutive.

Contexte SEO (relevé @seo) : Google 4 jours S51 = 94 clics contre 115 en S50 (-18 %), impressions de `meilleures-blagues-droles-2026` divisées par deux à position stable. Cohérent avec Umami (Google durée égale -15 %). Cause des impressions non établie [À VÉRIFIER].

## 4. Pages d'entrée (durée égale)

| Page | S50 | S51 | Écart |
|---|---|---|---|
| /blog/meilleures-blagues-droles-2026 | 81 | 65 | -16 (-20 %) |
| / (accueil) | 70 | 55 | -15 (-21 %) |
| /blog/phrases-droles-conversations | 24 | 22 | -2 |
| /blog/citation-drole | 26 | 19 | -7 (-27 %) |
| /blog/repondre-moqueries-avec-humour | 13 | 14 | +1 |
| /blog/mot-de-depart-collegue-drole | non lu | 10 | n/c |
| /blog/autoderision-interactions | non lu | 10 | n/c |
| /blog | non lu | 10 | n/c |
| /admin | non lu | 5 | n/c |
| /blog/blagues-sur-l-ia-assistants-vocaux | non lu | 5 | n/c |

Les 5 pages comparables perdent 39 entrées (214 à 175) sur les 69 visites perdues. Part `/` + `/admin` : 60 entrées sur 315 visites (19 %), identique à S50 (environ 19 %). `/admin` (5) est quasi certainement interne ; `/` probablement en partie interne, non prouvé (pas de filtre IP ou utilisateur dans Umami). `/login` et `/abonnement` ne figurent pas dans les 10 premières entrées de S51.

## 5. Tunnel abonnement (durée égale)

| Étape | S46 | S47 | S48 | S49 | S50 | S51 |
|---|---|---|---|---|---|---|
| `abonnement-vu` | 1 | 4 | 6 | 2 | 7 | 3 |
| `abonnement-clic` | 0 | 0 | 2 | 0 | 0 | 0 |
| `checkout-ouvert` | 0 | 0 | 1 | 0 | 0 | 0 |
| `abonnement-reussi` | 0 | 0 | 1 | 0 | 0 | 0 |

S51 : 3 événements `abonnement-vu`, tous src `header`, dont 2 du même visiteur le 15/12 à 16 s d'écart : 2 visiteurs réels, 0 clic. Aucun passage `mur-vannes` (chantier 3, seuil 5 passages en 4 semaines : 0 en S51 sur cette source). Aucun clic vers /abonnement depuis le blog. Les passages de S48 restent les seuls de la série (6 semaines, 0 abonnement réel prouvé).

## 6. Lettre (durée égale)

| Événement | S46 | S47 | S48 | S49 | S50 | S51 |
|---|---|---|---|---|---|---|
| `lettre-vu` | 11 | 12 | 48 | 94 | 96 | 80 |
| `blog-lettre-vu` | non applicable | non applicable | 45 | 84 | 87 | 70 |
| `lettre-envoi` réelle | 0 | 0 | 0 | 0 | 0 (test du 12/12 non compté) | 0 |

`lettre-vu` -17 % et `blog-lettre-vu` -20 %, soit le même ordre que le trafic (-20 %) : pas de signe de changement de visibilité du bloc. Inscriptions réelles : 0 en S51, soit la 5e semaine consécutive sans inscription réelle prouvée (80 blocs vus). Le bloc « un par article, vers 55 % » (chantier 2) est en ligne depuis le 12/12 13h32 UTC : environ 80 vues à ce jour [À VÉRIFIER : les vues des 12 et 13/12 ne sont pas isolées], 0 inscription, seuil du plan (≥ 4 sur ~160 vues) non atteint en volume, lecture à 4 semaines vers le 09/01/2027.

## 7. Encarts du blog (durée égale)

| Événement | S46 | S47 | S48 | S49 | S50 | S51 |
|---|---|---|---|---|---|---|
| `blog-cta-vu` | 115 | 107 | 92 | 45 | 111 | 113 (112 hors contrôle) |
| `blog-cta-clic` | 6 | 7 | 4 | 1 | 6 | 5 |
| `blog-scroll` | 243 | 219 | 202 | 293 | 282 | 262 |

S51 par position : `milieu-1` 76 vues, `fin` 36, `offre-tot` 1. Cette vue `offre-tot` (18/12 à 08:57 UTC sur repondre-moqueries) est un contrôle de la préversion, pas un lecteur : exclue, soit 112 vues réelles. Clics : 5, tous `milieu-1` (5 sur 76 = 6,6 %), tous bouton `demo-fiche` (fiche 2026-12-01) : repondre-moqueries 3 (15/12 FR mobile, 17/12 FR tablette, 18/12 ES mobile), comment-faire-rire-un-homme 1 (BE), autoderision-interactions 1 (FR). Position `fin` : 0 clic sur 36. Taux global 5 sur 112 (4,5 %) contre 6 sur 111 en S50 (5,4 %) : stable, petits volumes. Répartition par position S50 non extraite, pas de comparaison par position. Aucun clic vers /abonnement. `blog-sortie-clic` non fourni pour S51 : suivi du chantier 1 non mesurable ici (voir § 11).

## 8. Espace abonné et parcours (durée égale)

| Événement | S46 | S47 | S48 | S49 | S50 | S51 |
|---|---|---|---|---|---|---|
| `mur-vu` | 32 | 28 | 33 | 28 | 19 | 18 |
| `parcours-ouvert` | 3 | 12 | 8 | 6 | 19 | 9 |
| `etape-ouverte` | 6 | 14 | 9 | 6 | 19 | 11 |

`mur-vu` (18) se compare à S50 (19), même méthode de mesure : stable, rupture de série encore valable (voir § 10). `parcours-ouvert` et `etape-ouverte` retombent d'environ moitié, sous le pic de S50 qui était peut-être porté par du trafic interne ou sans référent [HYPOTHÈSE, non prouvée]. Autres : `theme-fiche-clic` 7, dont 6 en 43 s le 18/12 (08:29 à 08:30 UTC) sur /vannes/theme/autoderision, FR laptop, probablement interne, non prouvé : lecture prudente 1 clic probablement réel. `blog-vanne-partage` 1 (mot-de-depart-collegue-drole, partage natif).

## 9. Tendance 6 semaines (durée égale)

| | S46 | S47 | S48 | S49 | S50 | S51 |
|---|---|---|---|---|---|---|
| Visiteurs | 194 | 198 | 233 | 269 | 371 | 297 |
| Variation vs semaine précédente | n/c | +2 % | +18 % | +15 % | +38 % | -20 % |
| Inscriptions lettre réelles | 0 | 0 | 0 | 0 | 0 | 0 |
| Abonnements | 0 | 0 | 1 (à vérifier, test ?) | 0 | 0 | 0 |

Lecture : paliers de croissance S47 à S50 puis première baisse. S51 se situe sur la pente S46 à S49 prolongée (S49 + environ 10 %) : S50 ressemble à un pic, pas à un nouveau palier [HYPOTHÈSE, à confirmer par S52]. Moyenne S46 à S51 : environ 260 visiteurs, 0 conversion réelle.

## 10. Ruptures de série

- Offre placée tôt (`offre-tot`, src `blog-offre-tot-<slug>`) : mise en ligne le 19/12 après-midi sur repondre-moqueries-avec-humour, exercices-developper-humour et citation-drole. Avant : aucune donnée réelle (la seule vue du 18/12 est un contrôle de préversion). Les chiffres de S51 sont donc l'état de référence « sans offre tôt » ; première lecture à 14 jours (02/01/2027, revue S01 ou S02), indicateur : 3 clics pour 60 vues. Rien à mesurer avant.
- `mur-vu` : compté à la visibilité réelle depuis le chantier 0 ; S46 à S49 non comparables. Nouvelle référence : S50 (19), S51 (18) ; référence ferme 4 semaines après la mise en ligne.
- `lettre-focus` : nouvel événement depuis S50, pas d'historique ; `blog-lettre-vu` : un seul bloc par article depuis le 12/12 13h32 UTC.
- S50 relue : colonne S50 corrigée de 2 à 3 unités (voir en-tête). 30 événements de test des 12 et 13/12 retirés de toutes les colonnes concernées.
- Bouton `demo-fiche` (fiche 2026-12-01) : seul bouton à produire des clics `blog-cta-clic` dans le relevé S51 ; date de mise en ligne [À VÉRIFIER].

## 11. Suivi des chantiers du plan conversion

| # | Chantier | Statut connu | Mesure S51 | Seuil (4 semaines) | Lecture |
|---|---|---|---|---|---|
| 0 | Mesure `mur-vu`, `lettre-focus` | en ligne (S50) | `mur-vu` 18 | événements justes | OK, référence ferme à venir |
| 1 | Suite du thème (articles, pages thème) | en ligne le 12/12 13h32 UTC | `blog-sortie-clic` non fourni ; `theme-fiche-clic` 7 (dont 6 probablement internes) | ≥ 28 clics ; 2e page de ~11 % à ~16 % | Non mesurable avec les chiffres fournis [À VÉRIFIER dans l'extraction brute] ; pages vues par visiteur 1,49 contre 1,37 |
| 2 | Bloc lettre vers 55 % | en ligne le 12/12 13h32 UTC | 70 vues blog, 0 inscription réelle | ≥ 4 inscriptions sur ~160 vues | Trop tôt : moins de la moitié du volume, 0 inscription |
| 3 | Mur Premium /vannes | statut de mise en ligne [À VÉRIFIER] | 0 passage src `mur-vannes` | 5 passages | Rien à signaler |
| 4 | Accueil : vanne du jour | statut de mise en ligne [À VÉRIFIER] | entrées `/` 55 ; clic depuis l'accueil non fourni | ~9 % à ~15 % de visites avec clic | Non mesurable avec les chiffres fournis |
| hors plan | Offre placée tôt (3 articles) | en ligne le 19/12 | 0 vue réelle | 3 clics pour 60 vues à 14 jours | Départ de mesure le 19/12 |

Règle du plan : un seul changement par page et par fenêtre de 4 semaines. Les 3 articles de l'offre tôt (dont repondre-moqueries et citation-drole) portent déjà le bloc lettre du 12/12 : la fenêtre de 4 semaines du chantier 2 est donc recoupée sur ces pages, à ne pas oublier à la lecture [À VÉRIFIER avec @product-manager].

## 12. Limites

- Pas de filtre interne/externe : `/`, `/admin`, `theme-fiche-clic`, `abonnement-vu` mêlent Thomas, contrôles et lecteurs réels.
- Petits volumes (0 à 5 sur le tunnel et les clics) : aucun écart interprétable.
- Unité `y` des référents non confirmée ; référents S50 relus uniquement sur la liste fournie.
- Un seul relevé par semaine à durée égale : l'écart de 2 à 3 unités sur S50 relue montre une incertitude de ce niveau sur toutes les colonnes.

## 13. Verdict

1. Première baisse depuis S46 : 297 visiteurs (-20 %), mais au-dessus de S49 (+10 %) ; les pages par visiteur remontent (1,49) et le rebond retombe à 52 %.
2. Ce qui l'explique : la disparition d'environ 49 visiteurs sans référent (pic de S50 non expliqué qui retombe), puis Google -23 et Bing -11, avec les impressions de l'article « meilleures blagues » divisées par deux à position stable (relevé @seo).
3. Ce qui reste inexpliqué : la cause de la division des impressions Google, la nature du pic S50 (trafic sans référent, interne ou canal non tagué ?) et les 2 à 3 unités de décalage sur S50 relue [À VÉRIFIER].
4. Conversion : 0 inscription lettre réelle (5e semaine), 0 abonnement, 2 visiteurs réels sur /abonnement sans clic ; 5 clics blog, tous sur le bouton `demo-fiche` et aucun vers /abonnement.
5. À suivre : S52 pour confirmer s'il s'agit d'une retombée de pic ou d'une baisse SEO ; offre tôt lue à 14 jours (02/01/2027) ; ne pas conclure sur les chantiers 1 à 4 avant d'avoir `blog-sortie-clic` et le clic depuis l'accueil.

## 14. Points d'attention

1. Récupérer `blog-sortie-clic` et le clic accueil S51 pour renseigner les chantiers 1 et 4 (non fournis dans cette extraction).
2. Demander à @seo la cause probable de la baisse d'impressions de `meilleures-blagues-droles-2026` (saisonnalité, requêtes, SERP) avant toute action sur l'article.
3. Poser un marqueur interne (paramètre ou cookie d'exclusion) : 6 `theme-fiche-clic` en 43 s et les 5 `/admin` polluent encore les lectures.
4. Statuts de mise en ligne des chantiers 3 et 4, et date du bouton `demo-fiche`, à confirmer dans `REPLIT_ACTIONS.md` ou le plan conversion.
