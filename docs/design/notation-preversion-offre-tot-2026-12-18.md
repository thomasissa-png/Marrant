# Notation à l'aveugle de la préversion : offre placée tôt (18/12/2026)

Auteur : @design. Objet : rendu réel du bloc « Tout ouvrir · 1,99 €/mois » sur `repondre-moqueries-avec-humour` (RM), `exercices-developper-humour` (EX), `citation-drole` (CD). Preuves : les 12 captures de `docs/design/captures-preversion-offre-tot-2026-12-18/` lues une à une, mesures de la demande, spec v3 §7 et critique `critique-offre-tot-v3-2026-12-18.md`. Rien codé, rien commité, texte du bloc inchangé.

## 1. Notes

| Critère | Note | Preuve visuelle |
|---|---|---|
| Emplacement | 10 | Haut du bloc à 29-30 % (RM), 25-26 % (EX), 30-33 % (CD), dans 24-33 % ; bloc posé entre deux sections, jamais sous un H2 (RM-390 : H2 « Technique 3 » à environ 52 px sous le cadre) |
| Hiérarchie visuelle | 10 | Ordre étiquette, accroche, bouton, réassurance, aperçu, lien identique sur les 12 captures ; le bouton plein est l'élément dominant (RM-390, EX-1280) |
| Distinction des autres encadrés | 10 | Bord violet 2 px tout autour, fond de carte, aucune barre latérale (toutes captures). Aucun CLEF dans le cadrage : comparaison directe non visible, tenue par la mesure d'écart |
| Lisibilité 360 / 390 | 8 | 390 : accroche 2 lignes, aperçu 3 lignes, bouton sur une ligne, aucune coupe (RM-390, EX-390, CD-390). 360 : RM passe à **3 lignes** avec une ligne orpheline « te chambre » (RM-360) ; EX et CD restent à 2 lignes |
| Cible tactile et accessibilité | 9 | Bouton 48 px (96 px en 2x), lien centré, souligné, contrastes tenus (blanc sur `#7C3AED`). **Focus clavier non démontrable sur une capture statique** |
| Cohérence design system | 10 | Variante `primary` existante, valeurs d'échelle, mêmes marges aux 4 largeurs, aucun défilement horizontal |
| Cohabitation avec l'en-tête | 9 | En-tête « Tout ouvrir » (360/390) puis « Tout ouvrir · 1,99 €/mois » (768/1280) visible avec le bloc, même libellé que le bouton du bloc ; `src` distinctes non démontrables sur image |
| **Globale** | **9 / 10** | Une correction (accroche à 360 px), trois preuves manquantes |

## 2. Liste de vérification (spec v3 §7)

- [x] Écart au CLEF : 64 px sur RM mesuré par @fullstack en local (non visible : cadrage sans CLEF). **À rejouer sur la préversion** (`getBoundingClientRect`), au moins 48 px sur EX et CD.
- [x] Haut du bloc dans 24-33 % : mesures relevées, les 3 articles dans la fenêtre. Captures RM-390, EX-390, CD-390 (bloc en haut de cadrage).
- [x] Bouton entier visible avec le haut du bloc à 60 % de 844 px : haut à 506 px, bas du bouton à environ 506 + 165 = 671 px (RM-390), réassurance comprise environ 735 px.
- [ ] Accroche et aperçu dans leurs lignes : accroche 2 lignes partout **sauf RM-360 (3 lignes)** ; aperçu 4 lignes à 360, 3 à 390, 2 à 768 et 1280, terminé sur « ? », sans coupe (toutes captures). Voir correction §3.
- [x] Un seul aplat plein dans le corps (390 x 844 de RM) : un seul aplat dans le corps, le bouton du bloc (RM-390) ; l'aplat de l'en-tête est hors définition (spec §3).
- [x] Hauteur mesurée consignée : 428 px à 360 (RM), 400 (EX, CD), 380 à 390, 328 à 768 et 1280. Les 328 px sont sous les 380 estimés parce que réassurance et aperçu tiennent sur 1 et 2 lignes ; la mesure remplace l'estimation, rien à corriger.
- [ ] Focus visible au clavier (bouton, lien) : **non prouvé**, aucune capture avec focus. À fournir par @fullstack ou @qa (360 et 1280, bouton puis lien, anneau `ring-accent-link`).
- [ ] Abonné sans vide : **non prouvé**, captures en visiteur. À fournir (capture abonné de RM-390 : pas de trou entre deux paragraphes).
- [ ] Diff de corps d'article nul : **non prouvé par image**, à fournir par @fullstack (diff réel, P0 s11).
- Aucun défilement horizontal : constaté sur les 12 captures. Aucun tiret cadratin dans le bloc.

