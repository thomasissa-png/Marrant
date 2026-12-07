# Captures de l'existant en production, chantiers conversion (07/12/2026)

Auteur : @qa. Contexte : `docs/marrant/plan-conversion-2026-12.md`, contrôle n°1 (« vraies captures de l'existant avant toute conception »), et §11 de `docs/ux/parcours-visiteur-recos-2026-12-07.md`.

**Conditions** `[LIVE]` : https://deviens-marrant.fr, le 07/12/2026 entre 8 h et 8 h 25 UTC. Chromium headless shell 1243 (Playwright 1.58.2), deviceScaleFactor 1, `isMobile` et tactile sous 768 px, locale fr-FR. Visiteur non connecté, **lecture seule** : aucun clic, aucun formulaire, aucune connexion. Umami coupé côté navigateur (`localStorage umami.disabled=1`, mécanisme du site) : **0 requête d'envoi Umami** sur toutes les pages, les statistiques ne sont pas touchées. Chaque page est défilée jusqu'en bas avant capture (chargement paresseux), puis mesurée dans le DOM. HTML initial relevé par `curl` (sans JavaScript). Les captures « abonné » prévues par le plan ne sont pas faites (pas de connexion dans ce périmètre).

## 1. Liste des captures (146 PNG)

Convention : `page_largeur_zone.png`. « ecran-NN » = vues écran successives (hauteur d'une fenêtre, de haut en bas).

| Page | Fichiers |
|---|---|
| Article blagues `/blog/meilleures-blagues-droles-2026` | `blagues_{390,1280}_page-entiere.png` ; `blagues_390_ecran-01..19`, `blagues_1280_ecran-01..13` ; fins de section `blagues_{390,1280}_fin-section-01..07-<ancre>.png` ; `blagues_{390,1280}_lettre-milieu.png`, `_lettre-fin.png`, `_offre-fin.png` |
| Article phrases `/blog/phrases-droles-conversations` | idem : `phrases_{390,1280}_page-entiere.png` ; `phrases_390_ecran-01..17`, `phrases_1280_ecran-01..12` ; `phrases_{390,1280}_fin-section-01..06-<ancre>.png` ; `_lettre-milieu`, `_lettre-fin`, `_offre-fin` |
| `/vannes` (390, 768, 1280) | `vannes_{390,768,1280}_haut-jusqu-au-mur.png` (du haut au bas du mur inclus) ; `_mur-gros-plan.png` ; `_mur-vue-ecran.png` (fenêtre réelle, mur centré, en-tête collant compris) ; `vannes_390_ecran-01..08`, `vannes_768_ecran-01..04`, `vannes_1280_ecran-01..04` (page entière) |
| `/vannes/theme/soirees` (390, 1280) | `theme-soirees_{390,1280}_page-entiere.png`, `_fin-de-liste.png`, `_fin-de-page.png` (dernier écran, pied de page) |
| `/` accueil | `accueil_{375x812,390x844,1280x720,1280x800}_premier-ecran.png` (après chargement complet) et `_premier-ecran-domcontentloaded.png` (premier rendu, squelettes visibles) ; `accueil_{390,1280}_page-entiere.png` ; `accueil_{390,1280}_contenu-du-jour-gros-plan.png` (recadrage de la page entière, y 700 à 1520 / 700 à 1500) |

## 2. Erreurs JS et réseau

| Page | Erreurs console | Exceptions JS | Requêtes en échec | Réponses ≥ 400 |
|---|---|---|---|---|
| Article blagues (390, 1280) | 0 | 0 | 0 | 0 |
| Article phrases (390, 1280) | 0 | 0 | 0 | 0 |
| /vannes (390, 768, 1280) | 0 | 0 | 0 | 0 |
| /vannes/theme/soirees (390, 1280) | 0 | 0 | 0 | 0 |
| Accueil (4 tailles) | 0 | 0 | 0 | 0 |

Avertissements console : aucun. Aucune bannière ni fenêtre modale (cookies ou autre) sur ces pages. `curl` : HTTP 200 partout (accueil 118 Ko, /vannes 160 Ko, thème 81 Ko, blagues 183 Ko, phrases 143 Ko).

## 3. Articles : positions des blocs

% article = position du haut du bloc entre le haut (0 %) et le bas (100 %) de `[data-blog-body]` ; au-delà de 100 % = après le corps. % page = rapporté à la hauteur totale de la page.

| Mesure | Blagues 390 | Blagues 1280 | Phrases 390 | Phrases 1280 |
|---|---|---|---|---|
| Hauteur page / corps de l'article | 15 442 / 11 406 px | 10 222 / 7 492 px | 13 840 / 9 508 px | 8 922 / 6 092 px |
| **Lettre milieu** (haut, hauteur) | 3 167 px, **428 px** | 2 053 px, **340 px** | 2 395 px, 428 px | 1 539 px, 340 px |
| Lettre milieu en % article / % page | **24,3 %** / 20,5 % | 22,9 % / 20,1 % | **20,6 %** / 17,3 % | 19,0 % / 17,2 % |
| Lettre fin (haut, hauteur) | 11 843 px, 428 px | 7 873 px, 340 px | 9 981 px, 428 px | 6 513 px, 340 px |
| Lettre fin en % article / % page | 100,4 % / 76,7 % | 100,5 % / 77,0 % | 100,4 % / 72,1 % | 100,7 % / 73,0 % |
| Offre de fin `data-blog-bloc-fin` (haut, hauteur) | 12 310 px, 318 px | 8 252 px, 277 px | 10 448 px, 318 px | 6 892 px, 277 px |
| Offre de fin en % article / % page | 104,4 % / 79,7 % | 105,6 % / 80,7 % | 105,3 % / 75,5 % | 106,9 % / 77,2 % |
| Bloc d'appel du milieu (`data-blog-cta-position` ≠ fin) | **absent** | absent | absent | absent |
| Zone `data-blog-zone="sortie-section"` | **0** (n'existe pas) | 0 | 0 | 0 |
| Zones `data-blog-zone` présentes | lettre ×2, cluster, related | idem | idem | idem |

Place de la lettre milieu : directement après la fin de la 1re section H2 (blagues : soirée ; phrases : machine à café), séparée de la phrase-lien de fin de section par un filet (`hr`), avant le H2 suivant. Ordre en bas d'article : dernier paragraphe, lettre fin, offre de fin, puis blocs cluster et related.

### Fins de section et leurs liens « la suite » (blagues ; positions à 390 px, % article à 390 / 1280)

| # | Section | Dernier paragraphe avec lien interne | Lien | % article |
|---|---|---|---|---|
| 1 | Soirée (n°1 à 8) | « Il t'en faut d'autres pour ce soir ? Elles t'attendent avec leur chute et leur décryptage : les blagues de soirée. » | `/vannes/theme/soirees` | 22,9 / 21,1 |
| 2 | Bureau | « … : les blagues de boulot. » | `/vannes/theme/boulot` | 39,8 / 39,6 |
| 3 | Date | « … : les blagues de dating. » | `/vannes/theme/dating` | 50,3 / 49,6 |
| 4 | Famille | « … : les blagues de famille. » | `/vannes/theme/famille` | 59,0 / 57,7 |
| 5 | Potes | « C'est là que tout commence… il y a des exercices pour développer… » (pas en fin de section : 997 px avant le H2 suivant à 390) | `/blog/exercices-developper-humour` | 60,9 / 59,9 |
| 6 | WhatsApp / réseaux | aucun lien interne dans la section | — | — |
| 7 | Pépites inclassables | « Pas sûr de ton style ? Le quiz… » | `/quiz-humour` | 88,2 / 88,5 |
| 8 | Comment bien raconter | « → Comment devenir drôle : le guide complet… » | `/blog/comment-devenir-drole` | 99,5 / 99,7 |

Forme de ces liens (mesurée) : lien souligné dans une phrase de paragraphe, 16 px, couleur violette ; hauteur de ligne de lien 20 px (46 px quand il passe sur 2 lignes). Section 1 : un 2e lien plus haut dans le même bloc (« améliorer ton timing »).

Phrases (390 / 1280) : fin machine à café → `/blog/comment-avoir-de-la-repartie` + `/blog/conversation-machine-a-cafe` (18,4 / 16,4 %) ; soirées → `/parcours` (39,5 / 38,1 %) ; date → `/blog/comment-avoir-de-la-repartie` (53,0 / 51,1 %) ; se reconstruire → `/parcours` (63,3 / 61,3 %) ; WhatsApp et SMS : aucun ; réunions : aucun ; l'art de la phrase drôle → `/conseils` (91,6 / 91,1 %) ; mémorise 5 → `/parcours` (99,5 / 99,6 %). **Aucun lien de fin de section vers une page thème `/vannes/theme/*`** dans l'article phrases.

### Contenu et style des blocs (identiques sur les deux articles)

- Lettre (milieu et fin) : titre « Une situation, trois répliques, chaque mois », sous-titre « Gratuite, par e-mail, avec un exercice. », libellé « Ton adresse e-mail », champ, case de consentement (5 lignes à 390 px, 2 lignes à 1280 px), bouton « Envoie-moi la lettre », mention de 3 lignes à 390 px.
- Bouton de la lettre **milieu : contour** (fond transparent, bordure violette 1 px) ; bouton de la lettre **fin : plein** (fond `rgb(124,58,237)`).
- Offre de fin : titre « La vanne dans ta bouche, pas dans ton téléphone » (blagues) / « Ces techniques, rode-les avant la prochaine pique » (phrases), bouton **contour** « Tout ouvrir · 1,99 €/mois », réassurance 14 jours, lien « Tester l'étape 1 de Répartie, gratuite », « Sans compte. ».

## 4. /vannes : du haut jusqu'au mur

| Mesure | 390 × 844 | 768 × 1024 | 1280 × 800 |
|---|---|---|---|
| Hauteur de page | 6 179 px | 3 905 px | 3 113 px |
| **Haut du mur** `[data-mur-liste="vannes"]` | **3 345 px** (54,1 % de la page, 3,96 écrans) | 1 915 px (49,0 %) | 1 605 px (51,6 %) |
| Hauteur du mur | 241 px | 233 px | 169 px |
| Disposition des 10 cartes | 1 colonne | 2 colonnes | 3 colonnes (10e carte seule sur sa rangée) |
| Bouton du mur | « Ouvrir la suite des vannes · 1,99 €/mois », **contour** (fond transparent, bordure 1 px violette `rgb(139,92,246)`), 324 × 48 px | idem, 338 × 48 px | idem, 338 × 48 px, à droite du texte |
| Bouton de l'en-tête collant, visible en même temps que le mur | « Tout ouvrir », **plein** `rgb(124,58,237)`, 98 × 44 px | « Tout ouvrir · 1,99 €/mois », plein, 188 × 44 px | idem |

- Texte du mur, dans l'ordre : « Les 10 vannes gratuites, c'est fait. » / titre « Encore des vannes à ressortir » / bouton / « Premier paiement remboursable sous 14 jours. Résiliable depuis ton profil. » / lien souligné « Tester l'étape 1 de Répartie, gratuite » (44 px de haut).
- **Aucune carte floutée** : le seul élément avec un flou est l'en-tête (`backdrop-blur-md`). Aucun nombre de vannes restantes, aucune amorce de la suite dans le mur.
- En-tête collant (`sticky`, 117 à 121 px de haut) : visible dans la même fenêtre que le mur aux 3 largeurs (`vannes_*_mur-vue-ecran.png`), donc deux boutons d'offre (plein en haut, contour au mur) sont à l'écran ensemble.
- HTML initial (`curl`) : les amorces des cartes sont présentes (12 occurrences de « Révéler », amorce « Ma voisine m'a invité… » trouvée) ; **le mur n'y est pas** (0 occurrence de `data-mur-liste`, « Les 10 vannes gratuites », « Ouvrir la suite ») : il est ajouté côté navigateur.
- Sous le mur : FAQ « Questions fréquentes ».

## 5. /vannes/theme/soirees : fin de page

- H1 « Blagues de soirée à sortir entre potes », intro, rangée de pastilles thèmes (défilante), puis **9 cartes-liens vers des fiches** (amorce seule, pas de chute ni de décryptage affichés), puis un seul bouton « Voir toutes les vannes » en **contour** (fond transparent, bordure grise), puis le pied de page.
- Hauteur de page : 2 583 px à 390 (fin de la liste à 1 547 px), 1 445 px à 1280 (fin à 967 px). 2 colonnes de cartes à 1280.
- Absents de la page : mur ou offre, bloc lettre, lien de retour vers l'article blagues, H2.
- Typographie (390 px) : guillemets séparés de leur mot en fin de ligne (« à la « / table… », « c'est ma chanson ! / » toutes… »), visible sur `theme-soirees_390_page-entiere.png`.

## 6. Accueil : premier écran et vanne du jour

| Mesure | 375 × 812 | 390 × 844 | 1280 × 720 | 1280 × 800 |
|---|---|---|---|---|
| Bouton « Apprends à répondre à une pique, gratuit » (plein) | 415 à 463 px | 415 à 463 px | 473 à 521 px | 473 à 521 px |
| 3 pastilles parcours | empilées, 515 à 663 px | empilées, 515 à 663 px | une rangée, 573 à 617 px | idem |
| H2 « Ton contenu du jour » | 759 px (visible) | 759 px (visible) | 761 px (**sous le pli**) | 761 px (visible, coupé) |
| Haut de la carte « Vanne du jour » | 827 px | 827 px | 833 px | 833 px |
| Étiquette « Vanne du jour » | 862 px | 862 px | 868 px | 868 px |
| Bouton « Révéler la chute » | 1 032 px | 1 032 px | 1 010 px | 1 010 px |
| **Vanne du jour par rapport au pli** (écart entre le pli et l'élément) | **sous le pli** : carte +15 px, « Révéler » +220 px | **sous le pli** : 17 px de bordure de carte visibles, « Révéler » +188 px | sous le pli : carte +113 px, « Révéler » +290 px | sous le pli : carte +33 px, « Révéler » +210 px |

- **HTML initial (`curl`)** : la vanne du jour **n'y est pas** (ni « Vanne du jour », ni l'amorce, ni « Révéler la chute ») ; le HTML contient le titre « Ton contenu du jour » et **3 squelettes `animate-pulse`** (178 px de haut). Au `DOMContentLoaded`, seuls les squelettes sont à l'écran (`accueil_*_premier-ecran-domcontentloaded.png`). Le contenu arrive par `GET /api/daily` (1 requête par chargement, HTTP 200), qui renvoie la vanne, sa chute et son décryptage.
- Le jour de la capture : amorce « Quelqu'un a récupéré le fauteuil que je venais de jeter à la déchetterie. Il l'a essayé sur place. » (catégorie Absurde), à côté de « Conseil du jour » et « Vidéo du jour ». Mobile : carrousel horizontal (carte à 86 % de large, la 2e carte dépasse à droite). 1280 : 3 cartes côte à côte.
- Premier écran à 390 et à 1280 : deux boutons pleins violets visibles ensemble (« Tout ouvrir » de l'en-tête et le bouton du hero). Preuve « 1 500+ inscrits bossent leur humour. » à 363 px (mobile) / 421 px (1280).

## 7. Écarts avec `docs/ux/parcours-visiteur-recos-2026-12-07.md`

| Point de l'analyse @ux | Constat en production le 07/12 |
|---|---|
| §3 et §4 R2.1 : encart « Voir la réplique » au milieu de l'article blagues (« 21 clics, tous au milieu », « ce qu'on ne touche pas ») ; §3 : encart « Tu réponds quoi ? » au milieu | **Aucun encart au milieu dans les deux articles** (aucun `data-blog-cta-position` autre que `fin`, aucun « Voir la réplique » ni « Tu réponds quoi » dans le HTML). Cause lue dans le code : l'encart `DemoVanne` ne s'affiche que si `getCarnetDemo()` trouve un carnet du mois courant ; `apps/web/src/data/carnet/` ne contient que `2026-10.json` et `2026-11.json`, donc rien en décembre. Le seul « bloc du milieu » actuel est la lettre. |
| §4 : « au poids visuel du bloc d'offre (carte bordée, bouton plein violet en bas d'article) » | Le bouton de l'offre de fin est en **contour** ; le bouton plein en bas d'article est celui de la **lettre fin**. |
| §5 R3 (sur captures du 17/11) : « Ton contenu du jour » à ~690 px à 375 ; 725 px à 1280, cartes à 780, amorce ~860 | DA actuelle : 759 px à 375 et 390, 761 px à 1280 ; cartes à 827 / 833 px. Conclusion inchangée : vanne du jour sous le pli aux 4 tailles, absente du HTML initial, squelettes. |
| §6 R4 : bouton de l'en-tête décrit comme « Premium » plein | L'en-tête porte « Tout ouvrir » (390) / « Tout ouvrir · 1,99 €/mois » (768 et 1280), plein. Il est visible en même temps que le mur aux 3 largeurs (question posée en R4.3). |
| §6 : mur « sous environ 3 000 px de cartes » à 390 | Haut du mur à 3 345 px à 390 ; 1 915 px à 768 ; 1 605 px à 1280. |
| §3 : « les blocs potes, WhatsApp et pépites n'en ont pas [de lien thème] (à vérifier pour pépites) » | Vérifié : potes → `/blog/exercices-developper-humour` (dans la section, pas en fin), WhatsApp → aucun lien, pépites → `/quiz-humour`. |
| §3 : l'article phrases « même mécanique » | Ses fins de section ne pointent vers aucune page thème : `/blog/comment-avoir-de-la-repartie` (×2), `/parcours` (×3), `/conseils`, `/blog/conversation-machine-a-cafe` ; 2 sections sur 8 sans lien. |
| Conformes | Lettre milieu après le 1er bloc (24,3 % blagues, 20,6 % phrases à 390), 428 px de haut à 390 (« ≈ 430 »), case de 5 lignes, mention de 3 lignes ; bouton du mur en contour et libellé exact ; pas de carte floutée ; page thème = amorces seules + « Voir toutes les vannes » en contour, sans offre ni lettre ; 3 pastilles empilées (≈ 150 px) sur mobile. |

## 8. Reproduire

Scripts (hors dépôt, dossier de travail de la session) : Playwright Node, `chromium.launch({ executablePath: chrome-headless-shell 1243, proxy })`, `addInitScript` pour `umami.disabled`, `goto(…, networkidle)`, défilement complet, mesures `getBoundingClientRect() + scrollY`. Aucun serveur local.
