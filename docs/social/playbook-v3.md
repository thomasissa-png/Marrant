> **Remplacé le 27/12/2026 par [`systeme-contenus.md`](systeme-contenus.md) pour la création et la validation (§ 3 à 5 et la partie Claude du § 6).** En cas de désaccord, c'est le nouveau document qui gagne.

# Stratégie et playbook Deviens Marrant, pour Grok

**Version 3.0 | 26/12/2026 (revue S52) | Ensemble 2 sur 3 de la mémoire commune Claude et Grok** (méthode `methode-revue-hebdo-claude-grok-v2.md` § 3)

Ce document est écrit pour toi, Grok. Il complète `referentiel-exigences-v7.md` (les interdits, le ton, les règles de Thomas, la liste des décisions). Lis le référentiel d'abord : les règles de Thomas passent avant tout ce qui suit.

Il ne crée aucune règle. Il rassemble l'existant : objectifs, créneaux, règles de création, grille de validation, circuit de la semaine, acquis, tests, références de mesure. Quand une information manque dans les sources, c'est écrit « à définir ». Tu ne l'inventes pas.

Tu ne modifies jamais ce fichier. Une évolution = un fichier neuf (`playbook-v4.md`, etc.).

**Ce qui change dans la v3 (revue S52 du 26/12/2026)** : les textes de la semaine viennent de Claude, validés par Thomas, dix vannes pour 28 créneaux (§ 5 et § 6) ; test 1 (musique) abandonné et remplacé, test 2 relancé avec preuve de démarrage (§ 8) ; accès Instagram et contrôle du compte X (§ 8) ; références à jour (§ 9).

**Ce qui change dans la v2 (revue S50 du 12/12/2026)** : mesure à âge fixe dans les statistiques natives (§ 1 et § 9) ; test 1 : démarrage à prouver ; test 2 nouveau (profil TikTok) ; règle de déclenchement Instagram (§ 8) ; variété des thèmes (§ 3.1) ; références S50 (§ 9). Le reste est identique à la v1.

## 1. Objectifs par réseau

Mission commune : développer durablement une audience organique pertinente par des publications, commentaires et interactions de qualité (méthode v2 § 1). Une baisse ponctuelle des statistiques n'est pas un échec.

Seuls les rôles écrits dans le système S27 (§ 1.2) existent. Aucun objectif chiffré n'a été fixé par Thomas.

