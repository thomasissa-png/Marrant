# Tâches programmées Marrant : textes de référence

Pourquoi ce fichier : le 10/12/2026 (ouverture de la session « DM69 »), `list_triggers` était vide. L'ancienne session (`session_012PS7SmPwAm6PYcDjujpv8y`) n'existait plus et ses tâches avaient disparu avec elle. Seul le prompt de la revue du samedi était conservé dans le dépôt (`ouverture-session.md` §4). Les 4 autres ont été réécrits à partir des documents sources (§1.3 de `ouverture-session.md`, `bilan-j14-s27.md`, `plan-conversion-2026-12.md`, `founder-preferences.md`), sur recommandation suivie par Thomas (« je suis tes recos »).

Règle : toute tâche programmée Marrant a son texte ici, copié mot pour mot. Si `list_triggers` ne la montre plus et que sa date n'est pas passée, la recréer à partir de ce fichier. Toute modification d'un prompt (`update_trigger`) se reporte ici dans le même commit.

État au 12/12/2026 (session « DM69 » reprise, `session_012PS7SqH24Ww5mFtptrmQ25`) : le 12/12, `list_triggers` montrait les tâches Marrant rattachées à l'ancienne session `session_012PS7SmPwAm6PYcDjujpv8y` (ids différents de ceux du 10/12, celle du 13/12 absente). Recréées à l'identique, texte de ce fichier, sur la session courante ; anciennes copies supprimées.

**Passation du 17/12/2026 (clôture de la session « DM69 », demande de Thomas).** Les 4 tâches actives ci-dessous restent rattachées à DM69 (`session_012PS7SqH24Ww5mFtptrmQ25`), qui est close : elles ne sont PAS désactivées, pour qu'aucune échéance ne tombe dans le vide si la nouvelle session tarde. La nouvelle session doit, en premier : (1) recréer à l'identique sur elle-même revue du samedi, carnet du 15, J+28 du 23/12 et carnet de janvier du 01/01 (texte de ce fichier) ; (2) supprimer ensuite les 4 copies DM69 par leur id (sinon chaque tâche tourne deux fois, comme le test de la lettre le 13/12) ; (3) mettre à jour ce tableau (session, ids) dans le même commit. Fin du test de la lettre (13/12) : déclenchée et faite. Contrôle du 15/12 : fait (mémo de `project-context.md`). Aucun double Marrant visible dans `list_triggers` le 17/12.

