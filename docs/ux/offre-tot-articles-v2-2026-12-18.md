# Offre à 1,99 € placée tôt dans les articles : spec v2 (18/12/2026)

Remplace la v1 (`docs/ux/offre-tot-articles-2026-12-18.md`, non modifiée) après la critique de @design (`docs/design/critique-offre-tot-2026-12-18.md`, 8/10, 6 corrections). Périmètre : `repondre-moqueries-avec-humour`, `exercices-developper-humour`, `citation-drole`. Aucun code, aucun texte définitif : seuls le rôle et la longueur maximale de chaque ligne sont fixés (textes après étalons validés par Thomas, puis @copywriter, P0 s8). Tout ce qui est destiné au visiteur est sans tiret cadratin. Mise en ligne : décision et go de Thomas, par @infrastructure, consignée dans `REPLIT_ACTIONS.md`.

Ce qui reste identique à la v1 (notes 9 de @design, ou non critiqué) : décision d'emplacement (un seul bloc, l'encart du milieu transformé, fenêtre 24-33 % de l'article, bloc de fin conservé), cible tactile (bouton 48 px, lien 44 px, 12 px d'écart), abonné masqué sans vide, rendu serveur, `src` distinctes, mesure `offre-tot` et seuil 3 clics sur 60 vues, garde-fou, durée, retour arrière (v1 §2, §4, §5).

## 1. Ce que montrent les captures zoomées (390 px, production du 18/12)

- Le bloc actuel est une carte grise à bord fin, étiquette en capitales espacées (« SITUATION OFFERTE CE MOIS-CI »), situation sur 4 lignes plus la question en gras, bouton violet « Voir la réplique ». Hauteur lue : environ 297 px en 390 px. Le bloc cible (380 à 440 px) est donc 85 à 145 px plus haut : les positions en % se lisent au haut du bloc, pas à son bas.
- Les trois captures ont le même bloc, pas de variante par article.
- Le haut d'écran porte en permanence un bouton violet plein « Tout ouvrir » (en-tête fixe, avec le prix « Tout ouvrir · 1,99 €/mois » à 1280 px). La règle de @design « un seul aplat violet par écran » est donc déjà fausse en l'état : voir §4, règle reformulée pour le corps de l'article, l'en-tête étant exclu.
- Les encadrés CLEF ont une barre latérale violette et un fond sombre teinté.

## 2. Points d'insertion exacts et écart avec les CLEF (correction 3)

Règle : le bloc se place après un paragraphe (ou en fin de section), jamais juste après un H2, à au moins 48 px de tout CLEF, dans la fenêtre 24-33 % mesurée sur le haut du bloc (hauteur d'article 390 px : `articleTop` + % de `articleH`, `positions.json`).

| Article | Fenêtre 24-33 % (haut du bloc, 390 px) | Bloc actuel (haut) | Élément juste avant | Élément juste après | Écart avec le CLEF le plus proche |
|---|---|---|---|---|---|
| `repondre-moqueries-avec-humour` | y 2 582 à 3 494 | y 3 129 (29 %) | Un CLEF : « CLEF : Le rebond sur mot-clé est la technique la plus rapide à apprendre. Tu n'as pas besoin de trouver une vanne… verbal : tu utilises la force de l'adversaire. » (fin de la section « Technique 2 ») | H2 « Technique 3 : Le compliment inversé, « Merci, c'est adorable » » (y 3 475), environ 54 px plus bas | Environ 40 px mesurés sur la capture (81 px à l'échelle 2x ; 41 px à 1280). Sous les 48 px exigés |
| `exercices-developper-humour` | y 2 183 à 2 946 | y 2 325 (26 %) | Paragraphe de fin de section « Niveau débutant » qui se termine par « …grimpe jusqu'à l'absurde total. Entraîne-toi avec nos vannes comme modèle. » (début du paragraphe non lisible sur la capture) | H2 « Niveau intermédiaire (10 min/jour) » (y 2 671), environ 49 px plus bas | Aucun CLEF visible dans la fenêtre de la capture : le texte au-dessus est un paragraphe courant. Distance non mesurable ici, à mesurer au premier rendu |
| `citation-drole` | y 3 262 à 4 430 | y 4 305 (32 %) | Paragraphe de fin de section « Citations pour répondre aux critiques avec élégance » qui se termine par « …la repartie [lien] détaille ces techniques de défense humoristique. » (début non lisible sur la capture) | H2 « Citations d'autodérision intelligente : l'art de se moquer de soi » (y 4 651), environ 54 px plus bas | Aucun CLEF visible dans la fenêtre de la capture. Le milieu à 32 % tombe en fin de section, pas dans une liste : la liste numérotée commence après le H2 suivant, donc le risque « au milieu d'une liste » de @design est écarté |