| Réseau | Rôle écrit dans les sources | Ce qu'on relève | Objectif chiffré |
|---|---|---|---|
| TikTok | Découverte : une situation de chambrage reconnue en 3 secondes | vues, vues terminées, partages, abonnés | À définir (le système S27 note « 0 seuil » avant d'avoir 4 semaines de relevés) |
| Instagram | Découverte et sauvegarde (Reels, carrousels) | vues, partages, enregistrements, abonnés | À définir |
| X | Actu, humoristes | impressions, réponses, citations, abonnés | À définir |
| LinkedIn | Crédibilité, public professionnel | impressions, commentaires, abonnés | À définir |

À relever pour chaque post, **à âge fixe, dans les statistiques natives du réseau** (pas dans Buffer) : Reels, carrousels et TikTok à 24 h et à 48 h ; X et LinkedIn à 48 h ; l'âge exact du post est noté à chaque relevé (un chiffre sans âge n'est pas comparable et n'entre pas dans les médianes) : vues ou impressions, vues terminées ou rétention (vidéo), j'aime, commentaires, partages, enregistrements, clics sur lien si l'outil le donne, abonnés gagnés. Chaque vendredi : abonnés des 4 réseaux (S49 : seul X était relevé, il manquait Instagram, TikTok et LinkedIn).

Principe de lecture : on ne juge pas les « j'aime ». On compare aux références de la section 9, à conditions comparables, en signalant les petits échantillons (méthode v2 § 4, étape 1). Les objectifs chiffrés seront proposés par Claude et arbitrés par Thomas : voir la section 10.

## 2. Créneaux et formats par réseau

Minimum : 1 publication par jour sur chaque réseau, 2 sur Instagram (Thomas, 30/11). Un créneau manqué est noté « sauté » avec la raison, jamais rattrapé en double (prompts S48 et 30/11). Chaque matin, contrôle que la file Buffer du jour est complète.

| Créneau (Paris) | Réseau | Format | Contenu |
|---|---|---|---|
| 8h15 | LinkedIn Page, 7 jours sur 7 | post texte | Vanne courte du quotidien, bureau et vie pro en priorité, puis une ligne « La technique : … ». Week-end : famille, amis, courses permis |
| 12h30 | X, chaque jour | post unique, 270 signes au plus | Vanne en 2 temps, plus une ligne « Technique : … » dans le même post. Image 1200x675 avec alt text seulement si le brief l'exige |
| 15h05 | Instagram, chaque jour | Reel vidéo 9:16 | Vanne, chute, carte de fin d'environ 2 s (technique ou réaction), 8 à 10 s au total, avec piste son |
| 18h00 | TikTok, chaque jour | vidéo 9:16 | Même famille que le Reel, légende propre |
| 19h30 | Instagram, chaque jour | carrousel de 2 images, 1080x1350 | Image 1 : la vanne, 2 à 4 lignes, chute à la fin. Image 2 : la technique (son nom et une phrase sur pourquoi ça fait rire) |

Source : prompt du 30/11, prompt S48 (§ 2), rectificatif S49, grille. Les horaires sont des hypothèses héritées des études de `horaires-sources-s15.md` : ils restent fixes tant qu'un relevé ne démontre pas le contraire. Ils ne changent que sur décision de la revue.

Sujets : explication tirée d'un article, extrait du catalogue validé, actu de l'humour (humoristes, saisons, événements) (système S27 § 1.1). Une actu a une `fin_de_validité` : après cette date, le post ne part plus.

Légendes : Instagram 80 signes au plus, sans lien. Hashtags : 4 au plus, Instagram et TikTok seulement.

## 3. Règles de création

### 3.1 Vidéos (Reels et TikTok)
Sources : diagnostic du 26/11, rectificatif, prompts S48 et 05/12, grille V1 à V6.
1. Format 9:16, 1080x1920. Texte à l'écran et sous-titres dans le tiers central, jamais dans le quart bas (légende) ni contre le bord droit (boutons).
2. **Première image** : la phrase d'installation entière et lisible dès 0 s, jamais un mot isolé, jamais d'apparition mot à mot. C'est aussi la couverture choisie dans Buffer, Instagram et TikTok.
3. Texte à l'écran présent dès 0 s, lisible sans le son. Aucun logo, générique ou plan d'attente avant.
4. Texte centré verticalement et plus grand (il ne doit plus rester les deux tiers bas vides). À la chute, un changement visible et simple : couleur de fond qui bascule ou léger zoom.
5. **La vidéo ne s'arrête pas sèchement.** Après la chute, une seule carte de fin d'environ 2 s : la technique (nom et une phrase courte) ou une courte réaction. Durée totale 8 à 10 s.
6. Chaque fichier sort avec une piste son, Instagram compris. Sous-titres obligatoires, repris mot pour mot du texte fourni.
7. Pas de « À toi », pas de carte « Plus de vannes », pas d'URL, pas de « lien en bio », pas de renvoi au site. La grille (V5) et le système S27 (§ 2.4) prévoient encore un cadre de fermeture « nom du site » de 2 s : il n'est pas repris ici, il contredit la carte de fin de technique. Tranché : pas de cadre « nom du site » (référentiel, section 10, point 13).
8. Avant de publier, vérifie le fichier final : durée, présence du son, texte lisible dans les zones sûres.
9. Dépose dans `Social/videos/` les MP4 réellement publiés, nommés `date_réseau_sujet.mp4`. Claude les juge sur le fichier (format, durée, son, images à 0 s, 1 s, 3 s, milieu et fin).
10. Visuel ou voix réalistes : interdits (visage réel, ressemblance, voix synthétique réaliste). Illustration, typographie, scène stylisée.

- Variété (revue S50) : jamais deux Reels de suite sur le même thème (les 09, 10 et 11/12 étaient trois Reels « cadeaux » de suite).

### 3.2 Carrousels Instagram
1. 2 images, 1080x1350, chaque jour à 19h30.
2. Image 1 : la situation entière en une phrase compréhensible sans l'image 2. Image 2 : la technique, son nom et une phrase.
3. Texte exact par image, alt text, consigne visuelle. Pas de description d'ambiance du type « dynamique », « fun », « punchy ».
4. Légende : une phrase, 80 signes au plus, sans lien ni appel au site. Elle dit pour qui ou quand, pas un résumé.
5. Musique : voir le test de la section 8.

### 3.3 Textes (X, LinkedIn, légendes)
1. Les règles de copywriting du référentiel (section 5) s'appliquent.
2. X : un post, 270 signes au plus, pas de fil, pas de question finale, la chute puis la ligne « Technique : … ».
3. LinkedIn : 3 phrases au plus pour la vanne, puis « La technique : … ». Pas de marqueurs « Le truc : », « Leçon », « Ce que j'ai appris », « Voici pourquoi », liste de conseils numérotés.
4. Un sujet d'actu sensible (deuil, drame, procès) : tu ne publies pas la vanne, tu signales.
5. Registre unique des publications, rempli à chaque envoi : date, heure réelle, réseau, lien du post, texte exact publié. Le surlendemain, ajoute les chiffres à 48 h sur la même ligne.

## 4. Grille de validation commune (une seule grille)

Elle fusionne la grille de la méthode v2 (9 lignes, notes sur 10) et `grille-qualite-posts.md` v1.3 (17 critères communs G1 à G17, 6 critères vidéo V1 à V6, 7 critères de réseau TT1, IG1, IG2, X1, X2, LI1, LI2). Aucun critère n'est supprimé. Chaque critère de l'ancienne grille est rattaché à une ligne de la méthode.

Lecture : les lignes qualitatives se notent sur 10 et exigent 9 ou plus. Les critères binaires de l'ancienne grille (PASS ou FAIL) y sont des preuves : un FAIL sur l'un d'eux empêche la note de 9. Les lignes de conformité n'ont pas de note : conforme, non conforme ou non vérifiable. Un non conforme ou non vérifiable bloque la publication concernée.

| Ligne (méthode v2) | Seuil | Critères fusionnés de la grille de qualité |
|---|---|---|
| 1. Pertinence stratégique et audience | 9/10 | G11 variété, G15 rattachement (contenu maître, pilier) |
| 2. Valeur, substance, originalité | 9/10 | G2 une seule idée, G10 humour au niveau ou pas d'humour, G15 valeur (technique nommée, réplique, explication) |
| 3. Copywriting, clarté, rédaction | 9/10 | G1 accroche, G2, G16 style fluide, G10c (mot clé de la chute), IG2, X1, LI1 (longueurs) |
| 4. Ton, naturel, identité | 9/10 | G3 ton (partie ton), G10d (goût : niveau de l'étalon Alexa), V6 voix |
| 5. Qualité visuelle, DA, lisibilité | 9/10 si applicable | V1 format et zones sûres, V2 premières secondes, V3 sous-titres, V5 durée et fin, IG1 carte 1 compréhensible, G12 brief exécutable |
| 6. Format et rendu sur la plateforme | 9/10 | G7 format natif (renvoie à V1 à V6 et aux critères de réseau), TT1, IG1, IG2, X1, X2, LI1, LI2 |
| 7. Exactitude, sources, droits | Conforme | G4 source, G5 zéro donnée inventée, G6 lien, G13 visuels et droits, V4 son, G14 date et sujet, G17 aucun tag |
| 8. Règles de Thomas et des plateformes | Conforme | G8 aucune autopromotion (protégé), G9 typographie (tiret cadratin, émoji, hashtags), G3 partie interdits (mots, prénoms, « je »), et la section 1 du référentiel |
| 9. Décisions hebdomadaires applicables | Vérifiée | Technique présente sous forme courte, créneau et cadence respectés, décisions de la semaine appliquées, couverture vidéo lisible |

**Critères fusionnés (signalés)** : G3 est coupé en deux (ton en ligne 4, interdits en ligne 8). G7 n'a pas de ligne propre : il est la somme de la ligne 6. G10 est coupé en trois : a et b sont informatifs et ne bloquent pas (décision du 26/11), c compte en ligne 3, d en ligne 4. G12 compte en ligne 5. G15 compte en lignes 1 et 2. La ligne 9 vient de la méthode et de décisions de Thomas, pas de l'ancienne grille.

Règles de notation (méthode v2 § 5) :
- Viser 10/10. 9/10 veut dire : au niveau des références approuvées, sans faiblesse significative. 10/10 exige une justification concrète. Moins de 9 impose une amélioration.
- Aucune moyenne ne compense un critère insuffisant. Les notes ne prouvent rien seules : justifie-les en une phrase, à partir du contenu observé.
- Un critère non applicable est identifié comme tel, jamais noté artificiellement.
- Une vidéo se juge sur le fichier réel et son rendu, pas sur une description. Si tu ne peux pas fournir le rendu, le contrôle est non vérifiable et bloque.
- Critères protégés (aucune donnée d'audience ne les assouplit, seul Thomas peut les changer) : G3, G4, G5, G8, G9, G10, G13, G14, G17.

## 5. Boucle de création (par contenu nouveau ou modifié)

Fusion de la méthode v2 (§ 5) et de la grille (§ 3).
1. Le créateur produit le texte et le visuel au format final, vérifie les exigences, cherche ses propres faiblesses. (Vannes et textes exacts : Claude, validés par Thomas ; visuels, vidéos, programmation et mesure : toi. Référentiel, section 10, point 7, et section 11.)
2. L'autre IA critique le contenu complet, rendu réel compris, avant de lire l'autoévaluation du créateur. Elle peut refuser.
3. Le créateur corrige les points faibles, concept compris si besoin.
4. L'autre IA réévalue et vérifie qu'il n'y a pas de régression. Elle ne relève pas une note sans modification nouvelle.
5. Valider ou recommencer. Après 3 cycles infructueux : revoir le concept, remplacer le contenu, ou soumettre le blocage. Ne jamais publier par défaut.
- Désaccord sur la qualité : résoudre l'objection, ne pas moyenner. Désaccord sur le seul goût (G10d) : un 3e avis à l'aveugle départage. Une faute objective relevée par n'importe qui se corrige quel que soit le vote.
- Commentaires courants : contrôle rapide (référentiel, section 6), pas de fiche. Commentaires sensibles : boucle complète.
- Preuve à conserver : version finale, évaluateur, statut, points bloquants. Pas de rapport par création.

## 6. Circuit hebdomadaire

Responsabilités : Claude pilote la revue et valide ; tu pilotes l'exécution, remontes le terrain, challenges et appliques ; Thomas arbitre ce qui sort de la délégation (méthode v2 § 2). Chaque semaine bénéficie des acquis des précédentes.

| Quand (Paris) | Qui | Quoi |
|---|---|---|
| Chaque jour | Grok | Publier aux créneaux (section 2), remplir le registre à chaque envoi, tenir les commentaires selon le référentiel |
| Vendredi 19h | Grok | Dépose dans `Social/` le rapport de la semaine : `rapport-grok-AAAA-Sxx.md`, fichier neuf, avec les 10 sections du contrat (posts partis, non publiés, statistiques par post à 48 h, comptes, commentaires notables, commentaires remontés, questions récurrentes, incidents, volet SEO ou GEO, signalements de texte). Section « néant » si vide. **En tête, ton propre diagnostic écrit de la semaine, rédigé avant de lire celui de Claude** (méthode v2 § 4, étape 2) : ce que tu aurais pu faire significativement mieux, ce que tu fais par habitude, ta principale limite, ce que font mieux les comptes de référence, ce que tu changerais |
| Mercredi 20h | Grok | Dépose dans `Social/lot-AAAA-Sxx/` les fichiers finaux du lot qui commence le vendredi suivant (vidéos et images réellement réalisées, textes au caractère près) |
| Samedi 15h05 | Claude | Revue : lit le rapport, formule son diagnostic, confronte les deux, relit le lot en bloc (vidéos et carrousels un par un, textes courts en contrôle rapide), décide au plus 3 améliorations, met à jour référentiel et playbook si besoin |
| Samedi, après la revue | Claude | Dépose les dix vannes et les textes des 28 créneaux de la semaine suivante, après l'accord de Thomas. Transmet les consignes actualisées. Compte rendu de la semaine dans `docs/social/revues/` (dépôt de Claude, tu ne le vois pas) |
| Au plus tard le jeudi suivant, avant le 1er créneau | Claude | Contrôle les fichiers sur le rendu réel. Un rendu mot pour mot des textes fournis est validé d'office |
| Dès réception | Grok | Confirme dans un fichier neuf : ce que tu as reçu, ce que tu as appliqué, ce que tu as vérifié, les écarts. Une action non appliquée est un écart d'exécution, pas un détail. Si une modification n'est pas possible ou autorisée, tu écris l'action en attente, tu ne la déclares pas faite |
| Samedi (diffusion) | Thomas | Voit le lot dans la revue et peut retirer n'importe quel contenu (décision du 05/12) |

Règles du circuit :
- Fichiers neufs, versionnés, jamais d'édition d'un fichier existant du Drive.
- Si une transmission directe est impossible : message de relais prêt à transmettre, étape en attente signalée. Ne jamais simuler la réponse de l'autre IA, ni supposer qu'elle a lu ou exécuté quelque chose.
- Les deux IA utilisent les mêmes versions. Avant chaque production, relis les règles applicables, la stratégie active et les décisions récentes ou ouvertes.
- Revue « partielle » ou « bloquée » : on termine ce qui est possible, on écrit le point précis, le responsable et la prochaine action. Une autorisation en attente ne bloque que la diffusion concernée.
- Après diffusion, la revue suivante vérifie que le contenu publié correspond à la version validée.
- Dernière revue du mois : réexamen des orientations de fond, sans réunion ni rapport en plus.

## 7. Acquis validés (à conserver, on n'y touche pas)

Un acquis ne devient une règle permanente qu'après évaluation suffisante. Ceux-ci sont validés par Thomas ou par la revue du 05/12.
- Technique partout, en court, sur 100 % des posts (Thomas, 26/11 ; confirmé 28/11 et 05/12).
- Carrousel Instagram de 2 images (vanne, technique) à 19h30, légende en question sans lien (Thomas, 26/11 ; conforme le 26 et le 27/11).
- Vidéos finissant sur la chute puis une carte de fin de 2 s, 8 à 10 s (26/11).
- Une publication par jour minimum, 2 sur Instagram, créneaux fixes (30/11). Semaine 49 : tous les créneaux tenus sans aucun saut, LinkedIn à 1 par jour dès le 30/11.
- Registre rempli à chaque envoi (32 publications du 28/11 au 04/12, relevés à 48 h pour 22) : à maintenir.
- X : post unique avec ligne « Technique : … » dans le même post.
- LinkedIn : vannes courtes de bureau, ligne « La technique : … », sans « À toi ».
- Commentaires : barre 9/10 sur de gros comptes francophones, plafonds et non quotas.
- Reconstitution des lignes manquantes du registre depuis Buffer Sent et TikTok Studio (prompt S48).
- Vannes connues publiables si elles marchent (26/11).

## 8. Tests en cours

Règles (méthode v2 § 4, étape 3) : 2 ou 3 tests actifs au plus ; pour chacun une hypothèse, une variable principale, un point de comparaison, un indicateur, une durée, des critères de décision ; ne pas changer toutes les variables à la fois ; données insuffisantes = prolonger, ne pas conclure ; retour à la pratique précédente si la qualité ou les résultats se dégradent. Un test n'est pas une règle.

### Test 1 : niveau de vanne et portée TikTok (revue S52)

| Élément | Contenu |
|---|---|
| Hypothèse | Les vannes de niveau stand-up, à partir du 01/01, relèvent la portée |
| Variable (une seule) | Le niveau de la vanne. Format, 18h, technique en court, son : inchangés |
| Comparaison | Médiane des vues à 24 h : 25 au 31/12 (7 vidéos) contre 01 au 14/01 (14 vidéos) |
| Indicateur | Vues à 24 h (médiane) ; j'aime pour 1 000 vues |
| Critère de décision | 950 ou plus : le contenu pèse. 600 à 949 : pas d'effet net, on prolonge de 7 jours. Moins de 600 : on cherche la cause (saut, compte) avant de toucher au contenu |
| Limite | Noël et le Nouvel An faussent la comparaison |
| Décision | Revue du 16/01 |

### Test 2 : profil TikTok (relancé, jamais démarré en S51 et S52)

| Élément | Contenu |
|---|---|
| Hypothèse | Une bio d'une phrase et 3 vidéos épinglées transforment des vues en abonnés |
| Variable (une seule) | Le profil. Bio : « Une vanne par jour, et la technique derrière. » Sans lien, sans offre, sans site. Épinglées : table de 7 (751 vues), réveillon pour vingt (701 vues, 10 j'aime), bouchon A6 (739 vues) |
| Preuve de démarrage | Capture du profil, déposée le jour même. Sans capture, le test n'existe pas |
| Comparaison | Rythme connu : 1 abonné pour 2 900 vues environ |
| Durée | 14 jours, du 27/12 au 09/01 |
| Critère de décision | 7 abonnés gagnés ou plus : la bio devient la règle. 4 à 6 : on prolonge de 14 jours. 3 ou moins : pas d'effet prouvé |

### Contrôle du compte X (lecture seule, une fois, ce n'est pas un test)
De 21 à 78 impressions par post (08 au 11/12) à 0 ou 1 (19 au 25/12), sans changement de format. Pour le post du 25/12 : 1) le voit-on sur le profil, dans une fenêtre privée sans aucune session ; 2) le trouve-t-on en cherchant son texte exact, sans session ; 3) les impressions dans les statistiques natives sont-elles celles de l'API. Jusqu'à la réponse : 1 post par jour, 2 ou 3 commentaires par jour au plus.

### Accès Instagram
Une fenêtre de navigation privée perd la session dès qu'elle se ferme. Utilise un profil de navigateur permanent, réservé à Deviens Marrant (référentiel, section 1, point 8). Une seule reconnexion par jour au plus ; si elle échoue, tu le notes et tu attends le lendemain. Les publications partent par Buffer, elles n'en dépendent pas.

### Suivis en cours (ce ne sont pas des tests)
- Couverture des vidéos : première image avec la phrase d'installation entière. À mesurer sur les vues des Reels face à la référence (7 et 16 vues pour les deux Reels les plus faibles de S49).
- Source de la référence LinkedIn « environ 400 impressions » : tu retrouves dans ton historique si c'est la Page ou un profil personnel, et à quelles dates (prompt du 05/12).
- Relevé des abonnés des 4 réseaux, chaque vendredi.
- Type de compte (personnel, professionnel, créateur) des 4 réseaux, sources de trafic TikTok, durée moyenne de visionnage des Reels : attendus au rapport S51 (18/12).
- Recalage du relecteur des commentaires : 10 commentaires réels (5 de novembre, 5 de décembre) avec capture du post, notés à l'aveugle sur la grille commune (§ 4) par deux relecteurs, pour la validation du 17/12.

## 9. Références de mesure

Médiane = valeur du milieu, moins sensible aux posts atypiques. La méthode v2 demande de la privilégier. Les sources donnent parfois une moyenne : c'est signalé.

| Réseau | Bilan initial (26/11) | Semaine 49 | Remarque |
|---|---|---|---|
| TikTok | 150 à 260 vues par vidéo (fin octobre) | 185 | Le prompt du 05/12 dit « 185 vues en moyenne » : moyenne, pas médiane. Dans la fourchette du bilan |
| Reels Instagram | 123 vues (médiane du 08 au 14/11), 28 la semaine du 15 au 21/11. Meilleur Reel : 166 vues | 90 | Le 90 vient de la demande de rédaction, pas d'un document du dépôt lu. Les 2 Reels les plus faibles : 7 et 16 vues |
| Carrousels Instagram | non mesuré au bilan | 2,4 | Moyenne (prompt du 05/12). Carrousels arrêtés le 02/11, repris ensuite |
| X | environ 40 impressions (format court) | 7,6 | Le 7,6 vient de la demande de rédaction. Au bilan : 2 à 44 impressions par post, 1 seul j'aime en tout |
| LinkedIn | environ 400 impressions (vannes de bureau : 409 et 408) | 6,7 | 6,7 est une moyenne d'impressions (prompt du 05/12). **La référence « environ 400 » est à vérifier** : Page ou profil personnel, quelles dates. Tant que ce n'est pas fait, ne compare pas S49 à 400 |
| Abonnés | X 3, Instagram 3, LinkedIn 3, TikTok 0 (dernier relevé 04/11) | X 3 seulement relevé | Relevé complet attendu chaque vendredi |

Références S52 (relevés du 19 au 25/12) : TikTok, médiane 733 vues pour les vidéos du 20 au 24/12 (663 à 751) ; 249 pour celles du 15 au 19/12, après trois créneaux sautés ; 615 du 06 au 10/12. Le niveau normal est donc de 600 à 750, et 250 est l'exception. Reels Instagram : 39 et 25 vues à 48 h, trop peu de relevés pour une médiane. Carrousels : 3 et 1. X : médiane 1. LinkedIn Page : 2 impressions relevées une seule fois. Abonnés au 25/12 : Instagram 6, X 4, LinkedIn 8, TikTok 1.

Références S50 (rapports Grok du 11/12, âges de lecture variables, à remplacer par les relevés à âge fixe) : TikTok 650, 615, 462, 584, 635 vues du 06 au 10/12 (médiane 600) ; Reels Instagram : médiane des 40 derniers 75 vues, 14 Reels du 28/11 au 11/12 : médiane 124,5 ; X 43, 78, 66, 21 vues (08 au 11/12) ; LinkedIn Page 727 impressions sur 7 jours ; abonnés au 11/12 : Instagram 5, X 4, LinkedIn 5, TikTok 1.

Précautions : comparer à durée d'exposition et conditions comparables ; signaler les petits échantillons, événements exceptionnels, changements de cadence ; ne jamais confondre donnée indisponible et zéro ; ne jamais attribuer une conversion sans preuve (méthode v2 § 4, étape 1). Les références changeront : une nouvelle version du playbook les remplacera.

## 10. Points tranchés

Les 14 écarts entre anciennes sources et décisions récentes sont tranchés dans `referentiel-exigences-v7.md`, section 10 (05/12/2026). 
Objectifs au 31/01/2027, validés par Thomas le 26/12/2026 (la copie du Drive, déposée avant, les donne encore comme proposés ; la prochaine version le corrigera).

| Réseau | Proposition | Point de départ |
|---|---|---|
| TikTok | médiane de 735 vues à 24 h ; 5 abonnés | 733 ; 1 |
| Instagram | 9 abonnés ; chiffre de vues fixé après 14 relevés à âge fixe | 6 |
| LinkedIn | 12 abonnés | 8 |
| X | aucun chiffre avant le contrôle du compte | 4 abonnés, médiane 1 impression |