**Passation du 17/12/2026 au soir (clôture de la session « DM2 », demande de Thomas).** DM2 tournait sur l'environnement « Default » : aucune clé (Umami, Bing, Stripe, Neon, Resend) et `deviens-marrant.fr` bloqué par le réseau. Les routines Marrant doivent tourner sur l'environnement **« I1 »** (`env_01UvXv6bs32qwop7hJwFXXa2`, clés et réseau ouvert). Les 4 tâches DM2 ci-dessous restent actives (pas désactivées, pour qu'aucune échéance ne tombe dans le vide). La nouvelle session, ouverte sur I1, doit : (1) vérifier qu'elle est bien sur I1 (`get_session` : `environment_id`) et que `UMAMI_API_KEY` existe (nom seulement) ; (2) recréer les 4 tâches à l'identique sur elle-même ; (3) supprimer ensuite les 4 copies DM2 par leur id, la copie DM1 restante `trig_01GsNieWmE7d5LhZxHF12Ryg` et, si elles sont visibles, les copies DM69 ; (4) mettre à jour ce tableau dans le même commit.

**Reprise du 17/12/2026 (nouvelle session, `session_012KNW64tDxSVUngyHumDhyC`, titre « DM2 »).** Les 4 tâches ci-dessous recréées à l'identique (nom, horaire, texte de ce fichier) sur cette session. Constat : depuis cette session, les ids DM69 de la passation (`trig_01GDzVusuTvZtXbr16UAZujS`, `trig_01W33pAiYnxvBnhfDaCmtakH`, `trig_012sELrQNM9rU7niQVxQe68X`, `trig_01KtFXWZwHizxH3TdJ6Ryhu5`, `trig_011w574BEPU3vLpncjeee6z9`) et la session DM69 elle-même répondent « introuvable » : impossible de les voir ou de les supprimer d'ici (à vérifier par Thomas dans l'application). `list_triggers` montrait en revanche les 4 copies du 10/12 rattachées à `session_012KNW65m1eswDNoskXtLJuJ` (« DM1 ») : revue `trig_01Xt33qPFUfGUSL3jyVUiFGr`, J+28 `trig_01Ji1rE1WjwiTunxa663vnan` et janvier `trig_01WeQbXLEpbQJM2cDDjxioH6` supprimées le 17/12 ; carnet du 15 `trig_01GsNieWmE7d5LhZxHF12Ryg` **toujours active** (suppression refusée par le mode automatique, en attente de l'accord de Thomas ; prochain déclenchement 15/01/2027, à supprimer avant).

**Reprise du 17/12/2026 au soir (session « DM3 », `session_012KNW63iLriku3pKJ91RQuC`, environnement « I1 » vérifié : `env_01UvXv6bs32qwop7hJwFXXa2`, `UMAMI_API_KEY` et `BING_WEBMASTER_API_KEY` présentes, `/api/health` en 200).** Les 4 tâches recréées à l'identique (nom, horaire, texte de ce fichier) sur DM3. Supprimées ensuite : les 4 copies DM2 (`trig_016Uujc2dzAsoNeZeymDisjU`, `trig_01CUXPzUcLuAr2Q7QtqXio7M`, `trig_01KU2EWAPh42kSq3VzJwVrtB`, `trig_01JdVrqPhWsZNstivhAcoZFk`) et la copie DM1 du carnet du 15 (`trig_01GsNieWmE7d5LhZxHF12Ryg`). Ids DM69 et `trig_011w574BEPU3vLpncjeee6z9` : « introuvable » depuis DM3 aussi (déjà supprimés ou hors de portée). `list_triggers` après nettoyage : une seule copie active par tâche Marrant, toutes sur DM3 ; seule autre trace Marrant, « fin du test de la lettre » (`trig_01PbkD1kS4e1hLqYLARDNpS8`), close (déclenchée le 13/12, désactivée).

**Reprise du 21/12/2026 (session « DM4 », `session_01AYCqefS7AvsKVQ12xzZ225`, environnement « ICLOUD » `env_01Uz54ftjyHRThohGq4qjxnc` : réseau ouvert, `UMAMI_API_KEY`, `BING_WEBMASTER_API_KEY`, `STRIPE_SECRET_KEY`, `RESEND_API_KEY`, `NEON_DATABASE_URL` présentes (noms seulement), `/api/health` en 200, CI verte sur `92b8e305`).** `list_triggers` ne montrait aucune tâche Marrant ; les ids DM3 répondent « introuvable » et la session DM3 elle-même aussi (`list_events`) : impossible de les voir, de les désactiver ou de relire leur texte d'ici. Les 5 tâches recréées sur DM4 (nom, horaire, texte de ce fichier). **Le texte de la tâche « lot S01 » n'avait jamais été reporté ici** : réécrit le 21/12 à partir de la revue S51 (« Production suivante ») et du référentiel v6 § 11, désormais ci-dessous. **Risque de doublon** : si les copies DM3 sont encore actives (comme les copies DM69 le 19/12), chaque tâche tournera deux fois ; Thomas doit les désactiver dans l'application, ou depuis DM3 (ids du tableau DM3 ci-dessous).

**Passation du 23/12/2026 au soir (clôture de DM4, demande de Thomas : sortie d'Opus 5.6).** 7 tâches Marrant actives, toutes rattachées à DM4, à reprendre par la nouvelle session AVANT le 24/12 09:47 Paris selon `docs/marrant/passation-2026-12-23.md` § 1 (`get_trigger` de l'ancien id pour le texte exact, `create_trigger` identique sur la nouvelle session, `delete_trigger` de l'ancienne). Elles ne sont pas désactivées : si la nouvelle session tarde, elles tournent encore sur DM4.

**Reprise du 23/12/2026 au soir (session « DM5 », `session_01AYCqee6QENuWpy4CTM9xon`, environnement « ICLOUD », `MARRANT_DATABASE_URL` visible).** Les 7 tâches de DM4 recréées à l'identique sur DM5 à 19:59 Paris (nom, horaire et texte comparés caractère par caractère : identiques), puis les 7 copies DM4 supprimées. Aucune échéance passée, rien à rattraper.

| Nom | Horaire | Id (session DM5) |
|---|---|---|
| Marrant : revue humour et validation du lot S01 (24/12) | une fois, 24/12/2026 09:47 Paris, faite le 24/12 | `trig_01L72gsSEV9FgCdT1zbSNv2u` |
| Marrant : désinscrire l'adresse de test de la lettre | une fois, 24/12/2026 10:05 Paris, faite le 24/12 (désinscrite à 09:10 UTC) | `trig_015sit9eD7DWKtnzwXRcru4d` |
| Marrant, revue du samedi (blog, SEO, réseaux) | `CRON_TZ=Europe/Paris 5 15 * * 6` | `trig_017pt3JvmcprbK9ScFYuFVZR` |
| Marrant : carnet de janvier visible en ligne (01/01) | une fois, 01/01/2027 10:13 Paris | `trig_01PNx7x77TXDhNtACMqLruqM` |
| Marrant : extrait du numéro 3 affiché | une fois, 07/01/2027 08:23 Paris | `trig_01LEb3fb1fHZzJj6QYMzv3vo` |
| Marrant : carnet du mois suivant (le 15) | `CRON_TZ=Europe/Paris 43 9 15 * *` | `trig_012dkaGiHrny4TYftBrT19AV` |
| Marrant : lecture du lien d'entraînement et SEO (20/01) | une fois, 20/01/2027 09:37 Paris | `trig_01YRTCZMcXFWfGdp7sTtb2zC` |

Tableau DM4 (21 au 23/12, `session_01AYCqefS7AvsKVQ12xzZ225`, close), copies supprimées le 23/12 au soir par DM5 :

| Nom | Horaire | Id (session DM4) |
|---|---|---|
| Marrant, revue du samedi (blog, SEO, réseaux) | `CRON_TZ=Europe/Paris 5 15 * * 6` | `trig_01A72q6WNDkr5BzGe9uZ3U3n` |
| Marrant : carnet du mois suivant (le 15) | `CRON_TZ=Europe/Paris 43 9 15 * *` | `trig_01EVyqx2hwuKzZX2v4se1tj6` |
| Marrant J+28 : bilan SEO et lettre | une fois, 23/12/2026 09:10 Paris (FAITE le 23/12) | `trig_013yAXFEPpN3fSBJ3UGutFZ2` |
| Marrant : carnet de janvier visible en ligne (01/01) | une fois, 01/01/2027 10:13 Paris | `trig_01EYg7dbtUWkX8BHMBSAnwim` |
| Marrant : revue humour et validation du lot S01 (24/12) | une fois, 24/12/2026 09:47 Paris | `trig_01DSMexXeM9dqwKrxgdL9Arb` |
| Marrant : mise en ligne du lien d'entraînement (23/12) | une fois, 23/12/2026 11:37 Paris (créée le 21/12, rappel `send_later` ; texte dans le message de la tâche, résumé : CI verte, @infrastructure depuis la branche, N-1 `bddaeeea` ; FAITE le 23/12, version `8989c9c2`) | `trig_013TJTuDdEzh8Hg1DMcV9Yc2` |
| Marrant : désinscrire l'adresse de test de la lettre (24/12) | une fois, 24/12/2026 10:05 Paris (créée le 23/12, rappel `send_later` ; @qa désinscrit `delivered+lettre-test-20261223@resend.dev` selon `docs/qa/lettre-test-production-2026-12-23.md`, avant l'envoi du 07/01) | `trig_012vp37AFRVZmXW3e3gx7Nki` |
| Marrant : extrait du numéro 3 affiché (07/01) | une fois, 07/01/2027 08:23 Paris (créée le 23/12, rappel `send_later` ; GET du bloc lettre, Resend : numéro 3 parti, adresse de test non destinataire) | `trig_01FNXNAzxezCBhT8zx731M1q` |
| Marrant : lecture du lien d'entraînement et SEO (20/01) | une fois, 20/01/2027 09:37 Paris (créée le 23/12 à la clôture de DM4 ; texte complet lisible par `get_trigger`, résumé : relevés à 28 j, verdict @seo et @data-analyst sur le lien d'entraînement, lot 2, action 4, extrait du numéro 4 avant le 04/02) | `trig_01CKvSEB5pxjnt79LnWwKXyT` |

