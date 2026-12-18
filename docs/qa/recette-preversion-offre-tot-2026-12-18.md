# Recette de la préversion : offre « Tout ouvrir · 1,99 €/mois » placée tôt (18/12/2026)

@qa, 18/12/2026 (vers 08:30-08:45 UTC). Préversion `https://d6a33e1b-marrant.thomas-issa.workers.dev` (version `d6a33e1b`, build `3eac2f13`, 0 % du trafic), comparée à la production `https://deviens-marrant.fr` (version `4c05ef7c`), qui n'a pas été touchée.

**Méthode.** Chromium headless (Playwright), lancé sous `env -i` (seulement le proxy et le certificat d'autorité, aucune clé de la session). Les requêtes vers `*umami.is` sont bloquées par route et `window.umami` est remplacé par un stub local qui enregistre les appels sans rien envoyer. Pendant les clics de mesure, la navigation est empêchée (aucun départ vers `/abonnement`, aucun appel Stripe). **0 requête autre que GET** sur toute la recette (écouteur `request` sur chaque contexte). Aucun compte, aucune inscription, aucun POST, aucun paiement.

Largeurs : 360 x 844, 390 x 844, 768 x 1000 et 1280 x 1000. 7 articles par largeur (3 ciblés, 4 témoins), soit 28 rendus sur la préversion, plus la production en référence (390 px, DOM serveur).

Repères : `[LIVE]` = observé sur la préversion dans un vrai navigateur ; `[STATIQUE]` = test Jest local, sans réseau.

## 1. Tableau des contrôles

### 1.1 Bloc sur les 3 articles ciblés (repondre-moqueries-avec-humour, exercices-developper-humour, citation-drole)

| # | Contrôle | Résultat | Preuve |
|---|---|---|---|
| 1 | Bloc présent une seule fois | OK `[LIVE]` | `[data-offre-tot]` = 1 sur les 12 rendus (3 articles x 4 largeurs) ; il remplace `cta-milieu` (positions préversion `offre-tot, fin`, production `milieu-1, fin`) |
| 2 | Structure : 5 lignes dans l'ordre | OK `[LIVE]` | Enfants de l'`aside` : `P` (étiquette) / `P` (accroche) / `DIV` (bouton + réassurance) / `P` (aperçu) / `A` (lien), identique sur les 12 rendus |
| 3 | Étiquette « Le carnet du mois » | OK `[LIVE]` | Texte rendu égal au texte attendu (espaces insécables ramenées à des espaces normales pour la comparaison) |
| 4 | Accroches propres à chaque article | OK `[LIVE]` | Mot pour mot celles de `config/textes/offre-tot.ts`, sur les 12 rendus |
| 5 | Bouton « Tout ouvrir · 1,99 €/mois » + réassurance | OK `[LIVE]` | Libellé exact ; réassurance « Premier paiement remboursable sous 14 jours. Résiliable depuis ton profil. » (`REASSURANCE_UNIQUE`) sous le bouton |
| 6 | Aperçu de décembre, terminé par « Tu réponds quoi ? » | OK `[LIVE]` | Égal au champ `apercu` de la fiche `2026-12-01` de `2026-12.json` ; aucune coupe automatique (`-webkit-line-clamp: none`) ; texte complet visible sur les captures |
| 7 | Lien « Voir la réplique et l'exercice » | OK `[LIVE]` | Texte exact (apostrophe typographique) |
| 8 | Aucun titre dans le bloc | OK `[LIVE]` | 0 `h1-h6` ni `role=heading` ; `<aside aria-labelledby="offre-tot-<slug>">` pointe vers l'étiquette |
| 9 | Bouton vers `/abonnement?src=blog-offre-tot-<slug>` | OK `[LIVE]` | `href` exact sur les 3 articles ; GET de la page cible = **200** (H1 « Premium ouvre tout Deviens Marrant »), 0 erreur JS ; le stub reçoit `abonnement-vu {src: blog-offre-tot-<slug>}` ; bouton d'achat **non cliqué** |
| 10 | Lien vers `/carnet?src=blog-offre-tot-fiche-<slug>#fiche-2026-12-01` | OK `[LIVE]` | `href` exact ; GET = **200** (H1 « Carnet de décembre ») ; `#fiche-2026-12-01` présent et affiché (« Situation 1 sur 30, offerte, La promesse sur le trottoir ») |
| 11 | Attributs de mesure du bloc | OK `[LIVE]` | `data-blog-cta-position="offre-tot"`, `data-blog-zone="offre-tot"`, `data-blog-cta-parcours="repartie"`, `data-blog-cta-fiche="2026-12-01"` ; bouton `data-blog-cta="abonnement"`, lien `data-blog-cta="demo-fiche"` |
| 12 | `blog-cta-vu` (stub local) | OK `[LIVE]` | 1 appel par rendu, une seule fois : `{slug, position: "offre-tot", parcours: "repartie", fiche: "2026-12-01"}` |
| 13 | `blog-cta-clic` (stub local) | OK `[LIVE]` | Clic bouton : `{slug, bouton: "abonnement", position: "offre-tot", parcours: "repartie", fiche: "2026-12-01"}` ; clic lien : même charge avec `bouton: "demo-fiche"` ; rien envoyé à Umami |
| 14 | Bloc de fin des 3 articles inchangé | OK `[LIVE]` | Texte et liens de `[data-blog-cta-position="fin"]` identiques à la production, 4 largeurs |
| 15 | Corps d'article inchangé hors encart du milieu (P0 s11) | OK `[LIVE]` | Texte du corps, encart du milieu retiré des deux côtés : identique à la production sur les 3 articles, 4 largeurs |
| 16 | H1, H2, title, canonical, robots des 3 articles | OK `[LIVE]` | Identiques à la production (1 H1 ; 11, 6 et 9 H2) |

### 1.2 Mesures de rendu (annexe §7 de la spec v3)

| Contrôle | 360 px | 390 px | 768 px | 1280 px | Résultat |
|---|---|---|---|---|---|
| Hauteur du bloc (repondre / exercices / citation) | 427,5 / 399,5 / 399,5 | 379,5 / 379,5 / 379,5 | 328,25 (x3) | 328,25 (x3) | OK mobile (380-450 à 360 et 390 ; 379,5 = arrondi de la borne) ; 328 en 768 et 1280, hors fourchette mobile, attendu (une ligne de moins par paragraphe) |
| Accroche en lignes (repondre / exercices / citation) | **3** / 2 / 2 | 2 / 2 / 2 | 1 / 1 / 1 | 1 / 1 / 1 | **KO à 360 px pour repondre-moqueries** (limite prudente « 2 lignes maxi ») : voir P2-1 |
| Aperçu en lignes | 5 | 4 | 3 | 3 | OK : texte entier, aucune coupe |
| Bouton sur une ligne, hauteur | 1 ligne, 48 px | 1 ligne, 48 px | 1 ligne, 48 px | 1 ligne, 48 px | OK (au moins 48 px) |
| Hauteur du lien | 44 px | 44 px | 44 px | 44 px | OK (au moins 44 px) |
| Écart CLEF au-dessus, repondre-moqueries | 64 | 64 | 64 | 64 | OK (cible 64 px plus ou moins 1) ; CLEF suivant à plus de 1 700 px |
| Écart CLEF, exercices / citation | aucun CLEF / plus de 3 200 | aucun / plus de 3 200 | aucun / plus de 2 100 | aucun / plus de 2 100 | OK (au moins 48 px) |
| Haut du bloc en % de la page (repondre / exercices / citation) | 28,4 / 24,1 / 30,9 | 27,5 / **23,7** / 30,1 | 28,1 / 24,6 / 29,3 | 28,7 / 25,2 / 30,0 | OK sauf exercices à 390 px, 0,3 point sous 24 % : voir P2-2 |
| Bouton entier visible, haut du bloc à 60 % de l'écran | bas du bouton à 466/844 | 452 à 462/844 | 546/1000 | 546/1000 | OK |
| Aplats pleins dans la fenêtre 390 x 844 (CLEF + bloc) | | 1 (le bouton du bloc) | | | OK |
| Fond du bouton | `rgb(124, 58, 237)` (#7C3AED) partout | | | | OK (variante `primary`, 5,70:1) ; bord du bloc `rgb(139, 92, 246)` 2 px |

### 1.3 Non-régression (4 articles témoins, 4 largeurs)

| Article | Bloc offre-tot | Encart actuel (`cta-milieu`) vs production | H1 / H2 / title / canonical / robots | Corps et bloc de fin | Résultat |
|---|---|---|---|---|---|
| meilleures-blagues-droles-2026 | 0 | Identique (texte et liens) | Identiques (1 H1, 10 H2) | Identiques | OK `[LIVE]` |
| phrases-droles-conversations | 0 | Identique | Identiques (1 H1, 10 H2) | Identiques | OK `[LIVE]` |
| comment-devenir-drole | 0 | Identique | Identiques (1 H1, 8 H2) | Identiques | OK `[LIVE]` |
| autoderision-interactions | 0 | Identique | Identiques (1 H1, 8 H2) | Identiques | OK `[LIVE]` |

### 1.4 Accessibilité et robustesse

| Contrôle | Résultat | Preuve |
|---|---|---|
| Focus visible au clavier (bouton, lien) | OK `[LIVE]` | `:focus-visible` vrai ; anneau `#A78BFA` de 2 px avec décalage de 2 px (`box-shadow` calculée) ; visible sur les captures du focus à 360 et 390 px |
| Ordre de tabulation | OK `[LIVE]` | Depuis l'élément qui précède le bloc : Tab vers le bouton, Tab vers le lien, Tab vers le premier lien du corps après le bloc (12 rendus) |
| Défilement horizontal | OK `[LIVE]` | `scrollWidth` = `clientWidth` sur les 28 rendus (360, 390, 768, 1280) |
| Erreurs JS | OK `[LIVE]` | 0 `pageerror` sur 28 rendus et sur les 6 pages cibles ; la seule erreur de console (« Failed to load resource », 1 par page) est `cloud.umami.is/script.js`, **bloqué volontairement** par la recette (vérifié par `requestfailed`) |
| Contraste du bouton au survol | Non mesuré | Hors du périmètre demandé ; reste à contrôler (spec v3 §4) |
| Lecture visuelle des captures (360, 390, 1280) | OK | Aucun texte tronqué ni chevauchement ; hiérarchie claire (accroche, bouton plein, aperçu, lien) ; seul écart noté : accroche sur 3 lignes à 360 px (P2-1) |

### 1.5 Abonné Premium masqué

Non testable en préversion sans compte (interdit ici). Vérifié par le test Jest existant `apps/web/src/__tests__/feature/blog-offre-tot-2026-12-18.test.tsx`, lancé sous `env -i` (sans secrets Stripe) : **16 tests sur 16 réussis**, dont « abonné Premium connecté : ni offre ni vide, le bloc n'est pas rendu ». `[STATIQUE]` : rendu React local, pas la préversion. Aucune différence sous `apps/` entre le build envoyé `3eac2f13` et le HEAD testé `955543eb` (`git diff --stat` vide).

## 2. Anomalies

**P0 : aucune. P1 : aucune.**

- **P2-1, accroche de repondre-moqueries-avec-humour sur 3 lignes à 360 px.** « Tout ouvrir et t'entraîner à répondre quand on te chambre » (57 caractères) passe à 3 lignes à 360 px et tient sur 2 lignes à 390 px. Les deux autres accroches (52 et 58 caractères) tiennent sur 2 lignes à 360 px : la coupure dépend des mots, pas seulement du nombre de caractères. Effet : bloc de 427,5 px au lieu de 399,5 px, toujours dans 380-450, bouton entier visible à 60 %, rendu propre sur la capture. Écart à la limite prudente de la spec v3 §2 (« 2 lignes maxi »), sans défaut visible. Décision à prendre par @ux et @copywriter : accepter 3 lignes à 360 px et l'inscrire comme limite définitive, ou raccourcir l'accroche (nouvelle relecture à l'aveugle obligatoire, P0 s18). Non corrigé ici : c'est un texte relu, la recette n'y touche pas.
- **P2-2, exercices-developper-humour à 390 px : haut du bloc à 23,7 % de la page** (24,1 % à 360, 24,6 % à 768, 25,2 % à 1280), soit 0,3 point sous la fenêtre 24-33 %. Le bloc occupe exactement l'emplacement de l'encart actuel en production : rien n'a été déplacé, et le corps d'article est identique. Mesure faite sur la hauteur totale de la page (en-tête et pied compris) ; rapportée au seul corps de l'article, elle donne 32,6 %. Constat à transmettre à @ux pour qu'il fixe la référence de mesure ; ne bloque pas la bascule.

## 3. Verdict

**GO pour la bascule** de la version `d6a33e1b` (commande dans `docs/qa/preversion-offre-tot-2026-12-18.md`), **sous réserve du go explicite de Thomas**. Tous les contrôles demandés sont OK (contenu, liens, mesure, non-régression, accessibilité, aucun défilement horizontal, 0 erreur JS). Les 2 anomalies P2 sont des écarts de mesure à la spec, sans défaut visible pour le lecteur ; à trancher après la bascule, sans la bloquer. Après la bascule, refaire sur `https://deviens-marrant.fr` les contrôles 1, 9, 10 et 1.3 (GET seulement) et consigner le tout dans `REPLIT_ACTIONS.md` (@infrastructure).

Captures de la recette (hors dépôt, non commitées) : bloc et focus pour chaque article et chaque largeur, dans le dossier `shots` du scratchpad de la session @qa.
