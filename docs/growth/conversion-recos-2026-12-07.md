# Conversion : où ça coince et quoi faire (07/12/2026)

Sources : `docs/data/parcours-visiteur-2026-12-07.md` (Umami, 09/11 au 06/12, 4 semaines), `docs/seo/plan-pages-qui-vendent-s27.md`, `docs/founder-preferences.md` (lignes [CHOIX UTILISATEUR]), `docs/product/lettre-hebdo-premium-s21.md` (en partie remplacée par les décisions du 25/10). Aucun benchmark externe ni concurrent utilisé : les seuils ci-dessous partent des chiffres propres au site. Toute estimation est marquée [HYPOTHÈSE]. Rien n'est en ligne, rien n'est commité. Tout texte proposé passe la relecture à l'aveugle avant mise en ligne (règle d'or P0 s18).

## 0. Réponse courte

Le goulot n'est pas la page d'abonnement : 19 personnes seulement y arrivent, et 1 sur 19 achète (5 %, échantillon trop petit pour juger). Le goulot est **en amont : le lecteur d'un article de divertissement n'a aucune raison d'aller plus loin**. 1 190 visites, 1,43 page par visite, 422 sorties sur 442 entrées de l'article « blagues ». Les offres sont pourtant vues (431 vues de bloc d'appel, 159 vues du mur, 164 vues du bloc lettre) mais presque jamais cliquées. Le site convertit des visiteurs qui cherchent à se distraire en lecteurs qu'on invite à s'abonner : mauvais match d'intention, pas mauvais prix ni mauvaise page de vente.

## 1. Modèle du tunnel (4 semaines, chiffres mesurés)

| Étape | Volume | Taux sur l'étape précédente | Lecture |
|---|---|---|---|
| Visites | 1 190 (dont quelques visites internes, `/admin` 15 entrées) | | environ 300 par semaine |
| Lecture engagée (défilement 50 % ou plus, paliers d'événements) | 306 déclenchements à 50 %, 147 à 100 % | | l'article est lu, ce n'est pas un problème de contenu |
| Offre vue (bloc d'appel milieu et fin) | 431 vues | | l'exposition existe |
| Offre cliquée (`blog-cta-vu` vers `demo-fiche`) | 21 clics | 4,9 % des vues (7 % au milieu seulement) | premier vrai décrochage |
| Mur Premium vu (`mur-vu`) | 159 (vannes 95) | | |
| Mur des vannes vers `/abonnement` | 1 | 0,6 % des vues du mur vannes (1 sur 159 tous murs) | le mur n'est pas une porte pour ce public |
| Bloc lettre vu | 164 | | |
| Lettre : inscription (`lettre-envoi`) | 1 (et 1 échec, `lettre-echec`) | 0,6 % | 1 échec pour 1 succès : à vérifier avant tout test de texte |
| `/abonnement` vu (`abonnement-vu`) | 19 (en-tête 11, accès direct 5, mur 1, à-propos 1, aperçu parcours 1) | 1,6 % des visites | personne n'y arrive |
| Clic sur une formule | 5 | 26 % | |
| Inscription envoyée / paiement ouvert | 2 / 2 | | |
| Abonnement réussi | 1 | 5,3 % de `/abonnement` ; 0,084 % des visites | |

**Verdict goulot.** Pas de fuite principale dans la page d'offre : le volume qui y entre (19) est trop faible pour qu'elle soit la cause. La fuite est entre « lecteur satisfait de son article » et « lecteur qui regarde une offre » : 442 entrées, 422 sorties sur l'article blagues. Deuxième maillon faible : la lettre (0,6 %), seul pont à faible engagement, qui ne reçoit ni inscription ni explication de sa valeur. Sur 1 achat, aucune conclusion statistique n'est possible (voir §2).

### Micro-conversion par type de lecteur

Contrainte fondatrice : **pas de compte gratuit** (choix du 05/10, plafonds 10/3/3 inchangés). Les micro-conversions disponibles sont donc : la lettre du mois (adresse seule), l'étape 1 gratuite d'un parcours, le retour (vanne du jour, `/vannes`), le quiz d'humour.

| Lecteur | Pages d'entrée (4 sem.) | Intention | Micro-conversion à viser | Pourquoi |
|---|---|---|---|---|
| Divertissement « blagues » | `meilleures-blagues-droles-2026` 442, `citation-drole` 38, accueil en partie | se distraire, partager une vanne | 1. retour à la vanne du jour (`/blague-du-jour`, 5 clics aujourd'hui) ; 2. lettre du mois ; **pas** l'abonnement | une offre payante dès la première visite demande trop. Marge de manœuvre faible : la majorité partira, c'est normal |
| Apprentissage « devenir drôle / répartie » | `phrases-droles-conversations` 87 (mixte), `exercices-developper-humour` 28, `repondre-moqueries-avec-humour` 23, `comment-devenir-drole`, `comment-avoir-de-la-repartie` | gérer une situation, progresser | **étape 1 gratuite du parcours Répartie**, puis fin d'étape 1 vers la lettre (B14, validé le 18/10) et l'inscription | le lecteur a un problème à résoudre : l'essai gratuit prouve la valeur avant tout prix |

Le volume du segment apprentissage est faible (environ 140 entrées sur 4 semaines, `phrases-droles` comprise) : c'est lui qui paie un jour, le segment divertissement nourrit surtout le référencement, les liens et la lettre [HYPOTHÈSE : à confirmer par le volume d'achats par origine, impossible aujourd'hui].

## 2. Ce qui est mesurable, honnêtement

Avec environ 300 visites par semaine :

- **Achats : non mesurables.** 1 achat en 4 semaines. Pour parler d'un taux, il faudrait [HYPOTHÈSE : au moins 30 achats], soit environ 36 000 visites au taux actuel. Aucun levier ne se juge sur l'achat avant plusieurs mois. On le suit, on ne conclut pas.
- **Inscriptions lettre : mesurables seulement si l'effet est fort.** Base : 1 sur 164 vues (0,6 %, soit environ 1 par 4 semaines). Si la vraie probabilité reste 0,6 %, voir 4 inscriptions ou plus sur environ 160 vues arrive environ 2 fois sur 100 [HYPOTHÈSE : calcul de Poisson, simplifié]. Donc : ≥ 4 inscriptions sur 4 semaines = signal ; 2 ou 3 = bruit.
- **Clics (offre, liens internes, passage vers étape 1) : mesurables.** Dizaines d'événements par 4 semaines (21 clics d'offre, 84 liens internes) : un doublement se voit en 4 semaines.
- **Avant/après sur 4 semaines, pas de test A/B** : un A/B a besoin d'environ 10 fois plus de trafic. Un seul changement à la fois par page ; pas de lecture pendant la mesure SEO (J+14 le 09/12, J+28 le 23/12 [HYPOTHÈSE : déploiement du lot 1 supposé fait, à confirmer]).
- **Hygiène des données** : exclure `/admin` et les 3 comptes de Thomas ; saison de fin d'année (cadeaux, fêtes) et article blagues passant en 2027 du 15 au 20/12 : tout écart en décembre est à lire avec ce biais.

## 3. Unit economics (seuils de décision entre canaux, pas GO/NO-GO du projet)

- ARPU : 1,99 €/mois ou 16,99 €/an (1,42 €/mois). Résiliation : 4 abonnés récents sur 4 ont résilié (25/11), churn réel inconnu. LTV [HYPOTHÈSE : churn 15 à 30 %/mois] = 6,6 à 13,3 €. Plafond de CAC pour un ratio 3:1 : environ 2,2 à 4,4 €.
- Canal payant : à 0,084 % de conversion visite vers achat, un clic à 0,10 € [HYPOTHÈSE] revient à environ 119 € par client. Hors plafond de 27 à 54 fois : **payant non recommandé**, et le budget acquisition est de 0 €.
- Canal organique actuel : CAC cash 0 €. Le vrai coût est le contenu préparé en session. Payback immédiat tant que le coût d'un lever est nul.

## 4. Leviers priorisés (5 au plus)

Score = Portée (entrées ou vues concernées sur 4 semaines) × Valeur pour le lecteur (1 à 3) × Confiance (0,3 à 0,8). L'effort humain n'entre pas dans le score (commandement 5). Les chiffres de portée sont mesurés ; valeur et confiance sont des jugements [HYPOTHÈSE].

| Rang | Levier | Portée | Valeur | Confiance | Score |
|---|---|---|---|---|---|
| 1 | A. Pont « de la vanne à la répartie » dans l'article blagues | 442 | 2 | 0,5 | 442 |
| 2 | D. Parcours d'essai : étape 1 gratuite visible dans les articles d'apprentissage | environ 140 | 3 | 0,5 | 210 |
| 3 | B. Lettre : réparer l'échec, promesse claire, bloc au bon endroit | 164 | 2 | 0,5 | 164 |
| 4 | C. Mur des vannes : une sortie gratuite utile à côté du bouton payant | 95 | 2 | 0,4 | 76 |
| n.c. | E. Lettre du mois comme pont vers une étape réservée | inconnue (peu d'inscrits) | 3 | 0,3 | non calculable |

Ordre d'exécution : B (volet « échec ») d'abord, car c'est une panne possible, activable en moins de 24 h par @fullstack ; puis A et D ensemble (même logique de pont, A rejoint l'action 1 du plan SEO s27 pour ne déployer qu'une fois sur cette page) ; C ensuite ; E se prépare sans se mesurer.

### A. Pont « de la vanne à la répartie » dans l'article blagues
- **Hypothèse** : le lecteur « blagues » ne cherche pas à apprendre ; une transition qui pose sa propre question (« et quand c'est toi qu'on chambre ? ») crée la raison d'aller plus loin, sans promesse d'abonnement.
- **Changement** : 2 liens contextuels (vers `comment-avoir-de-la-repartie` et `exercices-developper-humour`, ce que demande déjà l'action 1 du plan s27) et une phrase de transition en fin d'une section de vannes. Pas de nouveau bloc plein, URL intacte (choix du 29/09). Proposition de texte : « Tu as ri, c'est bien. Et quand c'est toi qu'on chambre ? La répartie, ça s'entraîne : essaie l'étape 1 du parcours Répartie, gratuite. »
- **Indicateur Umami** : `blog-sortie-clic` (cibles `comment-avoir-de-la-repartie`, `exercices-developper-humour`, `comment-devenir-drole`, 14 clics au total aujourd'hui sur tous les articles), pages par visite de l'entrée blagues (1,43 en moyenne du site), sorties de l'entrée blagues (422 sur 442).
- **Seuil** : ≥ 28 clics vers ces trois pages sur 4 semaines (le double) ; sorties de l'article < 90 % (aujourd'hui 95 %). Un doublement de clics est visible ; une baisse de sortie de 5 points l'est à peine : lecture indicative.
- **Durée** : 4 semaines après déploiement, une seule modification sur la page. Garde-fou : le clic de l'encart d'appel existant (21 clics) ne doit pas baisser (le plan s27 s'en inquiète déjà).

### D. Parcours d'essai pour le lecteur d'apprentissage
- **Hypothèse** : le lecteur qui veut gérer une situation convertit s'il goûte la méthode ; l'étape 1 gratuite (« Tester l'étape 1 de {Parcours}, gratuite », libellé gardé le 16/11) est la bonne micro-conversion, pas la page de prix.
- **Changement** : sur `phrases-droles-conversations`, `repondre-moqueries-avec-humour`, `exercices-developper-humour`, `comment-devenir-drole`, `comment-avoir-de-la-repartie`, l'encart d'appel mène vers l'étape 1 du parcours Répartie (déjà le cas pour 360 vues sur 431), avec une phrase qui nomme la situation de l'article. Fin d'étape 1 : proposition de la lettre puis bouton vers l'inscription (B14, validé).
- **Indicateur Umami** : `blog-cta-vu` / clic `demo-fiche` par page d'origine (21 clics aujourd'hui, 4,9 %), puis événements de parcours existants [À VÉRIFIER : l'événement exact d'entrée et de fin d'étape 1 ; si absent, @data-analyst l'ajoute avant de juger, c'est le trou principal de ce tunnel].
- **Seuil** : clic d'appel ≥ 8 % sur ces pages (aujourd'hui 4,9 % toutes pages) ; au moins 10 démarrages d'étape 1 sur 4 semaines [HYPOTHÈSE]. Pas de seuil d'achat.
- **Durée** : 4 semaines ; à 140 entrées, l'écart entre pages est bruyant : lire l'ensemble, pas page par page.

### B. Lettre : réparer, clarifier, placer
- **Hypothèse** : sur 164 vues, 1 inscription s'explique par une promesse peu parlante, voire par une panne (1 échec pour 1 succès).
- **Changement** : (1) reproduire `lettre-echec` et corriger si c'est une erreur de formulaire ou de messagerie ; (2) promesse alignée sur le contenu réel des lettres depuis le 25/10 : « Une fois par mois : une situation où on te chambre, trois répliques, et comment choisir la bonne. Désinscription en un clic. » ; (3) bloc vu surtout en fin de lecture (19 vues en fin contre 145 au milieu : le milieu attire les vues, la fin accueille le lecteur qui a fini). **Point de cohérence** : le choix du 18/10 (B18) dit NON à un bloc lettre au milieu des articles ; les données montrent 145 vues au milieu : à vérifier dans le code avant d'agir (je n'ai pas lu le composant).
- **Indicateur Umami** : `lettre-vu`, `blog-lettre-vu`, `lettre-envoi`, `lettre-echec`.
- **Seuil** : 0 échec sur le parcours réel (test par session) ; ≥ 4 inscriptions sur 4 semaines pour environ 160 vues (voir §2). Pas de pop-up ni de bandeau (choix du 17/10).
- **Durée** : 4 semaines ; sous 3 inscriptions, ne pas conclure.

### C. Mur des vannes : une sortie utile à côté du bouton payant
- **Hypothèse** : 94 lecteurs sur 95 qui butent sur le mur voulaient d'autres vannes, pas un abonnement ; sans autre sortie, ils partent.
- **Changement** : le plafond 10/3/3 et l'offre ne changent pas (choix du 05/10 : aucun changement de fonction pour les visiteurs). Ajouter sous le bouton plein unique un lien gratuit utile (une situation en trois répliques, ou la lettre du mois), conforme à la règle de concision du 18/10 (un seul bouton plein, le gratuit en lien). Texte : « En attendant : une situation, trois répliques, dans la lettre du mois. »
- **Indicateur Umami** : `mur-vu` (95 sur les vannes), clics du lien, `lettre-envoi`, `abonnement-vu` source `mur-vannes` (1 aujourd'hui).
- **Seuil** : ≥ 5 `abonnement-vu` source `mur-vannes` ou ≥ 4 inscriptions lettre issues du mur sur 4 semaines (bruyant).
- **Durée** : 4 semaines ; indicateurs faibles, lire en complément de B (même événement `lettre-envoi`, à distinguer par origine si l'événement le permet [À VÉRIFIER]).

### E. Lettre du mois comme pont vers l'abonnement (préparation, pas de mesure)
- **Hypothèse** : le lecteur qui donne son adresse revient parce que la lettre lui rend un service, puis passe à Premium par une étape de parcours réservée (choix du 25/10) et le PS à 1,99 € pour les inscrits par adresse.
- **Changement** : aucun nouveau texte maintenant ; vérifier que le lien de fin de chaque lettre mène vers une étape réservée liée au sujet, et poser un paramètre de source sur ce lien pour que `abonnement-vu` dise d'où il vient [À VÉRIFIER : la spec écarte les liens suivis ; un paramètre de source n'est pas un pixel d'ouverture].
- **Indicateur** : `abonnement-vu` avec source lettre ; sinon aucun.
- **Seuil et durée** : non mesurable avant plusieurs dizaines d'inscrits ; premier regard à 3 mois, avec les inscrits cumulés [HYPOTHÈSE : seuil de 50 inscrits avant de lire un taux].

## 5. Ce qu'il ne faut pas faire maintenant

1. **Toucher au prix** (1,99 €/mois, 16,99 €/an) : choix du 24/10, et un prix ne se juge pas sur 19 visites d'offre. Baisser encore ne change pas le fait que personne n'y arrive.
2. **Créer un compte gratuit** pour « capturer » les lecteurs : supprimé le 05/10, motif confirmé par les chiffres (aucun palier intermédiaire n'apportait de valeur).
3. **Pop-up, bandeau, mur plus dur, plafond abaissé, 10 vannes gratuites réduites** : choix du 17/10 et du 14/11 (10 vannes sur au moins 5 catégories), et c'est un changement de fonction pour les visiteurs, exclu le 05/10.
4. **Autopromotion sociale** (offre, prix, lettre, « va sur le site ») : choix du 26/11, aucune exception, même pour « pousser » la lettre.
5. **Acquisition payante** : budget 0 €, CAC hors plafond (§3), public en intention de divertissement.
6. **Toucher à l'URL ou au titre de l'article blagues** hors du plan 2027 (15 au 20/12) : c'est la page n°1 SEO (choix du 29/09, 05/10). Ne pas y empiler de changement avant la lecture J+14 du 09/12.
7. **Conclure sur 1 abonnement** : ni « la page marche », ni « elle ne marche pas ». Suivre les clics.
8. **Accroche de pression** (« tu as touché la limite », rareté, fausse urgence) : écartée le 06/05. Le site vend de la valeur apprise, pas de la friction.
9. **Empiler les changements** : A, B, C, D sur la même page ou la même semaine rendent la lecture impossible. Un levier par page et par fenêtre de 4 semaines.
10. **Retirer ou rendre « plus vrai » le « 1 500+ »** : choix P0 du 03/10, hors sujet ici.

## 6. Rôle de la lettre gratuite comme pont

Ce que décrivent les sources (`founder-preferences.md` 17/10, 19/10, 25/10) :
- Lettre du mois gratuite, adresse seule, premier jeudi du mois à 8 h ; premier numéro le 05/11 ; 6 numéros préparés jusqu'au 01/04/2027. Chaque numéro : une situation, trois répliques et comment choisir (ou le décryptage d'un humoriste récent), un exercice, un lien vers un article ; barre 9/10, approuvé par Thomas, jamais généré seul. La lettre est « notre publicité » (25/10).
- Trois publics, trois versions : adresse seule (encart d'invitation Premium avec le prix, 1,99 €) ; comptes gratuits historiques (12, sans encart, lien de fin vers une étape réservée) ; abonnés Premium (version hebdomadaire réservée, ni encart ni PS).
- Pas de pop-up ni de bandeau (17/10) ; pas de bloc lettre au milieu des articles (18/10).

**Promesse recommandée** : celle du levier B, centrée sur la situation vécue, pas sur la vanne (la lettre n'est plus « la vanne du jour avec explications »).

**Séquence recommandée (sans e-mail de plus : choix du 06/11 « peu d'e-mails »)** : inscription (double confirmation existante) → numéro du mois (service rendu : une situation, trois répliques) → lien de fin vers l'étape de parcours liée → PS Premium au prix (adresse seule). Rien d'autre. Un e-mail de bienvenue spécifique à la lettre n'apparaît pas dans les sources que j'ai lues [MANQUE : à vérifier avec @copywriter ; s'il n'existe pas, ne pas en créer sans l'accord de Thomas vu sa consigne sur le volume].

**Ce que les sources ne disent pas** : nombre d'inscrits à la lettre aujourd'hui (la page admin existe, je n'ai pas relevé le chiffre), taux de clic des liens de lettre (Resend sans suivi par choix), origine des inscriptions. Sans ces trois données, le pont lettre vers abonnement ne se mesure pas : c'est la raison pour laquelle E n'a ni seuil ni score.

La spec `lettre-hebdo-premium-s21.md` (hebdo = fiche du carnet recopiée) est **périmée** sur ce point depuis le 25/10 ; ne pas s'y fier pour la séquence.

## 7. Manques à combler avant de relire les résultats

1. Événements du parcours d'essai (entrée, fin d'étape 1) : à confirmer dans Umami, sinon à ajouter.
2. Ce qui se passe après le clic `demo-fiche` (21 clics) : non documenté dans le relevé.
3. Nombre d'inscrits à la lettre et origine des inscriptions.
4. Découpage des événements par page d'origine : le relevé donne des totaux, pas de croisement page x événement.
5. Date réelle de déploiement du lot 1 SEO (pour caler J+14 / J+28).

## Handoff → @orchestrator
- Fichier produit : `/home/user/Marrant/docs/growth/conversion-recos-2026-12-07.md`
- Décisions proposées (pas encore validées) : goulot = intention en amont, pas la page d'offre ; micro-conversions = étape 1 gratuite (apprentissage), lettre du mois et retour (divertissement) ; pas de compte gratuit ; 5 leviers A, D, B, C, E.
- Points d'attention : B18 (bloc lettre au milieu) en contradiction apparente avec les données, à vérifier dans le code ; @ux travaille en parallèle sur les écrans : lui transmettre A, B, C, D comme contraintes de mesure, pas comme maquettes ; tout texte proposé passe relecture à l'aveugle puis go de Thomas.

