# Notes sur captures v2 : conversion chantiers 1 et 2 (12/12/2026)

Auteur : @design. Preuves : Read sur les PNG de `docs/qa/captures-conversion-2026-12-12-v2/` (rangées 1 à 4 à 390, rangée 2 à 768 et 1280, rangées 1 et 4 à 768 et 1280, module autres thèmes aux 3 largeurs, pastilles repos et actives 390 et 1280, bloc lettre unique initial / erreur adresse / erreur formule / succès aux 3 largeurs, lettre en contexte aux 3 largeurs, encart en contexte 390, 768, 1280, halloween et IA en contexte à 390). Code lu : `suite-theme-ligne.tsx`, `autres-themes.tsx`, `chip.ts`, `lettre-bloc-unique.tsx`, `lettre-succes.tsx`. Mesures lues sur les images (± 2 px). La position de la lettre dans l'article n'est pas jugée (correctif en cours) : seuls le bloc et son insertion entre deux sections le sont. Aucun code modifié, aucun commit.

## 0. Verdict

| Élément | 390 | 768 | 1280 | Note |
|---|---|---|---|---|
| Rangées « suite du thème » | 10 | 10 | 10 | **10 / 10** |
| Module « autres thèmes » + pastilles | 10 | 10 | 10 | **10 / 10** |
| Bloc lettre unique, états initial et erreurs | 10 | 10 | 10 | **10 / 10** |
| Bloc lettre unique, état succès | 9 | 9 | 9 | **9 / 10** |

**Global : 9 / 10, NO-GO strict.** Un seul défaut (S1, état succès), correction de 3 lignes. Les deux défauts des notes précédentes (R1 et M1) sont corrigés.

## 1. Rangées « suite du thème »

- **R1 corrigé.** Écart rangée → filet mesuré sur les captures : 390 rangée 1 = 40 px (372 → 412), rangée 2 = 41 px (338 → 379, capture `…390-rangee-2-…soirees.png`), rangée 3 = 40, rangée 4 = 41 ; 768 rangées 1, 2 et 4 = 40 ; 1280 rangées 1 et 2 = 40. Rythme identique partout, la rangée 2 est rentrée dans la règle.
- Rangée 2 à 390 suivie de l'encart « Situation offerte ce mois-ci » : rangée (70 px) → filet → encart, 40 px de chaque côté du filet. Les deux cartes ne fusionnent pas : la rangée est plus légère (pas de champ, pas de bouton plein), le filet sépare, l'encart garde son bouton violet plein comme action dominante. HIÉRARCHIE et CONVERSION OK.
- Forme unique T1 14 px gris / T2 16 px semi-gras violet / chevron 20 px aux 3 largeurs ; bords alignés sur la colonne de texte (16 px, 24 px, 256 px) ; bordure `border-border`, aucun violet en fond ni en bordure. Hauteur 70 px, cible ≥ 44 px. Espace paragraphe → rangée 24 à 32 px selon `mt-6` / `mt-8` (rangée 1 à 390, précédée de deux liens, garde ses 32 px).
- Aucun défaut. Note 10 / 10 aux 3 largeurs.

## 2. Module « autres thèmes » et pastilles

- **M1 corrigé.** `chip.ts` : `IDLE` en `text-text-primary`. Sur `vannes-theme-soirees-{390,768,1280}-autres-themes.png`, les trois pastilles sont en blanc cassé sur #2A2A2A, au moins aussi lisibles que « Voir toutes les vannes » dessous ; en plissant les yeux, les pastilles (action mesurée) ressortent comme des liens et le bouton redevient le rangement secondaire qu'il doit être.
- Pastilles repos vs active (`…-pastilles-nav-repos-actif.png`) : « Soirées & Apéro » actif = fond violet plein, texte blanc gras ; les repos restent nettement distincts (gris, bordure fine). 390 : fondu droit de 24 px, défilement signalé, pas de pastille orpheline. 1280 : 7 pastilles sur une ligne, alignées.
- Espaces : dernière carte → étiquette ≈ 42 px, étiquette → pastilles 12 px, pastilles → bouton ≈ 24 px. Bord gauche aligné sur les cartes (16, 24, 32 px). Hauteur des pastilles 44 px, bouton 44 px.
- Léger vide à droite à 1280 (3 pastilles courtes sur 1216 px) : acceptable, aligné à gauche comme l'étiquette ; pas une correction.
- Aucun défaut. Note 10 / 10 aux 3 largeurs.

## 3. Bloc lettre unique (article CATALOGUE `mot-de-depart-collegue-drole`)

