# Ouverture de session Marrant : procédure obligatoire

Demande de Thomas du 26/11/2026 : « tout ça doit te survivre. Donc chaque ouverture de nouvelle session doit récupérer la revue hebdo et la lancer. »

À faire par TOUTE nouvelle session, juste après le « Brief compris / Plan », avant le reste du travail. Durée : quelques minutes.

## 1. Reprendre les tâches programmées

Les tâches programmées (outils `list_triggers`, `create_trigger`, `delete_trigger`, `send_later` du serveur claude-code-remote) sont rattachées à UNE session. Si elles visent une ancienne session, elles ne serviront plus quand celle-ci sera archivée.

1. `list_triggers` (avec `include_completed: false`) : chercher les tâches dont le nom commence par « Marrant ».
2. Pour chacune, si son `persistent_session_id` n'est pas la session courante (`get_session` sans argument donne l'id courant) : la recréer à l'identique (même nom, même horaire, même prompt) rattachée à la session courante (`create_trigger` sans `persistent_session_id` ni `create_new_session_on_fire`), puis supprimer l'ancienne (`delete_trigger`). Ne jamais laisser deux copies actives.
3. Tâches attendues (au 10/12/2026, session « DM69 » ; rattachées à « DM3 » du 17 au 20/12, à « DM4 » depuis le 21/12, ids dans `taches-programmees.md`) : 5 tâches « Marrant » rattachées à la session. **Textes exacts et ids : `docs/marrant/taches-programmees.md`** (le 10/12, l'ancienne session avait disparu avec ses tâches et 4 prompts sur 5 n'existaient nulle part : ne plus jamais créer ou modifier une tâche sans reporter son texte dans ce fichier) :
   - « Marrant, revue du samedi (blog, SEO, réseaux) » : `CRON_TZ=Europe/Paris 5 15 * * 6`, prompt = celui de la §4 ci-dessous.
   - « Marrant : suites du bilan J+14 (samedi 14 h) » : une fois, le 12/12/2026 14h00 Paris (demande de Thomas du 09/12 : « fais tout ça samedi 14h ») : actions SEO 6 + 3, chantiers 1 + 2 du plan conversion, inscription de test à la lettre en production (go donné pour ce test seulement).
   - « Marrant : carnet du mois suivant (le 15) » : `CRON_TZ=Europe/Paris 43 9 15 * *` (garde-fou demandé par Thomas le 07/12 : carnet du mois suivant validé et en ligne avant le 25).
   - « Marrant J+28 : bilan SEO et lettre » : une fois, le 23/12/2026 09h10 Paris (bilan dans `docs/marrant/bilan-j28-s27.md`).
   - « Marrant : carnet de janvier visible en ligne (01/01) » : une fois, le 01/01/2027 10h13 Paris.
   - « Marrant préparation mensuelle » : disparue le 10/12 et **non recréée** (recommandation suivie par Thomas : préparation mensuelle et Buffer éteints depuis s27, carnet couvert par la tâche du 15).
   Faites et closes (rien à recréer) : J+14 du 09/12 (`docs/marrant/bilan-j14-s27.md`), validation du lot S51 du 10/12 (`docs/social/validation-lot-s51-2026-12-10.md`).
   Si une tâche attendue manque et que sa date n'est pas passée : la recréer depuis `docs/marrant/taches-programmees.md`. Si sa date est passée sans que son bilan existe dans le dépôt : faire le travail maintenant.
4. Pourquoi rattachée à une session et pas « nouvelle session à chaque fois » : l'organisation ne permet pas de donner le connecteur Google Drive à une tâche qui crée sa propre session ; or la revue lit et écrit dans le vault.

## 1 bis. Contrôles systématiques (exigence de Thomas du 07/12/2026 : « que ça n'arrive plus jamais »)

1. **CI GitHub du dernier commit de la branche de travail** : vérifier son état à l'ouverture de session (`gh run list -R thomasissa-png/Marrant -b <branche> -L 3`), après CHAQUE push (code ou docs), et à chaque revue du samedi. Rouge = s'arrêter, trouver la cause, le dire à Thomas le jour même. Le 07/12, la CI était rouge depuis le 05/12 sans que la session le voie.
2. **Contenus datés du site** : le carnet du mois en cours et, après le 20, celui du mois suivant doivent exister (`apps/web/src/data/carnet/AAAA-MM.json`) ; idem pour tout autre contenu à date (lettres, lettre hebdo, missions) listé dans `REPLIT_ACTIONS.md`. Le carnet de décembre 2026 a manqué du 01/12 au 07/12 : offre incomplète sur /abonnement.

## 2. Rattraper une revue manquée

1. La revue de la semaine AAAA-Sxx (semaine ISO) laisse une trace dans le dépôt : `docs/social/revues/AAAA-Sxx.md` (voir §3).
2. Si on est samedi après 15h05, dimanche, ou en semaine, et que la trace de la dernière semaine écoulée (samedi passé) n'existe pas : lancer la revue maintenant, avec le prompt de la §4.
3. Si la session s'ouvre un samedi avant 15h05 : ne rien lancer, la tâche programmée s'en charge.

## 3. Trace de chaque revue

