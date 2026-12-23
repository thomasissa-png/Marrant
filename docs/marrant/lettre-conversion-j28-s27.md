# Lettre et conversion, point J+28 (s27, 23/12/2026)

Sources : `docs/marrant/releves-j28-s27.md` (seule source de chiffres : Umami, Resend, Stripe, Base), `docs/marrant/plan-conversion-2026-12.md`, `docs/qa/lettre-test-production-2026-12-12.md`, `docs/marrant/bilan-j14-s27.md` §3. Fenêtres : « depuis 26/11 » (25/11 23:00 UTC → 23/12 08:17 UTC), « depuis 12/12 » (13:32 UTC, chantiers 1 et 2), « depuis 19/12 » (14:08 UTC, offre placée tôt). Volumes faibles partout : chaque chiffre est un indice, pas une preuve. Règle des trois : 0 événement sur n observations donne une borne haute à 95 % d'environ 3/n ; une « vue » n'est pas un visiteur unique et les visites internes ne sont pas isolées [HYPOTHÈSE : pas de correction].

## 1. Verdicts en bref

| Question | Verdict |
|---|---|
| Lettre | 0 focus, 0 envoi, 0 confirmation réels depuis le 26/11, sur 415 vues (370 dans les articles). Recoupé par Resend : 0 e-mail « Une dernière étape… » hors tests |
| Seuil chantier 2 (≥ 4 inscriptions sur ~160 vues) | Non atteint (0). Illisible pour le bloc du chantier 2 lui-même : 16 vues seulement (variante `extrait-v2`) |
| Panne | Exclue pour le bloc du milieu de `meilleures-blagues` et pour toute la chaîne serveur. Non exclue pour le bloc `extrait-v2` (jamais testé en production) |
| Conversion | Encart payant : 20 clics sur 451 vues (4,4 %), tous en position milieu. Sorties d'article : aucune hausse visible. 2 abonnements, origine non établie. 0 résiliation |
| Décisions | Section 7 : ne pas toucher la lettre avant le 09/01, chantier 1 sur `meilleures-blagues` après le 20/01, 4 vérifications techniques, 2 actions de Thomas |

## 2. Lettre : chiffres après retrait des événements de test

Tests retirés (`lettre-test-production`) : 12/12 09:31-09:37 UTC (1 vue, 1 focus, 1 envoi, 1 confirmation) et 13/12 09:40-09:52 UTC (2 vues, 2 focus, 2 envois). Dans la fenêtre « depuis 12/12 », les 2 envois et 2 focus du relevé sont ceux du test du 13/12 (la colonne « test » du relevé affiche 0 à tort) ; les 2 vues du 13/12 sont aussi à retirer.

| Mesure | Brut depuis 26/11 | Réel | Brut depuis 12/12 | Réel | Depuis 19/12 |
|---|---|---|---|---|---|
| `lettre-vu` (tout le site) | 418 | **415** | 155 | **153** | 48 |
| `blog-lettre-vu` (articles) | 373 | **370** | 135 | **133** | 38 |
| `lettre-focus` | 3 | **0** | 2 | **0** | 0 |
| `lettre-envoi` / `blog-lettre-envoi` | 3 / 3 | **0 / 0** | 2 / 2 | **0 / 0** | 0 |
| `lettre-confirmee` | 1 | **0** | 0 | **0** | 0 |
| `lettre-echec` | 0 | 0 | 0 | 0 | 0 |

- Recoupement Resend : 49 e-mails depuis le 26/11 hors 2 adresses de test, dont **aucun** « Une dernière étape pour recevoir la lettre » (envoyé à chaque inscription nouvelle). Le numéro de décembre est parti à 19 destinataires (03/12). Aucune inscription nouvelle, par aucun formulaire.
- Bornes hautes (règle des trois) : 0,8 % sur 370 vues d'articles ; 0,7 % sur 415 vues ; 1,2 % de focus sur ~244 vues depuis la mise en ligne de `lettre-focus` (07/12, date du bilan J+14 ; hebdo 116 + 95 + 33 après retrait des 3 tests).
- Comparaison au J+14 (192 vues articles, 0 envoi) : +178 vues d'articles, toujours 0 envoi. Rien n'a bougé.
- Le focus (clic dans le champ) précède l'envoi : 0 focus réel dit que personne n'engage le champ, avant même toute question de serveur.

## 3. Test d'inscription en production : panne exclue ou non

**Parcours OK de bout en bout** (QA du 12/12 et du 13/12) : inscription depuis le bloc du milieu de `meilleures-blagues` (POST 200 en 729 ms), e-mail de confirmation remis (`delivered`), clic « Confirmer mon adresse » (303 vers `statut=confirmee`), `lettre-confirmee` enregistré ; le 13/12, e-mail « Tu reçois déjà la lettre » remis, désinscription (303). 0 erreur JS, 8 événements Umami attendus tous reçus. Adresse de test officielle Resend, aucune personne réelle.

