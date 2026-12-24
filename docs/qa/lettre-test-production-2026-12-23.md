# Lettre gratuite : test d'inscription réelle sur le bloc unique (QA, 23/12/2026)

Go de Thomas (23/12) pour UNE inscription de test en production sur le nouveau bloc lettre du chantier 2 (bloc unique vers 55 % des articles CATALOGUE, variante Umami `extrait-v2`, en ligne depuis le 12/12 13:32 UTC, jamais testé en production). Même méthode que `docs/qa/lettre-test-production-2026-12-12.md`. Rien d'autre en production.

## Verdict

**PASS. Le bloc unique marche de bout en bout en production, en mobile 390 px, de l'inscription à la confirmation.** Un seul bloc lettre sans case sur `/blog/voeux-drole-nouvelle-annee`, POST `/api/newsletter` (200 `{"ok":true}`, corps avec `formule: "ligne"`), écran « Regarde ta boîte mail. » à hauteur strictement identique (371,6 px avant et après), e-mail « Une dernière étape pour recevoir la lettre » remis par Resend (`delivered`), lien, bouton « Confirmer mon adresse » (303 vers `/lettre?statut=confirmee&mesure=1&emplacement=article`), 12 événements Umami partis et 12 enregistrés (aucun doublon), `variante: extrait-v2` stockée sur `lettre-vu` et `lettre-envoi`. **Zéro erreur JS.**

**État final de l'adresse de test (24/12/2026 09:10:20 UTC) : désinscrite** (déduit de la redirection 303 vers `/lettre?statut=desinscrit` et du bandeau « C’est fait, tu ne recevras plus la lettre. », non lu en base). Elle ne recevra pas la lettre de janvier. Détail dans « Désinscription : résultat (24/12) » plus bas.

Avant le 24/12 : CONFIRMED depuis le 23/12 09:00:39 UTC.

## Adresse de test

