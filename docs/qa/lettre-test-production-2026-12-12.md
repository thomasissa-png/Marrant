# Lettre gratuite : test d'inscription réelle en production (QA, 12/12/2026)

Go de Thomas pour UNE inscription de test en production, rien d'autre. Suite de `docs/qa/lettre-formulaire-2026-12-07.md` (tout testé sauf l'envoi réel) et de `docs/marrant/bilan-j14-s27.md` (« Il manque : un test d'envoi réel de la lettre en production »).

## Verdict

**Le parcours de la lettre marche de bout en bout en production, de l'inscription à la désinscription.** Formulaire du milieu d'un article, POST `/api/newsletter` (200), e-mail de confirmation remis par Resend (`delivered`), lien, bouton « Confirmer mon adresse » (303 vers `/lettre?statut=confirmee&mesure=1&emplacement=article`), `lettre-confirmee` enregistré dans Umami ; puis le 13/12, réinscription (200, e-mail « Tu reçois déjà la lettre » remis avec le lien de désinscription), bouton « Me désinscrire » (303 vers `/lettre?statut=desinscrit`). Zéro erreur JS. **État final : UNSUBSCRIBED** (déduit des réponses du serveur, non lu en base faute d'accès, Anomalie 1).

Déroulé en trois temps :
- 12/12 09:31-09:32 : inscription jusqu'à la page du bouton ; arrêt avant le clic, faute de voie de désinscription (le jeton de désinscription n'est dans aucun e-mail à ce stade : l'e-mail de confirmation ne contient que le lien de confirmation, `config/textes/lettre-s21.ts` l. 198-216).
- 12/12 09:36 : clic de confirmation, sur instruction de la session principale, une fois trouvée la voie normale : une adresse CONFIRMED qui se réinscrit reçoit l'e-mail « déjà inscrit » avec le lien de désinscription (`lib/lettre/inscription.ts` l. 150-155), 24 h au plus tôt après le dernier e-mail (`LETTRE_DEJA_INSCRIT_HEURES`, `config/lettre.ts` l. 114).
- 13/12 09:42 : réinscription, e-mail « déjà inscrit », désinscription.

## Adresse de test

`delivered+lettre-test-20261212@resend.dev` : adresse de test officielle de Resend, qui simule une remise réussie (pas de rebond, pas de plainte, aucun effet sur la réputation d'envoi du domaine). Le libellé après `+` est accepté par Resend pour distinguer les tests. Ce n'est l'adresse d'aucune personne. Source : https://resend.com/docs/knowledge-base/what-email-addresses-to-use-for-testing

Avant le test [LIVE, lecture API Resend] : aucun e-mail vers `resend.dev` dans les 50 derniers envois du compte.

## Étapes (heures UTC, 12/12/2026)

Navigateur : Chrome 131 sans interface, 1280 x 900, agent utilisateur de Chrome standard (celui de Chrome sans interface est classé robot par Umami et n'aurait rien enregistré). Aucune requête interceptée ni simulée. Scripts : `etape1-inscription.cjs` et `etape2-lien.cjs` dans le dossier temporaire de la session.

| Heure | Étape | Résultat | Preuve |
|---|---|---|---|
| 09:31:46 | Ouverture de `/blog/meilleures-blagues-droles-2026` | HTTP 200, 2 blocs lettre (milieu, fin) | [LIVE] |
| 09:31:49 | Bloc du milieu à l'écran | `lettre-vu` + `blog-lettre-vu` partis | [LIVE] |
| 09:31:52 | Adresse saisie, case cochée | `lettre-focus` parti | capture 1 |
| 09:31:52.417 | Clic « Envoie-moi la lettre » | `lettre-envoi` + `blog-lettre-envoi` partis avant le POST (conforme au code) ; corps `{"email":"delivered+lettre-test-20261212@resend.dev","consent":true,"emplacement":"article","slug":"meilleures-blagues-droles-2026","site-web":""}` | [LIVE] |
| 09:31:53.197 | Réponse du serveur | **HTTP 200 `{"ok":true}` en 729 ms** | [LIVE] |
| 09:31:53.206 | Écran du bloc | « Regarde ta boîte mail. », renvoi dans 57 s, « Mauvaise adresse ? La corriger » | capture 2 |
| 09:31:53.232 | E-mail créé chez Resend | id `01a26998-3799-75f2-b1d0-576b585cba7e`, de `noreply@deviens-marrant.fr`, réponse à `contact@deviens-marrant.fr`, objet « Une dernière étape pour recevoir la lettre », **dernier événement `delivered`**, envoyé par Amazon SES (`message_id` `…@eu-west-1.amazonses.com`) | [LIVE, API Resend en lecture] |
| 09:32:2x | Lecture du contenu de l'e-mail | texte seul (pas de HTML), conforme au texte du code ; lien `https://deviens-marrant.fr/lettre/confirmer?token=<jeton>` | [LIVE, API Resend en lecture] |
| 09:32:28 | Ouverture du lien de l'e-mail | HTTP 200 sur `/lettre/confirmer`, titre « Dernière étape. », bouton « Confirmer mon adresse » visible et actif, formulaire vers `/api/newsletter/confirm/<jeton>` ; aucune requête autre que GET vers le site (la page n'écrit rien) | capture 3 |
| 09:32:31 | Mesure de la page du bouton | 1 page vue Umami, **jeton retiré de l'URL envoyée à Umami** (`/lettre/confirmer` sans paramètre) | [LIVE] |
| 09:32:42 | Contrôle Umami | les 8 événements sont enregistrés (tableau ci-dessous) | [LIVE, API Umami en lecture] |
| 09:35 | Contrôle avant confirmation : prochaine lettre du mois | la lettre de décembre est partie le 03/12 (19 e-mails « Alors, il te plaît, ce pull tricoté main ? » dans le journal Resend) ; prochain envoi = premier jeudi de janvier, 07/01/2027 à 8 h Paris (`lib/lettre/envoi.ts` l. 5). Rien ne part vers l'adresse confirmée avant la désinscription du 13/12 | [LIVE, API Resend en lecture + STATIQUE] |
| 09:36:06 | Réouverture du lien de l'e-mail (relu via l'API Resend) | `/lettre/confirmer`, bouton visible | [LIVE] |
| 09:36:08.117 | **Clic « Confirmer mon adresse »** | POST `/api/newsletter/confirm/<jeton>` | [LIVE] |
| 09:36:08.488 | Réponse du serveur | **303 vers `/lettre?statut=confirmee&mesure=1&emplacement=article`** : `confirmerLettre` a trouvé le jeton et l'adresse n'est pas dans la liste d'exclusion (sinon pas de `mesure=1`) | [LIVE] |
| 09:36:08 | Page d'arrivée | « C’est bon, c’est confirmé. », lien vers la vanne du jour, aperçu du dernier numéro | capture 4 |
| 09:36:09 | Mesure | **`lettre-confirmee` `{emplacement: article}`** parti, puis enregistré dans Umami (contrôle API vers 09:36:30) | [LIVE] |
| 13/12 09:42 | Désinscription | **faite**, voir « Désinscription du 13/12 » | — |

Statuts en base : **non lus** (pas d'accès). PENDING après l'inscription : l'e-mail de confirmation ne part qu'après la création de la ligne (`lib/lettre/inscription.ts` l. 121-145), et un e-mail de confirmation (et non « déjà inscrit ») prouve que l'adresse était nouvelle. CONFIRMED après le clic : la redirection `statut=confirmee` n'est produite qu'après la mise à jour PENDING → CONFIRMED sans erreur (`confirmerLettre`, l. 196-207 ; une erreur aurait donné `statut=erreur`). [STATIQUE + déduction des réponses LIVE]

Captures relues : `docs/captures/lettre-test-prod-2026-12-12/1-formulaire-rempli.png`, `2-succes.png`, `3-page-confirmer.png`, `4-confirmee.png`, `5-reinscription-rempli.png`, `6-reinscription-succes.png`, `7-desinscrit.png`. Rien de tronqué ni de chevauché. Détails sans gravité : le bloc garde sa hauteur après envoi (vide d'environ 100 px sous les liens) ; sur `/lettre?statut=confirmee`, le bouton d'en-tête « Tout ouvrir · 1,99 €/mois » n'apparaît pas (présent sur `/lettre/confirmer`) : cause non recherchée (hors mission), à regarder par @fullstack si ce n'est pas voulu.

## Événements Umami de test (à retirer de la lecture des chiffres)

**Total à retirer : 30 événements** (11 le 12/12, 19 le 13/12 : voir « Deux exécutions simultanées le 13/12 ») ; le décompte ci-dessous de 27, écrit à 09:43, ne voyait pas encore les derniers événements de la seconde exécution. Ancien total, tous pays US, navigateur chrome, appareil laptop : 11 le 12/12 (ci-dessous) et 16 le 13/12 (plus bas).

**12/12/2026, 11 événements de 09:31:47 à 09:36:09 UTC**, 3 visites (sessions `65faacd9…`, `26b4c36a…`, `06b04055…`).

| Heure UTC | Événement | Données |
|---|---|---|
| 09:31:47 | page vue | `/blog/meilleures-blagues-droles-2026` |
| 09:31:49 | `blog-scroll` | palier 25 |
| 09:31:49 | `lettre-vu` | article, milieu |
| 09:31:49 | `blog-lettre-vu` | milieu |
| 09:31:52 | `lettre-focus` | article, milieu |
| 09:31:52 | `lettre-envoi` | article, milieu |
| 09:31:52 | `blog-lettre-envoi` | milieu |
| 09:32:31 | page vue | `/lettre/confirmer` |
| 09:36:06 | page vue | `/lettre/confirmer` |
| 09:36:08 | page vue | `/lettre?statut=confirmee&mesure=1&emplacement=article` |
| 09:36:09 | `lettre-confirmee` | article |

**Attention pour @data-analyst** : ce `lettre-envoi` / `blog-lettre-envoi` est le premier compté depuis un article et ce `lettre-confirmee` le premier du site depuis au moins le 09/11 (API Umami, 09/11 → 12/12 09:35 UTC : `lettre-envoi` 2 dont celui-ci et celui du quiz, `lettre-focus` 1 = celui-ci, `lettre-confirmee` 0 avant le test). Ce n'est PAS une inscription réelle : les retirer de toute lecture (bilan J+28 du 23/12 compris).

**13/12/2026, 16 événements de 09:42:22 à 09:42:51 UTC** (API Umami relue à 09:43), tous sur `/blog/meilleures-blagues-droles-2026` sauf les 2 derniers :

| Heure UTC | Événements | Sessions |
|---|---|---|
| 09:42:22 à 09:42:27 | page vue, `blog-scroll`, `lettre-vu`, `blog-lettre-vu`, `lettre-focus`, `lettre-envoi`, `blog-lettre-envoi` (7, ceux de mon navigateur, tous acceptés en 200) | `ea2af330…` |
| 09:42:24 à 09:42:29 | les mêmes 7 en double, 1 à 2 s plus tard (page vue, `lettre-vu`, `blog-scroll`, `blog-lettre-vu`, `lettre-focus`, `lettre-envoi`, `blog-lettre-envoi`) | 6 sessions différentes : `368ff6a8…`, `57aa8410…`, `fab9d91c…`, `15e97f04…`, `f46c99a7…`, `24e6e21e…` |
| 09:42:49, 09:42:51 | 2 pages vues : `/lettre/desinscrire`, `/lettre?statut=desinscrit` | `78672a57…` |

Les 7 doublons : mon navigateur n'a envoyé chaque événement qu'une fois. Origine non établie : soit une autre session a lancé la même réinscription au même moment (son POST serait alors tombé dans le délai de 60 s, `trop-tot` : 200 sans e-mail, ce qui colle avec un seul e-mail chez Resend), soit un double relais de mes requêtes par le proxy de sortie (adresses IP différentes, donc sessions différentes). À éclaircir par la session principale. Dans les deux cas, ce sont des événements de test à retirer. Ne pas retirer la session `5659de68…` (FR, 09:41, `jeu-de-mots-drole`) : visiteur réel.

Sur le 13/12 également : `lettre-envoi` et `blog-lettre-envoi` comptés 2 fois chacun, `lettre-focus` 2 fois : aucun n'est réel.

## Désinscription du 13/12/2026 (heures UTC)

Contrôle préalable [LIVE, API Resend en lecture, 09:41] : aucun envoi vers l'adresse de test depuis le 12/12 09:31:53 (journal complet jusqu'au 14/11, 47 e-mails). Personne n'avait fait la réinscription : je l'ai faite.

| Heure | Étape | Résultat | Preuve |
|---|---|---|---|
| 09:42:20 | Ouverture de `/blog/meilleures-blagues-droles-2026` | HTTP 200, 2 blocs lettre | [LIVE] |
| 09:42:26.938 | Réinscription par le bloc du milieu (même adresse, case cochée) | POST `/api/newsletter` | capture 5 |
| 09:42:27.679 | Réponse du serveur | **HTTP 200 `{"ok":true}` en 690 ms** (même réponse qu'une inscription neuve : anti-fuite conforme), écran « Regarde ta boîte mail. » | capture 6 |
| 09:42:27.729 | E-mail « déjà inscrit » chez Resend | id `01a26ec8-420c-757a-a5af-4643abc2eaf3`, objet « Tu reçois déjà la lettre », **`delivered`**, texte conforme au code, lien `https://deviens-marrant.fr/lettre/desinscrire?token=<jeton>` en pied | [LIVE, API Resend en lecture] |
| 09:42:48 | Ouverture du lien | `/lettre/desinscrire`, bouton « Me désinscrire » présent | [LIVE] |
| 09:42:50.675 | **Clic « Me désinscrire »** | POST `/api/newsletter/unsubscribe/<jeton>` | [LIVE] |
| 09:42:51.143 | Réponse du serveur | **303 vers `/lettre?statut=desinscrit`** | [LIVE] |
| 09:42:51 | Page d'arrivée | « C’est fait, tu ne recevras plus la lettre. », lien « Mauvais bouton ? Te réinscrire » | capture 7 |
| 09:43:09 | Contrôle Resend | aucun autre envoi vers l'adresse de test après 09:42:27 | [LIVE] |

0 erreur JS sur les deux étapes. Le jeton de désinscription n'est pas transmis à Umami (page vue `/lettre/desinscrire` sans paramètre).

**Non vérifiable par l'API Resend** : les en-têtes `List-Unsubscribe` / `List-Unsubscribe-Post` de l'e-mail « déjà inscrit » (l'API ne renvoie pas les en-têtes). Ils sont posés par le code (`enTetesDesinscription`, `lib/lettre/inscription.ts` l. 80-85) [STATIQUE].

## État final

- Adresse `delivered+lettre-test-20261212@resend.dev` : **UNSUBSCRIBED** (déduit, non lu en base) : la redirection `statut=desinscrit` n'est produite que si `desinscrireLettre` a trouvé le jeton et écrit le statut sans erreur (sinon `statut=invalide` ou `statut=erreur`, `app/api/newsletter/unsubscribe/[token]/route.ts`). Elle ne recevra plus rien : l'envoi ne vise que les CONFIRMED (`lib/lettre/envoi.ts` l. 492). L'empreinte d'IP est effacée ; adresse, dates et version du consentement restent 3 ans (trace légale L4), puis effacement par l'entretien quotidien. [STATIQUE + déduction des réponses LIVE]
- Écritures en production, toutes faites par le parcours du site : 1 ligne `NewsletterSubscriber` (PENDING le 12/12 09:31, CONFIRMED le 12/12 09:36, `confirmationSentAt` mis à jour le 13/12 09:42, UNSUBSCRIBED le 13/12 09:42), lignes du limiteur (`lettre-ip`, `lettre-email`, 2 par POST, expirent seules), 2 e-mails Resend vers l'adresse de test. Aucune écriture directe en base, pas de déploiement, Stripe ni DNS. Aucun serveur local lancé.
- Lecture en base pour confirmer : possible dès qu'un accès à la vraie base de production est fourni (Anomalie 1) : `SELECT status, "unsubscribedAt", "ipAddress" IS NULL FROM "NewsletterSubscriber" WHERE email = 'delivered+lettre-test-20261212@resend.dev'`, attendu `UNSUBSCRIBED`, 13/12 09:42, `true`.

## Anomalies

1. **`NEON_DATABASE_URL` de la session ne pointe PAS sur la base de Marrant.**
   - Hôte `ep-calm-recipe-b1utipvq` (eu-central-1) : 37 tables (`users`, `rte_daily`, `weather_cache`, `sms_logs`…), aucune table `NewsletterSubscriber`.
   - La production lit `ep-icy-moon-b1jcd6ye` (Hyperdrive `marrant-neon` `fab86e8a`, origine lue par l'API Cloudflare en lecture).
   - `REPLIT_DATABASE_URL` pointe sur un troisième hôte (`ep-round-wildflower-aijaq8y1`, us-east-1).
   - Le runbook (`docs/infra/lancement-s26-runbook.md` l. 15) dit le contraire (« `NEON_DATABASE_URL` = même hôte que l'Hyperdrive ») : tout script « lecture seule » lancé avec cette variable (`tableau-abonnes.ts`, exporteurs, contrôles d'infra) lit aujourd'hui une autre base, sans erreur visible si les tables portent le même nom. À corriger dans la configuration de la session (Thomas), puis à revérifier par comparaison d'hôte avec l'Hyperdrive.
   - Seules des lectures ont touché cette base (une requête d'essai, la liste des tables, deux requêtes en échec sur la table absente).
2. **Aucun jeton de désinscription dans l'e-mail de confirmation.** Normal (rien n'est envoyé avant confirmation), mais un test de bout en bout en production impose soit une lecture de la base, soit le détour de 24 h par « déjà inscrit ». Pas un défaut.
3. **Doublons Umami du 13/12** (voir « Événements Umami de test ») : 7 événements reçus en double sous 6 sessions différentes ; origine non établie.
4. **En-têtes `List-Unsubscribe` non vérifiables par l'API Resend** (elle ne les renvoie pas). Code [STATIQUE] seulement ; vérifiable sur un vrai e-mail reçu (Gmail, « Afficher l'original »).
5. Le bouton d'en-tête « Tout ouvrir · 1,99 €/mois » est absent de `/lettre?statut=confirmee` (capture 4). Non vérifié s'il est voulu.
6. Mineur : 0 erreur JS ; POST d'inscription en 729 ms, confirmation en 371 ms, réinscription en 690 ms, désinscription en 468 ms.


## Deux exécutions simultanées le 13/12 (ajout de la session DM69, 13/12 vers 09:50 UTC)

**Origine des doublons (Anomalie 3) établie.** La même tâche programmée « fin du test lettre » a tourné le 13/12 vers 09:40 UTC dans deux sessions Claude : celle qui a écrit ce fichier (`session_012KNW65m1eswDNoskXtLJuJ`, commit `00922be9`) et la session DM69 (`session_012PS7SqH24Ww5mFtptrmQ25`, via @qa). Les deux ont suivi le même déroulé à quelques secondes d'écart ; il n'y a eu aucune intervention extérieure.

Seconde exécution (DM69), heures UTC :
- 09:42:29.080 : clic « Envoie-moi la lettre » ; 200 `{"ok":true}` en 769 ms. Aucun nouvel e-mail : le seul e-mail « déjà inscrit » (id `01a26ec8-420c-757a-a5af-4643abc2eaf3`, 09:42:27.729, `delivered`) vient de la première exécution ; la seconde réinscription est tombée dans le délai de renvoi de 60 s (comportement voulu).
- 09:43:19.9 : ouverture du même lien de désinscription (lu dans l'API Resend) ; page « Arrêter la lettre ? ».
- 09:43:22.998 : clic unique « Me désinscrire » ; **303 vers `/lettre?statut=desinscrit`** en 265 ms. Deuxième clic au total sur la route, déjà passée en UNSUBSCRIBED par la première exécution vers 09:42:51 : sans effet de plus (route idempotente).
- 09:44:13 : réouverture GET de la page d'arrivée pour la capture : bandeau « C’est fait, tu ne recevras plus la lettre. », **aucun `h1` sur la page** (Anomalie 4 ci-dessous).
- Umami : 19 événements de test le 13/12, de 09:42:22 à 09:44:14 UTC (9 de la première exécution, 10 de la seconde). À retirer de toute lecture, bilan J+28 du 23/12 compris (@data-analyst).
- Captures de la seconde exécution : `5-reinscription-session2.png`, `6-page-desinscrire-session2.png`, `7-desinscrit-session2.png`.
- Aucune autre écriture : ni base, ni déploiement, ni Stripe, ni DNS ; aucune clé ni aucun jeton affiché ou commité.

**Anomalie 4 (nouvelle, pour @fullstack, non bloquante).** `/lettre?statut=desinscrit` n'a pas de titre `h1` (le bandeau est un `role="status"`). Sans gravité pour l'abonné ; à regarder pour l'accessibilité et le référencement de la page.

**Leçon.** Une tâche programmée existait en double, dans deux sessions. Avant toute tâche qui écrit en production, vérifier qu'elle n'existe que dans une seule session.
