# Critique design à l'aveugle : offre à 1,99 € placée tôt, spec v2 (18/12/2026)

Auteur : @design. Objet : `docs/ux/offre-tot-articles-v2-2026-12-18.md` (v1 : 8/10, 6 corrections). Rien codé, rien commité, aucun texte de bloc proposé (étalons de Thomas puis @copywriter).
Preuves : les 3 spec, les 3 zooms 390 px (vus un par un), échelle 2x (bloc de y 383 à 977, soit 297 px). Les chiffres de position de la v2 sont cohérents entre eux (haut d'article environ 150 px, fenêtres recalculées : 29,4 %, 25,7 % et 32,0 %). Les captures montrent la production actuelle, pas le bloc codé : les notes jugent la spec.

## 1. Verdict

| Critère | Note | Pourquoi pas 10 |
|---|---|---|
| Emplacement | 9 | Points d'insertion exacts et vérifiables. Écart CLEF de 56 px : valeur hors échelle de spacing (voir 1). Écart non mesuré sur 2 articles (mesure automatique prévue, à écrire en seuil) |
| Hiérarchie visuelle | 9 | Ordre correct, bouton seul élément saillant. Accroche à 80 caractères sur 2 lignes incompatible avec la mesure (2) ; aperçu tronqué risque de perdre la question qui fait cliquer aujourd'hui (3) |
| Distinction des autres encadrés | 9 | Bord violet 2 px tout autour contre barre latérale et fond teinté : lisible sur la capture. Règle « aplat violet » à définir (4) |
| Lisibilité 390 px | 8 | Calculs de ligne contradictoires (2, 3) ; 360 px non contrôlé (5) |
| Cible tactile et accessibilité | 9 | Cibles, focus, aside : bons. Contrastes écrits « à vérifier » : à chiffrer (6) |
| Cohérence design system | 9 | `mt-14` (56 px) hors échelle 48/64 (1) ; réassurance non chiffrée (7) |
| Cohabitation avec le bloc de fin et l'en-tête | 9 | Variation correcte. Deux boutons « Tout ouvrir » vus ensemble : `src` de l'en-tête à fixer (4) |
| **Globale** | **8,9, arrondie à 9 / 10** | 7 corrections ponctuelles, aucune ne rouvre une décision |

## 2. Corrections de la v1 : appliquées ou non

- 1 (ordre, 5 lignes) : appliquée, sauf la limite d'accroche (voir 2).
- 2 (matière) : appliquée mot pour mot. La reformulation de la règle des aplats est juste dans le principe (l'en-tête fixe porte un bouton violet plein sur les 3 captures), à définir précisément (4).
- 3 (écart CLEF) : appliquée pour exercices et citation (aucun CLEF, fin de section, 54 px avant le H2 : vérifié sur les captures). Repondre-moqueries : voir ci-dessous.
- 4 (bouton, réassurance, 380-440 px) : appliquée ; hauteur non recalculée avec la réassurance réelle (7).
- 5 (accessibilité) : appliquée.
- 6 (calage, cas CLEF et liste) : appliquée ; citation-drole bien écarté (liste après H2, paragraphe, H3).

**Refus partiel repondre-moqueries : accepté sur le fond, solution exacte différente.** La preuve est juste : section suivante finissant à 38 % (hors 24-33 %), donc « pas de bloc » supprimerait l'article. Mesure confirmée : CLEF finissant à y 302, bloc à y 383, soit 40,5 px. Mais 56 px n'est pas une valeur de l'échelle (2xl 48, 3xl 64) : retenir **64 px (`mt-16`)**, bloc à y 3 153 (29,5 %), toujours dans la fenêtre. Le repli « bloc avant le CLEF » est refusé et à supprimer de la spec : il détache le CLEF de sa section.
**Règle des aplats violets : acceptée, avec définition** (4). La part « 17 % de clics » du refus est mal qualifiée : c'est le clic de l'ancien bloc (fiche), pas la conversion de l'offre.

## 3. Corrections restantes pour 10 / 10

1. §2 et §4 : remplacer « de `my-8` à `mt-14` / 56 px » par `mt-16` (64 px) sur ce seul emplacement, `mb-8` conservé ; supprimer la variante de repli ; mesure à l'écran : 64 px (plus ou moins 1) entre le bas du CLEF et le bord du bloc (attention à la fusion des marges verticales si le CLEF a une marge basse supérieure).
2. §3 ligne 2 : « 80 caractères sur 2 lignes à 390 » est incompatible. Mesure sur la capture : texte 17 px, environ 7 px par caractère ; en 20 px semi-gras, environ 9,4 px, soit 34 caractères par ligne dans 322 px utiles, donc environ 68 pour 2 lignes [ESTIMATION]. Écrire dans la spec la limite mesurée au rendu à 360 et 390 px (ou autoriser 3 lignes et recalculer la hauteur).
3. §3 ligne 4 : le calcul « 40 caractères par ligne » contredit la capture (14 px, environ 55 par ligne, donc 3 lignes de 150 à 165 caractères : la situation entière plus la question tiennent). Exiger un champ « aperçu » rédigé pour le bloc, terminé sur la question ouverte, avec interdiction de `line-clamp` ou de coupe automatique ; limite de longueur testée par Jest sur chaque fiche mensuelle (janvier, février, suivantes), donc ajoutée au fichier `fiches-vN.json`.
4. §4 : définir « aplat violet » = fond `accent-primary` plein, hors fond teinté des CLEF et hors en-tête ; critère de contrôle : dans la fenêtre 390 x 844 de repondre-moqueries (CLEF et bloc visibles ensemble), un seul aplat plein dans le corps. Ajouter : le bouton de l'en-tête et celui du bloc ont des `src` différentes (sinon `abonnement-vu` mélange les deux).
5. §6 : ajouter 360 px aux contrôles de rendu (bouton sur une ligne, pas de défilement horizontal, accroche et aperçu dans leurs limites).
6. §4 : remplacer « 7:1 minimum » et « 4,5:1 à vérifier » par les rapports calculés depuis les tokens (texte secondaire sur `background-card`, `accent-link` sur `background-card`, bord violet 3:1 minimum), en tableau réussi / échec.
7. §3 ligne 3b : relever le texte et le nombre de lignes de la `Reassurance` au bloc de fin à 390 px, recalculer la hauteur (380 à 440) avec cette valeur, et exiger la hauteur mesurée dans la préversion.
8. §2 (refus) : requalifier « 17 % de clics » en « clics de l'ancien bloc fiche (petit effectif) », sans le présenter comme conversion de l'offre.

## 4. À vérifier sur la capture réelle du bloc codé (préversion, 360, 390, 768, 1280)

Écart au CLEF (64 px sur repondre-moqueries, au moins 48 ailleurs, au-dessus et au-dessous) ; haut du bloc dans 24-33 % sur la nouvelle hauteur d'article ; bouton entier visible quand le haut du bloc est à 60 % ; accroche et aperçu dans leurs lignes ; un seul aplat plein dans le corps ; hauteur 380-440 ; focus visible au clavier ; abonné sans vide ; diff de corps d'article nul.

## Handoff -> @ux (v3, corrections 1 à 8), puis @copywriter via la session principale
- Fichier : `docs/design/critique-offre-tot-v2-2026-12-18.md`. Note 9 / 10.
- Décisions : refus partiel accepté avec 64 px au lieu de 56, repli supprimé, règle des aplats acceptée une fois définie.
- À faire : 8 corrections, puis préversion et capture réelle avant toute mise en ligne ; textes après étalons de Thomas ; go de Thomas.