`delivered+lettre-test-20261223@resend.dev` : adresse de test officielle de Resend (remise simulée, aucun effet sur la réputation d'envoi). Ce n'est l'adresse d'aucune personne.

Avant le test [LIVE, API Resend en lecture, 08:58:55 UTC] : 51 derniers envois (du 26/11 au 23/12 06:30) ; vers `resend.dev`, seulement les 2 e-mails du test du 12-13/12 (adresse `…20261212`). Aucun envoi vers `…20261223`.

Une seule exécution [LIVE] : aucun processus Chromium ni Node en cours avant le lancement (`ps`), un seul lancement de chaque script. Les clés de la session n'ont servi qu'à des GET (Resend, Umami). Aucun serveur local lancé.

## Étapes (heures UTC, 23/12/2026)

Navigateur : Chromium de Playwright sans interface (`chromium.launch()` sans option), **390 x 844**, `isMobile`, tactile, agent utilisateur de Chrome 131 Android standard (Umami : chrome / mobile / Android OS). Aucune requête interceptée ni simulée. Scripts `etape1-inscription.cjs` et `etape2-confirmer.cjs` dans le dossier temporaire de la session.

| Heure | Étape | Résultat | Preuve |
|---|---|---|---|
| 08:58:59 | GET de l'article (curl, avant) | HTTP 200 ; 1 seul `<form>` lettre (`lettre-article-unique-formulaire`), 0 case, `extrait-v2`, extrait « Tu as vu grand. Je vais grandir pour lui. », ligne « Une lettre par mois, tu arrêtes quand tu veux. » | [LIVE] |
| 08:59:47.667 | Ouverture de `/blog/voeux-drole-nouvelle-annee` | HTTP 200 | [LIVE] |
| 08:59:53 | Contrôle DOM | **1 bloc lettre**, 0 case, `data-lettre-variante="extrait-v2"`, position `milieu`, haut du bloc à 5 921 px sur 14 569 (41 % de la page entière, pied et « À lire ensuite » compris ; part du texte de l'article non mesurée) | [LIVE] |
| 08:59:54 à 08:59:56 | Défilement jusqu'au bloc | `blog-scroll` 25 et 50, `blog-cta-vu`, `lettre-vu`, `blog-lettre-vu` partis (200) | [LIVE] |
| 08:59:58.114 | Bloc à l'écran | hauteur **371,6 px** | capture 1 |
| 08:59:58.289 | Toucher du champ, saisie | `lettre-focus` parti | capture 2 |
| 08:59:59.211 | Toucher « Envoie-moi la lettre » | `lettre-envoi` + `blog-lettre-envoi` partis avant le POST (conforme au code) ; corps `{"email":"delivered+lettre-test-20261223@resend.dev","consent":true,"emplacement":"article","slug":"voeux-drole-nouvelle-annee","formule":"ligne","site-web":""}` | [LIVE] |
| 09:00:00.390 | Réponse du serveur | **HTTP 200 `{"ok":true}`** en 1,18 s | [LIVE] |
| 09:00:00.410 | Écran du bloc | « Regarde ta boîte mail. » remplace tout le bloc, renvoi dans 60 s, « Mauvaise adresse ? La corriger » | capture 3 |
| 09:00:01.025 | Hauteur après envoi | **371,6 px, écart 0,0 px** (conforme à la spec : hauteur de l'état initial) | [LIVE] |
| 09:00:03.920 | E-mail créé chez Resend | id `01a2a220-fbcb-734e-bafe-952abf712ce2`, de `noreply@deviens-marrant.fr`, réponse à `contact@deviens-marrant.fr`, objet « Une dernière étape pour recevoir la lettre », **`delivered`** (lu à 09:00:13 et 09:02:17) | [LIVE, API Resend en lecture] |
| 09:00:13 | Contenu de l'e-mail | texte seul, conforme au texte du code ; lien `https://deviens-marrant.fr/lettre/confirmer?token=<jeton>`, « valable 7 jours » | [LIVE, API Resend en lecture] |
| 09:00:34.782 | Ouverture du lien | HTTP 200, H1 « Dernière étape. », bouton « Confirmer mon adresse » visible et actif ; aucune requête autre que GET vers le site | capture 4 |
| 09:00:36.894 | Mesure de la page | page vue `/lettre/confirmer` **sans le jeton** | [LIVE] |
| 09:00:39.543 | **Toucher « Confirmer mon adresse »** | POST `/api/newsletter/confirm/<jeton>` | [LIVE] |
| 09:00:39.969 | Réponse du serveur | **303 vers `/lettre?statut=confirmee&mesure=1&emplacement=article`** en 373 ms | [LIVE] |
| 09:00:40 | Page d'arrivée | « C’est bon, c’est confirmé. », lien vers la vanne du jour, aperçu du dernier numéro | capture 5 |
| 09:00:40.542 | Mesure | **`lettre-confirmee` `{emplacement: article}`** parti (200) | [LIVE] |
| 09:01:43 | Contrôle Umami | 12 événements enregistrés, autant que partis (tableau ci-dessous) | [LIVE, API Umami en lecture] |
| 09:02:17 | Contrôle Resend | aucun autre envoi vers l'adresse de test | [LIVE, API Resend en lecture] |

Zéro erreur JS sur les deux étapes (aucun `pageerror`, aucune erreur console, aucune requête en échec).

Captures relues (`docs/captures/lettre-test-production-2026-12-23/`) : `1-bloc-initial.png`, `2-formulaire-rempli.png`, `3-succes.png`, `3b-succes-ecran.png`, `4-page-confirmer.png`, `5-confirmee.png`, `5b-confirmee-page-entiere.png`. Rien de tronqué ni de chevauché ; le champ fait défiler l'adresse longue (début masqué pendant la saisie, normal). Écran de succès : texte centré dans le bloc, marge basse un peu plus grande que la haute (environ 90 px contre 82, à l'œil sur la capture, non mesuré au DOM).

## Événements Umami de test (à retirer de la lecture des chiffres)

**23/12/2026, 12 événements de 08:59:51 à 09:00:40 UTC**, tous pays US, navigateur chrome, appareil mobile, Android OS, **10 sessions** (voir Anomalie 1). Fenêtre 08:55 à 09:01:43 : aucun autre événement, tout est de ce test.

| Heure UTC | Événement | Données | Session |
|---|---|---|---|
| 08:59:51 | page vue | `/blog/voeux-drole-nouvelle-annee` | `27e2b712…` |
| 08:59:54 | `blog-scroll` | slug, palier 25 | `737e5c80…` |
| 08:59:54 | `blog-cta-vu` | slug, position `milieu-1`, parcours `machine-a-cafe`, fiche | `737e5c80…` |
| 08:59:55 | `blog-scroll` | slug, palier 50 | `e8000a35…` |
| 08:59:55 | `lettre-vu` | article, slug, milieu, **variante `extrait-v2`** | `fc3cd5c8…` |
| 08:59:55 | `blog-lettre-vu` | slug, milieu, variante `extrait-v2` | `e7be53e8…` |
| 08:59:58 | `lettre-focus` | article, slug, milieu | `d79b6f6d…` |
| 08:59:59 | `lettre-envoi` | article, slug, milieu, **variante `extrait-v2`** | `791993e8…` |
| 08:59:59 | `blog-lettre-envoi` | slug, milieu, variante `extrait-v2` | `d8496d61…` |
| 09:00:37 | page vue | `/lettre/confirmer` | `737e5c80…` |
| 09:00:40 | page vue | `/lettre?statut=confirmee&mesure=1&emplacement=article` | `7c0bdcd2…` |
| 09:00:40 | `lettre-confirmee` | article | `3da2c825…` |

**Pour @data-analyst (revue du samedi, bilans)** : du 12/12 13:32 au 23/12 08:59 UTC, avant ce test, l'API Umami compte 16 `lettre-vu` `extrait-v2`, 2 `lettre-envoi` article (ce sont les 2 du test du 13/12 sur `meilleures-blagues-droles-2026`, déjà à retirer) et 0 `lettre-confirmee`. **Le bloc unique n'avait donc encore aucune inscription réelle** : les `lettre-envoi` / `blog-lettre-envoi` `extrait-v2` et le `lettre-confirmee` du 23/12 sont les premiers, et ne sont PAS réels. Retirer aussi les 10 sessions (visiteurs) et 3 pages vues de toute lecture de trafic.

## Désinscription (à faire par la session, pas avant le 24/12 09:01 UTC)

Le serveur n'envoie l'e-mail « déjà inscrit » (le seul qui porte le lien de désinscription) qu'à une adresse CONFIRMED dont le dernier envoi a plus de 24 h (`LETTRE_DEJA_INSCRIT_HEURES = 24`, `config/lettre.ts` l. 142 ; `lib/lettre/inscription.ts` l. 158-163). `confirmationSentAt` a été écrit à la création de la ligne, entre 08:59:59.3 et 09:00:00.4 UTC ; la confirmation ne le change pas. **Heure à partir de laquelle c'est possible : 24/12/2026 09:01 UTC (10:01 Paris).** Plus tôt, la réponse est la même (200 `{"ok":true}`, écran « Regarde ta boîte mail ») mais aucun e-mail ne part (`plafond`) : se fier à Resend, pas à l'écran.

Pas à pas :
1. Vérifier qu'une seule session a la tâche (leçon du 13/12 : deux exécutions simultanées ont doublé les événements) ; `ps` sans Chromium en cours.
2. Lecture Resend (GET) : aucun envoi vers `delivered+lettre-test-20261223@resend.dev` depuis le 23/12 09:00:03.
3. Chromium 390 px, agent utilisateur Chrome standard, aucune interception. Ouvrir `/lettre` et réinscrire la même adresse par son formulaire (emplacement `page`, nouveau contexte de navigateur sans `dm-lettre` en stockage local, pour ne pas ajouter de `lettre-envoi` `extrait-v2` à la variante mesurée) ; à défaut, le bloc de `/blog/voeux-drole-nouvelle-annee`. Attendu : 200 `{"ok":true}`, « Regarde ta boîte mail ».
4. Lecture Resend : un e-mail « Tu reçois déjà la lettre », `delivered`, lien `https://deviens-marrant.fr/lettre/desinscrire?token=<jeton>` en pied.
5. Ouvrir ce lien (page « Arrêter la lettre ? »), toucher une seule fois « Me désinscrire ». Attendu : POST `/api/newsletter/unsubscribe/<jeton>`, **303 vers `/lettre?statut=desinscrit`**, bandeau « C’est fait, tu ne recevras plus la lettre. ».
6. Lecture Resend : aucun autre envoi ; lecture Umami : lister les événements de test de cette étape et les ajouter à ce rapport.

Si rien n'est fait avant le 07/01/2027 à 8 h Paris, la lettre de janvier part aussi vers l'adresse de test (sans dommage, mais compte comme un envoi).

## Désinscription : résultat (24/12/2026, PASS)

Go de Thomas du 23/12, une seule exécution [LIVE]. `date -u` : 09:08:48 (après 09:01). Aucun processus Chromium avant chaque lancement, un seul lancement de chaque script (`etape1.cjs`, `etape2.cjs`, dossier temporaire de la session). Chromium de Playwright sans interface (`chromium.launch()` sans option, sans trace), 390 x 844, `isMobile`, tactile, Chrome 131 Android, nouveau contexte (aucune clé `dm-lettre` en stockage local), aucune requête interceptée. Clés Resend et Umami : GET seulement. Aucun serveur local, aucun accès base, aucun autre formulaire.

| Heure UTC | Étape | Résultat | Preuve |
|---|---|---|---|
| 09:09:05 | Lecture Resend avant | 20 derniers envois : vers l'adresse de test, seulement l'e-mail du 23/12 09:00:03 | [LIVE, API Resend en lecture] |
| 09:09:33.419 | Ouverture de `/lettre` | HTTP 200, formulaire `lettre-page-formulaire` (emplacement `page`, case de consentement cochée) | [LIVE] |
| 09:09:34.232 | Toucher « Envoie-moi la lettre » | POST `/api/newsletter`, corps `{"email":"delivered+lettre-test-20261223@resend.dev","consent":true,"emplacement":"page","site-web":""}` | [LIVE] |
| 09:09:36.709 | Réponse du serveur | **HTTP 200 `{"ok":true}`** en 2,5 s ; écran « Regarde ta boîte mail. » (même texte qu'une vraie inscription, pas d'énumération) | [LIVE] |
| 09:09:36.760 | E-mail créé chez Resend | id `01a2a750-2303-7779-bfc4-a0b89cc4371b`, de `noreply@deviens-marrant.fr`, réponse à `contact@deviens-marrant.fr`, objet « Tu reçois déjà la lettre », **`delivered`** (lu à 09:09:53 et 09:11:14) | [LIVE, API Resend en lecture] |
| 09:09:53 | Contenu de l'e-mail | texte seul ; pied « Se désinscrire : `https://deviens-marrant.fr/lettre/desinscrire?token=JqSjCZ…` » (jeton tronqué ici, non conservé) | [LIVE, API Resend en lecture] |
| 09:10:19.783 | Ouverture du lien | HTTP 200, H1 « Arrêter la lettre ? », 1 seul bouton « Me désinscrire », visible | [LIVE] |
| 09:10:19.830 | **Un seul toucher « Me désinscrire »** | POST `/api/newsletter/unsubscribe/JqSjCZ…` à 09:10:19.903 | [LIVE] |
| 09:10:20.522 | Réponse du serveur | **303, `Location: https://deviens-marrant.fr/lettre?statut=desinscrit`** en 0,6 s | [LIVE] |
| 09:10:21.903 | Page d'arrivée | bandeau **« C’est fait, tu ne recevras plus la lettre. »**, « Mauvais bouton ? Te réinscrire », aperçu du dernier numéro ; capture relue, rien de tronqué | [LIVE] |
| 09:11:10 | Contrôle Umami | 6 événements de test enregistrés, autant que partis (tableau ci-dessous) | [LIVE, API Umami en lecture] |
| 09:11:14 | Contrôle Resend | aucun autre envoi depuis 09:09:36.760 | [LIVE, API Resend en lecture] |

Zéro erreur JS sur les deux étapes (aucun `pageerror`, aucune erreur console, aucune requête en échec). La page vue de `/lettre/desinscrire` est enregistrée **sans le jeton**.

### Événements Umami de test du 24/12 (à retirer de la lecture des chiffres)

**24/12/2026, 6 événements de 09:09:31 à 09:10:21 UTC**, tous US, chrome, mobile, **6 sessions** (même cause que l'Anomalie 1). Les 6 événements FR de 09:05 à 09:07 sur `/blog/exercices-developper-humour` sont d'un vrai visiteur, pas du test.

| Heure UTC | Événement | Données | Session |
|---|---|---|---|
| 09:09:31 | page vue | `/lettre` | `a2a7926a…` |
| 09:09:31 | `lettre-vu` | emplacement `page` | `d8496d61…` (même identifiant qu'un événement du 23/12) |
| 09:09:33 | `lettre-focus` | emplacement `page` | `9d04f66e…` |
| 09:09:34 | `lettre-envoi` | emplacement `page` (**pas de `variante`** : la variante `extrait-v2` n'est pas touchée) | `e70bcfba…` |
| 09:10:17 | page vue | `/lettre/desinscrire` | `ad57a495…` |
| 09:10:21 | page vue | `/lettre?statut=desinscrit` | `5a351fe3…` |

**Pour @data-analyst** : ce `lettre-envoi` `page` du 24/12 09:09:34 n'est pas une inscription réelle (c'est une réinscription d'adresse déjà confirmée, qui n'a produit qu'un e-mail « déjà inscrit »). Retirer aussi 6 sessions et 3 pages vues du trafic.

## État et écritures en production

- 1 ligne `NewsletterSubscriber` créée par le parcours du site (PENDING 23/12 09:00, CONFIRMED 09:00:39, preuve `lettre-mensuelle-v4-ligne` attendue d'après le code, non lue en base), lignes du limiteur (expirent seules), 1 e-mail Resend vers l'adresse de test. Aucune écriture directe en base, aucun compte, aucun paiement, aucun autre formulaire, pas de déploiement, Stripe ni DNS. [LIVE pour les réponses, STATIQUE + déduction pour la base]
- 24/12 : par le parcours du site uniquement, 1 réinscription (ligne existante, envoi « déjà inscrit », lignes du limiteur) et 1 désinscription de la même ligne (09:10:20), 1 e-mail Resend vers l'adresse de test. Aucune autre écriture. Attendu en base (non lu) : statut désinscrit pour `delivered+lettre-test-20261223@resend.dev`.
- Lecture en base possible avec un accès à la vraie base (voir Anomalie 1 du 12/12) : `SELECT status, "consentText", "confirmedAt", source FROM "NewsletterSubscriber" WHERE email = 'delivered+lettre-test-20261223@resend.dev'`, attendu `CONFIRMED`, `consentText` commençant par `lettre-mensuelle-v4-ligne : `, 23/12 09:00:39.

## Anomalies

1. **Chaque événement de test crée sa propre session Umami** (12 événements, 10 sessions, toutes US). Cause probable : la sortie réseau de la session change d'adresse IP d'une requête à l'autre, et Umami calcule la session sur l'IP. Pas un défaut du site, mais un test fait depuis la session gonfle les visiteurs de 10 ; explique aussi en partie les « 6 sessions » du 13/12. Sans conséquence si les tests sont retirés par heure et par pays (US).
2. **`lettre-confirmee` ne porte ni `variante` ni `formule`** : seulement `emplacement: article`. Conforme à la liste des événements du chantier 2 (`REPLIT_ACTIONS.md`, variante sur 4 événements), mais une confirmation venue du bloc unique ne se distingue pas d'une confirmation venue des 2 blocs de `meilleures-blagues-droles-2026` / `phrases-droles-conversations`. Pour mesurer le taux de confirmation du bloc unique, @data-analyst devra rapprocher par heure, ou @fullstack ajouter la variante. À arbitrer, non bloquant.
3. Déjà vu le 12-13/12, toujours là : `/lettre?statut=confirmee` sans `h1` (bandeau `role="status"`) et sans le bouton d'en-tête « Tout ouvrir » (présent sur `/lettre/confirmer`). Pour @fullstack, non bloquant.
4. Mineur : chez Resend, l'e-mail est daté de 09:00:03.920, 3,5 s après la réponse 200 reçue par le navigateur (09:00:00.439), alors que la route attend l'envoi avant de répondre (`api/newsletter/route.ts` l. 96-104) ; le 12/12, 35 ms d'écart. Probablement l'horodatage côté Resend ; sans effet observé.
5. En-têtes `List-Unsubscribe` toujours non vérifiables par l'API Resend (rien à voir avec l'e-mail de confirmation, qui n'en a pas besoin).
