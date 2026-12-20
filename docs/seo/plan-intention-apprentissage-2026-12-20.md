# Plan SEO : intention d'apprentissage (recommandation D, adoptée le 20/12/2026)

Date : 20/12/2026. Lecture seule : aucun commit, rien en ligne, aucune modification du site. Sources : Search Console `sc-domain:deviens-marrant.fr` (API, `dataState all`, 21/09 au 18/12/2026, 90 jours), Bing Webmaster `GetQueryStats` (1 978 lignes), code `apps/web/src/lib/blog-articles.ts` (titres), `docs/seo/releve-hebdo-2026-S51.md`, `plan-pages-qui-vendent-s27.md`, `docs/marrant/bilan-j14-s27.md`, `REPLIT_ACTIONS.md`, `docs/founder-preferences.md` (ligne du 20/12). Un volume de recherche n'est pas disponible (Search Console donne des impressions) : les classements ci-dessous sont des ordres de grandeur d'impressions, pas des volumes. Les cibles sont des objectifs, pas des prévisions.

Principe d'achat adopté le 20/12 : l'abonnement (1,99 €/mois) ne demande pas de réflexion. Le SEO doit donc amener des gens qui veulent progresser et leur faire voir l'intérêt tout de suite, pas maximiser les visites.

## 0. Limite de la donnée à connaître avant de lire les chiffres

Sur 90 jours, les lignes requête+page ne totalisent que 23 714 impressions et 643 clics, alors que le total par page fait 59 704 impressions et 1 618 clics : environ 60 % des impressions sont des requêtes anonymisées par Google (longue traîne rare). Conséquences :
- Les listes de requêtes ci-dessous sous-estiment la demande réelle. Exemple : `repondre-moqueries-avec-humour` a 4 040 impressions, 51 clics, position 6,2 sur la page, mais seulement 72 impressions sur des requêtes visibles. La demande « répondre aux moqueries » est large et très diffuse, ce que les requêtes visibles ne montrent pas.
- L'ordre de priorité s'appuie donc sur le niveau page (fiable) et sur les requêtes visibles (indicatif).

## 1. Requêtes d'apprentissage : relevé 90 jours

Regroupements d'intention (impressions des requêtes visibles, clics, position moyenne pondérée) :

