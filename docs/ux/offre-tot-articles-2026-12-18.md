# Offre à 1,99 € placée tôt dans les articles : conception UX (18/12/2026)

Demande de Thomas (17/12) : « l'inscription à 1,99 € arrive beaucoup trop tard, personne ne peut la voir ni cliquer dessus ». Accord du 18/12 pour concevoir et tester. Périmètre : `repondre-moqueries-avec-humour`, `exercices-developper-humour`, `citation-drole`. Aucun code, aucun texte définitif (calibrage d'étalons avec Thomas puis @copywriter, P0 s8). Sources : `docs/data/blog-encart-1-99-actualise-2026-12-17.md`, `docs/marrant/analyse-encart-premium-articles-2026-12-17.md`, `docs/marrant/plan-conversion-2026-12.md`, `docs/seo/contenu-partiel-articles-2026-12-17.md`, captures réelles `docs/ux/captures-offre-tot-2026-12-18/` (3 articles, 390 et 1280 px) et `positions.json`.

## 1. Ce que montrent les captures (production du 18/12)

- L'encart du milieu (fiche offerte du carnet, `data-blog-cta`) est déjà à 28, 32 et 34 % de l'élément article (repondre-moqueries, exercices, citation-drole, en 390 px). La note de l'analyse du 17/12 (« vers 40 % ») était une estimation par lignes : la position réelle est plus haute.
- Le bloc de fin est à 76, 75 et 92 % ; la lettre à 86, 84 et 97 %. En 390 px, la page fait 9 700 à 14 200 px de haut : l'offre de fin est à 6 à 12 écrans du haut.
- Entre le début et l'encart du milieu, le lecteur a passé 2 à 4 sections : il a déjà reçu de la valeur. Le milieu est donc le bon moment, pas le haut.

## 2. Décision d'emplacement

**Retenu : transformer l'encart du milieu actuel pour qu'il porte l'offre, sans ajouter de bloc, et le caler à 25-30 % du texte** (fin de la section H2 contenant le point 27 %, dans une fenêtre 24-33 %). Il remplace la fenêtre actuelle 35-45 % du code, qui ne reflète déjà plus la réalité (28 à 34 %).