Tableau DM3 (17 au 20/12, `session_012KNW63iLriku3pKJ91RQuC`), copies à désactiver si encore actives :

| Nom | Horaire | Id (session DM3) |
|---|---|---|
| Marrant, revue du samedi (blog, SEO, réseaux) | `CRON_TZ=Europe/Paris 5 15 * * 6` | `trig_01DJSVYSsLmgrBW4vc5Fc9xa` |
| Marrant : carnet du mois suivant (le 15) | `CRON_TZ=Europe/Paris 43 9 15 * *` | `trig_01QuEjQDmYjRSvf7FxqPWV8s` |
| Marrant J+28 : bilan SEO et lettre | une fois, 23/12/2026 09:10 Paris | `trig_01JxKxZvo5oQNgMQQMqgYAv3` |
| Marrant : carnet de janvier visible en ligne (01/01) | une fois, 01/01/2027 10:13 Paris | `trig_011rzNF1KDqhVBBeJtZtuCWo` |
| Marrant : revue humour et validation du lot S01 (24/12) | une fois, 24/12/2026 09:47 Paris (créée le 19/12, revue S51) | `trig_01QCk1VZvfx9zhFawM4U9rfE` |
| Marrant : fin du test de la lettre (désinscription) | faite le 13/12/2026 (déclenchée, close) | `trig_01Vica2fWbSnKobaDZY5MT63` (copie DM1 close : `trig_01PbkD1kS4e1hLqYLARDNpS8`) |
| Marrant contrôle des fichiers corrigés du lot S52 | désactivée le 12/12 (contrôle fait), invisible depuis DM2 et DM3 | `trig_011w574BEPU3vLpncjeee6z9` |