| Intention | Requêtes visibles | Impr. | Clics | Pos. | Page(s) qui se positionnent |
|---|---|---|---|---|---|
| Devenir / être drôle | 18 (« comment devenir drôle » 256, « etre drole » 98, « comment etre drole » 88, « devenir drole » 59) | 711 | 3 | 28,2 | `comment-devenir-drole` (329 impr. page, pos. 19,0, 1 clic) ; `/` ; `exercices-developper-humour` ; 9 pages se partagent la requête principale |
| Répartie | 58 (« phrase de répartie drôle » 67, « une répartie » 62, « avoir de la répartie » 47, « quelle repartie » 41, « répartie » 38) | 625 | 9 | 18,5 | `comment-avoir-de-la-repartie` (1 375 impr. page, 16 clics, pos. 11,0) ; `phrases-droles-conversations` |
| Moqueries, réagir | 18 (« comment réagir quand on se moque de moi » 43, « que répondre quand on se moque de ma taille » 6) | 83 | 1 | 14,5 | `repondre-moqueries-avec-humour` (4 040 impr. page, 51 clics, pos. 6,2) |
| Avoir / faire / développer son humour | 19 (« faire de l'humour » 87, « comment développer son humour » 36, « avoir de l humour » 34) | 245 | 3 | 45,7 | `exercices-developper-humour` (1 609 impr. page, 50 clics, pos. 16,1) |
| Conversation, se présenter, timidité | 11 | 90 | 1 | 27,7 | `se-presenter-avec-humour` (677 impr., 25 clics, pos. 5,4), `timidite-et-humour` (314, 4 clics, pos. 14,3) |
| Faire rire quelqu'un | 28 | 991 | 4 | 10,6 | `comment-faire-rire-un-homme` / `une-fille` (audience séduction, peu d'intention d'entraînement) |
| Autodérision (définition) | 51 | 3 736 | 5 | 10,5 | `autoderision-interactions` (6 314 impr. page, 27 clics, pos. 9,4) : intention de définition, achat faible |

Les 5 requêtes (ou groupes) les plus prometteuses, par valeur (impressions, intention d'achat, position) :

| # | Requête cible | Impr. 90 j | Pos. | Pourquoi |
|---|---|---|---|---|
| 1 | comment devenir drôle (+ être drôle, devenir drôle) | 256 (groupe 711) | 29,6 (page cible 19,0) | Intention la plus proche de l'offre ; dispersée sur 9 pages, la page cible est devant seulement sur une partie |
| 2 | avoir de la répartie (+ une répartie, quelle répartie, répartie) | 47 (groupe 625) | 24,7 ; 8 à 11 sur les variantes courtes | La page cible est à 11,0 sur le niveau page : le plus proche de la page 1 |
| 3 | comment réagir quand on se moque de moi (cluster moqueries) | 43 visibles, page à 4 040 | 12,2 (page 6,2) | Le seul article qui envoie déjà vers l'offre (3 des 5 clics de S51) ; demande diffuse |
| 4 | phrase de répartie drôle | 67, 6 clics | 6,9 | Déjà en page 1 avec 9 % de CTR : pont naturel vers la répartie et l'entraînement |
| 5 | comment développer son humour / faire de l'humour | 36 / 87 | 16,4 / 57,2 | Intention d'entraînement, mais « faire de l'humour » est à 57 : à ne pas viser tant que le pilier n'a pas bougé |

Requêtes entre 8 et 30 (gain rapide possible, au moins 15 impressions, apprentissage) :

| Requête | Impr. | Pos. | Page | Levier |
|---|---|---|---|---|
| comment faire rire quelqu'un | 273 | 15,5 | `comment-faire-rire-un-homme` | Audience, pas d'investissement |
| comment devenir drôle | 256 | 29,6 | `comment-devenir-drole` | Pilier, fenêtre ouverte le 09/01 |
| etre drole / comment etre drole | 98 / 88 | 26,7 / 24,4 | `comment-devenir-drole` | Idem, plus maillage entrant |
| une répartie / quelle repartie / ta repartie | 62 / 41 / 28 | 10,6 / 10,8 / 8,6 | `comment-avoir-de-la-repartie` | Intention de définition, réponse courte en tête déjà posée le 25/11 |
| avoir de la répartie | 47 | 24,7 | `comment-avoir-de-la-repartie` | Pilier, 09/01 |
| comment réagir quand on se moque de moi | 43 | 12,2 | `repondre-moqueries-avec-humour` | H2 + description, fenêtre 16/01 |
| comment développer son humour | 36 | 16,4 | `exercices-developper-humour` | 16/01 |
| se présenter avec humour exemple | 33 | 27,1 | `se-presenter-avec-humour` (pos. 5,0 sur la page) | Variante peu travaillée |
| ton humour | 25 | 8,2 | `exercices-developper-humour` | Aucune action |

Bing (clics et impressions faibles, 1 978 lignes) : « citation drole » 145, « comment etre drole » 24, « comment devenir drole » 19 impressions. Aucun signal d'apprentissage supplémentaire ; Bing n'oriente pas les priorités ici.

Référence SERP (WebSearch du 20/12, « que répondre quand on se moque de toi avec humour répartie ») : les premiers résultats sont des listes de répliques de médias de divertissement, un article de magazine belge sur la répartie, des guides PDF et une source en anglais. Aucun ne propose une méthode pas à pas avec exercice. Standard à dépasser : méthode + exemples classés par situation + exercice à faire seul. [HYPOTHÈSE : pas de relevé de la difficulté ni du volume, données indisponibles ; à confirmer avant d'engager N3.]

## 2. Constats qui orientent le plan

1. Le trafic à fort potentiel d'entraînement est petit en volume visible (quelques centaines d'impressions par groupe sur 90 jours) mais l'intention est la bonne. Le trafic « blagues » (`meilleures-blagues` 10 475 impr., 914 clics) reste l'audience.
2. La cannibalisation « devenir drôle » persiste (9 pages sur la requête principale). On la traite par maillage entrant exact vers le pilier, pas par une nouvelle page.
3. Désalignement d'intention : `jamais-quoi-repondre-techniques` a 949 impressions, position 6,3, 4 clics (CTR 0,4 %). Ses requêtes sont « quoi répondre », « je ne sais pas quoi répondre » (réponse à un message) alors que l'article parle de répartie à l'oral. Le titre n'annonce pas la bonne promesse : un gain de CTR est possible sans bouger la position, mais l'intention d'achat de ces visiteurs est plus faible (à vérifier au relevé).
4. `repartie-debutant-5-etapes` : 37 impressions, position 38,7. Angle « débutant » mal servi, page libre (aucun changement depuis le lot de novembre, à vérifier dans `REPLIT_ACTIONS.md`).
5. `se-presenter-avec-humour` (position 5,4, 25 clics, CTR 3,7 %) et `exercices-developper-humour` (CTR 3,1 %) sont les meilleures pages d'apprentissage en conversion de clic : candidates pour l'offre placée tôt après lecture de la mesure des 3 articles du 19/12.

## 3. Calendrier des fenêtres (un changement par page par 4 semaines)

| Page | Dernier changement | Libre à partir du | Remarque |
|---|---|---|---|
| `comment-devenir-drole`, `comment-avoir-de-la-repartie` | 12/12 (title/description, lot SEO 2) | 09/01/2027 | Pages lues au bilan J+28 du 23/12 : ne pas toucher avant |
| `autoderision-interactions` | 12/12 (ancre exacte) | 09/01 | Idem, définition : pas de priorité |
| `repondre-moqueries-avec-humour`, `exercices-developper-humour`, `citation-drole` | 19/12 (offre placée tôt) | 16/01/2027 | Mesure de l'offre en cours : ne rien ajouter qui la fausse |
| `meilleures-blagues-droles-2026`, `phrases-droles-conversations` | 12/12 (chantiers conversion 1 et 2, lu dans `REPLIT_ACTIONS.md`) puis chantier 1 prévu après le 23/12 | Le SEO n'y touche pas | Réserve : si le chantier 1 est posé après le 23/12 sur `meilleures-blagues`, la règle des 4 semaines (09/01) est à vérifier côté conversion |
| `jamais-quoi-repondre-techniques`, `repartie-debutant-5-etapes`, `timidite-et-humour`, `je-suis-pas-drole-comment-changer`, `rester-muet-en-groupe`, `repartie-soiree-anti-malaise`, `conversation-machine-a-cafe`, `se-presenter-avec-humour`, `confiance-humour-apres-rupture` | Aucun changement connu depuis le 25/11 | Libres maintenant | Hors suivi J+28 : on peut les toucher sans fausser le bilan. À contrôler dans `REPLIT_ACTIONS.md` avant chaque modification |
| Pages nouvelles | n/a | Création libre | Une URL neuve ne fausse aucune lecture, mais elle ne doit pas lier vers une page avant sa fenêtre si cela modifie son corps : le lien part de la nouvelle page vers la cible (lien entrant, la cible reste inchangée) |

Règle de non-contamination du bilan J+28 (23/12) : les données lues vont jusqu'au 21/12 environ. Toute action des 21 au 23/12 sur une page non suivie ou sur une URL neuve n'entre pas dans cette lecture. Aucune page suivie n'est modifiée avant le 23/12.

## 4. Pages existantes à renforcer (sans changer d'URL)

Ordre : valeur = impressions × intention d'achat × proximité de la page 1.

| # | Page (URL inchangée) | Requête cible | Angle | Maillage | Quand |
|---|---|---|---|---|---|
| R1 | `comment-devenir-drole` | comment devenir drôle, être drôle | Lever la cannibalisation : liens entrants à ancre exacte depuis les pages libres (R7), puis réponse courte plus nette en tête et un H2 sur « être drôle en conversation » si la requête visible l'impose (lecture du bilan J+28 d'abord). Ne pas toucher aux H2/FAQ existants sans diff mesuré (P0 s11) | Vers `/carnet` (un lien contextuel « s'entraîner chaque jour ») et offre via bloc existant | Liens entrants dès le 21/12 (pages libres) ; page elle-même à partir du 09/01 |
| R2 | `comment-avoir-de-la-repartie` | avoir de la répartie, une répartie, quelle répartie | Variantes de définition courtes au début (« la répartie, c'est... ») : déjà posées le 25/11, mesurer d'abord ; ajouter après le 09/01 un exemple de réplique et le lien vers N1 | Vers N1, `phrases-droles-conversations` (déjà), `/carnet` | 09/01 |
| R3 | `repartie-debutant-5-etapes` (position 38,7, libre) | s'entraîner à la répartie, exercice pour avoir de la répartie | Recentrer sur « s'entraîner 10 minutes par jour, seul » : 5 étapes = 5 exercices, un exemple de réplique par étape, un lien vers le carnet comme entraînement quotidien. Titre actuel « Répartie débutant : 5 étapes simples » à comparer avec la promesse | `/carnet`, `comment-avoir-de-la-repartie` | Brief dès le 21/12 ; en ligne après relecture à l'aveugle (P0 s18), au plus tôt le 24/12 |
| R4 | `jamais-quoi-repondre-techniques` (949 impr., pos. 6,3, CTR 0,4 %, libre) | quoi répondre, je ne sais pas quoi répondre | Faire coïncider title et description avec la promesse réelle (se retrouver sans réplique à l'oral). Si la page sert surtout des visiteurs « message », le gain de clics n'est pas un gain d'achat : mesurer la part qui va vers `/carnet` avant d'investir plus | `comment-avoir-de-la-repartie`, `/carnet` | À partir du 21/12, un seul changement (title + description) |
| R5 | `repondre-moqueries-avec-humour` | comment réagir quand on se moque de moi | H2 « Que faire sur le moment » (3 réflexes) et description avec « réagir », sans toucher au H1 ni aux techniques. Seule page qui envoie déjà vers l'offre : ne pas la diluer | N2, `/carnet` | 16/01 |
| R6 | `exercices-developper-humour` | comment développer son humour, exercices | Abandonner les requêtes « avoir de l'humour » (pos. 52 à 63) au profit du pilier ; garder l'angle « s'entraîner ». C'est l'action 4 du plan s27, laissée en attente jusqu'à J+28 | `comment-devenir-drole` (ancre « comment devenir drôle »), `/carnet` | 16/01 |
| R7 | Maillage entrant : un lien par article, ancre exacte, depuis `timidite-et-humour`, `je-suis-pas-drole-comment-changer`, `rester-muet-en-groupe`, `repartie-soiree-anti-malaise`, `conversation-machine-a-cafe`, `confiance-humour-apres-rupture` vers `comment-devenir-drole` (ancre « comment devenir drôle ») ou `comment-avoir-de-la-repartie` (ancre « avoir de la répartie ») selon le sujet | devenir drôle, avoir de la répartie | Un lien par page source, aucun nouveau texte ; vérifier d'abord au code les liens existants (le plan s27 §2 l'avait établi) | Pages sources libres | À partir du 21/12 |

Écarté volontairement : `/` (cannibalise « devenir drôle », mais c'est la page de conversion), `autoderision-interactions` (6 314 impressions, achat faible, J+28 en cours), les pages « faire rire un homme / une fille » (audience).

## 5. Pages ou articles nouveaux

Chaque article apporte un élément propre au site (garde-fou « scaled content abuse ») : un exemple de réplique issu du carnet ou des étalons validés, pas de remplissage. Pas de mot-clé de volume inventé : les évidences ci-dessous sont les requêtes visibles de la section 1.

| # | Titre proposé | Slug proposé | Requête cible | Évidence | Angle | Maillage | Cannibalisation |
|---|---|---|---|---|---|---|---|
| N1 | Exemples de répartie : que répondre à 20 phrases du quotidien | `/blog/exemples-de-repartie-que-repondre` | exemple de répartie, répondre avec humour à un compliment, phrase de répartie drôle | « phrase de répartie drôle » 67 impr., 6 clics, pos. 6,9 ; « répondre avec humour à un compliment » ; « comment répondre à comment vas-tu avec humour » | Question → réplique, classé par situation (taquinerie, compliment, critique, question piège), avec pour chacune le ressort utilisé (détourner un mot précis) puis un exercice | Vers `comment-avoir-de-la-repartie` (« avoir de la répartie »), `phrases-droles-conversations`, `/carnet` (lien contextuel « s'entraîner sur des situations réelles »), offre | `phrases-droles-conversations` donne des phrases à dire ; N1 donne des réponses à des phrases reçues. Vérifier la SERP avant d'écrire : si la même page ranke sur les deux, fusionner l'angle dans R2 au lieu de créer |
| N2 | Que répondre quand on se moque de ton physique : taille, poids, cheveux | `/blog/repondre-moquerie-physique` | que répondre quand on se moque de ma taille | « que répondre quand on se moque de ma taille » pos. 4,5 (6 impr. visibles) ; l'article parent a 4 040 impr. dont l'essentiel anonymisé | 8 à 10 répliques par type de moquerie, avec la règle « jamais sur les autres » (cohérent avec le ton du site) et un conseil de ce qu'on ne répond pas | Vers `repondre-moqueries-avec-humour` (lien en tête) et `autoderision-interactions` ; offre et `/carnet` | Sous-cas du pilier moqueries : le pilier lui renvoie un lien contextuel au 16/01 seulement |
| N3 (conditionnelle) | Répondre à une moquerie au travail ou en famille | à fixer | non établie [HYPOTHÈSE : aucune requête visible] | Aucune | Ne créer que si N2 dépasse le seuil à 4 semaines (§7) | idem | À valider par un relevé SERP |

Pipeline : brief @seo → @copywriter (étalons à valider avec Thomas avant brief, règle P0 s8 ; réutiliser les 5 étalons du 20/12 comme repère de ton pour les répliques, à confirmer) → relecture à l'aveugle (P0 s18) → @fullstack pour la mise en ligne et IndexNow + soumission Bing. Titres et H1 sans tiret cadratin.

## 6. Ordre d'exécution

| Date | Action | Pages |
|---|---|---|
| 21 au 23/12 | Briefs R3, R4, N1, N2 ; liens entrants R7 sur pages libres (code, un lien par page) | Rien sur les pages suivies |
| 23/12 | Bilan J+28 lu sans modification parallèle | |
| 24 au 31/12 | Mise en ligne de R3, R4, N1, N2 après relecture à l'aveugle ; IndexNow + Bing. Baisse saisonnière attendue du 24/12 au 01/01 : lire les semaines concernées avec prudence | Pages libres et neuves |
| 09/01 | Fenêtre R1, R2 | `comment-devenir-drole`, `comment-avoir-de-la-repartie` |
| 16/01 | Fenêtre R5, R6 (après lecture de l'offre placée tôt) | moqueries, exercices |
| 06/02 | Décision N3 et extension à `se-presenter-avec-humour` (offre placée tôt) | |

## 7. Seuils de lecture à 4 et 8 semaines

Mesure : même requête `searchAnalytics/query` (requête + page, fenêtre de 28 jours, propriété domaine) ; Umami `blog-cta-clic` et `blog-cta-vu` par page. Point de départ : tableau §1 (90 jours au 18/12). Attention : 60 % d'impressions anonymisées, donc lire les pages d'abord, les requêtes ensuite.

| Objet | Mise en ligne | À 4 semaines | À 8 semaines |
|---|---|---|---|
| N1, N2 (neufs) | 24 au 31/12 | Indexés (inspection d'URL) ; au moins 30 impressions cumulées ; position moyenne de la page ≤ 25 ; aucun recul des pages voisines (`phrases-droles`, `moqueries`) | Position ≤ 12 sur la requête cible ; ≥ 100 impressions sur 28 jours ; au moins 1 clic vers `/carnet` ou `/abonnement` par 30 entrées [HYPOTHÈSE de seuil, à recaler sur le taux mesuré de `moqueries` au 16/01] |
| R3 `repartie-debutant` | 24 au 31/12 | Position ≤ 30 (38,7 aujourd'hui) ; ≥ 60 impressions | Position ≤ 20 ; ≥ 150 impressions |
| R4 `jamais-quoi-repondre` | à partir du 21/12 | CTR > 1,0 % à position égale (0,4 % aujourd'hui, 949 impr. en 90 j) | CTR > 2 % ; part des entrées qui vont vers `/carnet` relevée dans Umami (aucun seuil sans mesure préalable) |
| R1 `comment-devenir-drole` | 09/01 | Position de la requête principale < 20 (29,6 aujourd'hui ; page 19,0) ; moins de 5 pages sur la requête | Position < 12 ; la page cible est la seule des pages du site dans les 20 premières sur « comment devenir drôle » |
| R2 `comment-avoir-de-la-repartie` | 09/01 | Position page < 10 (11,0) ; « avoir de la répartie » < 20 (24,7) | Page < 8 ; « avoir de la répartie » < 12 |
| R5 `moqueries` | 16/01 | « comment réagir quand on se moque de moi » < 10 (12,2) ; la position de la page reste ≤ 6,5 (6,2) | Idem et taux de clic vers l'offre au moins stable (3 sur 14 entrées en S51 : échantillon trop petit, relever le taux sur 28 jours au 16/01 avant de fixer le seuil) |
| R6 `exercices` | 16/01 | « comment développer son humour » < 12 (16,4) ; la page ne perd pas sa meilleure conversion d'encart | Position de la page ≤ 12 (16,1) |
| Ensemble apprentissage | | Impressions du groupe « devenir drôle + répartie » +30 % contre le 28 jours de référence | +60 % ; part des clics du site venant de ces groupes supérieure à celle d'aujourd'hui (environ 1 % : 3 + 9 clics visibles sur 643) |

Si un seuil à 4 semaines est manqué : ne pas empiler un second changement dans la même fenêtre ; relire à 8 semaines, puis décider (renforcer, fusionner, ou abandonner l'angle). Si le seuil à 8 semaines est manqué sur N1 ou N2 : pas de N3.

## 8. Handoff

**Handoff → @orchestrator**
- Fichier produit : `docs/seo/plan-intention-apprentissage-2026-12-20.md`. Aucun commit, aucun code, rien en ligne. Le compte de service reste hors du dépôt (`/tmp/claude-0/s/875787202043/scratchpad/seo/`).
- Décisions proposées : cible prioritaire « devenir drôle » et « avoir de la répartie » (piliers, fenêtre 09/01) ; 2 articles neufs (N1, N2) ; 2 pages libres à retoucher maintenant (R3, R4) ; maillage entrant R7 ; pas de nouvelle page « devenir drôle » (cannibalisation).
- Points d'attention : 60 % des impressions sont anonymes ; coordination @ux pour le placement du lien vers `/carnet` et de l'offre placée tôt (le 19/12 sur 3 articles, mesure en cours) ; coordination @geo (N1 et N2 en format question-réponse, citables) ; vérifier dans `REPLIT_ACTIONS.md` les dates de changement avant chaque modification ; les 2 articles des chantiers conversion du 12/12 ne sont pas nommés avec certitude dans les documents lus.
