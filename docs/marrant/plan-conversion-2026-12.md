# Plan conversion, décembre 2026 (adopté par Thomas le 07/12)

Sources : `docs/data/parcours-visiteur-2026-12-07.md` (données Umami), `docs/growth/conversion-recos-2026-12-07.md`, `docs/ux/parcours-visiteur-recos-2026-12-07.md`, `docs/qa/lettre-formulaire-2026-12-07.md`. Décision : `docs/founder-preferences.md` (07/12). Consigne de Thomas : « vérifie vraiment bien ».

Objectif réaliste : une 2e page vue et des inscriptions à la lettre ; effet direct sur l'abonnement estimé à 1 à 3 abonnés par mois au trafic actuel [HYPOTHÈSE].

## Chantiers et ordre

| # | Chantier | Page | Peut commencer | Indicateur Umami | Seuil de réussite (4 semaines) |
|---|---|---|---|---|---|
| 0 | Mesure : `mur-vu` émis à la visibilité du mur ; `lettre-focus` au clic dans le champ | /vannes, articles | maintenant | — | événements justes, vérifiés en e2e et en prod |
| 4 | Accueil : vanne du jour dans le premier écran, dans le HTML initial | / | maintenant | clics depuis l'accueil, 2e page | de ~9 % à ~15 % de visites réelles avec clic [HYPOTHÈSE] |
| 3 | Mur Premium de /vannes : volume restant, 11e amorce à chute masquée, promesse recentrée, bouton plein | /vannes | maintenant | `abonnement-vu` src mur-vannes | 5 passages ou plus (1 aujourd'hui) |
| 1 | Articles blagues et phrases : ligne « la suite du même thème » en fin de section ; pages thème avec une suite | 2 articles, /vannes/theme/* | après le relevé SEO du 09/12 | `blog-sortie-clic` zone section | 2e page de ~11 % à ~16 % [HYPOTHÈSE] ; ≥ 28 clics vers les pages suivantes |
| 2 | Lettre : un bloc vers 55 %, compact, extrait réel, case courte (@legal) | articles | après le chantier 1 sur la même page, ou en même temps sur d'autres articles | `lettre-focus`, `blog-lettre-envoi`, `lettre-confirmee` | ≥ 4 inscriptions sur ~160 vues |

Un seul changement par page et par fenêtre de 4 semaines. Pas d'A/B test (volume insuffisant). Rien sur le prix, pas de compte gratuit, pas de pop-up (choix de Thomas).

## Contrôles obligatoires à chaque chantier (« vérifie vraiment bien »)

1. Vraies captures de l'existant (Chromium, 390, 768 et 1280 px, visiteur et abonné) avant toute conception.
2. Conception itérée par @design et @ux, agents distincts, à l'aveugle, sur captures réelles, jusqu'à 10/10 (P0 du 14/11).
3. Textes : 3 à 5 étalons calibrés avec Thomas avant tout brief @copywriter (P0 s8) ; relecture à l'aveugle (P0 s18).
4. Code par @fullstack avec tests unitaires et e2e de régression ; build, types, lint ; diff réel mesuré (intouchables : slugs, H2, FAQ, liens, chiffres, prix, P0 s11).
5. @reviewer à l'aveugle avant la mise en ligne ; @qa sur la préversion.
6. CI verte, go explicite de Thomas, mise en ligne par @infrastructure (contrôles, tail 10 min, retour arrière prêt).
7. Mesure à 2 et 4 semaines dans la revue du samedi ; retour arrière si l'indicateur baisse.

## Ruptures de série à signaler dans les revues

- `mur-vu` : à partir de la mise en ligne du chantier 0, compté à la visibilité réelle du mur (avant : au montage de la liste, y compris murs jamais vus, et envois perdus si Umami n'était pas encore chargé). Les chiffres d'avant et d'après ne se comparent pas ; nouvelle référence = 4 semaines après la mise en ligne. Les rapports hebdomadaires automatiques (`weekly-funnel.ts`, `weekly-parcours.ts`) ne le signalent pas : la revue du samedi le rappelle.
- `lettre-focus` : nouvel événement, pas d'historique.

## Suivi

| Date | Étape | Statut |
|---|---|---|
| 07/12 | Plan adopté ; captures de l'existant faites (`docs/captures/conversion-existant-2026-12-07/`) ; chantier 0 commité `fc25b2bf`, relu à l'aveugle (GO avec réserves, 8/10, `docs/reviews/chantier0-mesures-review-2026-12-07.md`), diff mesuré : seules lignes de balisage = 3 `ref` et 1 `onFocus`, classes identiques | en attente du go de Thomas |
| 09/12 | Relevé SEO J+14 (tâche programmée) : feu vert ou non pour toucher l'article « blagues » | à faire |