- **Panne exclue** : API `/api/newsletter`, envoi Resend, page de confirmation, mesures `lettre-vu`, `lettre-focus`, `lettre-envoi`, `lettre-confirmee`, pour le bloc du milieu de `meilleures-blagues`. Cohérent avec `lettre-echec` = 0 et avec un focus (clic dans le champ) qui n'attend pas le serveur.
- **Panne non exclue** : le bloc `extrait-v2` du chantier 2 (voeux, mot de départ, blagues IA : 7 + 7 + 2 = 16 vues). Le test du 12/12 (09:31) précède la mise en ligne du chantier 2 (13:32 UTC) ; celui du 13/12 s'est fait sur `meilleures-blagues`, exclue du chantier 2. Jamais testé non plus : bloc « fin », formulaire de `/lettre` (7 pages vues), mobile (test fait à 1280 px seulement ; part mobile du trafic non relevée). Hypothèse de travail : même composant et même point d'entrée, donc même résultat [HYPOTHÈSE : à confirmer par lecture du code, voir §7].
- Avant le 12/12 : aucune preuve rétroactive, aucun incident connu. Statut de l'adresse de test (UNSUBSCRIBED) déduit, non lu en base.
- Conclusion : le silence n'est pas expliqué par une panne du parcours principal. Sur 415 vues, le plus probable est un désintérêt de cette audience pour cette offre (voir §5), sans pouvoir le prouver.

## 4. Seuil du chantier 2 (≥ 4 inscriptions sur ~160 vues)

- Inscriptions réelles : **0** (envoi, focus, confirmation, Resend concordent). Seuil non atteint.
- Vues réelles du bloc du chantier 2 (`extrait-v2`) : **16** en 10,8 jours (≈ 1,5 par jour), soit 10 % des ~160 attendues. Les 117 autres vues de la fenêtre (65 sur `meilleures-blagues`, 52 sur `phrases-droles`) viennent de blocs hors chantier 2.
- Lisibilité : 4 inscriptions sur 16 vues exigeraient 25 % ; un taux réel de 2,5 % (le seuil) donne 0 sur 16 dans environ 2 cas sur 3 (0,975^16 ≈ 0,67). Borne haute 3/16 ≈ **19 %** : **trop tôt, illisible**. Au rythme actuel, ~41 vues à 4 semaines (09/01) [extrapolation] : ~160 vues demanderaient plus de trois mois. Le seuil, tel qu'écrit, ne peut pas être lu à la date prévue.
- Lecture globale tous blocs d'articles depuis 12/12 : 0 sur 133 vues, borne haute 2,3 %, déjà sous le seuil de 2,5 % : lisible comme « rien ne se passe », mais ce n'est pas le test du chantier 2.
- Série : `lettre-focus` n'a pas d'historique avant le 07/12 ; le chantier 2 change aussi le périmètre des blocs (rupture de série à rappeler dans la revue du 09/01).

## 5. Où sont les vues de la lettre

