# Référence de conversion avant changements A à E, 20/12/2026

Sources : relevé Stripe live en lecture seule du 20/12 et relevé Umami du 09/11 au 20/12 12h UTC (fenêtres de test des 12/12 et 13/12 et contrôle offre-tot du 18/12 exclus), faits par la session principale. Période : 6 semaines, 2 107 visites dont 2 010 avec page vue (86,1 % de visites à une seule page). Aucune adresse e-mail, aucun nom, aucun identifiant client ni de session Stripe dans ce fichier. La semaine 14 au 20/12 n'est pas isolée dans le relevé fourni [À EXTRAIRE si besoin]. Comparaison hebdo S46 à S51 : `docs/data/umami-hebdo-2026-S51.md`.

## 1. Stripe : les 2 « abonnement-reussi » sont réels

Oui. Les 2 événements Umami (26/11 France, 13/12 Belgique) correspondent à 2 abonnements payés, externes, actifs à 1,99 euro par mois. Ce ne sont pas des tests (hors fenêtres de test).

| Date (UTC) | Pays | Formule | Parcours Umami | Délai |
|---|---|---|---|---|
| 26/11 | France, externe | 1,99 /mois | /abonnement?src=header (depuis /blog) 07:10, clic 07:24, /register (création de compte), Checkout, succès 07:26 | 16 min après la vue, 2 min après le clic |
| 13/12 | Belgique, externe | 1,99 /mois | /conseils/lironie-bienveillante, /abonnement 13:00, clic, /register, Checkout, succès 13:06 | 6 min après la vue |

Les deux sont passés par une création de compte (`/register`) avant Checkout, sans rebond : la création de compte n'a pas bloqué ces deux acheteurs.

Bilan des 9 abonnements Stripe (tous) :

| Statut | Nombre | Détail |
|---|---|---|
| Actifs externes | 3 | 2 à 1,99 (26/11, 13/12), 1 à 0,99 (ancien prix, depuis le 14/08) |
| Actif fondateur | 1 | 0,99, depuis le 18/03 (interne) |
| Résiliés après le 1er mois | 3 | 1,99, créés les 24/10, 25/10 et 01/11, externes, fin de période en novembre et décembre |
| Annulé le jour même | 1 | 2,99, 07/10 |
| Jamais abouti | 1 | 0,99, `incomplete_expired`, 26/09 |

Checkout sessions depuis le 20/10 : 5 payées, 1 expirée (14/11, formule annuelle 16,99, Canada mobile, après création de compte).

Point d'attention rétention : sur les 5 abonnés à 1,99 depuis le 24/10, 3 ont résilié après le premier mois (60 %). Acquisition et rétention sont deux leviers distincts : à trois abonnés payants externes sur la période, la rétention pèse autant que la conversion. Cause des résiliations inconnue [À VÉRIFIER : enquête de sortie ou e-mail de fin de période à proposer à @growth].

## 2. Référence par page d'entrée (6 semaines)