Chaque revue (programmée ou rattrapée) se termine par un commit de `docs/social/revues/AAAA-Sxx.md` : date et heure, ce qui a été fait (santé blog, SEO, rapport Grok lu ou absent, améliorations envoyées, prompt Grok produit), décisions demandées à Thomas. Pas de trace = revue considérée comme non faite.

## 4. Prompt de la revue hebdomadaire (référence, identique à la tâche programmée ; méthode v2 depuis le 05/12/2026, contrôles systématiques depuis le 07/12)

> C'est samedi 15h05 : lance la revue hebdomadaire de Deviens Marrant (demande de Thomas du 26/11/2026), selon la méthode Claude × Grok v2 adoptée le 05/12/2026 : docs/social/methode-revue-hebdo-claude-grok-v2.md, avec les 5 ajustements de docs/founder-preferences.md (ligne du 05/12). Applique CLAUDE.md (Brief compris + Plan, délégation à @seo @geo @social @data-analyst, anti-timeout). git pull de la branche de travail ; relis le mémo de project-context.md, docs/marrant/ouverture-session.md, docs/social/referentiel-exigences-v*.md et docs/social/playbook-v*.md (versions les plus récentes), la dernière revue de docs/social/revues/ et le dernier prompt Grok de docs/social/.
> 0. Contrôles systématiques (docs/marrant/ouverture-session.md §1 bis) : CI GitHub du dernier commit de la branche verte (sinon cause trouvée et dite à Thomas) ; carnet du mois en cours présent, et celui du mois suivant après le 20.
> 1. Santé du blog (pages et articles en 200, publications de la semaine, sitemap, /api/health).
> 2. SEO : Search Console (compte de service du vault, téléchargé dans le scratchpad, jamais affiché ni commité), Bing Webmaster (BING_WEBMASTER_API_KEY), visibilité IA (10 questions fixes) ; comparaison à durée égale avec la semaine précédente et aux références de docs/seo/plan-pages-qui-vendent-s27.md ; recommandations seulement si pas ok.
> 2 bis. Umami (UMAMI_API_KEY, NEXT_PUBLIC_UMAMI_WEBSITE_ID) : visiteurs et pages vues contre les 4 semaines précédentes ; sources ; pages d'entrée ; tunnel abonnement ; lettre ; espace abonné ; tendance 4 semaines ; ruptures de série signalées dans docs/marrant/plan-conversion-2026-12.md ; suivi des chantiers du plan conversion.
> 3. Réseaux, étapes 1 et 2 de la méthode : d'abord contrôler l'application des décisions de la revue précédente (preuve, effet, points ouverts) ; lire le rapport et le diagnostic de Grok dans le Drive 00. Me/02. Projets/02. Pro/Projets Web/Deviens Marrant/Social/ (rapport-grok-AAAA-Sxx.md) ; analyse par réseau à durée comparable, médianes si résultats dispersés ; audit qualité sur le rendu réel (fichiers déposés par Grok, vidéos jugées sur fichier) ; diagnostic de Claude écrit avant de confronter celui de Grok.
> 4. Étape 3 : 3 améliorations au plus (règle de Thomas), 2 à 3 tests actifs au plus (hypothèse, variable, comparaison, indicateur, durée, critère), acquis conservés. Rien de ce qui marche ne change, pas d'autopromotion, technique gardée en court.
> 5. Étapes 4 et 5 : relire le lot de la semaine suivante déposé par Grok (Social/lot-AAAA-Sxx/) avec la grille commune ; critique indépendante par @social ; réécritures proposées pour tout critère sous 9/10 ; statut validé / à corriger / bloqué. Un contenu validé à 9/10 ou plus sur chaque critère est diffusable par Grok sans go de Thomas (décision du 05/12). Si le lot manque, revue « partielle / bloquée » et validation à faire au plus tard le jeudi.
> 6. Étape 6 : prompt à copier pour Grok (docs/social/prompt-grok-AAAA-Sxx.md), COLLÉ EN ENTIER dans le résumé à Thomas (il ne voit pas les fichiers) ; mise à jour du référentiel et du playbook si une décision les change (nouvelle version, fichier neuf aussi déposé dans le Drive Social/) ; compte rendu au format §5 de la méthode dans docs/social/revues/AAAA-Sxx.md (statut, bilan, décisions précédentes, enseignements, tableau des décisions, production suivante, capitalisation, arbitrages de Thomas, 5 dimensions de §6) ; commit et push, puis vérifier la CI du commit. Dernière revue du mois : réexamen des orientations de fond.
> 7. Résumé court à Thomas : contrôles du point 0, blog, SEO, Umami (chiffres clés et tendance), bilan réseaux, statut du lot suivant, message Grok à copier (en entier), arbitrages réellement nécessaires.
> Rien en ligne sur le site, ni base, ni Stripe, ni DNS sans go explicite de Thomas. Tout serveur local sous env -i (jamais avec les clés de la session).

- **Base de production (lecture seule)** : variable `MARRANT_DATABASE_URL` (depuis le 23/12/2026), jamais `NEON_DATABASE_URL` (base d'un autre projet). Pilote HTTPS `@neondatabase/serverless` installé hors dépôt, transaction `readOnly`, adresse jamais affichée ni écrite.