Ids DM69 du 12/12 (session `session_012PS7SqH24Ww5mFtptrmQ25`, close) : revue `trig_01GDzVusuTvZtXbr16UAZujS`, carnet du 15 `trig_01W33pAiYnxvBnhfDaCmtakH`, J+28 `trig_012sELrQNM9rU7niQVxQe68X`, janvier `trig_01KtFXWZwHizxH3TdJ6Ryhu5`. **Toujours actives le 19/12 vues depuis DM69** (invisibles depuis DM2 et DM3) : la revue du samedi s'y est déclenchée le 19/12 à 15:05 en même temps que celle de DM3. Revue non faite dans DM69 (DM3 la fait) ; les 4 copies DM69 **désactivées** le 19/12 à 15:07 Paris (`enabled=false`, réversible), plus aucun double.

Restes trouvés le 12/12 sur d'autres sessions, hors liste ci-dessus : « Marrant : suites du bilan J+14 (samedi 14 h) » (`trig_018pwEeH7JyQ4mfssRFS87Li`, 12/12 14:00 Paris, ancienne session ; travail déjà fait le matin ; supprimée le 12/12 vers 12:20 UTC avec l'accord de Thomas, avant son déclenchement) ; « Marrant préparation mensuelle » (`trig_018HPZGK61DEf2bSnKTBXE8D`, le 20 à 08:45 Paris, session neuve, ancienne branche) : supprimée le 12/12 sur décision de Thomas.

Historique du 10/12 (session `session_012KNW65m1eswDNoskXtLJuJ`) : revue `trig_01Xt33qPFUfGUSL3jyVUiFGr`, J+14 `trig_01RAXYUCPnsXVY6ADZ6Rxm3T` (avancée au 12/12 10:30 à la demande de Thomas), carnet du 15 `trig_01GsNieWmE7d5LhZxHF12Ryg`, J+28 `trig_01Ji1rE1WjwiTunxa663vnan`, janvier `trig_01WeQbXLEpbQJM2cDDjxioH6`, fin du test de la lettre `trig_01PbkD1kS4e1hLqYLARDNpS8`.

« Marrant préparation mensuelle » (le 20, session neuve, ancienne branche `claude/marrant-s10-session-recovery-CtZyw`) : disparue aussi, **non recréée** (préparation mensuelle et Buffer éteints depuis s27, `docs/social/systeme-hebdo-claude-grok-s27.md` §6 ; le carnet est couvert par la tâche du 15).

## Revue du samedi

Texte = `docs/marrant/ouverture-session.md` §4, sans les `> ` de citation.

## Suites du bilan J+14 (samedi 14 h)

```text
C'est samedi 12/12 14h : lance les suites du bilan J+14 de Deviens Marrant (demande de Thomas du 09/12 : « fais tout ça samedi 14h »). Applique CLAUDE.md (Brief compris + Plan, délégation aux agents, anti-timeout). git pull de la branche de travail ; relis le mémo de project-context.md, docs/marrant/bilan-j14-s27.md (§4 lot suivant et §5 handoff), docs/marrant/plan-conversion-2026-12.md (chantiers et contrôles obligatoires) et la ligne du 07/12 de docs/founder-preferences.md.
0. Contrôles systématiques (docs/marrant/ouverture-session.md §1 bis) : CI GitHub du dernier commit de la branche verte, sinon cause trouvée et dite à Thomas.
1. SEO, actions 6 puis 3 dans une même mise en ligne (bilan J+14 §4) : 6 = ancres exactes « comment devenir drôle », un lien par article, dans autoderision-interactions, repondre-moqueries-avec-humour et 5-types-humour (pas meilleures-blagues ni phrases-droles) ; 3 = title et description sur l'intention pour comment-devenir-drole et comment-avoir-de-la-repartie (vérifier d'abord les titles actuels dans le code). @seo pour le contenu, @fullstack pour le code ; diff réel mesuré, intouchables P0 s11 (slugs, H2, FAQ, liens existants, chiffres, prix) ; relecture à l'aveugle P0 s18. Action 4 : ne pas toucher (attente J+28).
2. Plan conversion, chantiers 1 puis 2 (feu vert SEO du bilan J+14 : sur meilleures-blagues et phrases-droles, ni title, ni H1, ni H2, ni FAQ, ni les 2 liens de l'action 1 ; ajout sous la ligne de flottaison seulement). Suivre les 7 contrôles obligatoires du plan : vraies captures de l'existant, conception @design et @ux à l'aveugle jusqu'à 10/10, étalons de textes calibrés AVEC Thomas avant tout brief @copywriter (P0 s8 : présente-lui 3 à 5 étalons et attends sa réponse), case de consentement relue par @legal, code @fullstack avec tests, @reviewer à l'aveugle, @qa sur la préversion. Un seul changement par page par fenêtre de 4 semaines.
3. Lettre : une inscription de test en production (go de Thomas donné pour ce test seulement), selon docs/qa/lettre-formulaire-2026-12-07.md, par @qa ; adresse de test, jamais une adresse réelle ; vérifier l'arrivée de l'e-mail de confirmation, la confirmation, l'état en base (lecture seule) et les événements Umami (lettre-focus, blog-lettre-envoi, lettre-confirmee) ; rien d'autre écrit en base ; noter le résultat dans le bilan J+14 ou un fichier daté de docs/qa/.
4. Documenter dans REPLIT_ACTIONS.md, commit et push, vérifier la CI du commit. Aucune mise en ligne des actions 6 + 3 ni des chantiers 1 + 2 sans go explicite de Thomas : préparer jusqu'à la préversion et lui demander le go.
5. Résumé court à Thomas : CI, ce qui est prêt (diff réel), résultat du test de la lettre, étalons à valider, go demandés.
Rien en ligne sur le site, ni base, ni Stripe, ni DNS sans go explicite de Thomas (seule exception : l'inscription de test ci-dessus). Tout serveur local sous env -i (jamais avec les clés de la session). Zéro tiret cadratin dans le client-facing.
```