| Page | Vues (réelles, depuis 26/11) | Part |
|---|---|---|
| `meilleures-blagues-droles-2026` | 211 | 57 % |
| `phrases-droles-conversations` | 104 | 28 % |
| Autres (voeux 25, blagues IA 17, mot de départ 8, refus d'invitation 3, couple 1, gamer 1) | 55 | 15 % |

Depuis 12/12 : 117 sur 133 (88 %) sur ces deux pages. Position : milieu 328 sur 373 bruts, fin 45 (le bloc de fin est peu atteint).

Lecture : la lettre est vue surtout par des visiteurs arrivés pour des blagues (requêtes Search Console de `meilleures-blagues` : « blague humour noir 2026 », « blague à mourir de rire », « blague 2026 »), pas pour s'entraîner à la répartie [HYPOTHÈSE : intention de lecture rapide, déjà posée au J+14]. Le même schéma se voit sur l'encart payant (§6) : les pages « s'entraîner » réagissent, les pages « blagues » non. Implication pour le visiteur : lui proposer une lettre n'est pas la suite naturelle de sa visite ; la suite de blagues l'est. Les pages où l'intention colle avec la lettre (répondre aux moqueries, répartie, devenir drôle) n'ont aucune vue de bloc lettre depuis le 12/12 alors que l'encart payant y est vu (voir §7, vérification 1).

## 6. Conversion

**Encart payant** (`blog-cta`, 451 vues réelles, 1 test retiré, position du test inconnue) :

| Position | Vues | Clics | Taux |
|---|---|---|---|
| `milieu-1` | 286 | 20 | 7,0 % |
| `fin` | 138 | 0 | 0 % (borne haute 2,2 %) |
| `offre-tot` (depuis 19/12) | 28 | 0 | trop tôt (à 7 %, ~2 clics attendus ; 0 arrive 1 fois sur 8) |

- Total 20 / 451 = 4,4 % (J+14 : 5 / 149 = 3,4 %). Avant le 12/12 : 7 / 208 ; depuis : 13 / 244 (5,3 %) : écart dans le bruit.
- La position `fin` n'a rien donné sur 138 vues : l'écart avec `milieu-1` est net. Lecture de `offre-tot` prévue le **02/01** (~14 jours, ~96 vues si le rythme de 7 par jour se tient) et le **16/01** (4 semaines).
- Par page (clics / vues de l'encart) : `repondre-moqueries` 6 / 60, `repartie` 2 / 15, `autoderision` 3 / 8, `exercices` 1 / 24, `meilleures-blagues` 1 / 80, `phrases-droles` 1 / 59, `citation-drole` 0 / 68. Même clivage que §5. Petits nombres.
- Écart à comprendre : 20 clics d'encart, mais `abonnement-vu` (21) n'a aucune source blog (header 14, direct 3, accueil-premium 2, mur-conseils 1, exercice-conseil 1). Soit l'encart ne mène pas à `/abonnement`, soit la source n'est pas transmise : ne pas lire ces clics comme intention d'achat avant vérification.

**Sorties d'article** (`blog-sortie-clic`) : 71 depuis 26/11 (section 55, related 8, sommaire 7, `suite-theme` 1) ; 25 depuis 12/12 (2,3 par jour, contre ~2,8 avant) : aucune hausse. `meilleures-blagues` : 26 clics pour 410 pages vues (6,3 %), 37 % de toutes les sorties. Chantier 1 : **1 clic** `suite-theme` + 0 `theme-suite-clic` pour un seuil de ≥ 28 clics : non atteint, et inatteignable à ce rythme (~3 projetés à 4 semaines). Ce seuil de 28 sur une page qui reçoit ~100 pages vues par mois serait 28 % : à re-préciser (périmètre cumulé des deux articles et des pages thème ?). `theme-fiche-clic` : 7, non interprété.

**Abonnements** : 2 nouveaux (26/11 et 13/12 13:04 UTC, 1,99 €/mois, actifs ; 9 connus : 4 actifs, 4 résiliés, 1 expiré). Entonnoir Umami : `abonnement-vu` 21, clic 4, checkout 2, réussi 2. Origine non établie. Détail à surveiller : les 2 ont eu un premier paiement refusé puis réussi en 2 minutes (3 échecs pour celui du 13/12) ; 2 cas, cause non établie [HYPOTHÈSE : authentification bancaire normale, ou friction].

**Résiliations** : 0 nouvelle demande ; 2 fins d'abonnement (25/11, 01/12) demandées avant le 25/11. `CancellationFeedback` : **non lu**, base inaccessible (`NEON_DATABASE_URL` pointe sur `ep-calm-recipe…`, la production est `ep-icy-moon…`). Sans demande de résiliation, l'écran de motif n'a pas pu servir.

**Contexte** (Umami, période précédente de même durée [HYPOTHÈSE]) : 1 497 visiteurs (954), 2 144 pages vues (1 561), 1,35 page par visite (1,55), rebond 52,5 % (48,2 %). Le trafic gagné est plus grand et moins engagé. Search Console : 704 clics sur 26 jours contre 457 avant.

## 7. Décisions proposées à Thomas (lot suivant)

Cadre : un seul changement par page et par fenêtre de 4 semaines ; rien sur le prix, pas de compte gratuit, pas de pop-up. Verdicts sur la valeur pour le visiteur.

1. **Ne rien changer aux blocs lettre avant la lecture du 09/01** (fin de la fenêtre du chantier 2). Seule exception à faire : ajouter l'**extrait du numéro 3 avant l'envoi du 07/01** (prochain envoi : premier jeudi de janvier, 8 h Paris). Texte seul, à consigner comme rupture de série dans la revue du 09/01.
2. **Chantier 1 sur `meilleures-blagues`** : à préparer, mise en ligne pas avant le 20/01/2027 (correction de la session : choix de Thomas du 20/12, l'offre recadrée passe avant le chantier 1 sur cette page ; le lien d'entraînement y est mis en ligne le 23/12 et occupe la fenêtre de 4 semaines jusqu'à sa lecture du 20/01). Proposition d'origine : GO (bilan J+14 : ajout sous la ligne de flottaison, sans toucher title, H1, H2, FAQ ni les 2 liens de l'action 1). Valeur visiteur : celui qui vient pour des blagues veut la suite de blagues. La page n'a rien reçu depuis le 25/11 (fenêtre close). Base de comparaison : 26 clics de sortie sur 410 pages vues (6,3 %). Seuil à fixer avec Thomas avant la mise en ligne ; à ce volume, lecture = indice. Garde les 7 contrôles du plan (captures, @design et @ux à l'aveugle, étalons @copywriter, @reviewer, @qa, go de Thomas). Contrôle SEO à poser : clics 280 contre 251 avant, position 5,0 contre 4,8 ; sur les 9 derniers jours, 86 clics contre 98 et impressions 1 190 contre 1 944, cause non établie.
3. **Quatre vérifications sans changement visible** (@fullstack ou @qa) : (a) quels articles portent réellement le bloc `extrait-v2` (0 vue depuis le 12/12 sur `repondre-moqueries`, `citation-drole`, `exercices`, `repartie` où l'encart est vu 43, 38, 7 et 8 fois) ; (b) destination et source de l'encart payant (20 clics, 0 source blog dans `abonnement-vu`) ; (c) un second test d'inscription en production sur le bloc `extrait-v2` (adresse `resend.dev`, **go de Thomas requis** : le go précédent couvrait une seule inscription) ; (d) lecture Stripe en lecture seule des codes de refus des premiers paiements.
4. **Seuil du chantier 2 à rebaser** : lire au 09/01 en deux niveaux (bloc `extrait-v2` : indice qualitatif ; tous blocs d'articles : borne haute). Règle proposée [HYPOTHÈSE : à valider] : si le 09/01 montre toujours 0 focus réel sur ~250 vues d'articles (borne haute ~1,2 %), conclure que la lettre intégrée aux articles de blagues ne convertit pas cette audience, et la proposer plutôt sur les pages d'entraînement (sans pop-up), au lot suivant. Pas d'A/B (volume).
5. **Encart payant : ne rien toucher** sur `repondre-moqueries`, `exercices-developper-humour`, `citation-drole` jusqu'au 16/01 (lectures 02/01 et 16/01). La position `fin` (0 sur 138) est à réexaminer ensuite, pas avant.
6. **Pour Thomas, hors code** : corriger l'URL Neon de la session (`NEON_DATABASE_URL` vers l'hôte `ep-icy-moon…`, comparer à l'Hyperdrive). Elle débloque `CancellationFeedback` et surtout l'origine (formulaire, page) des 19 inscrits : savoir d'où ils viennent dit où placer la lettre. Elle permet aussi de confirmer le statut de l'adresse de test.

## 8. Limites et données manquantes

- Vues et événements ne sont pas des visiteurs uniques ; visites internes non isolées ; part mobile non relevée.
- Origine des 2 abonnements, source des 19 inscrits, `CancellationFeedback` : non lus (accès base).
- Le relevé affiche une colonne « test » à 0 pour la fenêtre « depuis 12/12 » : corrigée ici d'après la note du relevé et le fichier QA.
- Statut de la mise en ligne des chantiers 0, 3 et 4 non vérifié ici (hors périmètre) ; `lettre-focus` supposé en ligne depuis le 07/12 (bilan J+14).

**Handoff → @orchestrator (session principale)**
- Fichier produit : `/home/user/Marrant/docs/marrant/lettre-conversion-j28-s27.md`
- Décisions proposées : lettre figée jusqu'au 09/01 (sauf extrait du n°3 avant le 07/01), chantier 1 sur `meilleures-blagues` après le 20/01, rebasage du seuil chantier 2, lectures de `offre-tot` les 02/01 et 16/01, correction de l'URL Neon par Thomas
- Points d'attention : 16 vues seulement pour `extrait-v2` ; bloc non testé en production (go de Thomas pour un second test) ; écart encart payant / sources `abonnement-vu` ; 0 vue du bloc lettre sur les articles d'entraînement

## Complément du 23/12 (session) : second test en production

Test du bloc unique `extrait-v2` en production le 23/12 (mobile 390 px, `/blog/voeux-drole-nouvelle-annee`, adresse de test Resend) : **PASS de l'inscription à la confirmation** (`docs/qa/lettre-test-production-2026-12-23.md`). La panne est donc exclue aussi pour le bloc du chantier 2 : le 0 inscription réelle vient de l'intérêt, pas d'un défaut. 12 événements Umami de test à retirer (23/12 08:59:51 à 09:00:40 UTC, 10 sessions) ; désinscription de l'adresse de test le 24/12 à partir de 09:01 UTC. Anomalie : `lettre-confirmee` ne porte pas `variante` (taux de confirmation par bloc non lisible).