### 3.1 Initial, erreurs : 10 / 10
- Hauteur initiale : **373 px à 390** (plafond 380), **229 px à 768** (plafond 230, serré mais tenu), **213 px à 1280** (plafond 230). Deux colonnes dès 768 : titre + accroche + extrait à gauche, label + champ + bouton + mention à droite, tops alignés (titre et label à la même ligne, vérifié à 768 et 1280).
- Structure et ordre : titre (16 px semi-gras), accroche 14 px, extrait en filet neutre `border-border-hover` (pas de violet, pas de carte imbriquée), libellé, champ 48 px à bordure visible `border-border-input`, bouton contour violet 48 px (pleine largeur à 390, 200 px à gauche dès 768), mention 12 px `text-muted` avec lien Confidentialité. Plus de case. Aucun doublon de titre.
- Mention : 2 lignes à 390 et à 768 (« veux. Confidentialité » insécable, pas de mot orphelin laid), 1 ligne à 1280.
- Erreur adresse (`-lettre-erreur-adresse`) : champ en anneau violet 2 px, message rouge sous le champ avec « ! » (pas seulement la couleur), grandit de 44 px aux 3 largeurs, bouton non rogné. Erreur formule (réseau, 390) : message sur 3 lignes, +72 px, adresse conservée dans le champ, lisible.
- Insertion en contexte (`-lettre-contexte`, 390 / 768 / 1280) : filet de fin de section → 41 px → bloc → ≈ 50 px → H2 suivant. Bord du bloc = bord de la colonne de texte (16 px, 24 px, 256-1024 px). Le bloc se lit comme une pause entre deux sections, pas comme une coupure. Même rendu entre une liste et un H2 (halloween, IA, sans filet : paragraphe → 44 px → bloc → ≈ 50 px → H2).
- Contraste : mention `text-muted` ≈ 5,9:1 sur la carte, placeholder idem, message d'erreur lisible. Contrôle de non-régression OK.
- Encart `DemoVanne` en contexte (390, 768, 1280) : cohérent avec le bloc (même carte `bg-background-card`, même rayon), le bouton violet plein de l'encart reste l'action dominante là où il apparaît ; la lettre garde un bouton contour, décision de Thomas, non rouverte.

### 3.2 Succès : 9 / 10, défaut S1
- **S1 (390, 768, 1280)** : captures `mot-de-depart-collegue-drole-{390,768,1280}-lettre-succes.png`. Le bloc garde la hauteur de l'état initial (`minHeight` figé : 373, 229, 213 px) alors que le message « Regarde ta boîte mail » + 2 liens n'occupe que ≈ 262, ≈ 150 et ≈ 150 px. Résultat : **≈ 110 px vides en bas à 390** (le contenu s'arrête à ≈ 242 px sur 373), ≈ 75 px à 768, ≈ 60 px à 1280. Le bloc ressemble à une carte à moitié vide, sans élément en bas : critères PROPRE et AÉRÉ à 9, pas à 10. Le reste du succès est correct : titre focus, texte lisible, « Renvoyer l'e-mail dans 60 s » et « Mauvaise adresse ? La corriger » en cibles 44 px, empilés à 390 et côte à côte dès 768.
- **Correction exacte (recommandée)** dans `apps/web/src/components/lettre/lettre-bloc-unique.tsx` : supprimer la ligne `style={etat === "succes" && hauteur ? { minHeight: hauteur } : undefined}` de la `<section>` (l. 92), le `useState` `hauteur` (l. 59) et l'appel `setHauteur(sectionRef.current?.getBoundingClientRect().height);` dans `soumettre` (l. 78). La recette P2-1 demandait que le bloc « ne grandisse pas » : un bloc qui rétrécit la respecte. Le saut est déclenché par le geste de la personne (hors CLS), le contenu en dessous remonte de ≈ 110 px à 390, ≈ 75 à 768, ≈ 60 à 1280.
- Variante si Thomas veut garder la hauteur figée : conserver le `minHeight` et centrer le message : `className={cn("relative my-10", BLOC_APPEL, etat === "succes" && "flex flex-col justify-center")}` sur la `<section>` (≈ 55 px au-dessus et en dessous à 390, ≈ 30 à 768 et 1280). Moins propre (carte haute pour un message court), donc seconde option.
- Critère de sortie : à 390, hauteur du bloc en succès ≈ 260 px (variante A) ou message centré sans vide en bas (variante B) ; relire les 3 captures `-lettre-succes.png`.

## 4. Pour atteindre 10 / 10

1. S1 : retirer le `minHeight` figé de `lettre-bloc-unique.tsx` (3 retraits ci-dessus).
2. Reproduire `…-lettre-succes.png` aux 3 largeurs ; le reste est à 10, aucune autre capture à refaire. Les captures de position de la lettre sont à refaire de toute façon après le correctif d'écart (juger alors seulement l'insertion entre deux sections).

## 5. Cohérence du site

Tokens seuls, aucune valeur hors système relevée (rangée = `rounded-lg border-border bg-background-card`, pastilles = `chipClass`, bloc = `BLOC_APPEL`). Anti-look IA : rien. Pas de tiret cadratin dans les textes visibles. Dark seul, pas de mode clair à contrôler.

## 6. v3 (correctif 789cde20, variante B : hauteur figée, message centré)

Captures lues : `docs/qa/captures-conversion-2026-12-12-v3/` (`-lettre-succes` aux 3 largeurs, `390-lettre-initial`, `390-lettre-contexte`).
- Succès 390 (373 px) : message centré, ≈ 85 px au-dessus du titre et ≈ 85 px sous le lien « Mauvaise adresse ? ». Vide en bas = vide en haut, lisible comme un état intentionnel. Même hauteur que l'initial : aucun saut (spec UX §4.5).
- Succès 768 (229 px) : ≈ 48 px haut, ≈ 55 px bas. 1280 (213 px) : idem. Équilibré, aucune carte à moitié vide.
- Initial 390 : inchangé (373 px). Contexte 390 : filet → 41 px → bloc → ≈ 50 px → H2, bord aligné sur le texte, rien de régressé.
- **Succès : 10 / 10 aux 3 largeurs. S1 levé.**

**Verdict global : 10 / 10, GO** (rangées 10, module et pastilles 10, bloc lettre 10 dans tous ses états). Réserve inchangée : la position de la lettre dans l'article n'est pas jugée ici (correctif d'écart en cours) ; refaire les captures de position puis ne juger que l'insertion.

Handoff → @orchestrator : `/home/user/Marrant/docs/design/notes-captures-v2-chantiers-1-2-2026-12-12.md`. Aucun code modifié, aucun commit.