## Carnet du mois suivant (le 15)

```text
C'est le 15 du mois, 9h43 : contrôle du carnet du mois suivant de Deviens Marrant (garde-fou demandé par Thomas le 07/12/2026 : carnet du mois suivant validé et en ligne avant le 25 ; le carnet de décembre 2026 avait manqué du 01/12 au 07/12). Applique CLAUDE.md (Brief compris + Plan, délégation, anti-timeout). git pull de la branche de travail ; relis le mémo de project-context.md et docs/marrant/ouverture-session.md §1 bis.
0. CI GitHub du dernier commit de la branche verte, sinon cause trouvée et dite à Thomas.
1. Mois suivant (M+1) : apps/web/src/data/carnet/AAAA-MM.json présent, 30 fiches, validé (barre : étalons validés par Thomas et carnets précédents, double critique à l'aveugle, P0 s18), test Jest d'empreinte présent, fiches ajoutées à FICHES_CARNET_RELUES (apps/web/src/lib/espace/carnet-cartes.ts, sinon la rafale de l'espace abonné passe en « carnet en retard »), CI verte ; en ligne mais masqué jusqu'au 1er (vérification en lecture seule : /carnet/AAAA-MM en 404, mois courant en 200, /api/health avec checks.content.carnet ok).
2. S'il manque quoi que ce soit : le dire à Thomas tout de suite avec ce qui reste à faire et le planning pour finir avant le 20 (alerte du garde-fou contenu-mensuel) et au plus tard le 25 ; lancer la production selon la méthode du carnet de janvier 2027 (docs/copy/carnet-2027-01/ : étalons calibrés AVEC Thomas, vagues de candidates, critiques à l'aveugle A et B, versions fiches-vN.json) ; mise en ligne seulement avec son go explicite, par @infrastructure (contrôles, tail 10 min, retour arrière prêt), consignée dans REPLIT_ACTIONS.md.
3. Mois d'après (M+2) : si sa production n'a pas commencé, proposer à Thomas de la lancer maintenant, pour qu'il soit validé avant le 15 du mois prochain.
4. Trace : une ligne datée dans project-context.md (mémo), commit et push, CI du commit vérifiée.
5. Résumé court à Thomas : état de M+1 (présent, validé, relu, masqué), M+2, décisions à prendre.
Rien en ligne sur le site, ni base, ni Stripe, ni DNS sans go explicite de Thomas. Tout serveur local sous env -i (jamais avec les clés de la session). Zéro tiret cadratin dans le client-facing.
```

## J+28 : bilan SEO et lettre

