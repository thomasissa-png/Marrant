# Notes sur captures réelles : conversion chantier 1 (12/12/2026)

Auteur : @design. Objet : rangées « suite du thème » (article `phrases-droles-conversations`) et module « autres thèmes » (page `vannes/theme/soirees`). Le bloc lettre du chantier 2 n'est pas noté.
Preuves lues (Read sur les PNG de `docs/qa/captures-conversion-2026-12-12/`) : rangées 1 à 4 et zooms à 390 / 768 / 1280, focus clavier rangée 1 aux 3 largeurs, `machine-a-cafe-et-lettre-milieu` aux 3 largeurs, `autres-themes` aux 3 largeurs, `pastille-focus-clavier` à 390 et 1280. Code lu : `suite-theme-ligne.tsx`, `autres-themes.tsx`. Mesures en pixels : lues sur les images (précision ± 2 px), à confirmer par la mesure DOM de la recette.
Critique de référence : `critique-conversion-chantiers-1-2-2026-12-12.md` §2 et §3 (sauf « T1 reprend l'ancienne question », écarté par Thomas).

## 0. Verdict

| Élément | 390 | 768 | 1280 | Note |
|---|---|---|---|---|
| Rangée « suite du thème » | 9 | 10 | 10 | **9 / 10** |
| Module « autres thèmes » | 9 | 9 | 9 | **9 / 10** |

**Global : 9 / 10, NO-GO strict (10/10 = GO).** Le rendu respecte la critique à la lettre. Il reste deux points, un sur chaque élément, précis et corrigeables en quelques minutes.

## 1. Rangée « suite du thème »

### Ce qui est conforme (vu sur les captures)
- Une seule forme à 390, 768 et 1280 : T1 14 px gris au-dessus, T2 16 px semi-gras violet dessous, chevron 20 px à droite. Aucune variante une ligne.
- Bords alignés sur la colonne de texte (16 px à 390, 24 px à 768, 256 px à 1280 = colonne 768 px). Aucune marge latérale propre.
- Ne lit ni comme un champ (bordure `border-border`, pas `border-input`) ni comme un encart (pas de violet en fond ni en bordure, pas d'icône dans un rond). Elle lit comme une carte-lien discrète, à côté du lien « nos parcours » dans le texte.
- Hauteur : 70 px à 390, 70 px à 768, 70 px à 1280, cible tactile largement ≥ 44 px, rangée entière cliquable.
- Typo cohérente avec le corps : T1 en `text-secondary`, T2 `accent-link`, mêmes teintes que les liens de l'article. Pas de tiret cadratin, apostrophes typographiques (« D’autres »).
- Focus clavier (captures `rangee-1-focus-clavier`, 3 largeurs) : anneau 2 px violet `accent-link` avec offset visible sur le fond, T2 souligné, rangée non rognée. Conforme à WCAG 2.2 (2.4.7, 2.4.11).
- Rythme avec les voisins : paragraphe → rangée ≈ 24-32 px, rangée → filet ≈ 40 px, filet → bloc suivant ≈ 40 px, sauf le défaut ci-dessous.
- Section machine à café (deux liens de phrase juste avant, lettre juste après) : la rangée garde 32 px de respiration avec le dernier paragraphe de liens, le filet sépare nettement la rangée de la lettre. Les deux cartes (rangée puis lettre) ne fusionnent pas ; la rangée est nettement la plus légère (70 px, sans champ ni bouton). À 390 les deux se suivent dans le même écran, mais la hiérarchie reste lisible : la lettre domine par taille, champ et bouton.

### Défauts
- **R1 (390, rangée 2 « soirées »)** : capture `phrases-droles-conversations-390-rangee-2-phrases-droles-pour-les-soirees.png`. L'écart rangée → filet vaut ≈ 68 px (rangée basse ≈ 1503, filet ≈ 1571), contre ≈ 41 px sur les rangées 1, 3 et 4 à 390 et sur toutes les rangées à 768 et 1280. L'écart est rompu sur cette seule rangée : ALIGNÉ / rythme à 390 non tenu. Cause possible : marge basse héritée du bloc suivant (la section « soirées » finit sur le bloc offre/lettre), ou capture rognée. À trancher par mesure DOM, pas par supposition.
  - Correction : mesurer `getBoundingClientRect()` entre `[data-blog-suite="…soirees…"]` et le `<hr>`/filet suivant à 390. Si ≠ 40 ± 2 px, supprimer la marge supplémentaire du wrapper de cette section (aucun `mb-*` sur la rangée, la classe actuelle n'en porte pas : le surplus vient du conteneur, à neutraliser pour revenir à `my-10` = 40 px du filet). Aucun changement dans `suite-theme-ligne.tsx`.
  - Critère de sortie : écart rangée → filet = 40 ± 2 px à 390 sur les 4 rangées.
- **Aucun autre défaut** relevé (R2 à R5 testés : texte tronqué, chevron décalé, débordement horizontal, contraste T1/T2 : néant).

### Notes par largeur
| Largeur | Note | Raison |
|---|---|---|
| 390 | 9 | rythme rangée → filet rompu sur la rangée « soirées » (R1) |
| 768 | 10 | rien à signaler |
| 1280 | 10 | rien à signaler : rangée alignée sur la colonne 768, chevron à 16 px du bord droit, focus net |

## 2. Module « autres thèmes » (page `soirees`)

### Ce qui est conforme
- Forme pastille `chipClass("idle")`, identique aux filtres du haut de page, une seule forme aux 3 largeurs. Pastilles hautes de 44 px, rayon plein, gap 8 px.
- Bord gauche aligné sur les cartes de vannes à 390 (16 px), 768 (24 px) et 1280 (32 px). Plus de colonnes à aligner.
- Étiquette « Pour changer de sujet » 14 px `text-secondary`, sans titre H2/H3. Espaces : dernière carte → étiquette ≈ 42 px, étiquette → pastilles 12 px, pastilles → « Voir toutes les vannes » ≈ 24 px. Conformes (`mt-8`, `mb-3`, `mt-6`).
- Trois thèmes curatés (Boulot & Collègues, Dating, Famille), pas de thème sans lien. Ne lit pas comme une carte de vanne.
- Focus clavier (`pastille-focus-clavier` 390 et 1280) : anneau violet 2 px autour de la pastille, complet, non rogné.
- Bouton « Voir toutes les vannes » : 44 px à 390, 768 et 1280 (le 40 px du 07/12 est corrigé).

### Défaut
- **M1 (3 largeurs)** : captures `vannes-theme-soirees-{390,768,1280}-autres-themes.png`. Les pastilles sont grises sur gris (texte ≈ `text-secondary` sur fond `background-elevated`), alors que « Voir toutes les vannes » juste dessous est en texte blanc gras avec contour : le bouton de rangement pèse plus que les trois pastilles qui sont l'action mesurée (`theme-suite-clic`). L'œil lit d'abord le bouton, puis les pastilles comme des filtres inactifs. Critère HIÉRARCHIE et CONVERSION à 9 plutôt que 10.
  - Correction applicable sans surcharge locale du système : dans `chip.tsx`, passer l'état `idle` à `text-text-primary` (au lieu de `text-text-secondary`), ce qui profite aussi à `VannesThemeNav` (même pastille, cohérence conservée) ; vérifier le contraste ≥ 7:1 (blanc cassé sur #2A2A2A) et que l'état actif (violet) reste distinct de l'idle (il l'est par le fond et la bordure). Si Thomas refuse de toucher au système de pastilles, alternative : garder les pastilles telles quelles et passer « Voir toutes les vannes » en `text-text-secondary` (lien bouton moins dominant), mais cela touche le bouton existant sur d'autres pages ; la première option est préférable.
  - Critère de sortie : sur la capture à 390, en plissant les yeux, les trois pastilles ressortent au moins autant que le bouton.

### Notes par largeur
| Largeur | Note | Raison |
|---|---|---|
| 390 | 9 | M1 |
| 768 | 9 | M1 |
| 1280 | 9 | M1 (aggravé : pastilles étroites sur 1216 px, vide à droite ; acceptable car aligné à gauche comme l'étiquette) |

## 3. Cohérence avec le reste de la page
- Typo, filets et rayons : rangée `rounded-lg border-border bg-background-card` = mêmes tokens que les cartes de vanne et la lettre ; pastilles = filtres existants. Aucune valeur hors-système relevée dans le code.
- Anti-look IA : rien (pas de dégradé, pas de glow, pas d'icône dans un carré).
- Voisinage rangée + lettre : cohérent, mais la rangée et la lettre partagent le même fond de carte ; c'est le filet entre les deux et la différence de poids qui font la séparation. Ne pas supprimer ce filet.

## 4. Pour atteindre 10 / 10
1. **R1** : ramener l'écart rangée → filet de la section « soirées » à 40 px à 390 (mesure DOM d'abord).
2. **M1** : `chip.tsx`, état `idle` en `text-text-primary` (ou décision Thomas de garder la hiérarchie actuelle, auquel cas le module reste à 9, sans bloquer la mise en ligne).
3. Reproduire les captures 390 (rangée 2 et module) puis relire ; les autres éléments sont déjà à 10.

Handoff → @orchestrator : fichier `/home/user/Marrant/docs/design/notes-captures-chantier-1-2026-12-12.md`. Aucun code modifié, aucun commit.
