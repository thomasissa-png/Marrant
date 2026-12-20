# Passation DM3 du 20/12/2026 (soir) vers la session suivante

Clôture propre demandée par Thomas (90 % de l'usage de la semaine). Arbre de travail propre, tout poussé sur `claude/ouverture-session-nzwj0w`. Aucun agent en cours. Rien n'a été mis en ligne le 20/12.

## 0. Ouverture de la nouvelle session

Appliquer `docs/marrant/ouverture-session.md` : reprendre sur la nouvelle session les 5 tâches programmées Marrant, aujourd'hui liées à la session DM3 :
- « Marrant J+28 : bilan SEO et lettre » (one-shot, 23/12 09:10 Paris)
- « Marrant : revue humour et validation du lot S01 (24/12) » (one-shot, 24/12 09:47 Paris)
- « Marrant, revue du samedi » (cron samedi 15:05 Paris, prochaine le 26/12)
- « Marrant : carnet de janvier visible en ligne (01/01) » (one-shot, 01/01 10:13 Paris)
- « Marrant : carnet du mois suivant (le 15) » (cron le 15 à 9:43 Paris)
Ne pas toucher à la tâche « Merry Dot » (autre projet).

## 1. Lien d'entraînement sur meilleures-blagues : GO de Thomas, à faire

Décision (founder-preferences, deux lignes du 20/12) : Thomas a suivi la reco ; vérification faite, l'accroche 3 ne tenait pas sa promesse (étape 1 de Confiance = observation). Retenu :
- accroche, mot pour mot : « Tu as la blague. Et quand c'est toi qu'on chambre, tu fais quoi ? »
- bouton, mot pour mot : « Tester l'étape 1, gratuite »
- destination : étape 1 gratuite de Répartie, `parcoursEtape1Href("repartie", <src dédié>)` (`apps/web/src/lib/entrees-parcours.ts`), src dédié à ajouter à `ParcoursEntreeSrc` pour mesurer les clics dans Umami
- emplacement : fin de la liste soirée de `/blog/meilleures-blagues-droles-2026` (contenu dans `blog-articles.ts`, vers les lignes 1417-1439), AVANT « Il t'en faut d'autres pour ce soir ? », qui reste
- réutiliser un encart existant du blog (`src/components/blog/article-cta.tsx`), aucun autre texte modifié (diff mesuré)

À faire par @fullstack (brief du 20/12 interrompu avant toute écriture) : code + test Jest + `npx tsc --noEmit -p tsconfig.build.json && npx next lint && npm run build`, `npx tsc --noEmit`, Jest sous `env -i` ; aperçu local sous `env -i`, Playwright 390x844 (dsf 2) et 1280, captures dans `docs/captures/lien-entrainement-2026-12-20/`, clic vérifié jusqu'à `/parcours/repartie?src=...#etape-1` ; ligne dans `REPLIT_ACTIONS.md`. Puis envoyer les captures à Thomas.
Mise en ligne : go déjà donné (« ok go »), **pas avant le 23/12** (un changement par page par fenêtre de 4 semaines), seulement si contrôles et CI verts et captures conformes ; par @infrastructure (versions deploy, contrôles, tail, retour arrière prêt). Si Thomas veut revoir les captures avant, attendre.

## 2. Carnet de février 2027 : fiches en relecture, v6 à produire

- 30 situations sur 30 retenues (`docs/copy/carnet-2027-02/selection.md`, `situations-retenues.md`).
- Fiches : `fiches-v5.json` est la dernière version. Relectures v5 : justesse 28/30 à 10 (`controle-v5-justesse.md`, corrections 06 et 20) ; anti-IA 13/30 à 10 (`controle-v5-ia.md`, 22 corrections, comptages et plafonds).
- Prochaine étape : @copywriter produit `fiches-v6.json` + `fiches-v6-changements.md` (corrections des deux rapports v5, `reponse` et `onTeDit` verrouillées, champs visés seulement, recomptage de TOUS les plafonds des rapports v4 et v5), puis les deux relectures à l'aveugle (justesse, anti-IA), et ainsi de suite jusqu'à 10/10 des deux côtés. Contrôle de la session principale à chaque version (JSON valide, `reponse` identiques, zéro tiret, diff des champs).
- Décisions à présenter à Thomas avec les fiches finales (réponses verrouillées) : F-03 « Je suis cultivé » au masculin ; 16 et 23 parlent de réorganisation ; 04 et 21 reposent sur « j'ai économisé ». Fiche déjà en ligne 2026-12-04 : « en relecteur généreux » met « tu » au masculin (à corriger plus tard, avec go).
- Ids `2027-02-29` et `2027-02-30` : vérifiés, le code n'en tire aucune date (clé opaque, numéro = position). Pas de changement.
- Intégration : `apps/web/src/data/carnet/2027-02.json` + `FICHES_CARNET_RELUES` + test Jest d'empreinte dans le même commit, en ligne masqué avant le 20/01, validé avant le 15/01, sur go de Thomas.

## 3. Conversion : où on en est

Étude du parcours rendue et vérifiée (`docs/data/parcours-visiteurs-2026-12-20.md` §10, `docs/ux/parcours-visiteurs-2026-12-20.md`). Ordre retenu : (1) lien d'entraînement ci-dessus ; (2) murs « plus de vannes » à recentrer sur l'entraînement, avec la décision sur les vannes réservées (fiches vannes : 0 clic Google en 16 semaines) ; (3) bouton d'en-tête « Tout ouvrir » qui doit dire ce qu'il ouvre, à partir du 09/01 ; (4) Google Pay / Apple Pay en second plan (le paiement ne perd personne ; l'étape qui perd est le compte avant paiement) ; (5) /carnet variante A ; (6) rétention après le 1er mois (3 sur 5 résilient), chantier à ouvrir.

## 4. Points ouverts hérités

Correctif anti-bruit OAuth non appliqué (`docs/marrant/diagnostic-oauth-2026-12-20.md`) ; variables de session `NEON_DATABASE_URL` et `ADMIN_PASSWORD` fausses (Thomas) ; extrait de la lettre n°3 avant le 07/01 ; 30 événements Umami de test.