Constats par article (correction 3) :
- `exercices-developper-humour` et `citation-drole` : placement conforme (après un paragraphe, fin de section, pas collé à un H2 au-dessus). Rien à déplacer. Le seul point à contrôler est l'écart CLEF, que les captures ne permettent pas de mesurer : à faire au premier rendu par une mesure automatique de tous les encadrés CLEF de l'article (liste de leurs positions), pas à l'oeil.
- `repondre-moqueries-avec-humour` : le bloc actuel est collé à un CLEF (40 px). **Le déplacement exigé par la correction 3 (passer après la section suivante) est refusé pour cet article.** Preuve : la section suivante (« Technique 3 ») se termine à y 4 033, soit 38 % ; la fenêtre 24-33 % est dépassée, donc la règle de @design aboutit à « pas de bloc », ce qui supprime l'article qui convertit le mieux (17 % de clics sur l'encart, v1 §2). Alternative retenue, à valider par Thomas et @design : le bloc reste à sa place (après le CLEF de fin de section, avant le H2 « Technique 3 », donc jamais juste après un H2) et l'écart passe de 40 à au moins 56 px (marge haute portée de `my-8` à `mt-14` sur ce seul emplacement). Variante de repli si l'écart ne convainc pas : insérer le bloc avant le CLEF, après le dernier paragraphe de la section « Technique 2 » (premiers mots non lisibles sur la capture, à repérer dans le HTML), à condition que son haut reste au-dessus de y 3 494 ; elle sépare le CLEF de sa section et n'est pas préférée.

## 3. Structure du bloc : 5 lignes, bouton avant l'aperçu (corrections 1, 3, 4)

Une carte, dans le flux, jamais sticky ni flottante, aucun h2 ni h3. Actions à l'écran : 2 (bouton, lien), limite de 3 respectée.