```text
C'est le 23/12 9h10 : lance le bilan J+28 de la mise en ligne SEO s27 de Deviens Marrant et le point sur la lettre. Applique CLAUDE.md (Brief compris + Plan, délégation à @seo et @data-analyst, anti-timeout). git pull de la branche de travail ; relis le mémo de project-context.md, docs/marrant/bilan-j14-s27.md (en particulier « Prochaine mesure : J+28 »), docs/marrant/releves-j14-s27.md, docs/seo/plan-pages-qui-vendent-s27.md et docs/marrant/plan-conversion-2026-12.md.
0. CI GitHub du dernier commit de la branche verte, sinon cause trouvée et dite à Thomas.
1. Relevés bruts en lecture seule, même méthode que le J+14 : Search Console (compte de service du vault, téléchargé dans le scratchpad, jamais affiché ni commité), Bing Webmaster (BING_WEBMASTER_API_KEY), Umami (UMAMI_API_KEY, NEXT_PUBLIC_UMAMI_WEBSITE_ID), Stripe (abonnements, résiliations, lecture seule), base (lecture seule, CancellationFeedback, inscriptions à la lettre) ; dans docs/marrant/releves-j28-s27.md, commité.
2. Bilan par @seo dans docs/marrant/bilan-j28-s27.md : deux fenêtres de même longueur (28 j se terminant le 24/11 contre 26/11 → dernier jour disponible) plus ref28 ; seuils J+28 du plan (autoderision-interactions position < 9, comment-devenir-drole position < 10 sur sa requête, 5-types CTR > 2 % à position égale) ; contrôle de saison (pages non retouchées et non saisonnières contre pages blagues, baisse attendue du 24/12 au 01/01) ; lot 2 (actions 6 + 3, si mis en ligne) : position seulement ; meilleures-blagues : position (4,6 au J+14) et CTR après le chantier 1 s'il est en ligne ; décision sur l'action 4 (exercices-developper-humour) ; points de suivi du J+14 (humour observationnel, canonical de /vannes?page=N, comment-faire-rire-un-homme).
3. Lettre : inscriptions et confirmations depuis le 26/11 (Umami blog-lettre-envoi, lettre-focus, blog-cta-clic, lettre-confirmee ; base en lecture seule), résultat du test d'inscription en production du 12/12, seuil du chantier 2 (≥ 4 inscriptions sur ~160 vues), panne exclue ou non.
4. Commit et push, CI du commit vérifiée. Mettre à jour le suivi du plan conversion.
5. Résumé court à Thomas : verdict SEO, lettre, conversion, décisions proposées (lot suivant).
Rien en ligne sur le site, ni base, ni Stripe, ni DNS sans go explicite de Thomas. Tout serveur local sous env -i (jamais avec les clés de la session).
```

## Carnet de janvier visible en ligne (01/01)

```text
C'est le 01/01/2027 10h13 : vérifie que le carnet de janvier 2027 de Deviens Marrant est bien visible en ligne (déposé masqué le 07/12/2026, version 7b71d525, bascule automatique au 01/01 à minuit Paris par listPublishedCarnets). Applique CLAUDE.md (Brief compris + Plan, anti-timeout). git pull de la branche de travail ; relis le mémo de project-context.md et l'entrée du 07/12 de REPLIT_ACTIONS.md (vérifs prod et détecteur de janvier).
Contrôles en lecture seule sur https://deviens-marrant.fr :
1. /carnet montre janvier comme carnet courant (time[dateTime] 2027-01) ; /carnet/2027-01 et ses fiches (/1, /6, /30) en 200 ; /carnet/2026-12 toujours accessible ; fiche offerte de janvier sur /abonnement, /carnet et les articles qui l'affichent ; sitemap à jour ; /api/health ok avec checks.content.carnet ok.
2. Espace abonné : les fiches de janvier figurent dans FICHES_CARNET_RELUES (apps/web/src/lib/espace/carnet-cartes.ts) et la version en ligne les contient (sinon la rafale passe en « carnet en retard ») ; lettre hebdo et lettre mensuelle de janvier alimentées par le bon carnet.
3. Aucune 5xx ni erreur dans les logs de la nuit de la bascule si accessibles en lecture seule.
4. CI GitHub du dernier commit de la branche verte, sinon cause trouvée et dite à Thomas.
5. Si quelque chose cloche : diagnostic, correctif préparé et retour arrière prêt, mais rien en ligne sans go explicite de Thomas.
6. Trace : ligne datée dans REPLIT_ACTIONS.md, commit et push, CI du commit vérifiée. Résumé court à Thomas.
Rien en ligne sur le site, ni base, ni Stripe, ni DNS sans go explicite de Thomas. Tout serveur local sous env -i (jamais avec les clés de la session).
```

## Revue humour et validation du lot S01 (24/12)

Texte réécrit le 21/12 (DM4) : l'original, créé le 19/12 sur DM3, n'avait pas été reporté ici.

