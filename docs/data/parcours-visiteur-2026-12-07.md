# Parcours visiteur, 4 semaines (09/11 au 06/12/2026), source Umami

Relevé de la session le 07/12/2026 (API Umami, lecture seule). Demande de Thomas : « les visites augmentent, le temps sur le site est bon, mais personne ne s'inscrit ». Les chiffres comprennent une part de visites internes (contrôles de mise en ligne, `/admin` 15 entrées).

## Vue d'ensemble

- 1 190 visites, 1 136 visiteurs, 1 699 pages vues : 1,43 page par visite, 50 % de rebond, 89 s par visite en moyenne.
- Appareils : mobile 588, ordinateur 508, tablette 22. Pays : France 714, Canada 89, États-Unis 64, Belgique 52, Suisse 31.
- Sources : google.com 555, bing.com 124, duckduckgo 33, ecosia 31, yahoo 24, qwant 17. Réseaux sociaux : quasi nul.

## Entrées et sorties

| Page | Entrées | Sorties |
|---|---|---|
| /blog/meilleures-blagues-droles-2026 | 442 (37 % des visites) | 422 |
| / (accueil) | 166 | 151 |
| /blog/phrases-droles-conversations | 87 | 82 |
| /blog/citation-drole | 38 | 38 |
| /blog/exercices-developper-humour | 28 | 26 |
| /vannes | 24 | 35 |
| /blog/repondre-moqueries-avec-humour | 23 | 22 |

Parcours les plus fréquents (rapport « journey », 4 étapes) : la page d'entrée seule (meilleures-blagues 230, accueil 143), ou la page d'entrée suivie seulement d'événements de lecture (défilement, bloc vu). Aucun chemin fréquent ne passe par une 2e page.

## Lecture des articles (événement `blog-scroll`, paliers)

25 % : 534 ; 50 % : 306 ; 75 % : 213 ; 100 % : 147.

## Ce que voit et fait le lecteur

| Élément | Vu | Cliqué / envoyé |
|---|---|---|
| Bloc d'appel au milieu de l'article (`blog-cta-vu`, position milieu-1, bouton « demo-fiche », parcours répartie 360 vues sur 431) | 310 au milieu, 121 en fin | 21 clics, tous au milieu (7 %) |
| Bloc lettre dans l'article (`blog-lettre-vu`, milieu 145, fin 19 ; `lettre-vu` article 208) | 164 | 0 tentative d'inscription depuis un article (`lettre-envoi` et `blog-lettre-envoi` à 0 sur les articles ; le seul `lettre-envoi` des 4 semaines vient du quiz) ; 1 `lettre-echec` = adresse refusée par le navigateur, non corrigée (vérification @qa du 07/12) |
| Liens internes (`blog-sortie-clic`) | | 84 clics : /vannes 15, /vannes/theme/soirees 8, comment-devenir-drole 8, comment-avoir-de-la-repartie 6, /blague-du-jour 5 ; zone « section » 63, sommaire 11, articles liés 6 |
| Ancres du sommaire (`blog-ancre-clic`) | | 23 clics (famille 8, bureau 4, potes 3, soirée 3) |
| Mur Premium (`mur-vu`) | 159 (vannes 95, validation de parcours 26, conseils 17, vidéos 13, étape de parcours 8) | 1 seul passage du mur des vannes à la page abonnement (`abonnement-vu` src mur-vannes) |

## Tunnel d'abonnement

| Étape | 4 semaines |
|---|---|
| Page abonnement vue (`abonnement-vu`) | 19 : bouton d'en-tête 11, accès direct 5, à-propos 1, aperçu de parcours 1, mur des vannes 1 |
| Clic sur une formule (`abonnement-clic`) | 5 |
| Inscription envoyée / réussie | 2 / 2 |
| Paiement ouvert (`checkout-ouvert`) | 2 |
| Abonnement réussi | 1 |

## Lecture

Le trafic monte par un article « blagues » qui attire des lecteurs venus se distraire. Ils lisent (temps correct), mais aucune étape suivante ne les intéresse : moins de 2 visiteurs sur 100 voient l'offre, le mur Premium ne mène presque jamais à l'abonnement, et le bloc lettre vu 164 fois ne produit aucune tentative d'inscription. Le formulaire fonctionne (vérifié en production et en local le 07/12, `docs/qa/lettre-formulaire-2026-12-07.md`) : c'est l'envie de s'inscrire qui manque, pas la technique.
