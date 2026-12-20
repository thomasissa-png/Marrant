# Parcours réel des visiteurs, 01/09 au 20/12/2026 (16 semaines)

Étude quantitative demandée par Thomas le 20/12 avant toute mise en œuvre du plan conversion (A à E, voir `docs/data/conversion-reference-2026-12-20.md`). Source : extraction Umami en lecture seule (tests internes et /admin exclus, hôte deviens-marrant.fr), relevé Stripe live du 20/12, repères de position des blocs en mobile 390 px (`docs/captures/parcours-visiteur-2026-12-20/reperes-390.json`, 1 écran = 844 px). Aucun e-mail, aucun identifiant dans ce fichier. Les `[HYPOTHÈSE]` sont des estimations de l'analyste, jamais des mesures. Petits volumes signalés par (n=...).

## 0. Lecture en 10 points

1. 3 950 visites, 3 574 visiteurs, 5 713 pages vues (1,45 page par visite). 85 % de visites à une page. Volume ×2,3 à ×2,9 entre S36-S37 (152-158 visites) et S49-S50 (355-461).
2. 6 paiements initiaux Stripe sur la période (0,15 % des visites), tous réels. 45 visites seulement (1,1 %) atteignent /abonnement. Parmi elles, 6 paient (13 %).
3. Ceux qui voient l'offre paient vite (2 à 16 min après la vue) : la thèse de Thomas tient. Le problème n'est pas la réflexion, c'est l'exposition : l'offre n'est montrée qu'à une infime minorité.
4. Les 6 checkouts viennent de : header 3, porte d'exercice-conseil 2, aperçu de parcours 1 (n=6). Aucun d'un encart d'article de blagues.
5. Profil A (chercheur de blague, articles de blagues) : 2 119 visites (54 %), 64 % mobile, 64 % Google. Atteint /abonnement dans environ 0,3 à 0,4 % des visites, 0 paiement attribué.
6. Profil B (apprentissage) : 408 visites (10 %), mais il clique la démo 7 fois plus (7,3 % contre 0,6 %), visite le carnet 6,6 % du temps, revient 3 fois plus. Le carnet renvoie 0 visite vers /abonnement (n=53).
7. Fiches vannes publiques : 1 visite humaine depuis Google en 16 semaines (voir §6).
8. Trafic douteux estimé à 20-35 % des visites (central 25 %, environ 1 000) : humains estimés environ 2 950 visites.
9. L'accueil (463 entrées) est surtout interne, robot ou direct sans interaction : environ 200 humains probables.
10. Les murs premium sont vus 428 fois et mènent à /abonnement 4 fois (0,9 %), le plus gros gisement de "intérêt prouvé non converti".

## 1. Trafic global (16 semaines)

| Axe | Valeurs |
|---|---|
| Appareil | mobile 2 250 (57 %), laptop 1 572 (40 %), tablette 64, desktop 63 |
| Pays | FR 2 413 (61 %), CN 308 (8 %), US 255 (6 %), CA 227 (6 %), BE 155 (4 %), CH 94, SG 91 |
| Source | Google 1 937 (49 %), direct 1 305 (33 %), Bing 347 (9 %), autres moteurs 297 (8 %), autres sites 38, réseaux 18, IA 8 |
| Navigateur | webviews 321 (8 %) : chromium-webview 205, ios-webview 116 |

