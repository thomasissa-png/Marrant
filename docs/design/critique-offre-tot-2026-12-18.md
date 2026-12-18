# Critique design à l'aveugle : offre à 1,99 € placée tôt dans les articles (18/12/2026)

Auteur : @design. Objet : `docs/ux/offre-tot-articles-2026-12-18.md`. Aucun échange amont lu. Rien codé, rien commité.
Preuves : spec entière, `positions.json`, captures 390 px des 3 articles et 1280 px de repondre-moqueries, `docs/design/encarts-premium-s26.md` (objet Premium, tokens), `docs/design/critique-conversion-chantiers-1-2-2026-12-12.md` (format).
Limite : les captures pleine page sont affichées très réduites (390 x 11353 ramené à 88 px de large) : on y lit la structure (encadrés CLEF sombres, bloc milieu à 29-32 %, carte de fin à 76 %), pas les pixels. Les tailles et contrastes ci-dessous viennent des tokens du design system, à contrôler sur une capture réelle du bloc. Aucune maquette du bloc n'existe : les notes jugent la spec écrite.

## 1. Verdict

| Critère | Note | Pourquoi pas 10 |
|---|---|---|
| Emplacement | 9 | 25-30 % juste (positions réelles 26-34 %), fin de section H2 : bon. Manque une règle de garde : distance minimale aux encadrés CLEF voisins |
| Hiérarchie visuelle | 7 | 6 lignes dans un bloc de 340-420 px : trop pour une interruption de lecture ; la fiche (3 lignes de texte) concurrence le bouton, le seul élément saillant doit être le bouton |
| Distinction des autres encadrés | 7 | les CLEF sont déjà des encadrés sombres à bord ; sans règle de matière, le bloc se lit comme un 3e CLEF |
| Lisibilité 390 px | 8 | maxima de caractères corrects ; tailles et interlignes non fixés |
| Cible tactile et accessibilité | 9 | 48 px et 44 px, 12 px d'écart : bon. Manque focus, `aria-labelledby`, texte du lien non seul |
| Cohérence design system | 7 | aucun token cité ; risque de créer une 3e forme d'offre après la carte Premium (accueil) et celle de fin |
| Cohabitation avec le bloc de fin | 7 | « conservé tel quel » sans dire si le style est identique ou varié ; deux fois le même bouton plein à 45 % d'écart |
| **Globale** | **7,7, arrondie à 8 / 10** | conception saine, 6 corrections pour 10 |

## 2. Réponses aux 5 questions du §7

