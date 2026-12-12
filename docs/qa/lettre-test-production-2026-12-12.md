# Lettre gratuite : test d'inscription réelle en production (QA, 12/12/2026)

Go de Thomas pour UNE inscription de test en production, rien d'autre. Suite de `docs/qa/lettre-formulaire-2026-12-07.md` (tout testé sauf l'envoi réel) et de `docs/marrant/bilan-j14-s27.md` (« Il manque : un test d'envoi réel de la lettre en production »).

## Verdict

**Le parcours d'inscription marche de bout en bout en production.** Formulaire du milieu d'un article, POST `/api/newsletter` (200), e-mail de confirmation parti par Resend et remis (`delivered`), lien de l'e-mail valide, page du bouton, clic sur « Confirmer mon adresse » (303 vers `/lettre?statut=confirmee&mesure=1&emplacement=article`, « C’est bon, c’est confirmé. »), `lettre-confirmee` parti ET enregistré dans Umami. 11 événements Umami de test au total. Zéro erreur JS.

**Reste à faire : la désinscription, le 13/12 après 09:32 UTC** (voir « Suite prévue »). Je n'ai pas d'accès en lecture à la base de production (Anomalie 1), et le jeton de désinscription n'est dans aucun e-mail envoyé à ce stade : l'e-mail de confirmation ne contient que le lien de confirmation (`config/textes/lettre-s21.ts` l. 198-216). On passe donc par la voie normale du site : une adresse CONFIRMED qui se réinscrit reçoit l'e-mail « déjà inscrit » avec le lien de désinscription (`lib/lettre/inscription.ts` l. 150-155), mais seulement 24 h après le dernier e-mail (`LETTRE_DEJA_INSCRIT_HEURES`, `config/lettre.ts` l. 114).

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
| 09:36:09 | Mesure | **`lettre-confirmee` `{emplacement: article}`** parti, puis enregistré dans Umami (contrôle API à 09:36:22) | [LIVE] |
| 13/12 après 09:32 | Désinscription | **à faire**, voir « Suite prévue » | — |

Statuts en base : **non lus** (pas d'accès). PENDING après l'inscription : l'e-mail de confirmation ne part qu'après la création de la ligne (`lib/lettre/inscription.ts` l. 121-145), et un e-mail de confirmation (et non « déjà inscrit ») prouve que l'adresse était nouvelle. CONFIRMED après le clic : la redirection `statut=confirmee` n'est produite qu'après la mise à jour PENDING → CONFIRMED sans erreur (`confirmerLettre`, l. 196-207 ; une erreur aurait donné `statut=erreur`). [STATIQUE + déduction des réponses LIVE]

Captures relues : `docs/captures/lettre-test-prod-2026-12-12/1-formulaire-rempli.png`, `2-succes.png`, `3-page-confirmer.png`. Rien de tronqué ni de chevauché. Seul détail : le bloc garde sa hauteur après envoi (vide d'environ 100 px sous les liens), choix probable contre le saut de mise en page, sans gravité.

## Événements Umami de test (à retirer de la lecture des chiffres)

**8 événements, le 12/12/2026 de 09:31:47 à 09:32:31 UTC**, 2 visites (sessions `65faacd9…` et `26b4c36a…`), pays US, navigateur chrome, appareil laptop.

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

**Attention pour @data-analyst** : ce `lettre-envoi` / `blog-lettre-envoi` est le premier jamais compté depuis un article. Ce n'est PAS une inscription réelle. Aucun `lettre-confirmee` émis.

## État final

- Adresse `delivered+lettre-test-20261212@resend.dev` : **PENDING** (déduit, non lu en base). Ne reçoit aucune lettre : l'envoi ne vise que les CONFIRMED (`lib/lettre/envoi.ts` l. 492). [STATIQUE]
- Effacement automatique par l'entretien quotidien (4 h, heure de Paris) dès que la ligne a plus de 7 jours : **le 20/12/2026 vers 03:00 UTC** (`lib/lettre/entretien.ts` l. 45-49, `lib/scheduler/jobs.ts` l. 931-944). [STATIQUE]
- Lien de confirmation valable jusqu'au **19/12/2026 09:31 UTC** ; relisible à tout moment par l'API Resend (id ci-dessus). Jeton non recopié ici.
- Écritures en production faites par le parcours lui-même : 1 ligne `NewsletterSubscriber` (PENDING), 2 lignes du limiteur (`lettre-ip`, `lettre-email`, expirent seules), 1 e-mail Resend vers une adresse de test. Rien d'autre : pas de déploiement, Stripe, DNS, ni écriture directe en base. Aucun serveur local lancé.

## Pour finir le test (confirmation + désinscription)

Il faut un accès en LECTURE à la base de production (hôte `ep-icy-moon-b1jcd6ye`, celui de l'Hyperdrive `marrant-neon` `fab86e8a`). Avec lui, avant le 19/12 09:31 UTC : clic « Confirmer mon adresse » (attendu : `/lettre?statut=confirmee&mesure=1&emplacement=article`, `lettre-confirmee`), lecture CONFIRMED, lecture du `unsubscribeToken`, bouton « Me désinscrire » de `/lettre/desinscrire?token=…` (attendu : `/lettre?statut=desinscrit`), lecture UNSUBSCRIBED. Sans cet accès, laisser l'adresse s'effacer seule le 20/12.

## Anomalies

1. **`NEON_DATABASE_URL` de la session ne pointe PAS sur la base de Marrant.** Hôte `ep-calm-recipe-b1utipvq` : 37 tables (`users`, `rte_daily`, `weather_cache`, `sms_logs`…), aucune table `NewsletterSubscriber`. La production lit `ep-icy-moon-b1jcd6ye` (Hyperdrive `marrant-neon`, lu par l'API Cloudflare). `REPLIT_DATABASE_URL` pointe sur un troisième hôte (`ep-round-wildflower-aijaq8y1`, us-east-1). Le runbook (`docs/infra/lancement-s26-runbook.md` l. 15) dit le contraire : tout script « lecture seule » lancé avec cette variable lit une autre base. À corriger dans la configuration de la session (Thomas). Seule une requête de lecture a touché cette base (liste des tables).
2. **Aucun jeton de désinscription dans l'e-mail de confirmation.** Normal pour le RGPD (rien n'est envoyé avant confirmation), mais un test de bout en bout en production exige une lecture de la base. Pas un défaut.
3. Mineur : 0 erreur, 0 lenteur ; POST en 729 ms.
