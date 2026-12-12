# Umami hebdo S50 (07/12 au 13/12/2026), relevé du samedi 12/12/2026

Source : API Umami Cloud, extraction brute du 12/12/2026 à 14:09 UTC (15:09 Paris). Périodes à durée égale = lundi 00h Paris + 135,2 h écoulées (soit lundi au samedi 15:09 Paris). Brut conservé dans le scratchpad de session (non versionné). Unité des tableaux « sources » et « entrées » : valeurs Umami `y` (visiteurs ou visites selon la métrique, non précisé par l'API ; lecture en ordre de grandeur).

## 1. Trafic à durée égale (lundi 00h au samedi 15h Paris)

| Mesure | S46 | S47 | S48 | S49 | S50 | S50 vs S49 |
|---|---|---|---|---|---|---|
| Visiteurs | 194 | 198 | 233 | 269 | 368 | +37 % |
| Visites | 205 | 204 | 241 | 279 | 381 | +37 % |
| Pages vues | 310 | 301 | 353 | 368 | 505 | +37 % |
| Rebonds (taux) | 103 (50 %) | 108 (53 %) | 116 (48 %) | 136 (49 %) | 226 (59 %) | +10 pts |

## 2. Semaines complètes (7 jours)

| Mesure | S46 | S47 | S48 | S49 |
|---|---|---|---|---|
| Visiteurs | 241 | 251 | 302 | 351 |
| Visites | 256 | 260 | 313 | 364 |
| Pages vues | 382 | 395 | 449 | 476 |

Tendance : croissance continue depuis S46 (+46 % de visiteurs S46 à S49). S50 à durée égale (368) dépasse déjà le total de S46 et S47 complètes ; S49 complète = 351.

## 3. Sources (durée égale)

| Source | S46 | S47 | S48 | S49 | S50 |
|---|---|---|---|---|---|
| Google (google.com + google.fr + appli Android) | 125 | non extrait | non extrait | 120 | 151 |
| Bing | 28 | non extrait | non extrait | 25 | 31 |
| IA (chatgpt, perplexity, gemini) | 0 | non extrait | non extrait | 1 (chatgpt) | 0 |
| Réseaux | 2 | non extrait | non extrait | 2 | 3 |

Détail réseaux S50 : t.co (X) 2, m.facebook 1 ; Instagram, TikTok, LinkedIn : 0 (S49 : m.facebook 1, l.instagram 1). Note : S46 donne les périodes complètes (Google 124 + google.fr 1, Bing 28, t.co 1, facebook 1, linkedin 1), pas à durée égale ; colonne indicative. S47/S48 non reprises faute de lecture ligne à ligne.
Autres S50 : ecosia 6, duckduckgo 6, qwant 2, Teams 2, Yahoo 1, lilo 1, Quora 1.
Part sans référent : S50 environ 164 visiteurs sur 368 (45 %), contre 96 sur 269 en S49 (36 %), calcul visiteurs moins somme des référents (hypothèse : `y` = visiteurs). La hausse S50 vient pour les deux tiers environ (+68 sur +99) de ce trafic sans référent, pas de Google (+29) ni Bing (+6).

## 4. Pages d'entrée (S50 durée égale vs S49)

| Page | S49 | S50 |
|---|---|---|
| /blog/meilleures-blagues-droles-2026 | 82 | 81 |
| / (accueil) | 58 | 69 |
| /blog/citation-drole | 10 | 25 |
| /blog/phrases-droles-conversations | 16 | 24 |
| /blog/repondre-moqueries-avec-humour | 6 | 13 |
| /login | non lu | 8 |
| /abonnement | non lu | 6 |
| /admin | 5 | 4 |

Part `/` + `/admin` : 73 entrées sur 381 visites S50 (19 %), contre 63 sur 279 (23 %) en S49. Impossible de séparer le trafic réel des contrôles et de Thomas dans Umami (pas de filtre IP/utilisateur). `/admin` (4-5 par semaine, 7 en S48/S49 complètes) est de façon quasi certaine interne. `/` et `/login` (8, nouveau) sont probablement en partie internes : non prouvé.

## 5. Tunnel abonnement (durée égale)

| Étape | S46 | S47 | S48 | S49 | S50 |
|---|---|---|---|---|---|
| `abonnement-vu` | 1 | 4 | 6 | 2 | 7 |
| `abonnement-clic` | 0 | 0 | 2 | 0 | 0 |
| `checkout-ouvert` | 0 | 0 | 1 | 0 | 0 |
| `abonnement-reussi` | 0 | 0 | 1 | 0 | 0 |

S50 : 7 vues, 0 clic, 0 checkout, 0 abonnement. 6 entrées directes sur /abonnement (donc la majorité des vues commence là, pas par un CTA du blog) : à relier à Thomas ou aux contrôles, non prouvé. Les 2 `abonnement-clic`, 1 `checkout-ouvert` et 1 `abonnement-reussi` de S48 sont les seuls passages de la série : à vérifier s'il s'agissait de tests. Espace abonné : aucune page /profil ni espace dans les pages vues S50 (une seule /profil en S48) : pas de signal.

## 6. Lettre et autres événements (durée égale)

| Événement | S46 | S47 | S48 | S49 | S50 |
|---|---|---|---|---|---|
| `lettre-vu` | 11 | 12 | 48 | 94 | 97 |
| `blog-lettre-vu` | 0 | 0 | 45 | 84 | 88 |
| `lettre-focus` | 0 | 0 | 0 | 0 | 1 |
| `lettre-envoi` | 0 | 0 | 0 | 0 | 1 |
| `lettre-confirmee` | 0 | 0 | 0 | 0 | 1 |
| `blog-cta-vu` | 115 | 107 | 92 | 45 | 111 |
| `blog-cta-clic` | 6 | 7 | 4 | 1 | 6 |
| `blog-scroll` | 243 | 219 | 202 | 293 | 283 |
| `mur-vu` (rupture) | 32 | 28 | 33 | 28 | 19 |
| `parcours-ouvert` | 3 | 12 | 8 | 6 | 19 |
| `blog-sortie-clic` | non extrait | non extrait | non extrait | 15 | 15 |

Lettre : conversion vu vers inscription = 1 sur 97, mais cette inscription (`lettre-focus`, `blog-lettre-envoi`, `lettre-envoi`, `lettre-confirmee`, 1 de chaque, tous groupés dans la même heure du 12/12, avant la mise en ligne de 13h32 UTC) correspond très probablement à l'inscription de TEST faite en production par nos soins (suites du bilan J+14). Non comptée comme inscription réelle ; à vérifier (adresse dans la base lettre). Inscriptions réelles : 0, 4e semaine consécutive sans inscription réelle prouvée.
`blog-cta-vu` : le creux de S49 (45 contre 92 en S48) est résorbé en S50 (111), au niveau de S46-S47 ; `blog-scroll` reste stable (283). Le creux S49 ressemble donc à un décrochage de mesure ou de trafic ponctuel, pas à une tendance. Cause non établie.

## 7. Ruptures de série

- Chantiers 1 et 2 en ligne le 12/12 à 13h32 UTC (4c05ef7c) : `blog-lettre-vu` (un seul bloc par article), `lettre-envoi` (formule « ligne »), encart « suite du thème » (aucun événement de ce type visible dans la liste S50, nom non connu : non disponible). Avant 13h32 UTC : 367 visiteurs, 504 pages vues, 380 visites. Après : 1 visiteur, 1 visite, 1 page vue (/vannes via google.com ; 7 événements : `blog-scroll` 2, `blog-lettre-vu` 2, `lettre-vu` 2, `mur-vu` 1). La comparaison avant/après est donc sans valeur statistique ; la série S49 vs S50 est quasi entièrement « avant ».
- `mur-vu` : compté à la visibilité réelle depuis le chantier 0 ; 19 en S50 non comparable aux 28 précédents. Nouvelle référence dans 4 semaines.
- `lettre-focus` : nouveau, pas d'historique.

## 8. Exclusions et événements de test du 12/12

- Isolé : la fenêtre 13h25-14h30 UTC contient 1 visiteur, 1 page vue (/vannes), 7 événements ; elle est exclue en prenant la période « avant 13h32 UTC » comme base propre (chiffres S50 de ce document = période complète, écart avant/complète : 1 visiteur).
- Non isolable : les « 11 événements de test » ne se retrouvent pas tous dans cette fenêtre (7 trouvés). La série horaire du 12/12 mêle contrôles et visiteurs réels (ex. tranche 13h : `lettre-vu` 1, `blog-lettre-vu` 1, `blog-cta-vu` 2, `blog-scroll` 3), sans identifiant de session. Les 4 événements d'inscription test sont identifiés par leur nature (heure, enchaînement), pas par un filtre. Étiquettes horaires de la série ambiguës (un `mur-vu` figure à « 15:00Z » alors que l'extraction date de 14:09 UTC : probable décalage heure de Paris). Impact estimé : au plus une dizaine d'événements sur 500+ ; chiffres de visiteurs non corrigés.