Justification chiffrée (28 j, 3 articles, paliers Umami) :
- Palier 25 % : 118 lecteurs (71 %), palier 50 % : 75 (45 %). L'encart du milieu est vu 73 fois (44 %) : il est vu presque autant que le palier 50 %, ce qui montre qu'il est vu à 50 % de sa hauteur seulement par ceux qui continuent. Un calage à 25-30 % le fait voir à environ 85 à 100 lecteurs [ESTIMATION d'interpolation, à confirmer par la mesure], contre 33 pour le bloc de fin (x 2,6 à 3).
- Remonter à 25 % strict (118 lecteurs) gagne peu de plus, mais montre l'offre avant que la première section ait donné quoi que ce soit : à écarter. 35-40 % perd 15 à 25 lecteurs sur le palier et n'apporte rien en pertinence.
- Un bloc offre en plus du bloc fiche empilerait deux appels à moins de 10 % l'un de l'autre : interdit (règle « jamais deux appels empilés »). Un seul bloc, donc.
- L'encart actuel est le seul qui convertit (6 clics sur 73 vues, 8 %, « demo-fiche » ; 17 % sur repondre-moqueries). Le supprimer perdrait ce signal. **Il devient la preuve de l'offre** : la fiche offerte reste visible dans le bloc, et l'offre dit « il y en a tout un carnet, tout est ouvert ».

**Bloc de fin : conservé tel quel** pendant le test. Raisons : un seul changement par page (plan conversion), aucun changement de ses événements (`position=fin`), le lecteur qui arrive en bas (22 % à 100 %) retrouve l'offre et le lien « étape 1 ». Il sera évalué à la revue 4 semaines : si le milieu absorbe tout, on le simplifiera ensuite, pas avant.

## 3. Structure du bloc (une seule carte, 3 actions maximum à l'écran)

Pattern : carte pleine largeur de colonne de lecture, dans le flux, entre deux sections, jamais sticky ni flottante (pas de pop-up). Pas d'élément de titre (h2, h3) : le titre du bloc est un paragraphe stylé, pour ne pas toucher au plan de titres de l'article (SEO).

| # | Ligne | Rôle | Longueur max |
|---|---|---|---|
| 1 | Étiquette | Situer le bloc (le carnet) | 20 caractères |
| 2 | Accroche | Bénéfice pour ce lecteur, relié au thème de l'article (répliques, exercices, citations) | 60 caractères |
| 3 | Aperçu de la fiche offerte | Preuve : 2 à 3 lignes réelles du carnet, lecture immédiate (contenu du bloc actuel conservé, réduit) | 3 lignes en 390 px |
| 4 | Promesse | Ce que « tout ouvrir » donne en plus, sans chiffre inventé ni mention de prix en dehors du bouton | 90 caractères |
| 5 | Bouton principal | « Tout ouvrir · 1,99 €/mois » (libellé actuel du bloc de fin, repris) | 28 caractères |
| 6 | Lien de sortie | Ouvrir la fiche offerte en entier (`demo-fiche`, repris) | 30 caractères |

En 390 px : hauteur cible 340 à 420 px, donc le bloc entier tient dans un écran de 844 px. Ordre vertical : 1, 2, 3, 4, 5, 6. Le bouton est toujours visible sans défiler dès que le bloc est vu à 50 %.
Bouton : pleine largeur de la carte, hauteur 48 px (cible tactile minimum 44 px), contraste AA, focus visible. Lien 6 : zone cliquable 44 px de haut, séparée du bouton par au moins 12 px (pas de clic accidentel). Sur 1280 px : même carte, largeur de la colonne de lecture (pas de bloc plus large que le texte), aperçu et promesse côte à côte non nécessaires.
Abonné : bloc masqué entièrement (comportement actuel de `DemoVanne`), sans réserver de vide. Visiteur : le bloc est rendu côté serveur (visible JS coupé), hauteur réservée pour éviter un saut de mise en page à l'hydratation.
Destinations : bouton vers `/abonnement?src=blog-offre-tot-<slug>` ; lien vers `/carnet?src=blog-offre-tot-fiche-<slug>#fiche-…`. Aucune ouverture de pop-up, aucun compte gratuit.

## 4. Mesure

| Élément | Spécification |
|---|---|
| Vue | `blog-cta-vu`, `position=offre-tot`, visible à 50 % (règle actuelle), une fois par vue de page |
| Clic | `blog-cta-clic`, `position=offre-tot`, `bouton=abonnement` (principal) ou `demo-fiche` (sortie) |
| Tunnel | `abonnement-vu` avec `src=blog-offre-tot-<slug>`, puis `checkout-ouvert` et `abonnement-reussi` avec la même `src` |
| Profondeur | `blog-scroll` inchangé (25/50/75/100), sert de dénominateur |
| Rupture de série | `milieu-1` disparaît au profit de `offre-tot` : référence avant = 6 clics `demo-fiche` sur 73 vues (8 %) en 28 j ; l'annoncer dans la revue du samedi |

**Indicateur de succès** : taux de clic `abonnement` sur `offre-tot` / vues `offre-tot`, 3 articles cumulés. **Seuil : au moins 3 clics sur 60 vues (5 %)**, seuil de @data-analyst conservé. Justification : si le vrai taux n'était que de 1 %, la probabilité de voir 3 clics ou plus sur 60 vues est d'environ 2 % ; le seuil n'est donc pas atteignable par hasard. Il est au-dessus du 0 sur 163 vues de l'encart de fin. Indicateur secondaire : `abonnement-vu` avec `src` offre-tot (au moins 1) ; `checkout-ouvert` lu à titre qualitatif (volume trop faible pour un seuil).
**Garde-fou** : le total des clics du bloc (offre + fiche) ne doit pas passer sous 4 % des vues (la moitié de l'ancien 8 %).
**Durée** : minimum 21 jours ET 60 vues. Au rythme de la fenêtre B (8,5 vues par jour sur les 3 articles, 55 % qui voient le bloc, environ 4,7 vues d'encart par jour), 60 vues arrivent en 13 jours : lecture à 14 jours (point d'étape) et à 28 jours (décision). Avant/après sur les mêmes articles, pas d'A/B (volume insuffisant, décision de Thomas).
**Retour arrière** : (a) 0 clic `abonnement` sur au moins 60 vues à 28 jours ET total de clics sous le garde-fou, retour au bloc fiche seule ; (b) baisse de clics ou de position Search Console sur un des 3 articles à saison comparable ; (c) toute anomalie de mesure (vues sans clic possible, bouton non cliquable).

## 5. Calendrier et ce qui ne change pas

- Conception, calibrage d'étalons, texte et relecture à l'aveugle : peuvent avancer maintenant (aucun fichier du site touché). **Mise en ligne : pas avant le 24/12**, après le bilan J+28 du 23/12, pour ne pas brouiller le bilan SEO (le gabarit d'article est commun). Elle exige le go de Thomas, @infrastructure, `REPLIT_ACTIONS.md`.
- Activation limitée aux 3 slugs (liste explicite), les autres articles gardent le bloc fiche actuel (`milieu-1`). Extension après le 09/01 (fenêtre chantier 2 terminée), seulement si le seuil est atteint.
- Vérifier avant : la catégorie de `citation-drole` (si CATALOGUE, le bloc lettre à 55 % du chantier 2 est à espacer d'au moins une section de l'offre).
- Intouchables : slugs, title, H1, H2 (texte et ordre), FAQ, liens du corps, chiffres, prix, texte du corps (déplacement de bloc seulement). Le bloc ajoute un lien vers `/abonnement` déjà présent dans le bloc de fin : aucune nouvelle cible interne. Test d'empreinte du corps d'article et diff réel mesuré (P0 s11).
- Inchangés : bloc de fin, lettre (position, texte), partage, articles liés, FAQ, `meilleures-blagues-droles-2026`, `phrases-droles-conversations`, tous les articles hors test. Le texte masqué ou partiel du corps (« lire la suite ») n'entre pas dans ce test (voir le dossier SEO ; bonus verrouillé de fin d'article en second test après le 09/01).

## 6. Vérifications UX (synthèse)

| Test | Résultat attendu |
|---|---|
| Parcours persona sans aide | Le lecteur comprend en une lecture ce que le bouton ouvre : à valider avec le texte (friction possible H2 : « carnet » doit être déjà connu ; l'étiquette 1 le nomme) |
| Charge cognitive | 2 actions (bouton, lien) : sous la limite de 3 |
| Time-to-value | Clic, page /abonnement, paiement : 2 étapes avant le premier résultat |
| Edge cases | Abonné (masqué), JS coupé (rendu serveur), connexion lente (hauteur réservée), article à moins de 3 sections (bloc après la 1re section seulement si le palier 24-33 % existe, sinon pas de bloc offre, l'ancien bloc fiche reste), retour après 30 jours (abonné masqué) |
| Accessibilité | Clavier complet, ordre bouton puis lien, focus visible, cibles 44 px (48 px bouton), contraste AA, bloc annoncé par un libellé accessible sans niveau de titre |

## 7. Questions ouvertes pour @design (critique à l'aveugle jusqu'à 10/10)

1. Hiérarchie visuelle : l'aperçu de fiche doit-il être au-dessus ou sous la promesse sans que la fiche éclipse le bouton ? Le bouton doit rester l'élément le plus saillant du bloc sans effet « pop-up ».
2. Distinction du bloc par rapport au texte et aux citations « CLEF » existantes dans les articles (en 390 px, ne pas le confondre avec un encadré de contenu).
3. Traitement du lien de sortie : lien souligné ou bouton secondaire, en restant sous le bouton principal et sans doublon d'appel.
4. Comportement entre 390 et 768 px (le bloc ne grandit pas avec la largeur) et à 1280 px.
5. Coexistence visuelle avec le bloc de fin à 75-92 % : variation de style ou répétition identique (une offre qui revient sans paraître insistante).

## Handoff -> @design
- Fichier : `docs/ux/offre-tot-articles-2026-12-18.md` ; captures `docs/ux/captures-offre-tot-2026-12-18/`.
- Décisions : un seul bloc, l'encart du milieu transformé et calé à 25-30 % (fiche offerte conservée comme preuve), bloc de fin conservé, bouton 48 px, abonné masqué, aucun titre h2/h3, mesure `offre-tot` avec seuil 3 clics sur 60 vues.
- À traiter : les 5 questions du §7, critique à l'aveugle jusqu'à 10/10 ; textes non écrits (étalons Thomas puis @copywriter) ; mise en ligne seulement après le 23/12 et le go de Thomas.

**Vérification de la session principale (18/12)** : `citation-drole` est en catégorie CONTEXTE (`articleSection` du JSON-LD en production), pas CATALOGUE. Le chantier 2 (bloc lettre vers 55 %) ne s’y applique pas ; la lettre y est en bas de page, comme sur les deux autres articles du test.