Pages atteintes (visites, % des 3 950) : /vannes 125 (3,2 %), /vannes/theme/* 77 (1,9 %), /parcours/<p> 70 (1,8 %), /carnet 53 (1,3 %), /conseils 53, /abonnement 45 (1,1 %), /parcours 44, /vannes/<fiche> 38 (1,0 %), /register 21 (0,5 %), /login 16, /quiz-humour 10, /lettre 5. Sorties après 2 pages ou plus : meilleures-blagues 108, /vannes 44, thèmes 44, accueil 37, parcours/<p> 32, admin 29, phrases-droles 27.

Entonnoir paiement (16 semaines, événements) : `abonnement-vu` 60 (45 visites) > `abonnement-clic` 20 > `inscription-envoi` 11 > `inscription-reussie` 8 > `checkout-ouvert` 6 > `abonnement-reussi` 6 (concordant avec Stripe : 07/10 à 2,99 annulé le jour même, 24/10, 25/10, 01/11, 26/11, 13/12 à 1,99 ; 3 résiliés après le 1er mois sur les 5 à 1,99). Formule : mensuel 18 clics sur 20, annuel 2 (une session annuelle expirée le 14/11).

## 2. Trafic douteux : estimation et chiffres corrigés

Indices (aucun n'est une preuve seul) :
- CN 308 + SG 91 = 399 visites (10,1 %) sur un site francophone. Des vues de /abonnement depuis CN, KR, IN, MY (laptop, minuit heure FR) montrent des visites qui parcourent des URL sans source. Part non humaine ou hors cible estimée à 95 % : environ 380.
- US 255 : les crawlers non filtrés passent souvent par des IP américaines, mais des francophones expatriés existent. [HYPOTHÈSE] 70 % douteux : environ 180.
- CA 227 : lectorat québécois plausible (une session de paiement annuelle CA mobile le 14/11 est réelle). [HYPOTHÈSE] 25 % douteux : environ 55.
- Webviews 321 : ce sont des navigateurs intégrés (Instagram, Facebook), donc souvent humains arrivant sans referrer. [HYPOTHÈSE] 30 % douteux : environ 95.
- Fiches vannes : 44 entrées, 42 en direct, 11 % mobile, durée médiane de 47 min (2 812 s) : relecture interne ou onglet laissé ouvert. 42 à écarter.
- Accueil : 17 visites à 2 pages passent par /admin (13 puis 5 chemins `/ > /admin`), donc au moins 17 internes certains ; 78 % non-mobile, 5 % Google.
- Durées nulles : la durée médiane est l'écart entre premier et dernier événement. Elle vaut 0-1 s quand tous les événements partent au chargement (/parcours/<p>, /vannes, /conseils). Ce n'est donc pas un indice de robot en soi. Ne pas l'utiliser seule.
- Laptop 40 % : les profils Google (A, B) sont à 64-72 % mobile ; l'excédent laptop se concentre sur accueil (78 % non-mobile), /login (89 %), /blog (88 %), fiches (89 %), donc interne ou direct.

Chiffres corrigés [HYPOTHÈSE, chevauchements non dédoublonnés] :

| Scénario | Douteux | Humains estimés |
|---|---|---|
| Bas | 780 (20 %) | 3 170 |
| Central | 1 000 (25 %) | 2 950 |
| Haut | 1 400 (35 %) | 2 550 |

Recoupement par profil (§3) : A 1 850, B 370, accueil 200, vannes et vidéos 300, autres 350, soit environ 3 070. Les deux méthodes concordent à 4 %. Effet sur les taux : les taux "visite vers abonnement" sont sous-estimés d'environ 25 % si on les rapporte aux humains (1,1 % devient 1,5 %, 0,15 % de paiement devient 0,20 %). Pas de changement d'ordre de grandeur. Le paiement et la conversion de l'accueil sont les plus sensibles à la correction.

## 3. Profils d'entrée

Découpage des 3 950 visites par page d'entrée (top 30 = 3 606 visites ; queue de 344 non détaillée).

| Profil | Pages d'entrée | Visites | % | Mobile | Google | 2e page |
|---|---|---|---|---|---|---|
| A. Chercheur de blague | meilleures-blagues 1 572, phrases-droles 346, citation-drole 127, blagues-IA 31, voeux 23, halloween 20 | 2 119 | 54 % | 64 % | 64 % | 11 % |
| B. Apprentissage | exercices 133, moqueries 95, autodérision 45, repartie 38, se-présenter 26, faire rire un homme 25 et une fille 24, devenir-drole 22 | 408 | 10 % | 72 % | 62 % | 19 % |
| C. Accueil | / | 463 | 12 % | 22 % | 5 % | 25 % |
| D. Vannes, thèmes, vidéos, conseils | /vannes 105, vidéos fiche 98, fiche vanne 44, conseils fiche 41, thèmes 31, /videos 30, /conseils 26 | 375 | 9,5 % | 53 % | 46 % | environ 15 % |
| E. Revenants | tous les profils | 192 visiteurs (5,4 %) | | | | |
| Autres | /parcours 85, /blog 32, /login 28, /abonnement 26, techniques-pros 29, storytelling 19, jeu-de-mots 22, queue 344 | 585 | 15 % | n.d. | n.d. | n.d. |

Les moyennes mobile, Google et 2e page sont pondérées par les visites de chaque page (calcul de l'analyste). Techniques-pros (97 % mobile, 0 % Google) et storytelling (84 % mobile, 0 % Google) sont écartées de B : ce sont surtout des visites de retour (voir §7).

### 3.1 Profil A, chercheur de blague (2 119 visites)

- Lecture : 38 % des entrées (781 sur 2 045 pour les trois pages instrumentées) déclenchent au moins un palier de scroll, donc 62 % n'atteignent pas 25 % de la page (n'ont ni scrollé, ni dépassé le palier). Sur meilleures-blagues : 33 % (524 sur 1 572).
- Vue d'un bloc d'offre : démo-fiche vue par 24 % (482 sur 2 045), lettre vue par 13 % (267).
- Action : clic sur la démo 13 visites (0,6 % des entrées, 2,7 % de ceux qui l'ont vue). Envoi de la lettre : 3 (tous sur meilleures-blagues), 1 confirmation (n=3, 1). Clic de sortie vers thèmes, /vannes, blague-du-jour : 82 (4,0 %).
- Où ils vont (2e page, 11 % des visites) : même page (recharge ou ancre) 45 %, thèmes 21 %, /vannes 8 %, blague-du-jour 7 %.
- Atteint /carnet : 12 visites (0,6 %). /abonnement : environ 6 à 8 (0,3 à 0,4 %). /register : 3. Paiements attribués : 0 (n=6 paiements au total).
- Humains estimés : environ 1 850 (87 %). Les 64 % de Google confirment un profil majoritairement réel.

### 3.2 Profil B, apprentissage (408 visites, 10 %)

- Lecture : 50 % déclenchent un scroll (137 sur 273 pour exercices, moqueries, autodérision), contre 38 % pour A.
- Démo vue : 38 % (103 sur 273). Clic : 20 visites (7,3 % des entrées, 19 % de ceux qui l'ont vue). exercices-developper-humour : 13 clics pour 50 vues (26 %).
- Carnet : 27 visites sur 408 (6,6 %) ; exercices 13 sur 133 (9,8 %, exactement les 13 clics de la démo), moqueries 6 sur 95, repartie 4 sur 38, devenir-drole 4 sur 22. Le carnet représente 51 % de toutes les visites carnet.
- Retour : 10 à 11 % de revenants pour exercices et moqueries, contre 3 % pour meilleures-blagues (n=13 et 10).
- Après le carnet : 0 visite vers /abonnement (n=53 visites carnet, toutes entrées), retour à un article ou sortie.
- Humains estimés : environ 370 (90 %).
- Les blocs de ces pages : démo à 24 % (exercices, 2,8 écrans), lien /abonnement à 25 % et offre à 65 %, lettre à 76 %. Ils sont visibles plus tôt que sur meilleures-blagues, d'où le taux de vue de la démo de 38 % contre 20 %.

### 3.3 Profil C, accueil (463 visites, 12 %)

Voir §8, point 5.

### 3.4 Profil D, vannes, thèmes, vidéos, conseils (375 visites, 9,5 %)

- /vannes (105) : 62 % mobile, 54 % Google, `mur-vu` sur 57 visites (54 %). Le mur est à 56 % de la page (4,1 écrans) : si le 54 % est un déclenchement au chargement et non à la visibilité, le "vu" est surestimé [À VÉRIFIER].
- Vidéos fiche (98) : 66 % mobile, 69 % Google, 11 % 2e page, durée médiane 79 s, aucun bloc d'offre ni lettre mesuré (`mur-vu` 1). Visiteurs réels (Google) sans aucune exposition à l'offre.
- Conseils fiche (41) : 56 % Google, 15 % 2e page, `mur-vu` 1.
- Thèmes (31 entrées, 77 visites au total dont 44 venues de meilleures-blagues) : 3,2 écrans, aucun encart d'offre ni lettre, seul "Nos offres" en pied de page (80 %) et le lien d'en-tête. 35 % de 2e page à l'entrée, 44 sorties : les lecteurs de blagues arrivent dans les thèmes, lisent, partent sans rien voir.
- Fiches vannes : voir §6.

## 4. meilleures-blagues : profondeur de lecture contre position des blocs (mobile)

Page de 15 780 px, 18,7 écrans, 1 572 entrées (40 % des visites), 68 % mobile, 67 % Google, 89 % de visites à une page, durée médiane 45 s (visites avec événements).

| Bloc | Position | Écrans à descendre | Part des entrées qui y arrivent | Source |
|---|---|---|---|---|
| Premières blagues (soirée) | 8 % | 1,5 | non mesurable (avant le 1er palier) | repères |
| Lettre | 20 % | 3,7 | plancher 20 %, plafond environ 38 % ; compté 11,6 % (183) | démo vue 315, scroll 25 % 524 |
| Démo "situation offerte" | 32 % | 6,0 | 20 % (315 `blog-cta-vu`) | mesuré |
| Palier 50 % | 50 % | 9,4 | 10 à 15 % | [HYPOTHÈSE] dérivée |
| Offre Premium + lien abonnement | 80-81 % | 15 | environ 5 % | [HYPOTHÈSE] dérivée |
| Fin de page | 100 % | 18,7 | 2 à 5 % | [HYPOTHÈSE] dérivée |

Dérivation : 945 événements de scroll pour environ 575 visites avec scroll, soit 1,64 palier par visite contre 2,4 sur l'ensemble des articles. meilleures-blagues est donc nettement moins lue en profondeur que les autres articles.

Constats :
- Le premier palier mesuré est 25 % (4,7 écrans). Un lecteur qui lit les 3 premiers écrans puis part est invisible dans `blog-scroll`. Les 67 % "sans scroll" ne sont donc pas tous des rebonds.
- Anomalie : `lettre-vu` (183) est inférieur à `blog-cta-vu` (315) alors que la lettre est placée avant la démo. Le seuil de visibilité de la lettre est plus strict, ou le bloc compte moins. Ne pas lire 11,6 % comme la part qui a réellement vu la lettre [À VÉRIFIER par @fullstack].
- Taux d'action : démo cliquée 6 sur 315 vues (1,9 %) ; lettre envoyée 3 sur environ 207 vues (1,4 %), 1 confirmation ; `abonnement-vu` 6 visites (0,4 %).
- Les ancres du sommaire (48 visites, 3,1 %, 55 clics) sautent directement à 42 % (famille, 15 clics), 48 % (potes, 8), 23 % (bureau, 11), 8 % (soirée, 10) : les sauts vers 42-48 % passent devant la lettre et la démo sans les montrer.
- Sorties : 61 visites avec clic de sortie (3,9 %), 73 clics au total ; cibles /vannes 24, thèmes (soirées 17, famille 12, autodérision 11, boulot 5), blague-du-jour 15, repartie et devenir-drole 13 chacun. Par section : pépites 27, intro 22 (clic dès le haut de page).
- Le lecteur de blagues a trouvé sa blague dans les 3 premiers écrans, puis part ou saute vers un thème. L'offre, à 15 écrans, n'est vue que par environ 80 visites sur 1 572.

## 5. Les 5 moments où l'on perd le plus de monde "qui aurait pu voir l'intérêt"

| # | Moment | Perte chiffrée | Remarque |
|---|---|---|---|
| 1 | Lecteur de blagues qui part avant la zone lettre/démo (4 à 6 écrans) | A : environ 1 600 visites sur 2 119 ne voient pas la démo ; meilleures-blagues : environ 1 250 sur 1 572 | Une partie est incompressible (a trouvé sa blague). Volume le plus gros, intention la plus faible |
| 2 | Démo vue, pas cliquée | 482 vues (A) pour 13 clics ; B : 103 vues pour 20. Ensemble des articles : 1 111 `blog-cta-vu` pour 56 clics (5,0 %) | La démo est lue par 24 % de A mais n'est pas un levier pour A (2,7 %) ; elle l'est pour B (19 %) |
| 3 | Murs premium (vannes, conseils, vidéos, parcours) | 428 `mur-vu` pour 4 vues /abonnement avec `src` mur (0,9 %) ; 9 avec les portes d'exercice (2,1 %) | Intérêt le plus prouvé : la personne a tenté d'ouvrir du premium. Événements, pas visiteurs uniques |
| 4 | Offre absente du chemin de lecture, carnet sans sortie vers l'offre | 3 905 visites sur 3 950 n'arrivent jamais sur /abonnement ; carnet 53 visites pour 0 vers /abonnement ; thèmes 77 et vidéos fiche 98 sans encart | Le lien d'en-tête fait 25 des 60 vues /abonnement ; 20 sont "direct" (bots probables) |
| 5 | Passage /abonnement vers paiement | 45 visites, 21 passent par /register, 11 envois, 8 comptes, 6 paiements. 39 visites perdues ; hors cible retirées (environ 25 %) : 34 vers 6 (18 %) | Petit volume (n=45). Meilleur ratio du parcours : à ce stade la perception de valeur est faite |

Hors classement mais majeur : la rétention (3 résiliations sur 5 à 1,99 € après le 1er mois, cause inconnue).

Ce que montrent les 6 paiements (n=6, à lire en brut) : `src` du checkout = header 3, exercice-conseil 2, parcours-apercu 1. Taux vue vers checkout par `src` : exercice-conseil 2 sur 2, parcours-apercu 1 sur 1, header 3 sur 25. Les visiteurs arrivés après un contenu premium concret paient ; ceux qui cliquent le lien d'en-tête sans contexte paient 1 fois sur 8.

## 6. Fiches vannes publiques : réponse à la décision "fermer leur chute"

- Entrées sur une fiche vanne : 44 en 16 semaines. Sources : direct 42, autre site 1, Google 1. Mobile 11 % (environ 5). Durée médiane 47 min. 2e page : 3 visites (7 %).
- Visites humaines depuis Google : 1, soit 0,03 % des 3 950 visites et 0,05 % des 1 937 visites Google. Les 42 directes sont des relectures internes ou des outils.
- Toutes provenances : 38 visites atteignent une fiche (1,0 %) : meilleures-blagues 12, accueil 8, /vannes 6, autre fiche 2, phrases-droles 2. Les fiches les plus vues le sont 11, 9, 8, 6, 5 fois (59 vues pour le top 10).
- Conclusion : les fiches ne sont pas une porte d'entrée SEO (1 visite Google sur 16 semaines). Les fermer coûte environ 1 visite humaine Google par trimestre et touche au plus 38 visites internes au site, dont 12 venues des articles de blagues. Le risque trafic est quasi nul ; le gain dépend de ce qu'on ajoute (sur la fiche, "Écrire la mienne · 1,99 €/mois" est à 39 %, 1,3 écran). [HYPOTHÈSE] les fiches sont peut-être non indexées ou noindex : à confirmer côté SEO, l'absence de visites Google ne dit pas pourquoi.
- Les 53 clics de la démo-fiche des articles ouvrent une fiche intégrée à l'article (`blog-cta-clic.bouton = demo-fiche`), pas une page /vannes/<fiche> : c'est un autre objet.

## 7. Revenants : 192 visiteurs sur 3 574 (5,4 %)

- Visites de retour : 376 (3 950 moins 3 574), soit 1,96 retour par revenant et 9,5 % des visites.
- Première entrée des revenants : meilleures-blagues 44, phrases-droles 21, accueil 21, exercices 13, fiche vanne 11, moqueries 10, vidéo fiche 10, improviser 5, /vannes 4, parcours 4.
- Entrée des visites de retour (250 sur 376) : meilleures-blagues 54, phrases-droles 38, moqueries 34, techniques-pros 26, accueil 26, exercices 22, storytelling 15, machine-à-café 12, vidéo fiche 12, parcours 11.
- Taux de retour par entrée (revenants / entrées, n petit) : moqueries 11 % (10), exercices 10 % (13), vidéos 10 % (10), phrases 6 % (21), accueil 5 % (21), meilleures-blagues 3 % (44). Moqueries : 3,4 retours par revenant.
- Anomalie : techniques-pros (26 retours), storytelling (15), machine-à-café (12) reçoivent 53 retours (14 %) alors qu'elles n'apparaissent presque pas comme première entrée, avec 97 % mobile et 0 % Google. Probablement quelques appareils qui rouvrent la page (lien de lettre, relecture, outil) [HYPOTHÈSE].
- Part interne : fiche vanne 11 + accueil (admin) : environ 20 % des revenants (environ 40) sont internes ou techniques [HYPOTHÈSE]. Revenants externes environ 150.
- Limites : un visiteur Umami est une empreinte IP + navigateur, avec sel qui peut tourner au mois (selon version) : les retours après changement de réseau, d'appareil ou de mois sont invisibles ; 192 est un plancher [À VÉRIFIER]. Ce que font les revenants (carnet, abonnement, paiement) n'est pas extrait.
- Lecture : les gens qui reviennent reviennent sur des articles (blagues et répartie), pas sur le carnet ni sur l'offre. Le retour est un moment où l'intérêt est déjà acquis ; aucune donnée ne dit qu'on leur propose quelque chose de différent à la 2e visite.

## 8. Point 5, accueil : 463 entrées, 22 % mobile, 5 % Google

- Qui sont-ils : trafic direct (95 %), laptop (78 %). Mélange de fondateur et testeurs (au moins 17 visites passent par /admin, soit 4 %), de robots et d'une minorité d'humains qui connaissent la marque (lettre, réseaux, bouche à oreille). 25 % vont à une 2e page, durée médiane 55 s.
- Humains estimés : environ 200 (160 à 230) [HYPOTHÈSE]. Preuve d'interaction : `parcours-ouvert` 34 (7,3 %), `mur-vu` 47, `abonnement-vu` 15 (3,2 %), `abonnement-clic` 4, `inscription-reussie` 3, `connexion-reussie` 3, `abonnement-reussi` 2 (attribués à l'accueil, voir écart en §9).
- Meilleur taux de passage vers l'offre du site : 15 visites vers /abonnement sur 463 (3,2 %, environ 7 % des humains estimés) contre 0,4 % pour meilleures-blagues, 8 vers /register, 39 vers un parcours (8,4 %). Pour 12 % des visites, l'accueil fournit 33 % des visites /abonnement.
- Chemins : accueil vers parcours/<p> 26, accueil recharge 20, vers /vannes 18, vers /admin 17, vers /videos 5. Le pic de S50 (461 visites contre 355 en S49) n'est pas expliqué faute de coupe par pays [voir §9].
- Parcours ouverts depuis l'accueil : 61 des 110 `parcours-ouvert` ; depuis un article de blagues : 2. Étape 1 ouverte 107 fois, mur de validation vu 66 fois (62 %), quiz d'étape terminé 6 fois, retour "pas essayé" 6 sur 7.

## 9. Coupes manquantes à extraire

1. Pays × page d'entrée × appareil (surtout CN, US, SG, CA : sur quelles pages tombent-ils ?), et visites par semaine × pays (pic S50).
2. `blog-scroll` palier × slug × appareil, pour meilleures-blagues et phrases-droles (remplacer les dérivations marquées [HYPOTHÈSE] du §4).
3. `blog-cta-vu` position × slug (part qui voit l'offre "fin" sur meilleures-blagues) ; `lettre-vu` contre `blog-cta-vu` par appareil (anomalie 183 contre 315).
4. Revenants : pages clés atteintes (carnet, abonnement, register), événements, nombre de visiteurs distincts par page de retour (techniques-pros, storytelling, machine-à-café), sources, et version/rotation du sel Umami.
5. Entrée (première page, date) des 6 `abonnement-reussi` : l'extraction en attribue 2 à "/", la référence 6 semaines donne /blog (26/11) et /conseils (13/12). Écart à résoudre avant d'attribuer un paiement à un profil.
6. Direct (1 305 visites) par page d'entrée × appareil × pays, pour dédoubler les internes et robots.
7. `mur-vu` : visiteurs uniques et moment de déclenchement (chargement ou visibilité) ; part de ceux qui vont ensuite vers /abonnement dans la même visite.
8. Toutes vues de /vannes/<fiche> par referrer interne et nombre de visiteurs distincts ; confirmation de l'indexation des fiches (SEO).
9. Part de visites à 1 page sans aucun événement (durée 0), par source.
10. Pour /abonnement : visites par pays et par `src`, avec l'entrée de la visite, pour retirer précisément les hors cible.

Handoff : @orchestrator / session principale. Aucun commit, rien en ligne. Décisions : lecture avant/après sans A/B (volume), un changement par page ; ne pas attribuer de paiement à un profil avant résolution du point 5 ci-dessus.

## 10. Vérification de la session principale (20/12, après remise)

Trajets complets des 6 sessions `abonnement-reussi`, relus événement par événement (aucun identifiant reporté ici) :

| Date | Appareil | Entrée | Trajet avant /abonnement | Durée |
|---|---|---|---|---|
| 07/10 | laptop FR | accueil, direct | boucles /register, /login, /abonnement en 12 min (2,99 annulé le jour même) | probable test interne, à écarter |
| 24/10 | laptop FR | /videos | murs vidéos et conseils, article timing-humour, une fiche vidéo | 5 min |
| 25/10 | mobile US | article comment-devenir-drole (apprentissage) | clic démo, **/carnet**, /abonnement | 2 min |
| 01/11 | mobile FR | accueil, Google | parcours répartie (mur d'étape), conseil « l'ironie bienveillante » | 3 min |
| 26/11 | laptop FR | /abonnement, direct | aucune page avant ; 14 min sur /abonnement avant le clic | 16 min |
| 13/12 | laptop BE | accueil, Google | murs vidéos, /parcours (orientation), parcours répartie, conseil « l'ironie bienveillante » | 15 min |

Corrections du présent fichier :
- **§3.2 et §5 point 4** : le carnet a mené à /abonnement puis au paiement une fois (25/10, mobile US). « 0 sur 53 » est faux ; lire « 1 sur 53 ».
- **§9 point 5 (écart d'attribution)** : levé. Hors test, 5 paiements réels : 2 entrées accueil depuis Google, 1 article d'apprentissage, 1 /videos, 1 direct sur /abonnement. Aucun depuis un article de blagues.
- Constat commun aux 5 : chacun a vu du contenu premium concret (parcours, conseil, mur, carnet) avant de payer. Le parcours répartie et le conseil « l'ironie bienveillante » apparaissent chacun dans 2 trajets sur 5.

Search Console (01/09 au 18/12, propriété du domaine) : les fiches /vannes/<fiche> sont indexées (125 pages avec impressions, 1 571 impressions) mais n'ont reçu **0 clic**. Pour comparaison : fiches conseils 29 clics, thèmes 11, fiches vidéos 4. Fermer la chute des fiches vannes ne coûte aucun clic Google mesuré.