## 3. Décision : accroche à 360 px

Texte inchangé. **Recommandation : règle de police sous 400 px**, car le critère validé de la spec est « accroche 2 lignes maxi » et RM-360 le viole ; 3 lignes à 360 px laisseraient aussi une ligne orpheline (« te chambre ») sur le premier article du test.
- Classe exacte sur l'accroche (`TITRE_CARTE` du bloc, uniquement) : `text-xl max-[399px]:text-lg`. Tailles de l'échelle existante : 20/28 au-dessus, 18/28 en dessous, interligne inchangé ; hors échelle : aucune.
- Preuve par les captures (largeur utile 292 px) : la ligne « répondre quand on te chambre » mesure 297 px à 20 px (RM-390), donc environ 267 px à 18 px : elle tient. La première ligne devient « Tout ouvrir et t'entraîner à » (environ 228 px), la suivante ne rentre pas : 2 lignes. EX (« faire rire pour de vrai ») et CD (« trouver tes propres répliques », 280 px à 20 px, environ 252 px à 18 px) restent à 2 lignes, plus courtes qu'à présent. Gain : 28 px de hauteur à 360 (RM 400 px).
- Contrôles à faire : recapturer RM, EX, CD à 360 et 390 (le 390 passe aussi à 18 px, car 390 < 400, sans perte de lecture) ; la hiérarchie tient (18 px reste au-dessus du bouton 16 px et de l'aperçu 14 px) ; vérifier que `text-lg` est bien 18/28 dans `tailwind.config.ts` [À VÉRIFIER par @fullstack, non lu ici]. Si @fullstack préfère ne garder 20 px qu'à 390, la seule alternative conforme est de laisser 3 lignes à 360 et de réviser le critère de la spec : non recommandé.

## 4. Corrections exactes

1. Accroche : `max-[399px]:text-lg` ajouté à son `className`, recaptures 360 et 390 des 3 articles.
2. Fournir les 3 preuves manquantes (focus clavier, abonné, diff de corps) et la mesure d'écart au CLEF sur la préversion.
3. Vérifier la `src` de l'en-tête (distincte de `blog-offre-tot-<slug>`), car les deux boutons portent le même libellé à 768 et 1280 px.

Verdict : **9 / 10**. Passe à 10 / 10 (« prêt pour la bascule côté design ») après la correction 1 recapturée et les preuves de la correction 2.

## Handoff -> session principale puis @fullstack
- Fichier : `docs/design/notation-preversion-offre-tot-2026-12-18.md`. Aucune mise en ligne sans le go de Thomas, par @infrastructure, consignée dans `REPLIT_ACTIONS.md`.

---

## 5. Préversion 2 (18/12/2026)

Auteur : @design. Base : correction `text-xl max-[399px]:text-lg` (commit 46f5bb26), captures `docs/design/captures-preversion2-offre-tot-2026-12-18/<slug>-<360|390>.png`, captures 768 et 1280 de la préversion 1 (classe sans effet au-dessus de 400 px), mesures Playwright et recette @qa fournies. Les captures 768 et 1280 sont valables par construction (seule la taille de police change sous 400 px), les mesures de la préversion 2 sont reprises telles que transmises.

### 5.1 Notes par critère

| Critère | Préversion 1 | Préversion 2 | Preuve |
|---|---|---|---|
| Emplacement | 10 | 10 | Haut du bloc à 25-33 % de l'article, dans la fenêtre 24-33 % |
| Hiérarchie visuelle | 10 | 10 | Accroche 18 px reste au-dessus du bouton 16 px et de l'aperçu 14 px ; bouton plein dominant |
| Distinction des autres encadrés | 10 | 10 | Bord violet 2 px, aucune barre latérale ; écart de 64 px avec l'encadré CLEF mesuré à 360, 390 et 1280 px |
| Lisibilité 360 / 390 | 8 | 10 | Accroche sur 2 lignes en 18 px à 360 et 390 px sur les 3 articles (l'orpheline de RM-360 disparaît) ; bloc de 400 px à 360, 380 px à 390 ; aucun défilement horizontal |
| Cible tactile et accessibilité | 9 | 10 | Bouton 48 px ; focus clavier visible (anneau #A78BFA 2 px), tabulation bouton puis lien, constaté par @qa |
| Cohérence design system | 10 | 10 | 18/28 est la taille `text-lg` de l'échelle, aucune valeur hors système, correction d'une seule ligne |
| Cohabitation avec l'en-tête | 9 | 10 | `src` de l'en-tête = `header` (`header.tsx`), distincte de `blog-offre-tot-<slug>` |
| **Globale** | **9 / 10** | **10 / 10** | Aucune correction restante |

### 5.2 Preuves

- [x] Accroche sur 2 lignes maxi à 360 et 390 px, 3 articles (mesure Playwright, captures préversion 2).
- [x] Écart avec l'encadré CLEF sur repondre-moqueries : 64 px mesuré sur la préversion à 360, 390 et 1280 px (au-dessus des 48 px exigés).
- [x] Haut du bloc dans 24-33 % : 25-33 % mesuré sur la préversion 2.
- [x] Aucun défilement horizontal (mesure Playwright aux deux largeurs).
- [x] Focus clavier visible, tabulation bouton puis lien (@qa, `docs/qa/recette-preversion-offre-tot-2026-12-18.md`).
- [x] Abonné masqué : test Jest 16/16, statique. Preuve par test et non par capture, jugée suffisante : la condition de rendu est binaire, sans variante visuelle abonnée à contrôler.
- [x] Diff de corps d'article nul : diff git mesuré, aucun fichier d'article touché ; texte visible identique à la production (@qa, @infrastructure).
- [x] `src` de l'en-tête distincte de celles du bloc.
- [x] Texte du bloc inchangé, aucun tiret cadratin.

Relecture des 6 captures (ouvertes une à une avec Read, 720 px de large pour 360, 780 px pour 390) :
- Accroche : 2 lignes sur les 6. RM-360 « Tout ouvrir et t'entraîner à / répondre quand on te chambre » (plus de ligne orpheline), RM-390 « … à répondre / quand on te chambre », EX-360 « … à faire / rire pour de vrai », EX-390 « … à faire rire / pour de vrai », CD-360 « … à / trouver tes propres répliques », CD-390 « … à trouver / tes propres répliques ». Aucune coupe.
- Hiérarchie : étiquette « Le carnet du mois », accroche en blanc gras, bouton violet plein sur une ligne (« Tout ouvrir · 1,99 €/mois »), réassurance sur 2 lignes centrées, filet, aperçu en gris, lien souligné violet. Même ordre sur les 6 ; le bouton est l'élément dominant.
- Aperçu : terminé sur « Tu réponds quoi ? », non coupé ; 4 lignes à 360, 3 à 390. Détail mineur à 360 : le « Tu » reste en bout de ligne 3 avant « réponds quoi ? » (lecture correcte, pas d'orpheline d'un mot ni de coupe), non bloquant.
- Marges : mêmes marges intérieures et mêmes marges extérieures sur les 6, cadre violet 2 px complet, bord à bord régulier, aucun débordement ni défilement horizontal visible. Le bloc est suivi d'un espace net avant le H2 ou le paragraphe (RM, EX, CD).
- Rien de tronqué : en-tête « Tout ouvrir » visible avec le bloc, aucune capture ne coupe le contenu du cadre.

Aucune correction : la réserve est levée, la note reste 10/10.

### 5.3 Verdict

**10/10 : prêt pour la bascule côté design.** Aucune correction restante. Mise en ligne seulement sur le go de Thomas, par @infrastructure, consignée dans `REPLIT_ACTIONS.md`.