```text
C'est le jeudi 24/12 9h47 : revue humour et validation du lot S01 (25 au 31/12) de Deviens Marrant, prévue par la revue S51 du 19/12 (docs/social/revues/2026-S51.md, « Production suivante »). Applique CLAUDE.md (Brief compris + Plan, délégation à @social et à deux juges à l'aveugle, anti-timeout). git pull de la branche de travail ; relis le mémo de project-context.md, docs/social/referentiel-exigences-v6.md (en entier, surtout § 11 « Revue humour avant publication »), le playbook le plus récent de docs/social/, docs/social/revue-humour-2026-12-19/synthese.md (méthode et étalons à 9), docs/copy/ton-alex.md et le dernier prompt Grok de docs/social/.
0. CI GitHub du dernier commit de la branche verte, sinon cause trouvée et dite à Thomas.
1. Lot : Drive 00. Me/02. Projets/02. Pro/Projets Web/Deviens Marrant/Social/lot-2026-S01/ (dépôt attendu de Grok le mercredi 23/12 à 20h, 2 versions par créneau). Lot absent ou incomplet : le noter, valider ce qui est là, dire à Thomas ce qui manque et rédiger la relance à copier pour Grok.
2. Revue humour (§ 11) : deux juges indépendants à l'aveugle notent le rire réel seul ; tests éliminatoires « 3 secondes » (un inconnu comprend la chute du premier coup) et « logique » (la situation tient, sans trou ni contradiction) ; objectif 9/10 chez les deux, aucun sous 8 ; écriture de la chute (réplique ou geste d'un personnage, une seule chute, pas devinable sans sa dernière ligne) ; sujets de catalogue seulement avec un angle neuf ; technique en court (nom + 8 mots au plus, ne redit pas la chute). Pour chaque créneau, retenir la meilleure version qui passe les deux tests (décision de Thomas du 19/12 : publier tous les jours) ; un créneau ne reste vide que si toutes ses versions ont une logique cassée. Pas de nouveaux étalons (Thomas, 19/12) : se caler sur l'existant.
3. Grille commune du référentiel v6 par @social (critique indépendante) ; réécritures proposées pour tout critère sous 9/10 ; statut par contenu : validé / à corriger / bloqué. Un contenu validé (9/10 ou plus sur chaque critère et barre du § 11) est diffusable par Grok sans go de Thomas (décision du 05/12). Vidéos jugées sur fichier.
4. Trace dans docs/social/revue-humour-2026-12-24/ (synthèse, notes des deux juges) et une ligne dans docs/social/revues/2026-S51.md (production suivante : statut du lot S01) ; message de validation à copier pour Grok dans docs/social/prompt-grok-2026-S01-validation.md (créneau par créneau : version retenue, texte exact si réécrite, statut). Commit et push, CI du commit vérifiée.
5. Résumé court à Thomas : lot reçu ou non, part du lot qui passe la barre, créneaux vides éventuels, message Grok à copier COLLÉ EN ENTIER, arbitrages réellement nécessaires.
Rien en ligne sur le site, ni base, ni Stripe, ni DNS sans go explicite de Thomas. Tout serveur local sous env -i (jamais avec les clés de la session). Zéro tiret cadratin dans le client-facing.
```

## Fin du test de la lettre (désinscription), 13/12/2026 10:40 Paris

```text
Fin du test d'inscription à la lettre (go de Thomas du 09/12 pour ce test seulement). Relis docs/qa/lettre-test-production-2026-12-12.md. Avec @qa : réinscrire l'adresse de test delivered+lettre-test-20261212@resend.dev par le formulaire d'un article (plus de 24 h depuis le 12/12 09:31:53 UTC), lire l'e-mail « déjà inscrit » via l'API Resend (lecture), suivre le lien de désinscription et cliquer « Me désinscrire », vérifier la page de résultat. Aucune autre écriture, rien d'autre en production. Noter l'heure des événements Umami de test. Compléter le fichier QA, commit et push, CI vérifiée, une ligne de résultat à Thomas.
```

Ids DM2 du 17/12 (session `session_012KNW64tDxSVUngyHumDhyC`, close, environnement Default), supprimés le 17/12 au soir par DM3 : revue `trig_016Uujc2dzAsoNeZeymDisjU`, carnet du 15 `trig_01CUXPzUcLuAr2Q7QtqXio7M`, J+28 `trig_01KU2EWAPh42kSq3VzJwVrtB`, janvier `trig_01JdVrqPhWsZNstivhAcoZFk`.

## Textes des tâches créées par DM4 le 23/12 (mot pour mot)

### « Marrant : désinscrire l'adresse de test de la lettre » (une fois, 24/12/2026 10:05 Paris)

> C'est le 24/12 10h05 Paris : désinscrire l'adresse de test `delivered+lettre-test-20261223@resend.dev` de la lettre de Deviens Marrant (go de Thomas du 23/12, « fais tout tout seul »). Brief compris + Plan d'abord. Déléguer à @qa (ANTI-TIMEOUT dans le prompt) la procédure pas à pas de `docs/qa/lettre-test-production-2026-12-23.md` : réinscription via /lettre, e-mail « Tu reçois déjà la lettre » remis (Resend en lecture), clic « Me désinscrire » (303 vers /lettre?statut=desinscrit), une seule exécution, heures UTC et événements Umami de test notés. Compléter le rapport QA, commit et push, CI vérifiée, une ligne à Thomas. Rien d'autre en production. L'adresse doit être désinscrite avant l'envoi du numéro 3 (07/01/2027 8 h).

