# Lettre gratuite : test d'inscription réelle en production (QA, 12/12/2026)

Go de Thomas pour UNE inscription de test en production, rien d'autre. Suite de `docs/qa/lettre-formulaire-2026-12-07.md` (tout testé sauf l'envoi réel) et de `docs/marrant/bilan-j14-s27.md` (« Il manque : un test d'envoi réel de la lettre en production »).

## Verdict

**Le parcours d'inscription marche de bout en bout en production.** Formulaire du milieu d'un article, POST `/api/newsletter` (200), e-mail de confirmation parti par Resend et remis (`delivered`), lien de l'e-mail valide, page du bouton, clic sur « Confirmer mon adresse » (303 vers `/lettre?statut=confirmee&mesure=1&emplacement=article`, « C’est bon, c’est confirmé. »), `lettre-confirmee` parti ET enregistré dans Umami. 11 événements Umami de test au total. Zéro erreur JS.

**Mise à jour du 13/12 : la désinscription est faite, le test est clos.** Réinscription par le même formulaire (200 `{"ok":true}`), e-mail « Tu reçois déjà la lettre » remis (`delivered`) avec le lien de désinscription, page « Arrêter la lettre ? », clic « Me désinscrire » : **303 vers `/lettre?statut=desinscrit`**, « C’est fait, tu ne recevras plus la lettre. ». Adresse de test **UNSUBSCRIBED** (déduit, voir « État final »). **Attention : une deuxième exécution du même test, inconnue de cette session, a tourné en même temps** (Anomalie 5) : c'est elle qui a déclenché l'e-mail « déjà inscrit » et le premier clic de désinscription ; mon clic est le second, sans effet de plus (route idempotente). 19 événements Umami de test le 13/12 (10 de cette session, 9 de l'autre exécution).

Pourquoi le détour par le 13/12 (rédigé le 12/12). Je n'ai pas d'accès en lecture à la base de production (Anomalie 1), et le jeton de désinscription n'est dans aucun e-mail envoyé à ce stade : l'e-mail de confirmation ne contient que le lien de confirmation (`config/textes/lettre-s21.ts` l. 198-216). On passe donc par la voie normale du site : une adresse CONFIRMED qui se réinscrit reçoit l'e-mail « déjà inscrit » avec le lien de désinscription (`lib/lettre/inscription.ts` l. 150-155), mais seulement 24 h après le dernier e-mail (`LETTRE_DEJA_INSCRIT_HEURES`, `config/lettre.ts` l. 114).

Déroulé en deux temps : d'abord le parcours jusqu'à la page du bouton (09:31 à 09:32), arrêt avant le clic faute de voie de désinscription, puis clic à 09:36 sur instruction de la session principale, une fois trouvée la voie « déjà inscrit ».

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
| 13/12 09:42:20 | Lancement (Chromium 158 sans interface, agent utilisateur Chrome 158 standard, 1280 x 900) ; script `etape1-reinscription.cjs` | sans objet | [LIVE] |
| 13/12 09:42:24 | Ouverture de `/blog/meilleures-blagues-droles-2026` | HTTP 200, 2 blocs lettre ; page vue, `blog-scroll`, `lettre-vu`, `blog-lettre-vu` partis | [LIVE] |
| 13/12 09:42:27.5 | Adresse saisie, case cochée | `lettre-focus` parti | [LIVE] |
| 13/12 09:42:29.080 | Clic « Envoie-moi la lettre » | `lettre-envoi` + `blog-lettre-envoi` partis ; même corps qu'au 12/12 | [LIVE] |
| 13/12 09:42:29.882 | Réponse du serveur | **HTTP 200 `{"ok":true}` en 769 ms** ; écran « Regarde ta boîte mail. » (même réponse qu'une adresse nouvelle : voulu, contre l'énumération) | capture 5 |
| 13/12 09:42:39 | Lecture du journal Resend (API, lecture seule, 1er essai) | **1 seul** e-mail nouveau : id `01a26ec8-420c-757a-a5af-4643abc2eaf3`, créé à **09:42:27.729**, de `noreply@deviens-marrant.fr`, réponse à `contact@deviens-marrant.fr`, objet « Tu reçois déjà la lettre », **dernier événement `delivered`**, Amazon SES eu-west-1. Créé 1,4 s AVANT mon clic : déclenché par l'autre exécution (Anomalie 5) ; mon POST, arrivé 1,4 s après, est tombé dans le délai de renvoi de 60 s (`trop-tot`, 200 sans envoi) [déduction : horloge locale alignée sur Umami à la seconde près] | [LIVE, API Resend en lecture] |
| 13/12 09:42:4x | Contenu de l'e-mail | texte seul, conforme à `envoyerDejaInscrit` ; lien `https://deviens-marrant.fr/lettre/desinscrire?token=<jeton>` (jeton de 43 caractères, jamais affiché). En-têtes `List-Unsubscribe` / `List-Unsubscribe-Post` : **non vérifiables par l'API Resend en lecture** (aucun champ `headers` dans la réponse) ; posés par le code (`enTetesDesinscription`, `lib/lettre/inscription.ts` l. 87-91, passés l. 110) | [LIVE] + [STATIQUE pour les en-têtes] |
| 13/12 09:43:19.9 | Ouverture du lien (script `etape3-4-desinscription.cjs`) | HTTP 200 sur `/lettre/desinscrire`, titre « Arrêter la lettre ? », bouton « Me désinscrire » visible et actif, formulaire `post` vers `/api/newsletter/unsubscribe/<jeton>` ; page vue Umami **sans le jeton** (`/lettre/desinscrire`) | capture 6 |
| 13/12 09:43:22.998 | **Clic unique « Me désinscrire »** | POST `/api/newsletter/unsubscribe/<jeton>` | [LIVE] |
| 13/12 09:43:23.321 | Réponse du serveur | **303, `location: https://deviens-marrant.fr/lettre?statut=desinscrit`** en 265 ms | [LIVE] |
| 13/12 09:43:23.7 | Page d'arrivée | `/lettre?statut=desinscrit` ; le script s'arrête ensuite en erreur : il attendait un `h1` et la page n'en a aucun (Anomalie 6). Capture 7 pas prise à ce moment | [LIVE] |
| 13/12 09:44:13 | Réouverture de `/lettre?statut=desinscrit` (GET seul, sans jeton ni clic) pour la capture | HTTP 200, bandeau `role="status"` : « C’est fait, tu ne recevras plus la lettre. » + « Mauvais bouton ? Te réinscrire » ; 0 `h1` ; 0 erreur JS | capture 7 |
| 13/12 09:44:27 | Contrôle Umami | événements du 13/12 relevés (tableau ci-dessous) | [LIVE, API Umami en lecture] |

Statuts en base : **non lus** (pas d'accès). PENDING après l'inscription : l'e-mail de confirmation ne part qu'après la création de la ligne (`lib/lettre/inscription.ts` l. 121-145), et un e-mail de confirmation (et non « déjà inscrit ») prouve que l'adresse était nouvelle. CONFIRMED après le clic : la redirection `statut=confirmee` n'est produite qu'après la mise à jour PENDING → CONFIRMED sans erreur (`confirmerLettre`, l. 196-207 ; une erreur aurait donné `statut=erreur`). [STATIQUE + déduction des réponses LIVE]

Captures relues : `docs/captures/lettre-test-prod-2026-12-12/1-formulaire-rempli.png`, `2-succes.png`, `3-page-confirmer.png`, `4-confirmee.png`. Rien de tronqué ni de chevauché. Détails sans gravité : le bloc garde sa hauteur après envoi (vide d'environ 100 px sous les liens) ; sur `/lettre?statut=confirmee`, le bouton d'en-tête « Tout ouvrir · 1,99 €/mois » n'apparaît pas (présent sur `/lettre/confirmer`) : cause non recherchée (hors mission), à regarder par @fullstack si ce n'est pas voulu.

Captures du 13/12 relues : `5-reinscription.png` (bloc seul : « Regarde ta boîte mail. », renvoi dans 59 s, « Mauvaise adresse ? La corriger » ; même vide d'environ 100 px sous les liens), `6-page-desinscrire.png` (titre, texte sur les e-mails obligatoires, bouton contour violet ; bouton d'en-tête « Tout ouvrir · 1,99 €/mois » présent), `7-desinscrit.png` (bandeau de statut en haut, puis aperçu du dernier numéro « Alors, il te plaît, ce pull tricoté main ? » ; bouton d'en-tête « Tout ouvrir » **absent**, comme sur `/lettre?statut=confirmee`). Rien de tronqué ni de chevauché.

## Événements Umami de test (à retirer de la lecture des chiffres)

**11 événements, le 12/12/2026 de 09:31:47 à 09:36:09 UTC**, 3 visites (sessions `65faacd9…`, `26b4c36a…`, `06b04055…`), pays US, navigateur chrome, appareil laptop. Les 13/12 s'y ajouteront ceux de la désinscription (voir « Suite prévue »).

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

### 13/12/2026 : 19 événements de test, de 09:42:22 à 09:44:14 UTC

Tous pays US, navigateur chrome, système Linux, appareil laptop. Deux exécutions mêlées (Anomalie 5) : **A** = cette session (10 événements ; sessions Umami différentes à chaque requête, sans doute parce que l'adresse IP de sortie change d'une requête à l'autre), **B** = l'autre exécution (9 événements, sessions `ea2af330…` puis `78672a57…`). Les autres événements du 13/12 (visiteurs FR, GP, CA, mobile) sont réels et ne sont pas concernés.

| Heure UTC | Exéc. | Événement | Données |
|---|---|---|---|
| 09:42:22 | B | page vue | `/blog/meilleures-blagues-droles-2026` |
| 09:42:24 | B | `blog-lettre-vu`, `lettre-vu`, `blog-scroll` | milieu ; palier 25 |
| 09:42:24 | A | page vue | `/blog/meilleures-blagues-droles-2026` |
| 09:42:25 | A | `lettre-vu`, `blog-lettre-vu`, `blog-scroll` | article, milieu ; palier 25 |
| 09:42:26 | B | `lettre-focus` | article, milieu |
| 09:42:27 | A | `lettre-focus` | article, milieu |
| 09:42:27 | B | `blog-lettre-envoi`, `lettre-envoi` | milieu |
| 09:42:29 | A | `lettre-envoi`, `blog-lettre-envoi` | article, milieu |
| 09:42:49 | B | page vue | `/lettre/desinscrire` |
| 09:42:51 | B | page vue | `/lettre?statut=desinscrit` |
| 09:43:20 | A | page vue | `/lettre/desinscrire` |
| 09:43:23 | A | page vue | `/lettre?statut=desinscrit` |
| 09:44:14 | A | page vue | `/lettre?statut=desinscrit` (réouverture pour la capture) |

**Attention pour @data-analyst** : ces 19 événements (dont 2 `lettre-envoi`, 2 `blog-lettre-envoi`, 2 `lettre-focus`, 2 `lettre-vu` et 2 `blog-lettre-vu` depuis un article, 5 pages vues `/lettre…`) ne sont PAS des visiteurs réels : les retirer de toute lecture des chiffres (bilan J+28 du 23/12 compris), en plus des 11 du 12/12. Total du test : **30 événements** sur les deux jours.

## État au 12/12 09:36 UTC (provisoire)

- Adresse `delivered+lettre-test-20261212@resend.dev` : **CONFIRMED** (déduit de la redirection, non lu en base). Elle est dans la liste d'envoi de la lettre du mois (`lib/lettre/envoi.ts` l. 492), mais aucun envoi n'est prévu avant le 07/01/2027 (décembre parti le 03/12). Comme c'est une adresse de test Resend, un envoi par erreur n'aurait aucun effet sur la réputation ; il fausserait seulement le compte des destinataires.
- Écritures en production faites par le parcours lui-même : 1 ligne `NewsletterSubscriber` (créée PENDING, passée CONFIRMED), 2 lignes du limiteur (`lettre-ip`, `lettre-email`, expirent seules), 1 e-mail Resend vers une adresse de test. Rien d'autre : pas de déploiement, Stripe, DNS, ni écriture directe en base. Aucun serveur local lancé.

## État final (13/12/2026, 09:44 UTC)

- Adresse `delivered+lettre-test-20261212@resend.dev` : **UNSUBSCRIBED**, déduit de la redirection 303 `statut=desinscrit` (non lu en base, Anomalie 1). `desinscrireLettre` ne renvoie `desinscrit` qu'avec un jeton connu, sinon `statut=invalide` (`app/api/newsletter/unsubscribe/[token]/route.ts`). Elle sort de la liste d'envoi : rien ne lui partira le 07/01/2027. [STATIQUE + déduction des réponses LIVE]
- Écritures en production du 13/12, faites par le parcours lui-même : mise à jour de `confirmationSentAt` sur la ligne `NewsletterSubscriber` (envoi « déjà inscrit »), passage CONFIRMED → UNSUBSCRIBED, lignes du limiteur (expirent seules), 1 e-mail Resend vers l'adresse de test. Côté cette session : 1 POST d'inscription, 1 POST de désinscription, des GET. Rien d'autre : pas de base de données, déploiement, Stripe, DNS ni serveur local.
- Total du test sur les deux jours : 2 e-mails Resend vers l'adresse de test (confirmation du 12/12, « déjà inscrit » du 13/12), tous deux `delivered` ; aucun autre envoi vers elle (journal relu à 09:44 UTC) ; 30 événements Umami de test à retirer des chiffres.

## Suite prévue (13/12/2026, après 09:32 UTC)

**Exécutée le 13/12 de 09:42 à 09:44 UTC** (lignes « 13/12 » du tableau des étapes). Écart : le bouton « Me désinscrire » a servi deux fois au total, une par l'autre exécution, une par cette session (Anomalie 5) ; sans effet, la route est idempotente.

Le premier e-mail est parti à 09:31:53 UTC le 12/12 : la réinscription n'enverra « déjà inscrit » qu'après **09:31:53 UTC le 13/12** (avant, le serveur répond 200 mais n'envoie rien, issue `plafond`). Prendre une marge : pas avant 09:35 UTC.

1. Réinscription par le formulaire (même article, bloc du milieu, même adresse, case cochée) : attendu 200 `{"ok":true}`. Événements de test attendus : page vue, `lettre-vu`, `blog-lettre-vu`, `lettre-focus`, `lettre-envoi`, `blog-lettre-envoi` (et `blog-scroll`), à noter avec l'heure.
2. Lecture via l'API Resend de l'e-mail « Tu reçois déjà la lettre » vers l'adresse de test : `last_event`, lien `…/lettre/desinscrire?token=…` dans le texte, en-têtes `List-Unsubscribe` présents.
3. Ouverture du lien : page « Arrêter la lettre ? », bouton « Me désinscrire ».
4. Clic : attendu 303 vers `/lettre?statut=desinscrit`, page « C’est fait, tu ne recevras plus la lettre. ».
5. Contrôle : ne pas utiliser le bouton « Me désinscrire » une deuxième fois (inutile, la route est idempotente). Statut UNSUBSCRIBED déduit de la redirection ; lecture en base seulement si un accès à la vraie base de production est fourni (Anomalie 1).

Si la réinscription répond autre chose que 200, ou si aucun e-mail « déjà inscrit » n'apparaît chez Resend dans les 5 minutes : s'arrêter, ne rien bricoler, documenter ; l'adresse reste CONFIRMED et devra être désinscrite avant le 07/01/2027.

## Anomalies

1. **`NEON_DATABASE_URL` de la session ne pointe PAS sur la base de Marrant.**
   - Hôte `ep-calm-recipe-b1utipvq` (eu-central-1) : 37 tables (`users`, `rte_daily`, `weather_cache`, `sms_logs`…), aucune table `NewsletterSubscriber`.
   - La production lit `ep-icy-moon-b1jcd6ye` (Hyperdrive `marrant-neon` `fab86e8a`, origine lue par l'API Cloudflare en lecture).
   - `REPLIT_DATABASE_URL` pointe sur un troisième hôte (`ep-round-wildflower-aijaq8y1`, us-east-1).
   - Le runbook (`docs/infra/lancement-s26-runbook.md` l. 15) dit le contraire (« `NEON_DATABASE_URL` = même hôte que l'Hyperdrive ») : tout script « lecture seule » lancé avec cette variable (`tableau-abonnes.ts`, exporteurs, contrôles d'infra) lit aujourd'hui une autre base, sans erreur visible si les tables portent le même nom. À corriger dans la configuration de la session (Thomas), puis à revérifier par comparaison d'hôte avec l'Hyperdrive.
   - Seules des lectures ont touché cette base (une requête d'essai, la liste des tables, deux requêtes en échec sur la table absente).
2. **Aucun jeton de désinscription dans l'e-mail de confirmation.** Normal (rien n'est envoyé avant confirmation), mais un test de bout en bout en production impose soit une lecture de la base, soit le détour de 24 h par « déjà inscrit ». Pas un défaut.
3. Le bouton d'en-tête « Tout ouvrir · 1,99 €/mois » est absent de `/lettre?statut=confirmee` (capture 4). Non vérifié s'il est voulu.
4. Mineur : 0 erreur JS ; POST d'inscription en 729 ms, confirmation en 371 ms.
5. **Deuxième exécution du test, en parallèle, le 13/12** (constat Umami et Resend, origine inconnue de cette session).
   - Umami : une autre visite (US, chrome, Linux, laptop, le même profil que les navigateurs des agents) a fait le même parcours 2 s avant moi : article à 09:42:22, `lettre-envoi` à 09:42:27, `/lettre/desinscrire` à 09:42:49, `/lettre?statut=desinscrit` à 09:42:51.
   - Resend : l'unique e-mail « déjà inscrit » est créé à 09:42:27.729, avant mon clic (09:42:29.080) ; aucun deuxième e-mail. Mon POST a donc reçu le 200 sans envoi du délai de renvoi (60 s).
   - L'autre exécution a vraisemblablement cliqué « Me désinscrire » vers 09:42:50 ; mon clic de 09:43:23 a reçu le même 303 (route idempotente). Résultat final identique, mais la consigne « une seule fois » n'est pas tenue au total.
   - Aucune trace dans ce bac à sable (un seul dossier de session). À éclaircir par la session principale : un deuxième agent ou une autre session lancé sur la même tâche ? Deux exécutions concurrentes d'un test en production faussent la preuve (qui a déclenché quoi) et doublent les événements de test.
6. **`/lettre?statut=desinscrit` n'a aucun `h1`** (0 relevé en LIVE à 09:44:13). Le bandeau de statut est un `<p>` dans un `role="status"` (`components/lettre/lettre-statut.tsx` l. 40-45) et le bloc d'inscription, qui porte sans doute le titre de la page, est masqué pour `desinscrit` et `confirmee` (`app/(dashboard)/lettre/page.tsx` l. 124) [STATIQUE, hypothèse non vérifiée sur `confirmee`]. Accessibilité (hiérarchie des titres) : à corriger par @fullstack. Le bouton d'en-tête « Tout ouvrir » y manque aussi (même constat que l'Anomalie 3).