## 9. Limites

- Pas de filtre interne/externe : `/`, `/admin`, `/login`, `/abonnement` mêlent Thomas, contrôles et réels.
- Petits volumes (0 à 7 sur le tunnel) : aucun écart tunnel interprétable.
- Sources S47, S48 non reprises ; unité `y` des référents non confirmée.
- Rebonds : taux S50 59 % à interpréter avec la hausse du trafic sans référent.

## 10. Verdict

Audience : en hausse nette (+37 % à durée égale, 4e semaine de croissance) mais portée surtout par du trafic sans référent, dont une part interne. Moteurs de recherche : Google +29, Bing +6, solides sans être l'explication principale. IA et réseaux : quasi nuls (0 IA, 3 réseaux). Conversion : toujours aucune inscription lettre réelle prouvée, aucun abonnement. Mesure : `blog-cta-vu` revenu à la normale.

## 11. Points d'attention

1. Vérifier l'inscription lettre du 12/12 (test) et la tenir hors des conversions ; la 1re inscription réelle reste à obtenir malgré 97 blocs vus.
2. Comprendre la hausse du trafic sans référent (+68 visiteurs) et du taux de rebond (59 %) : part interne ou nouveau canal non tagué ? Ajouter un marqueur interne (cookie ou paramètre d'exclusion) pour les prochaines revues.
3. Contrôler après 13h32 UTC que `blog-lettre-vu` compte bien un bloc par article (2 événements pour 1 page vue /vannes) et que l'événement « suite du thème » remonte (aucun relevé à ce jour).
