# Diagnostic de Claude, S52 (19 au 25/12/2026), écrit sans le rapport de Grok

Sources : relevés S52 (`social-faits.md`), revue S51, référentiel v6 § 1, playbook v2 § 1, 7, 8. « Non mesuré » = absent des relevés. Partout n = 4 à 7 : ordres de grandeur, pas statistiques.

## 1. Lecture par réseau

### TikTok (seul réseau à portée lisible)
| Période | n | Médiane vues | Étendue |
|---|---|---|---|
| 06 au 10/12 | 5 | 615 | 462 à 650 |
| 15 au 19/12 (48 h, une à 6 j) | 5 | 249 | 225 à 262 |
| 20 au 24/12 (21 h à 69 h) | 5 | 733 | 663 à 751 |

**Faits.** 3 créneaux sautés du 12 au 14/12, aucun du 19 au 25/12. Un même gâteau passe de 733 (24 h) à 735 (69 h) : à 24 h la portée est quasi finale. j'aime par vue : 1,8 % du 15 au 18/12 (18 pour 973), 0,7 % du 20 au 24/12 (26 pour 3 587). 0 commentaire sur 53 vidéos. 1 abonné inchangé depuis le 11/12.
**L'écart 250 / 700 est mal posé** : 700 est le niveau normal (615 dès le 06/12, +19 % seulement), 250 est l'exception (x2,9 plus bas).
**Hypothèses, classées.**
1. Creux après les 3 sauts (régularité) : 5 jours bas, retour le 6e jour. Compatible avec tout.
2. Fonctionnement de la plateforme (lots d'essai de taille variable, indépendants de la réaction) : bandes très serrées (225 à 262 puis 663 à 751) sans gradation, 0 commentaire, j'aime par vue en baisse quand la portée triple.
3. Contenu (meilleures versions de la revue à l'aveugle dès le 20/12 ; gobelets jugé creux à 249 le 19/12) : possible, mais un effet de contenu étalerait les vues au lieu de les grouper en deux paliers.
**Réponse franche** : non tranché ; les faits penchent un peu plus vers 1 et 2 que vers 3. Ne pas écrire « la revue humour a triplé les vues » avant le test 1.
**0 commentaire** : sur 11 vidéos et 5 442 vues depuis le 11/12 (lettre au voisin incluse), 0. C'est un signal d'audience passive, pas une preuve de contenu faible (vues terminées non mesurées). **0 abonné gagné** : au rythme historique (1 pour 2 900 vues, playbook § 1) on en attendait 1,9 ; un 0 arrive par hasard environ 15 % du temps : ni preuve que le profil est mauvais, ni qu'il est bon. T2 n'a pas été exécuté.

### Instagram
**Faits.** Reels (mêmes vidéos qu'en TikTok) : 39, 25, 4 (2 h), 68 (3 h) ; 19 au 21/12 non relevés ; âges non notés : **aucune médiane valide** (playbook § 1). Références : 75 (40 Reels antérieurs), 124,5 (28/11 au 11/12). Durée moyenne vue 4 à 5 s sur 10. 0 j'aime, 0 commentaire. Carrousels 3 et 1 vues (S49 : 2,4). 6 abonnés (+1). Même vidéo : environ 735 vues sur TikTok, 25 à 39 ici, donc le contenu n'explique pas seul le niveau. Session déconnectée presque chaque jour, reCAPTCHA, alertes de sécurité.
**Hypothèses.** (1) Diffusion réduite par les alertes de connexion depuis un centre de données ; (2) très petit compte, audience limitée aux 6 abonnés ; (3) début de vidéo trop lent, la moitié part avant la chute. Contrôle moins cher : lecture seule de l'état du compte (déjà prévu au playbook § 8), plus relevé natif à 24 h.

### X
**Faits.** Impressions : S50 43, 78, 66, 21 (médiane 54,5) ; S51 2, 5, 5, 3, 3, 1, 1 (médiane 3) ; S52 1, 1, 1, 0, 1, 0, 1 (médiane 1). Chute de x18 en une semaine, format identique (ligne « Technique »). 4 abonnés, 40 commentaires chez les autres. « Lost access » Buffer corrigé le 20/12, sans effet visible. Âge de lecture non noté.
**Hypothèses, classées** (probabilité puis coût de vérification) :
1. Les posts ne sont pas publiés ou pas livrés normalement (accès Buffer perdu, publication dégradée).
2. Compte à portée limitée par la plateforme (1 513 posts, dont beaucoup de réponses, activité automatisée).
3. Artefact de mesure (compteur public contre statistiques natives, ou posts différents).
4. Contenu ou algorithme seuls : peu probable, un format inchangé ne fait pas x18 en une semaine.
**Contrôle le moins cher (lecture seule, 10 min)** : pour le post du 25/12, comparer (a) la liste Buffer « envoyés » 19 au 25/12 avec la chronologie réelle, (b) le compteur public en fenêtre privée sans session avec les statistiques natives, (c) la recherche du texte exact et du profil sans session. Absent de la chronologie : 1. Visible mais introuvable en recherche : 2. Compteurs différents : 3. Tout normal : 4.

### LinkedIn Page
**Faits.** 2 impressions le 23/12, les autres jours « no data » (donc non mesuré, pas 0). S50 : 727 sur 7 jours (n = 1, Page ou profil non vérifié). Abonnés 5, 8, 8. 13 commentaires chez les autres. **Hypothèse** : le +3 du 18/12 vient des commentaires (3 pour 20 en deux semaines), non démontré. Rien d'autre n'est lisible tant que les statistiques d'administration ne sont pas relevées.

## 2. Tests (2 au plus, aucune règle du fondateur touchée)
| | Test 1 : niveau de vanne et portée TikTok | Test 2 : profil TikTok (T2 refait, mesurable) |
|---|---|---|
| Hypothèse | Les vannes fortes du 01/01 relèvent la portée | Une bio d'une phrase plus 3 vidéos épinglées convertissent des vues en abonnés |
| Variable unique | Niveau de vanne (lot du 25/12 contre vannes fortes dès le 01/01) ; format, 18 h, technique en court inchangés | Le profil seul (sans lien, offre ni site) |
| Comparaison | Médiane vues à 24 h : avant = 25 au 31/12 (n = 7) ; après = 01 au 14/01 (n = 14) | Abonnés gagnés sur 14 jours contre attendu au rythme historique (1 pour 2 900 vues, environ 3,5) |
| Indicateur | Médiane des vues à 24 h ; j'aime pour 1 000 vues | Abonnés gagnés ; visites du profil si TikTok les donne |
| Durée, échéance | 25/12 au 14/01, décision à la revue du 16/01 | 27/12 au 09/01 (environ 10 300 vues), décision à la revue du 09/01 |
| Critère chiffré | Après ≥ 950 (+30 % sur 733) : le contenu pèse ; 600 à 949 : pas d'effet net, on prolonge de 7 jours ; < 600 : alerte, chercher d'abord la cause (saut, compte) | ≥ 7 abonnés (taux x2, probabilité d'y arriver par hasard environ 6 %) : bio gardée comme règle ; 4 à 6 : prolonger 14 jours ; ≤ 3 : pas d'effet prouvé, la bio reste (coût nul) |
Limites : les deux tests touchent TikTok mais mesurent deux choses différentes (vues, abonnés) ; Noël et Nouvel An faussent la comparaison (à écrire dans la revue). T1 (musique) reste abandonné.
Hors tests, améliorations de S01 (3 au plus) : le contrôle X ci-dessus ; le relevé natif Instagram à 24 h ; la bio TikTok (test 2).

## 3. Réexamen de fin de mois
**Ce que décembre a appris (faits).**
- Régularité : 3 sauts, puis 5 jours à environ 250 ; 0 saut, puis environ 735.
- Le goulot est l'exécution et la mesure, pas l'idée : T1 jamais lancé, T2 jamais exécuté, Instagram non relevé 3 jours sur 4, LinkedIn « no data ». Revue humour : 2 vannes sur 21 passent (S52), 0 sur 28 à 9 chez les deux juges (S01).
- Commentaires chez les autres : environ 165 en deux semaines (X 70, Instagram 56, LinkedIn 20, TikTok 19) pour 4 abonnés gagnés (LinkedIn 3, Instagram 1, X 0, TikTok 0). Attribution non prouvée. Somme S51 par réseau = 72, relevé annoncé = 74 : écart à corriger dans le rapport.
- Site : 2 visites venues des réseaux sur 419, normal avec zéro lien. Ne pas juger les réseaux dessus.
**Orientation de janvier.**
| Réseau | Cap | Concrètement |
|---|---|---|
| TikTok | Creuser | Les vannes fortes y partent en premier ; 18 h ; relevé à 24 h ; tests 1 et 2 |
| Instagram Reels | Garder | Même fichier que TikTok, coût nul ; sécuriser l'accès et le relevé à 24 h |
| Instagram carrousels | Réduire l'effort | 2 par jour maintenus, gabarit fixe sans retouche, 1 à 3 vues en 2 mois : aucune optimisation |
| X | Garder le minimum | 1 post par jour (règle) ; commentaires de 40 à environ 15 par semaine jusqu'au contrôle ; si compte limité, suspendre les réponses automatisées |
| LinkedIn | Garder | Relever l'administration chaque semaine ; creuser si 727 par semaine est retrouvé |
**Risque à arbitrer** : 10 vannes sur 4 réseaux font 10 x (LinkedIn, X, TikTok, Reel, carrousel) = 50 publications pour 35 créneaux fixes. Soit des jours à 2 posts sur certains réseaux (le minimum le permet), soit 7 vannes par réseau. À trancher avant le 01/01. Barre des commentaires : sans relevé des réponses reçues (non mesuré), retour à 9/10 par défaut.

## 4. Objectifs proposés au 31/01/2027 (le fondateur tranche)
| Réseau | Objectif | Calcul |
|---|---|---|
| TikTok | Médiane vues à 24 h ≥ 735 sur 28 vidéos (04 au 31/01) ; extension 950 | Base 733 (n = 5), 615 au 06/12 ; 249 écarté, exception |
| TikTok | Abonnés 1 vers 5 | 28 x 735 = 20 580 vues ; 1 pour 2 900 donnerait +7, le 0 observé depuis le 11/12 donnerait 0 ; milieu : 1 pour 5 150 = +4 |
| Instagram | Abonnés 6 vers 9 | +1 en 2 semaines (0 puis +1) = 0,5 par semaine x 5,1 semaines = +2,6, arrondi à +3 |
| Instagram | Reels : médiane vues à 24 h, chiffre non fixé | Non mesuré à âge fixe ; viser le retour à 75 (40 Reels antérieurs, âge non noté) une fois 14 relevés à 24 h obtenus |
| X | Médiane impressions par post à 48 h ≥ 10 (04 au 31/01) | Base 1 (S52), 3 (S51), 54,5 (S50) ; valable seulement si le contrôle écarte une limitation du compte |
| LinkedIn | Abonnés 8 vers 12 | +3 en 2 semaines puis 0 : 0,8 par semaine x 5 = +4 par prudence |
| LinkedIn | Impressions de la Page ≥ 700 par semaine | Une seule base (727, S50, n = 1), S51 et S52 non mesurés ; valable une fois le relevé rétabli |
| Transverse | ≥ 10 vannes par semaine à 9 chez les deux juges dès le 04/01 | Base : 2 sur 21 (S52), 0 sur 28 (S01) ; objectif le plus incertain du mois |
X : aucun objectif d'abonnés (4 depuis le 11/12, 1 impression par jour). Aucun repère externe n'est utilisé.
