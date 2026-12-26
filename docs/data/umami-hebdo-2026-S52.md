# Umami hebdo S52 (21/12 au 27/12/2026), relevé du samedi 26/12/2026

Source : API Umami Cloud, extraction brute du 26/12/2026 (contrôle site à 14:05 UTC), lecture seule. Durée égale = lundi 00h Paris + 135,2 h (valeur de l'extraction). Colonnes S48 à S51 relues le même jour (écarts avec les relevés précédents : S51 301 contre 297, S50 complète 458 contre 462, S49 complète 346 contre 351, cause non établie [À VÉRIFIER]). Brut dans le scratchpad (non versionné). Unité des sources et entrées : `y` Umami, hypothèse `y` = visiteurs.

## 1. Trafic à durée égale

| Mesure | S48 | S49 | S50 | S51 | S52 | S52 vs S51 |
|---|---|---|---|---|---|---|
| Visiteurs | 233 | 269 | 371 | 301 | 419 | +39 % |
| Visites | 241 | 279 | 384 | 319 | 434 | +36 % |
| Pages vues | 353 | 368 | 508 | 446 | 626 | +40 % |
| Rebonds (taux) | 116 (48 %) | 136 (49 %) | 228 (59 %) | 166 (52 %) | 198 (46 %) | -6 pts |
| Pages vues par visiteur | 1,52 | 1,37 | 1,37 | 1,48 | 1,49 | +0,01 |

Record à durée égale : 419 visiteurs, soit +13 % sur le pic de S50. Mais les pages par visiteur ne bougent pas (1,49 contre 1,48) : plus de monde, pas plus de lecture par personne.

## 2. Semaines complètes (7 jours)

| Mesure | S48 | S49 | S50 | S51 | S52 |
|---|---|---|---|---|---|
| Visiteurs | 301 | 346 | 458 | 381 | en cours |
| Visites | 312 | 359 | 477 | 406 | en cours |
| Pages vues | 448 | 471 | 631 | 561 | en cours |

S51 complète : 381 visiteurs (80 de plus que le relevé à durée égale, venus de la fin de semaine). S52 complète à relever à la revue de S01. Le record de S52 n'est donc pas encore comparable aux 458 de S50 complète.

## 3. Sources (durée égale, S52 contre S51)

| Source | S52 | S51 | Écart |
|---|---|---|---|
| Google | 275 | 131 | +144 |
| Bing | 16 | 20 | -4 |
| duckduckgo, ecosia, yahoo, qwant | 5, 3, 3, 1 | 6, 6, 6, 4 | -13 au total |
| facebook, instagram | 1, 1 | 0, 0 | +2 |
| Sans référent (calculé) | environ 111 (26 %) | environ 128 (43 %) | -17 |

Sur +118 visiteurs, Google en apporte +144 : toute la hausse vient de Google, le trafic sans référent recule. Les 275 Google sont à rapprocher de Search Console (`data-gsc2.txt`, non fourni ici : rapprochement à faire [À VÉRIFIER]). Bing (Webmaster Tools, 4 jours lundi à jeudi) : 14 clics sur 382 impressions en S52, contre 25 sur 546 en S51 (impressions -30 %). Visibilité IA : 0/10, 5e semaine, aucun référent IA. X : 0.

## 4. Pages d'entrée (durée égale)

| Page | S52 | S51 | Écart |
|---|---|---|---|
| /blog/meilleures-blagues-droles-2026 | 118 | 68 | +50 |
| / (accueil) | 62 | 56 | +6 |
| /blog/phrases-droles-conversations | 28 | 22 | +6 |
| /blog/citation-drole | 27 | 19 | +8 |
| /blog/voeux-drole-nouvelle-annee | 25 | 3 | +22 |
| /blog/repondre-moqueries-avec-humour | 16 | 14 | +2 |
| /vannes | 12 | 4 | +8 |

Deux pages font 72 des 115 visites en plus : « meilleures blagues » (27 % des visites) et « voeux nouvelle année » (saisonnier par son sujet). `/` + `/admin` : 65 entrées sur 434 visites (15 %, 19 % en S51), probablement en partie internes, non prouvé.

## 5. Tunnel abonnement (durée égale)

| Étape | S48 | S49 | S50 | S51 | S52 |
|---|---|---|---|---|---|
| `abonnement-vu` (événements) | 6 | 2 | 7 | 3 | 12 |
| `abonnement-clic` | 2 | 0 | 0 | 0 | 0 |
| `checkout-ouvert` | 1 | 0 | 0 | 0 | 0 |
| `abonnement-reussi` | 1 | 0 | 0 | 0 | 0 |

S52 : 12 événements, 11 sessions sur /abonnement (contre 2 visiteurs réels en S51), 0 clic. Src `header` 11, `direct` 1, aucun `mur-vannes`. Appareils surtout FR iOS ; plusieurs arrivent avec `returnTo` (/parcours, /blog/citation-drole, /videos, /conseils) : lecture prudente, ce sont probablement des personnes renvoyées vers l'abonnement depuis une page qu'elles lisaient, pas des intentions d'achat prouvées [HYPOTHÈSE]. 1 `connexion-reussie` le 23/12 (FR mobile) venue de /abonnement. Aucun checkout.

## 6. Lettre (durée égale)

| Événement | S48 | S49 | S50 | S51 | S52 |
|---|---|---|---|---|---|
| `lettre-vu` | 48 | 94 | 97 | 80 | 108 |
| `blog-lettre-vu` | 45 | 84 | 88 | 70 | 92 |
| `lettre-envoi` (bruts) | 0 | 0 | 1 | 0 | 2 |

S52 : `lettre-envoi` 2, `blog-lettre-envoi` 1, `lettre-confirmee` 1, `lettre-focus` 2, tous nos tests (23/12 08:59 UTC et 24/12 09:09 UTC, US, mobile Chrome, conteneur de session). Inscriptions réelles : 0, 6e semaine consécutive. Vues du bloc +31 % pour un trafic +39 % : visibilité inchangée.

## 7. Encarts du blog (durée égale)

| Événement | S48 | S49 | S50 | S51 | S52 |
|---|---|---|---|---|---|
| `blog-cta-vu` | 92 | 45 | 111 | 113 | 224 |
| `blog-cta-clic` | 4 | 1 | 6 | 5 | 11 |
| `blog-scroll` | 202 | 293 | 283 | 262 | 427 |
| `blog-sortie-clic` | 11 | 15 | 15 | 10 | 24 |

Vues S52 par position : `milieu-1` 106, `liste-soiree` 43, `fin` 38, `offre-tot` 37. Le doublement des vues vient surtout de positions nouvelles ou récentes (`liste-soiree` absente de S51, date de mise en ligne [À VÉRIFIER]). 11 clics, tous `milieu-1`, bouton `demo-fiche` (autoderision 3, meilleures-blagues 2, 6 autres articles 1) : 10 % de 106 vues. Offre tôt : 37 vues, 0 clic (en ligne le 19/12 14:08 UTC ; seuil 3 clics pour 60 vues, lecture prévue le 02/01) : ne pas conclure, le volume n'atteint pas les 60 vues. Sorties : section 15, related 5, cluster 2, sommaire 2.

## 8. Espace abonné et parcours (durée égale)

| Événement | S48 | S49 | S50 | S51 | S52 |
|---|---|---|---|---|---|
| `mur-vu` | 33 | 28 | 19 | 18 | 30 |
| `parcours-ouvert` | 8 | 6 | 19 | 9 | 13 |
| `etape-ouverte` | 9 | 6 | 19 | 11 | 16 |

`theme-fiche-clic` 8 (7 en S51, dont 6 probablement internes) : non qualifié. 0 `etape-retour`, 0 `quiz-etape-termine`.

## 9. Tendance 5 semaines (durée égale)

| | S48 | S49 | S50 | S51 | S52 |
|---|---|---|---|---|---|
| Visiteurs | 233 | 269 | 371 | 301 | 419 |
| Variation | n/c | +15 % | +38 % | -19 % | +39 % |
| Inscriptions lettre réelles | 0 | 0 | 0 | 0 | 0 |
| Abonnements | 1 (test ?) | 0 | 0 | 0 | 0 |

Saison ou progrès : la hausse est entièrement Google, en semaine de Noël, sans N-1 pour la comparer [HYPOTHÈSE saison, non prouvée]. Un progrès se lirait dans les pages par visiteur (1,49, plat) ou dans les clics du tunnel (0) : aucun des deux ne bouge.

## 10. Ruptures de série

- `blog-cta-vu` : positions `liste-soiree` et `offre-tot` nouvelles ; S52 non comparable aux semaines d'avant sans les isoler.
- `mur-vu` : compté à la visibilité réelle depuis le 07/12 ; référence ferme vers le 04/01.
- Relectures du 26/12 : S48 à S51 corrigées de 1 à 5 unités (voir en-tête).
- Tests du 23 et 24/12 : présents dans les bruts de la lettre, exclus de la lecture.

## 11. Suivi des chantiers du plan conversion

| # | Chantier | Mesure S52 | Seuil (4 semaines) | Lecture |
|---|---|---|---|---|
| 0 | Mesure | `mur-vu` 30 | événements justes | OK |
| 1 | Suite du thème | `blog-sortie-clic` zone section 15 | ≥ 28 clics | Non lisible : le bilan du 23/12 compte 1 clic `suite-theme` ; zone section et `suite-theme` à rapprocher [À VÉRIFIER] ; pages par visiteur 1,49, plat |
| 2 | Bloc lettre | 92 vues, 0 inscription réelle | ≥ 4 sur ~160 vues | Seuil à rebaser (bilan 23/12), lecture 09/01 |
| 3 | Mur /vannes | 0 passage `mur-vannes` | 5 passages | Rien à signaler, statut de mise en ligne [À VÉRIFIER] |
| 4 | Accueil, vanne du jour | entrées `/` 62 ; clic accueil non fourni | ~9 % à ~15 % | Non mesurable, statut [À VÉRIFIER] |
| hors plan | Offre tôt | 37 vues, 0 clic | 3 clics pour 60 vues | Lecture le 02/01 |

## 12. Limites

- Pas de filtre interne ou externe (`/`, `/admin`, `theme-fiche-clic`, `abonnement-vu`).
- Petits volumes (0 à 15 sur les clics) : aucun écart interprétable ; semaine de Noël, sans N-1.
- Unité `y` des référents non confirmée ; Search Console non fournie dans cet extrait.
- Stock de contenu : 5 jours planifiés d'avance (12 il y a une semaine), stock vannes 53 jours, conseils 33 : à surveiller, dernier article paru le 21/12.

## 13. Verdict

1. Record à durée égale : 419 visiteurs (+39 %), rebond 46 %, entièrement porté par Google (275 contre 131) et par deux pages (meilleures blagues, voeux).
2. Ce que la semaine record apporte ou non en conversion : rien en conversion. 0 inscription lettre réelle (les 2 envois sont nos tests), 0 abonnement, 0 clic abonnement sur 11 sessions, 0 clic offre tôt ; seuls les clics `demo-fiche` suivent le volume (11).
3. Saison plutôt que progrès : pages par visiteur plates, tunnel à 0, comparaison N-1 impossible ; S52 complète et le rapprochement Search Console diront si le niveau tient après les fêtes.
4. À suivre : offre tôt le 02/01 (ne pas conclure avant), lettre le 09/01, origine des 11 sessions `returnTo` sur /abonnement, calendrier préparé jusqu'au 31/12, puis tirage dans le stock (53 jours de vannes, 33 de conseils), donc sans risque.

Rapprochement Search Console (ajouté par la session) : 221 clics Google du 21 au 24/12, 269 avec le 25/12 provisoire, pour 275 visiteurs venus de Google dans Umami du 21 au 26/12 à 15h. Les deux sources concordent : la hausse est réelle.
