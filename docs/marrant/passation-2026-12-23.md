# Passation DM4 du 23/12/2026 (soir) vers la session suivante (Opus 5.6)

Clôture demandée par Thomas (sortie d'Opus 5.6). Branche de travail : `claude/affectionate-davinci-rmqcqq` (elle contient tout `claude/ouverture-session-nzwj0w` et tout DM4). Arbre propre, tout poussé, CI verte sur le dernier commit. Aucun agent ni serveur en cours. Environnement : « ICLOUD » (`env_01Uz54ftjyHRThohGq4qjxnc`, réseau ouvert, clés Umami, Bing, Stripe, Resend, Cloudflare présentes, et `MARRANT_DATABASE_URL` depuis le 23/12).

## 0. Ouverture de la nouvelle session, dans cet ordre

1. Réponse en commençant par « Brief compris » + « Plan » (CLAUDE.md). Tout en français, sans tiret cadratin dans ce qui va à Thomas.
2. `git fetch origin claude/affectionate-davinci-rmqcqq` puis travailler sur cette branche (`git checkout -B claude/affectionate-davinci-rmqcqq FETCH_HEAD` si la session a une autre branche assignée : la pousser aussi sur la branche assignée de la nouvelle session, et le dire dans le mémo).
3. Lire : le mémo de `project-context.md` (dernières lignes « 23/12/2026, DM4 »), puis ce fichier, puis `docs/marrant/ouverture-session.md`.
4. **Reprendre les tâches programmées AVANT le 24/12 09:47 Paris** (§ 1 ci-dessous).
5. Contrôles de `ouverture-session.md` § 1 bis : CI du dernier commit, carnets (décembre en ligne, janvier masqué jusqu'au 01/01, février masqué jusqu'au 01/02 : tous présents).
6. Vérifier que `MARRANT_DATABASE_URL` est visible (nom seulement, et premier segment de l'hôte = `ep-icy-moon-…`). C'est la seule variable de la base de production ; `NEON_DATABASE_URL` pointe sur un autre projet, ne jamais s'en servir.

## 1. Tâches programmées à reprendre (7 actives, toutes rattachées à DM4 `session_01AYCqefS7AvsKVQ12xzZ225`)

**FAIT le 23/12 à 19:59 Paris par DM5** (`session_01AYCqee6QENuWpy4CTM9xon`) : 7 tâches reprises, copies DM4 supprimées. Ids à jour : `docs/marrant/taches-programmees.md` ; les ids ci-dessous n'existent plus.

Méthode, pour chacune : `get_trigger <id>` (lit le prompt exact), `create_trigger` avec le même nom, le même horaire et le même prompt, rattachée à la session courante (sans `persistent_session_id` ni `create_new_session_on_fire`), puis `delete_trigger <ancien id>`. Jamais deux copies actives. Reporter les nouveaux ids dans `docs/marrant/taches-programmees.md` (tableau de la nouvelle session) et commiter.

| Ordre | Nom | Horaire | Id DM4 |
|---|---|---|---|
| 1 | Marrant : revue humour et validation du lot S01 (24/12) | une fois, 24/12/2026 09:47 Paris | `trig_01DSMexXeM9dqwKrxgdL9Arb` |
| 2 | Marrant : désinscrire l'adresse de test de la lettre | une fois, 24/12/2026 10:05 Paris (rappel) | `trig_012vp37AFRVZmXW3e3gx7Nki` |
| 3 | Marrant, revue du samedi (blog, SEO, réseaux) | `CRON_TZ=Europe/Paris 5 15 * * 6` | `trig_01A72q6WNDkr5BzGe9uZ3U3n` |
| 4 | Marrant : carnet de janvier visible en ligne (01/01) | une fois, 01/01/2027 10:13 Paris | `trig_01EYg7dbtUWkX8BHMBSAnwim` |
| 5 | Marrant : extrait du numéro 3 affiché | une fois, 07/01/2027 08:23 Paris (rappel) | `trig_01FNXNAzxezCBhT8zx731M1q` |
| 6 | Marrant : carnet du mois suivant (le 15) | `CRON_TZ=Europe/Paris 43 9 15 * *` | `trig_01EVyqx2hwuKzZX2v4se1tj6` |
| 7 | Marrant : lecture du lien d'entraînement et SEO (20/01) | une fois, 20/01/2027 09:37 Paris | `trig_01CKvSEB5pxjnt79LnWwKXyT` |

Les deux « rappels » (2 et 5) se recréent aussi avec `create_trigger` (`run_once_at`, même texte) ou `send_later`. Faites et closes, rien à recréer : J+28 du 23/12 (`trig_013yAXFEPpN3fSBJ3UGutFZ2`), mise en ligne du lien d'entraînement du 23/12 (`trig_013TJTuDdEzh8Hg1DMcV9Yc2`). Copies DM3 : plus visibles dans `list_triggers` au 23/12, rien à désactiver. Ne toucher à aucune tâche d'un autre projet (Versi, C'est Acquis, ISSA Capital, Merry Dot, Tempo).

Si la nouvelle session s'ouvre après une échéance : faire le travail de la tâche manquée maintenant (sa trace dans le dépôt fait foi), puis supprimer l'ancienne.

## 2. Ce qui a été fait par DM4 (21 au 23/12)

- Carnet de février 2027 : 30 fiches validées à l'aveugle (v11), en ligne masqué jusqu'au 01/02 (`bddaeeea`, 21/12).
- Bilan J+28 (`docs/marrant/releves-j28-s27.md`, `bilan-j28-s27.md`, `lettre-conversion-j28-s27.md`) : Google 457 → 704 clics sur 26 j (saison pour une part) ; seuils J+28 : `autoderision` < 9 atteint, `comment-devenir-drole` < 10 non, `5-types` CTR > 2 % non (indexation vérifiée : en ordre) ; lettre : 0 inscrit réel par le formulaire ; 2 abonnements (26/11, 13/12), 0 résiliation.
- Test d'inscription en production du bloc lettre unique : PASS (`docs/qa/lettre-test-production-2026-12-23.md`).
- **En ligne le 23/12 10:48 UTC, version `8989c9c2`** (N-1 `bddaeeea`) : lien d'entraînement sur `meilleures-blagues` (masqué aux Premium) + extrait du numéro 3 de la lettre (visible à partir du 07/01 07:00 UTC). Retour arrière : `REPLIT_ACTIONS.md` en tête.
- Base de production lisible par `MARRANT_DATABASE_URL` (contrôle du 23/12 au soir) : `NewsletterSubscriber` ne contient que 2 adresses de test ; la lettre du mois part surtout aux comptes et aux Premium.

## 3. Calendrier à venir

| Date | Quoi | Porté par |
|---|---|---|
| 24/12 09:47 | Revue humour et validation du lot S01 (Grok dépose le 23/12 à 20 h) | tâche 1 |
| 24/12 10:05 | Désinscription de `delivered+lettre-test-20261223@resend.dev` (24 h après son dernier e-mail) | tâche 2 |
| 26/12 15:05 | Revue S52 ; décision durable sur les commentaires notés 8,5 (essai du 13 au 26/12, founder-preferences du 12/12) | tâche 3 |
| 01/01 10:13 | Carnet de janvier visible | tâche 4 |
| 02/01 15:05 | Revue S53 ; lecture à 14 j de l'offre placée tôt (3 articles) | tâche 3 |
| 07/01 08:23 | Extrait n°3 affiché, numéro 3 parti, adresse de test non destinataire | tâche 5 |
| 09/01 15:05 | Revue : lecture de la lettre (seuil du chantier 2 à rebaser, `lettre-conversion-j28-s27.md` § 7) ; title de `comment-avoir-de-la-repartie` (retour de l'ancien si position > 15) | tâche 3 |
| 15/01 09:43 | Carnet de mars 2027 à lancer (février est fait) | tâche 6 |
| 16/01 15:05 | Revue : lecture à 28 j de l'offre placée tôt ; extension éventuelle sur décision de Thomas | tâche 3 |
| 20/01 09:37 | Lecture du lien d'entraînement et SEO ; chantier 1 sur `meilleures-blagues` ensuite seulement ; extrait du numéro 4 avant le 04/02 | tâche 7 |

## 4. Points ouverts (aucun ne bloque)

- Anomalies mineures : `lettre-confirmee` ne porte pas `variante` ; `/lettre?statut=confirmee` sans h1 ni « Tout ouvrir » ; événements Umami de test à retirer (30 des 12-13/12, 12 du 23/12, ceux du 24/12) ; chaque événement de test crée sa propre visite Umami.
- Correctif anti-bruit OAuth non appliqué (`docs/marrant/diagnostic-oauth-2026-12-20.md`) ; `ADMIN_PASSWORD` de l'environnement à vérifier par Thomas.
- Conversion, ordre retenu le 20/12 (`docs/marrant/passation-2026-12-20.md` § 3) : murs « plus de vannes » à recentrer sur l'entraînement, bouton d'en-tête « Tout ouvrir ». Un seul changement par page et par fenêtre de 4 semaines.
- Règle Tempo (CLAUDE.md du dépôt Tempo, point du samedi Facebook) : aucune tâche « Calendrier Tempo : point du samedi » visible au 23/12 ; ne rien créer sans Thomas.
- Session de contrôle `session_01AYCqeeTGqzSYrqKKCknRNm` (lecture de la base) : finie, à archiver par Thomas.
- Les agents de `.claude/agents/` gardent leur modèle (frontmatter) : ne pas le changer sans demande de Thomas.

## 5. Règles qui ne changent pas

Rien en ligne (site, base, Stripe, DNS) sans go explicite de Thomas ; tout serveur local sous `env -i` ; clé Search Console téléchargée dans le scratchpad seulement, jamais affichée ni commitée, supprimée après usage ; base en lecture seule (`readOnly`) ; `[CHOIX UTILISATEUR]` de `docs/founder-preferences.md` non re-questionnables ; règle d'or P0 s18 (tout texte corrigé repasse la relecture à l'aveugle) ; diff réel mesuré (P0 s11) ; toute modification de code ou de config dans `REPLIT_ACTIONS.md` ; CI vérifiée après chaque push ; délégation aux agents avec la ligne ANTI-TIMEOUT.