1. **Fiche et promesse.** Ordre : étiquette, accroche, bouton, puis fiche en dessous, la promesse fusionnée dans l'accroche. Le bouton passe AVANT l'aperçu : il est vu dès que le bloc entre à 50 % et l'aperçu devient une preuve secondaire, pas un concurrent. Le bloc passe de 6 à 5 lignes (étiquette, accroche, bouton, aperçu, lien). L'aperçu est en `text-text-secondary`, jamais en gras ni en titre.
2. **Distinction des CLEF.** Un CLEF est un encadré de contenu (texte de l'article mis en valeur). Le bloc doit se lire comme un objet d'interface : carte `rounded-2xl border-2 border-accent-primary bg-background-card` (objet Premium s26), seul bloc de l'article avec un bord violet de 2 px, et un bouton plein. Aucune barre latérale, aucune teinte de fond violette, aucun guillemet, aucun pictogramme décoratif. Marges verticales de 32 px autour (les CLEF ont moins).
3. **Lien de sortie.** Lien souligné, pas un bouton secondaire : un second bouton créerait deux appels de même poids. `text-accent-link underline underline-offset-4`, `min-h-11`, centré sous l'aperçu, 12 px minimum sous la zone du bouton. Libellé de 30 caractères maximum, verbe d'action (ouvrir la fiche), jamais « en savoir plus ».
4. **390 à 1280 px.** Colonne unique à toutes les largeurs, `w-full` dans la colonne de lecture (max 768 px comme le texte), jamais plus large. Remplissage `p-4` sous 768, `p-6` dès 768. Bouton `w-full` à 390, `w-full` encore à 768 (pas de bouton flottant étroit). Aucune disposition en 2 colonnes à 1280. Hauteur réservée en `min-h` par palier, pour éviter le saut de mise en page.
5. **Coexistence avec le bloc de fin.** Variation, pas répétition : le milieu porte le bouton plein (seul aplat violet de l'écran), le bloc de fin garde son rendu actuel ; la règle est « un seul aplat violet par écran », donc jamais les deux dans la même fenêtre de 844 px (garanti : 45 % d'écart, soit plus de 4 000 px). Même libellé de bouton, même destination, mais une `src` distincte. Le bloc de fin ne s'allège pas pendant le test (cohérent avec la spec).

## 3. Corrections pour 10 / 10

1. **Ordre des éléments : étiquette, accroche, bouton, aperçu, lien.** Cinq lignes, pas six. La promesse (« ce que tout ouvrir donne ») entre dans l'accroche (limite portée à 80 caractères, une seule ligne de promesse). Vérif : au premier rendu à 390 x 844, le bouton est entièrement visible dès que le haut du bloc est à 60 % de la hauteur d'écran.
2. **Matière du bloc.** `relative rounded-2xl border-2 border-accent-primary bg-background-card shadow-lg shadow-accent-primary/10 p-4 md:p-6`, sans halo (déjà arbitré s26 pour (b)). Marges `my-8`. Interdits : `border-l-*`, fond `accent-primary/10` et plus, `accent-primary` ailleurs que bord et bouton. Vérif : un seul fond violet opaque par viewport, bord à 3,9:1 sur la carte (mesuré s26).
3. **Tailles et interlignes (aucune combinaison nouvelle).** Étiquette 14/20 `font-medium text-text-secondary`, sans capitales ni espacement de lettres. Accroche 20/28 `font-semibold text-text-primary` (le `TITRE_CARTE` existant), paragraphe `<p>` stylé, pas de h2/h3, 2 lignes maxi à 390. Aperçu 14/20 `text-text-secondary`, 3 lignes maxi, séparé du bouton par un filet `border-t border-border pt-4`. Lien 14/20.
4. **Bouton.** `w-full min-h-12` (48 px), le `BOUTON_OFFRE` existant, texte 16/600 sur une ligne à 390 (« Tout ouvrir · 1,99 €/mois » tient, 28 caractères), puis la `Reassurance` existante dessous en 14/400, `mt-2` sous 768 et `mt-4` dès 768 (règle s26 : un bouton plein à prix ne va jamais sans sa réassurance). La réassurance est une ligne de plus : la hauteur cible passe à 380-440 px, toujours dans un écran de 844 px.
5. **Accessibilité.** Conteneur `<aside aria-labelledby="id-accroche">`, anneau de focus `focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background` sur bouton et lien ; zones cliquables 48 et 44 px ; 12 px au moins entre bouton, réassurance et lien ; ordre de tabulation bouton, lien. Contrastes : texte secondaire 7:1 minimum sur carte, vérifier le lien `accent-link` sur `bg-background-card` (≥ 4,5:1). Test lecteur d'écran : le bloc ne crée aucun niveau de titre.
6. **Calage et voisinage.** Le bloc se place APRÈS le dernier paragraphe d'une section, jamais entre un H2 et son premier paragraphe ni collé à un CLEF : écart d'au moins 48 px avec tout encadré CLEF adjacent ; si un CLEF est en fin de section, le bloc passe après la section suivante (reste dans 24-33 % sinon pas de bloc, comme le dit déjà la spec). Cas à tester : repondre-moqueries (H2 « Technique 2 » vers 2 469, CLEF juste avant le milieu), citation-drole (le milieu à 32-34 % tombe dans une longue section de citations : vérifier que ce n'est pas au milieu d'une liste).

## 4. Ce qui ne doit pas changer

- Titres, H1, H2 (texte, ordre, niveaux), FAQ, texte du corps, liens du corps, chiffres, prix : seul un déplacement de bloc est autorisé (diff réel mesuré, P0 s11).
- Le bloc de fin (offre, lien « étape 1 », événements `position=fin`), la lettre, le partage, « À lire ensuite », le comportement abonné (bloc masqué sans vide).
- Les CLEF (leur matière et leur place) : le bloc se distingue d'eux, on ne les modifie pas.
- Le libellé du bouton « Tout ouvrir · 1,99 €/mois » et sa destination `/abonnement` (seule la `src` change).
- Aucun pop-up, aucun sticky, aucun titre (h2, h3) créé par le bloc ; textes écrits seulement après les étalons de Thomas puis @copywriter.

## Handoff -> @ux puis @copywriter (via la session principale)
- Fichier : `docs/design/critique-offre-tot-2026-12-18.md`. Note 8 / 10 ; 10 / 10 atteint avec les 6 corrections, aucune ne rouvre une décision de Thomas.
- Décisions : bouton avant l'aperçu, objet Premium en bord violet 2 px, lien souligné, variation avec le bloc de fin, écart de 48 px avec les CLEF.
- À faire : contrôle sur capture réelle du bloc à 390, 768 et 1280 avant toute mise en ligne ; textes après étalons ; mise en ligne après le 23/12 et le go de Thomas.