| Page d'entrée | Visites | 2e page vue | Vers /abonnement | Checkout | Réussi |
|---|---|---|---|---|---|
| /blog/meilleures-blagues-droles-2026 | 632 | 71 (11 %) | 5 | 1 | 0 |
| / | 316 | 46 (15 %) | 7 | 1 | 0 |
| /blog/phrases-droles-conversations | 149 | 17 (11 %) | 0 | 0 | 0 |
| /blog/citation-drole | 93 | 7 (8 %) | 0 | 0 | 0 |
| /blog/repondre-moqueries-avec-humour | 66 | 14 (21 %) | 1 | 0 | 0 |
| /blog/exercices-developper-humour | 55 | 13 (24 %) | 0 | 0 | 0 |
| /vannes | 37 | 6 (16 %) | 0 | 0 | 0 |
| /admin (interne probable) | 32 | 7 (22 %) | 1 | 0 | 0 |
| /blog/blagues-sur-l-ia-assistants-vocaux | 27 | 2 (7 %) | 0 | 0 | 0 |
| /blog/autoderision-interactions | 26 | 3 (12 %) | 0 | 0 | 0 |
| /parcours | 26 | 4 (15 %) | 0 | 0 | 0 |
| /blog/voeux-drole-nouvelle-annee | 23 | 5 (22 %) | 0 | 0 | 0 |
| /blog/se-presenter-avec-humour | 22 | 1 (5 %) | 0 | 0 | 0 |
| /vannes/theme/* | 22 | 8 (36 %) | 0 | 0 | 0 |
| /login | 21 | 1 (5 %) | 0 | 0 | 0 |
| /blog | 20 | 2 (10 %) | 0 | 0 | 0 |
| /blog/comment-avoir-de-la-repartie | 18 | 7 (39 %) | 0 | 0 | 0 |

Les colonnes Checkout et Réussi suivent la visite d'entrée, pas la page où l'achat s'est fait : ce tableau ne dit pas que les acheteurs sont entrés par ces pages. Les 2 acheteurs sont entrés par /blog (26/11) et /conseils (13/12), pages absentes du haut de ce tableau.

Lecture : seules 2 pages d'entrée dépassent 100 visites hors accueil (meilleures-blagues 632, phrases-droles 149). Les articles de blagues envoient 5 visites vers /abonnement sur 632 (0,8 %), l'accueil 7 sur 316 (2,2 %).

## 3. /abonnement : 31 vues, par provenance

| `src` | Vues |
|---|---|
| header | 17 |
| (aucun) | 7 |
| accueil-premium | 2 |
| a-propos, parcours-apercu, mur-vannes, exercice-conseil, mur-conseils | 1 chacun |

Page précédente : entrée directe 9, `/` 5, Google 2, `/blog/meilleures-blagues-droles-2026` 2, `/vannes` 2, `/login` 2, 1 chacune pour 9 autres pages (dont repondre-moqueries). Aucune vue n'a un `src` d'encart d'article (`blog-cta`) : l'abonnement est atteint par le lien du header, presque jamais depuis un article.

Parmi les 31 vues : 7 `abonnement-clic`, 3 `checkout-ouvert`, 2 `abonnement-reussi`, 1 session Checkout expirée (14/11). Plusieurs vues sont hors cible (Chine, Corée, Inde, Malaisie, Brésil, Congo : environ 8 sur 31) : lecture en nombres bruts uniquement. Vues réelles utiles proches de 20 sur 6 semaines.

## 4. /carnet

41 vues `/carnet?src=blog-demo-milieu-1` et 1 sans `src`, soit 36 visites avec /carnet. Origine : 6 depuis repondre-moqueries, 5 depuis exercices-developper-humour, 5 depuis /carnet lui-même, 4 depuis comment-avoir-de-la-repartie, 3 depuis meilleures-blagues, 3 depuis phrases-droles, 3 en entrée directe, 3 depuis comment-devenir-drole, le reste 1 à 2.
Après le carnet : sortie du site 9, retour à /carnet 5, retour à un article 21 (exercices 4, repartie 4, meilleures-blagues 3, phrases-droles 3, repondre-moqueries 3, comment-devenir-drole 2, autres 2), accueil 1, /anatomie-vanne 1. Aucune visite ne va vers /abonnement : le carnet renvoie vers les articles, pas vers l'offre.

## 5. Lettre (6 semaines)

`lettre-vu` 421 : meilleures-blagues 210, phrases-droles 94, voeux-drole-nouvelle-annee 23, blagues-sur-l-ia 22, citation-drole 12, exercices-developper-humour 5. `blog-lettre-vu` 352 (meilleures-blagues 203, phrases-droles 93, voeux 23, blagues-sur-l-ia 22, mot-de-depart 5, refuser-invitation 3). `lettre-echec` 1 (meilleures-blagues). `lettre-envoi` : 1 seul, sur /quiz-humour (pas un article). Confirmations : aucune dans le relevé. Inscriptions lettre par article : 0 pour 352 blocs vus.
Autres : `blog-cta-vu` 698, `blog-cta-clic` 35 (5,0 %), `blog-sortie-clic` 114, `blog-ancre-clic` 34, `mur-vu` 202, `parcours-ouvert` 73.

## 6. Événements existants (whitelist `apps/web/src/lib/umami.ts`)

`abonnement-vu`, `abonnement-clic`, `checkout-ouvert`, `checkout-echec`, `abonnement-reussi`, `abonnement-annule`, `mur-vu`, `lettre-vu`, `lettre-focus`, `lettre-envoi`, `lettre-echec`, `lettre-confirmee`, `blog-lettre-vu`, `blog-lettre-envoi`, `blog-sortie-clic`, `blog-cta-vu`, `blog-cta-clic`, `parcours-ouvert`, `parcours-termine`, `inscription-reussie`.

## 7. Événements qui MANQUENT (à ajouter par @fullstack avec A, B, C)

Convention : `[objet]-[action]`, propriétés en minuscules sans accent, noms à ajouter à `ATTRIBUTED_EVENTS` si attribution voulue.

A. Offre sur pages de blagues
- `offre-vue` { page, position, variante } à la visibilité réelle (dénominateur). Aujourd'hui `blog-cta-vu`/`blog-cta-clic` ne distingue pas l'offre de la fiche gratuite `demo-fiche`.
- `offre-clic` { page, position, cible } (cible = abonnement, fiche, carnet). Doit pousser un `src` vers /abonnement (aujourd'hui aucun `src` d'article n'apparaît).
- `offre-fermee` si l'encart est refermable.

B. Lettre adaptée à la page
- Ajouter `variante` (ancienne ou adaptée) et `page` (slug) sur `lettre-vu`, `lettre-focus`, `lettre-envoi`, `lettre-confirmee`, `blog-lettre-envoi`. Sans cela, pas de comparaison avant/après par page.
- `lettre-confirmee` avec `delai_h` (inscription à confirmation).

C. /carnet
- `carnet-vu` { src } (src existe déjà dans l'URL, à reprendre), `carnet-action` { type } (ajout, ouverture, suppression), `carnet-sortie-clic` { cible } (articles, abonnement), `carnet-vide-vu`. Aujourd'hui seules les pages vues permettent de lire le carnet.
- `fiche-demo-ouverte` { page } et `fiche-demo-fin` pour mesurer le passage fiche vers carnet.

Chemin de paiement (prix bas : un lecteur convaincu doit payer sans friction)
- `formule-choisie` { formule, src } entre /abonnement et Checkout.
- `inscription-reussie` existe déjà : y ajouter `src` et un `contexte` = achat, pour mesurer la perte au passage par `/register`, seule étape sans événement d'abandon (`inscription-abandon` : vue de /register depuis /abonnement sans `inscription-reussie`).
- `checkout-abandon` distinct de `checkout-echec` (fermeture avant redirection, retour sans paiement) ; la session expirée du 14/11 n'a produit aucun événement lisible.
- `abonnement-reussi` enrichi { formule, pays } et idempotent (un seul envoi par session Stripe, la page `/abonnement/success` peut être rechargée). Ne jamais écrire l'identifiant de session dans un rapport.
- Événement serveur sur webhook Stripe (`checkout.session.completed`) : plus fiable que le navigateur, qui manque si le visiteur ferme avant le retour.
- `resiliation-demandee` { mois_abonnement, formule } et `resiliation-motif` si un motif est collecté (3 résiliations sur 5 sans cause connue).
- Marqueur interne (paramètre ou cookie d'exclusion) : 6 `theme-fiche-clic` en 43 s et `/admin` (32 entrées) polluent encore les lectures.

## 8. Seuils proposés à 4 semaines (~300 visiteurs/semaine, ~1 200 sur la fenêtre)

Tous sont des [HYPOTHÈSE] à valider par Thomas. Pas d'A/B (volume insuffisant) : lecture avant/après, un seul changement par page. Les références ci-dessus sont les « avant ».
- A (offre sur pages de blagues) : référence 0 vue de /abonnement avec `src` d'article. Seuil : ≥ 3 clics pour 60 vues à 14 jours, puis ≥ 8 `offre-clic` vers /abonnement à 28 jours et ≥ 1 `abonnement-reussi` confirmé Stripe. Retour arrière si 0 clic avec ≥ 150 vues.
- B (lettre adaptée) : référence 0 inscription sur 352 `blog-lettre-vu`. Seuil : ≥ 4 inscriptions confirmées sur ~160 vues du bloc adapté ; `lettre-focus` ≥ 8 % des vues.
- C (/carnet) : référence 41 vues, 0 vers /abonnement, 21 retours aux articles. Seuil : ≥ 30 % des arrivées font une `carnet-action` ; ≥ 5 clics du carnet vers /abonnement à 28 jours.
- Chemin de paiement : référence 31 vues de /abonnement, 7 clics, 3 Checkout, 2 payés (dont ~20 vues hors pays cibles écartées). Seuil : ≥ 6 abonnements payés sur 4 semaines ne sera pas atteint au volume actuel ; viser ≥ 2 abonnements externes payants (1 à 3 par mois au plan) et lire en nombres bruts.
- Rétention : référence 3 résiliations sur 5 au 1er mois. Seuil : ≤ 2 sur 5 pour les prochaines cohortes ; une cohorte aura besoin de 2 mois pour être lue.

## 9. Points d'attention

1. Le chemin de l'achat est court (2 à 16 min) et passe par le header puis `/register` : l'offre se joue sur la perception de valeur, pas sur la réflexion (prix 1,99). C'est ce que A doit rendre visible dans les articles.
2. Le trafic des articles (632 entrées pour la page principale) ne produit presque aucun passage vers /abonnement : c'est l'écart que A doit mesurer.
3. Correction du brief : le délai « 2 à 6 min » vaut pour le clic (26/11 : 2 min) et la vue (13/12 : 6 min) ; le 26/11 la vue précède le succès de 16 min.
4. Rétention à traiter en parallèle de A, B, C (3 résiliations sur 5).