| # | Ligne | Rôle | Longueur max | Typographie |
|---|---|---|---|---|
| 1 | Étiquette | Situer le bloc (le carnet) | 20 caractères | 14/20, `font-medium text-text-secondary`, sans capitales ni espacement de lettres (change : l'actuelle est en capitales espacées) |
| 2 | Accroche | Bénéfice pour ce lecteur, relié au thème de l'article, avec la promesse de « tout ouvrir » fusionnée (plus de ligne promesse séparée) | 80 caractères, 2 lignes maxi à 390 px | 20/28, `font-semibold text-text-primary` (`TITRE_CARTE` existant), `<p>` stylé |
| 3 | Bouton principal | « Tout ouvrir · 1,99 €/mois », une ligne à 390 px (28 caractères) | 28 caractères | `BOUTON_OFFRE` existant, `w-full min-h-12`, 16/600 |
| 3b | Réassurance | La `Reassurance` existante, collée sous le bouton (règle s26 : jamais de bouton à prix sans sa réassurance). Pas une ligne de contenu nouvelle | texte existant | 14/400, `mt-2` sous 768 px, `mt-4` dès 768 px |
| 4 | Aperçu de la fiche offerte | Preuve secondaire : début réel de la situation du carnet (la question « Tu réponds quoi ? » et la réplique restent derrière le lien) | 3 lignes à 390 px, soit 120 caractères environ [CALCUL : 14/20 dans une colonne utile d'environ 326 px, 40 caractères par ligne] | 14/20 `text-text-secondary`, ni gras ni titre, séparé du bouton par `border-t border-border pt-4` |
| 5 | Lien de sortie | Ouvrir la fiche offerte en entier, verbe d'action, jamais « en savoir plus » | 30 caractères | 14/20, `text-accent-link underline underline-offset-4`, `min-h-11`, centré sous l'aperçu, 12 px au moins sous la zone bouton et réassurance |

Ordre vertical : 1, 2, 3 (3b), 4, 5. Hauteur cible 380 à 440 px à 390 px (v1 : 340 à 420), toujours dans un écran de 844 px. Vérification : au premier rendu à 390 x 844, le bouton est entièrement visible dès que le haut du bloc est à 60 % de la hauteur d'écran.

Impact de la perte de l'aperçu : la capture montre que la situation entière tient en 4 lignes de 17 px environ ; au corps 14/20 elle ne tient en 3 lignes que tronquée. La troncature se fait à la phrase de situation, avec points de suspension, jamais au milieu d'un mot. Décision de contenu : @copywriter.

Destinations (inchangées) : bouton vers `/abonnement?src=blog-offre-tot-<slug>` ; lien vers `/carnet?src=blog-offre-tot-fiche-<slug>#fiche-…`. Aucun pop-up, aucun compte gratuit.

## 4. Matière, distinction, accessibilité (corrections 2, 5)

- Matière : `relative rounded-2xl border-2 border-accent-primary bg-background-card shadow-lg shadow-accent-primary/10 p-4 md:p-6`, sans halo, marges `my-8` (sauf le cas repondre-moqueries du §2). Interdits : `border-l-*`, fond `accent-primary/10` ou plus, guillemets, pictogramme décoratif, `accent-primary` ailleurs que le bord et le bouton. Le bloc est le seul du corps de l'article à avoir un bord violet de 2 px : il se lit comme un objet d'interface, pas comme un 3e CLEF (les CLEF ont une barre latérale et un fond teinté, vus sur les captures).
- Règle des aplats violets, reformulée après les captures : « un seul aplat violet **dans le corps de l'article** par fenêtre de 844 px ». L'en-tête fixe (bouton « Tout ouvrir ») est exclu : il est toujours présent et ne peut pas être retiré pour ce test. Le bloc de fin (45 % d'écart, plus de 4 000 px) ne partage jamais la fenêtre du bloc du milieu. Conséquence mesure : les clics de l'en-tête ne comptent pas dans `offre-tot` ; à noter pour que le lecteur du bilan ne confonde pas deux boutons « Tout ouvrir » visibles ensemble.
- Accessibilité : conteneur `<aside aria-labelledby="id-accroche">`, anneau de focus `focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background` sur bouton et lien, ordre de tabulation bouton puis lien, contraste du texte secondaire 7:1 minimum sur la carte, lien `accent-link` sur `bg-background-card` à 4,5:1 minimum à vérifier, aucun niveau de titre créé (test lecteur d'écran).

## 5. Réponses finales aux 5 questions de la v1 (§7), alignées sur @design

1. Hiérarchie : bouton avant l'aperçu, aperçu en `text-text-secondary`, le bouton est le seul élément saillant.
2. Distinction des CLEF : matière du §4.
3. Lien de sortie : lien souligné, pas de second bouton.
4. 390 à 1280 px : colonne unique, `w-full` dans la colonne de lecture (768 px maxi), `p-4` sous 768 px et `p-6` dès 768 px, bouton `w-full` à toutes les largeurs, aucune disposition en 2 colonnes à 1280 px, `min-h` réservé par palier (pas de saut à l'hydratation).
5. Coexistence avec le bloc de fin : variation, pas répétition. Le milieu porte le bouton plein de l'offre, le bloc de fin garde son rendu actuel ; même libellé et même destination, `src` distincte.

## 6. Mesure et tests

Mesure inchangée (v1 §4) : `blog-cta-vu` et `blog-cta-clic` avec `position=offre-tot`, `bouton=abonnement` ou `demo-fiche`, tunnel `abonnement-vu`, `checkout-ouvert`, `abonnement-reussi` avec la même `src`. Ajout : contrôle de rendu par article à 390, 768 et 1280 px (captures avant mise en ligne), mesure automatique de l'écart avec chaque CLEF (au moins 48 px, 56 px pour repondre-moqueries) et du % du haut du bloc (24-33 %), diff réel du corps d'article (P0 s11, déplacement de bloc seulement, aucun texte du corps touché).

| Test | Résultat attendu |
|---|---|
| Parcours persona sans aide | Le lecteur comprend en une lecture ce que le bouton ouvre ; friction possible H2 : « carnet » doit être connu, l'étiquette le nomme |
| Charge cognitive | 2 actions (bouton, lien) |
| Time-to-value | Clic, page `/abonnement`, paiement : 2 étapes |
| Edge cases | Abonné (masqué), JS coupé (rendu serveur), connexion lente (hauteur réservée), fenêtre 24-33 % sans point d'insertion conforme (pas de bloc offre, l'ancien bloc reste), retour après 30 jours (abonné masqué), aperçu plus long que 3 lignes (troncature à la phrase) |
| Accessibilité | §4 |

## 7. Ciblage par slug (point de timing, sans trancher la date)

- Oui : v1 §5 prévoit déjà une activation par liste explicite de 3 slugs ; les autres articles gardent le bloc fiche actuel (`milieu-1`) sans qu'aucune règle de la spec ne les touche.
- Les points d'insertion du §2 sont propres à chaque slug (positions mesurées par article, dérogation d'écart pour repondre-moqueries), donc une configuration par slug est nécessaire de toute façon ; rien dans la spec n'exige de changer le gabarit commun.
- Réserve : la spec décrit le comportement, pas le code ; que le bloc actuel soit rendu par le gabarit commun (donc que le code puisse cibler 3 slugs sans effet de bord) est à confirmer par @fullstack, et le test d'empreinte du corps sur les articles non ciblés le prouvera.

## 8. Tableau : correction de @design, ce qui change dans la v2

| # | Correction de @design | Ce qui change dans la v2 | Statut |
|---|---|---|---|
| 1 | Ordre étiquette, accroche, bouton, aperçu, lien ; promesse fusionnée dans l'accroche (80 caractères) ; bouton visible dès que le bloc est à 60 % de l'écran | §3 : 5 lignes, ligne promesse supprimée, accroche portée à 80 caractères, vérification à 60 % | Appliquée |
| 2 | Matière : carte à bord violet de 2 px, `shadow-lg`, `p-4 md:p-6`, `my-8`, interdits listés, un seul aplat violet par viewport | §4 : matière reprise mot pour mot ; règle des aplats limitée au corps de l'article car l'en-tête fixe porte déjà un bouton violet (preuve : captures 390 et 1280) | Appliquée, règle des aplats reformulée |
| 3 | Pas collé à un CLEF (48 px) ; après un paragraphe, jamais juste après un H2 ; si CLEF en fin de section, bloc après la section suivante ou pas de bloc | §2 : point d'insertion et écart par article ; exercices et citation conformes ; repondre-moqueries collé à un CLEF à 40 px | Appliquée pour 2 articles ; refusée pour repondre-moqueries (section suivante hors fenêtre, 38 %, 17 % de clics perdus) : écart relevé à 56 px, repli décrit |
| 4 | Bouton `w-full min-h-12`, `BOUTON_OFFRE`, réassurance dessous, hauteur 380 à 440 px | §3 : lignes 3 et 3b, hauteur 380 à 440 px | Appliquée |
| 5 | Accessibilité : `aside aria-labelledby`, anneau de focus, 12 px d'écart, contrastes à vérifier, aucun titre | §4 : repris, y compris tabulation et test lecteur d'écran | Appliquée |
| 6 | Calage et voisinage ; cas repondre-moqueries (CLEF avant le milieu) et citation-drole (liste) | §2 : les deux cas traités avec captures ; citation-drole écarté (fin de section, liste après le H2 suivant) | Appliquée, cf. correction 3 pour repondre-moqueries |
| Q1 à Q5 | Réponses aux 5 questions | §5 | Reprises |
| Limite signalée | « Contrôler sur une capture réelle du bloc » | §1 et §6 : captures zoomées lues ; contrôle à 390, 768 et 1280 px avant mise en ligne maintenu | Fait en partie |

## Handoff -> @design (re-critique), puis @copywriter via la session principale
- Fichier : `docs/ux/offre-tot-articles-v2-2026-12-18.md`.
- Décisions : 5 lignes, bouton avant l'aperçu, carte à bord violet, points d'insertion par article, activation par liste de 3 slugs.
- À trancher : dérogation d'écart CLEF pour repondre-moqueries (Thomas et @design), reformulation de la règle des aplats violets (en-tête exclu), textes après étalons de Thomas. Premiers mots des paragraphes d'insertion de exercices et citation-drole non lisibles sur les captures : repérage par leur fin de phrase, à confirmer dans le HTML par @fullstack.