### « Marrant : extrait du numéro 3 affiché » (une fois, 07/01/2027 08:23 Paris)

> C'est le 07/01/2027 8h23 Paris : vérifier en GET (lecture seule) que le bloc lettre de /blog/voeux-drole-nouvelle-annee (et d'un autre article CATALOGUE) affiche l'extrait du numéro 3 (« Dans le dernier numéro, quelqu'un te déroule ses résolutions du Nouvel An : » puis « Tu as prévu un créneau pour le jour où tu abandonnes ? ») et plus celui du numéro 2 ; si la page sert encore l'ancien extrait (ISR), revérifier 1 h après. Vérifier aussi dans Resend (GET) que le numéro 3 est parti et que l'adresse de test delivered+lettre-test-20261223@resend.dev ne l'a pas reçu. Brief compris + Plan d'abord ; noter le résultat dans REPLIT_ACTIONS.md (entrée extrait n°3), commit, push, CI, une ligne à Thomas. Rien en ligne.

### « Marrant : lecture du lien d'entraînement et SEO (20/01) » (une fois, 20/01/2027 09:37 Paris)

> C'est le 20/01/2027 9h37 : lecture à 4 semaines du lien d'entraînement de /blog/meilleures-blagues-droles-2026 (en ligne le 23/12/2026 10:48 UTC, version 8989c9c2) et point SEO de fin de fenêtre, prévus par docs/marrant/bilan-j28-s27.md (§ 5 et 7). Applique CLAUDE.md (Brief compris + Plan, délégation à @seo et @data-analyst, anti-timeout). git pull de la branche de travail ; relis le mémo de project-context.md, docs/marrant/bilan-j28-s27.md, docs/marrant/lettre-conversion-j28-s27.md, docs/marrant/releves-j28-s27.md (méthode) et l'entrée « DÉPLOYÉ (8989c9c2, 23/12) » de REPLIT_ACTIONS.md.
> 0. CI GitHub du dernier commit de la branche verte, sinon cause trouvée et dite à Thomas.
> 1. Relevés bruts en lecture seule, même méthode que le J+28, dans docs/marrant/releves-2027-01-20.md, commité : Search Console (compte de service du vault, téléchargé dans le scratchpad, jamais affiché ni commité ; fenêtres de 28 j avant/après le 23/12, semaines entières, pages témoins non retouchées), Bing, Umami (clics de l'encart data-lien-entrainement, src blog-blagues-entrainement vers /parcours/repartie, étape 1 commencée, passages vers /abonnement, abonnements), Stripe (lecture seule), base de production en lecture seule par MARRANT_DATABASE_URL (jamais NEON_DATABASE_URL ; pilote HTTPS @neondatabase/serverless hors dépôt, transaction readOnly, adresse jamais affichée ; si la variable est absente de la session, le dire et passer par une session de contrôle neuve).
> 2. Verdict par @seo : meilleures-blagues contre sa référence (position 5,0, CTR 6,02 %, 7,1 % hors « blague humour noir 2026 » ; seuil de non-régression proposé : position ≤ 5,5 et CTR hors cette requête ≥ 6,0 %) ; lot 2 (comment-avoir-de-la-repartie : retour de l'ancien title si sa position est restée au-dessus de 15) ; action 4 (exercices-developper-humour) après la fin du test offre-tot du 16/01 ; décision sur le lot suivant.
> 3. Verdict conversion par @data-analyst : le lien d'entraînement fait-il voir l'intérêt de l'entraînement puis payer (objectif de Thomas du 20/12) ; garder, retoucher ou retirer ; ensuite seulement, chantier 1 sur meilleures-blagues (reporté après le 20/01).
> 4. Extrait du numéro 4 de la lettre (envoi le 04/02/2027) : s'il manque dans LETTRE_EXTRAITS (apps/web/src/config/textes/conversion-chantiers-1-2.ts), le faire écrire par @copywriter (réplique « La joueuse » du numéro 4, copiée mot pour mot de apps/web/src/data/lettre/numeros.json), relecture à l'aveugle par @reviewer, intégration avec test, contrôles, et mise en ligne avant le 04/02 sur go de Thomas (méthode du numéro 3 : docs/copy/extrait-lettre-n3-2026-12-23.md, REPLIT_ACTIONS.md).
> 5. Bilan dans docs/marrant/bilan-2027-01-20.md, suivi du plan conversion à jour, commit et push, CI du commit vérifiée. Résumé court à Thomas : verdicts, décisions proposées.
> Rien en ligne sur le site, ni base, ni Stripe, ni DNS sans go explicite de Thomas. Tout serveur local sous env -i (jamais avec les clés de la session).
