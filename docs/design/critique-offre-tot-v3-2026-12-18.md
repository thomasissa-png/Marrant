# Critique design à l'aveugle : offre à 1,99 € placée tôt, spec v3 (18/12/2026)

Auteur : @design. Objet : `docs/ux/offre-tot-articles-v3-2026-12-18.md` (v2 : 9/10, 8 corrections). Rien codé, rien commité, aucun texte de bloc proposé.
Preuves : v3 et critique v2 relues en entier, `apps/web/src/components/ui/button.tsx`, `apps/web/tailwind.config.ts` (l. 29 à 62), les 3 zooms 390 px de production (repondre-moqueries, exercices, citation-drole). Les captures montrent l'ancien bloc : les notes jugent la spec, pas un rendu codé.

## 1. Verdict

| Critère | Note | Justification |
|---|---|---|
| Emplacement | 10 | `mt-16` (64 px, échelle 3xl), repli supprimé, mesure par `getBoundingClientRect` à 64 plus ou moins 1 px, fusion des marges traitée, fenêtre 24-33 % recontrôlée |
| Hiérarchie visuelle | 10 | Ordre 5 lignes, bouton seul aplat ; accroche bornée par le rendu, aperçu rédigé terminé sur la question |
| Distinction des autres encadrés | 10 | Bord 2 px violet tout autour contre barre latérale et fond teinté ; aplat défini avec critère 390 x 844 ; `src` de l'en-tête distincte |
| Lisibilité 390 px | 10 | 360 px ajouté, limites fixées au rendu et non à la main, aucun `line-clamp` |
| Cible tactile et accessibilité | 10 | Cibles 48 et 44 px, focus, aside, contrastes chiffrés (recalculés ici, voir 3) |
| Cohérence design system | 10 | Bouton resté sur la variante `primary` existante, valeurs d'échelle, écart assumé avec `BLOC_APPEL` documenté |
| Cohabitation bloc de fin et en-tête | 10 | `src` distinctes, clics de l'en-tête hors `offre-tot` |
| **Globale** | **10 / 10** | Aucune correction restante sur la spec |

## 2. Les 8 corrections de la v2 : appliquées exactement

1. Appliquée : `mt-16`, `mb-8` conservé, repli supprimé, consigne de mesure et fusion des marges (v3 §1).
2. Appliquée : limite prudente 60 caractères sur 2 lignes, limite définitive au rendu à 360 et 390 px (§2).
3. Appliquée : champ `apercu` rédigé, terminé sur « ? », interdits `line-clamp` et coupe, test Jest par fiche, rattrapage de janvier prévu (§2).
4. Appliquée : aplat défini, hors CLEF et en-tête, critère 390 x 844, `src` propre à l'en-tête (§3).
5. Appliquée : 360, 390, 768, 1280 px, bouton sur une ligne, pas de défilement horizontal (§5).
6. Appliquée : tableau fichier, hexadécimal et rapports (§4).
7. Appliquée : réassurance relevée (75 caractères, 19,25 px par ligne), total recalculé : 379,5 à 446,75 px, somme vérifiée, fourchette 380-450 marquée [ESTIMATION] (§2).
8. Appliquée : « 17 % » requalifié en clics de l'ancien bloc fiche, petit effectif (§6).

## 3. Constatation sur le bouton et le bord : confirmée

- Code : `button.tsx` l. 12, variante `primary` = `bg-accent-secondary-hover text-white hover:bg-accent-secondary`. `tailwind.config.ts` : `accent-secondary-hover` = `#7C3AED`, `accent-primary` = `#8B5CF6`. Constat de la v3 exact. L'en-tête de la capture porte bien ce violet foncé.
- Rapports recalculés (luminance WCAG) : blanc sur `#7C3AED` 5,70:1 (réussi) ; blanc sur `#8B5CF6` 4,23:1 (échec sous 4,5:1, texte 16 px semi-gras, pas du grand texte) ; bord `#8B5CF6` sur carte `#1F1F1F` 3,89:1 ; sur page 4,59:1. Tous exacts.
- Bord 3,89:1 : critère 1.4.11 (objet d'interface non textuel), seuil 3:1 : **réussi**, la spec a raison.
- La définition de l'aplat n'a pas à être corrigée : « `accent-primary` plein ou fond du bouton `primary` » est volontairement large (détection d'un deuxième aplat) et §4 interdit déjà `bg-accent-primary` sous texte blanc. Aucun point retenu sur la note.
- Cases laissées « non calculé » en §4, calculables dès maintenant (à recopier à la préversion) : bouton au survol `#6D28D9` avec blanc environ 7,1:1 ; anneau `#A78BFA` sur page `#0D0D0D` environ 7,2:1. Non bloquant.

## 4. Reste à contrôler uniquement sur la préversion codée (ne retient pas la note)

Annexe v3 §7 inchangée : écart au CLEF 64 px (au moins 48 ailleurs), haut du bloc dans 24-33 %, bouton entier visible à 60 %, accroche et aperçu dans leurs lignes (limites définitives 360 et 390 px, puis test Jest), un seul aplat plein dans 390 x 844, hauteur mesurée (remplace 380-450), focus visible, abonné sans vide, diff de corps nul. Ajouter : états survol et focus du bouton et du lien relevés à l'outil de contraste du navigateur ; `src` de l'en-tête [À VÉRIFIER par @fullstack].

## Handoff -> @ux puis session principale
- Fichier : `docs/design/critique-offre-tot-v3-2026-12-18.md`. Note 10 / 10, aucune correction restante sur la spec.
- Décisions : bouton = variante `primary` `#7C3AED` confirmée ; bord 3,89:1 conforme à 1.4.11 ; définition de l'aplat inchangée.
- Suite : étalons de Thomas puis @copywriter ; préversion codée et captures 360/390/768/1280 avant tout go de mise en ligne.
