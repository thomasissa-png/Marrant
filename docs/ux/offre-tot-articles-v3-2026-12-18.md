# Offre à 1,99 € placée tôt dans les articles : spec v3 (18/12/2026)

Remplace la v2 (`docs/ux/offre-tot-articles-v2-2026-12-18.md`, non modifiée ; v1 non modifiée) après la critique de @design (`docs/design/critique-offre-tot-v2-2026-12-18.md`, 9/10, 8 corrections). Périmètre : `repondre-moqueries-avec-humour`, `exercices-developper-humour`, `citation-drole`. Aucun code, aucun texte définitif : seuls le rôle et la longueur maximale de chaque ligne sont fixés (textes après étalons validés par Thomas, puis @copywriter, P0 s8). Tout ce qui est destiné au visiteur est sans tiret cadratin. Mise en ligne : go de Thomas, par @infrastructure, consignée dans `REPLIT_ACTIONS.md`.

Reste identique à la v2 (hors corrections ci-dessous) : un seul bloc (l'encart du milieu transformé, fenêtre 24-33 % du haut du bloc, bloc de fin conservé), 5 lignes dans l'ordre étiquette, accroche, bouton (+ réassurance), aperçu, lien ; cible tactile (bouton 48 px, lien 44 px, 12 px d'écart) ; abonné masqué sans vide ; rendu serveur ; mesure `offre-tot` et seuil 3 clics sur 60 vues ; garde-fou, durée, retour arrière (v1 §2, §4, §5) ; ciblage par liste de 3 slugs (v2 §7) ; réponses aux 5 questions (v2 §5) ; constats des captures (v2 §1).

## 1. Points d'insertion et écart avec les CLEF (correction 1)

Règle inchangée : après un paragraphe ou en fin de section, jamais juste après un H2, à au moins 48 px de tout CLEF (au-dessus et au-dessous), haut du bloc dans la fenêtre 24-33 %. Tableau des trois articles : v2 §2, inchangé pour `exercices-developper-humour` et `citation-drole` (aucun CLEF visible, fin de section, environ 54 px avant le H2 suivant, écart à mesurer au premier rendu par une mesure automatique de la position de tous les CLEF de l'article).

`repondre-moqueries-avec-humour` (seul emplacement concerné) :
- Le bloc reste après le CLEF de fin de la section « Technique 2 », avant le H2 « Technique 3 ». Écart mesuré avec l'ancien bloc : 40,5 px (CLEF finissant à y 302, bloc à y 383 sur la capture 2x). Cible : **64 px, soit `mt-16`** (valeur de l'échelle de spacing, 3xl), sur ce seul emplacement. `mb-8` conservé. Haut du bloc attendu à y 3 153, soit 29,5 % : dans la fenêtre.
- Le repli « bloc avant le CLEF » est **supprimé** de la spec (il détache le CLEF de sa section). S'il fallait un autre emplacement, retour à @ux et @design, pas de bricolage au rendu.
- Consigne de mesure à l'écran (préversion, 390 px) : distance verticale entre le bas du cadre du CLEF et le bord supérieur du bloc = 64 px, plus ou moins 1 px. Mesure automatique (`getBoundingClientRect` des deux éléments), pas à l'oeil.
- Contrôle de la fusion des marges : deux marges verticales adjacentes dans un flux de blocs normal fusionnent (la plus grande l'emporte, elles ne s'additionnent pas). Si le CLEF a une marge basse supérieure à 64 px, l'écart réel dépasse 64 px ; si le conteneur est un flex ou une grille (pas de fusion), l'écart réel est la somme des deux marges. Dans les deux cas la valeur mesurée fait foi : ajuster `mt-*` jusqu'à 64 px mesurés, et vérifier que le haut du bloc reste dans 24-33 % sur la hauteur d'article réelle.

## 2. Structure du bloc : longueurs (corrections 2, 3, 7)

Une carte, dans le flux, jamais sticky ni flottante, aucun h2 ni h3. Actions à l'écran : 2 (bouton, lien).

| # | Ligne | Rôle | Longueur | Typographie |
|---|---|---|---|---|
| 1 | Étiquette | Situer le bloc (le carnet) | 20 caractères | 14/20, `font-medium text-text-secondary`, sans capitales ni espacement |
| 2 | Accroche | Bénéfice pour ce lecteur, relié au thème de l'article, promesse « tout ouvrir » fusionnée | **Limite prudente : 60 caractères, 2 lignes maxi.** **Limite définitive fixée au rendu à 360 et 390 px en préversion** (la plus contraignante des deux), puis inscrite dans la spec et testée. Pas de calcul à la main | 20/28 `font-semibold text-text-primary`, `<p>` stylé (`TITRE_CARTE`) |
| 3 | Bouton principal | « Tout ouvrir · 1,99 €/mois », une ligne à 360 et 390 px | 28 caractères | `BOUTON_OFFRE`, `w-full min-h-12`, 16/600 |
| 3b | Réassurance | `Reassurance` existante, collée sous le bouton (règle s26). Pas une ligne de contenu nouvelle | Texte existant (`REASSURANCE_UNIQUE`, 75 caractères : « Premier paiement remboursable sous 14 jours. Résiliable depuis ton profil. ») | `text-sm leading-snug` (14 px, interligne 1,375, soit 19,25 px), centrée, `text-text-primary/90`, `mt-2` |
| 4 | Aperçu de la fiche offerte | Preuve secondaire : début réel de la situation du carnet, **terminé sur la question ouverte** | Champ rédigé, voir règle ci-dessous | 14/20 `text-text-secondary`, ni gras ni titre, `border-t border-border pt-4` |
| 5 | Lien de sortie | Ouvrir la fiche offerte en entier, verbe d'action | 30 caractères | 14/20 `text-accent-link underline underline-offset-4`, `min-h-11`, centré |

**Règle de l'aperçu (remplace le calcul « 40 caractères par ligne » de la v2, contredit par la capture : environ 55 caractères par ligne à 14 px) :**
- L'aperçu est un **champ rédigé** (`apercu`) de chaque fiche mensuelle, dans `fiches-vN.json` (janvier, février, suivantes), écrit par @copywriter, **terminé sur la question ouverte** qui fait cliquer. Jamais extrait automatiquement du texte de la fiche.
- **Interdits : `line-clamp`, coupe automatique, points de suspension ajoutés par le code.** Si le champ est trop long, c'est le texte qui change, pas l'affichage.
- **Test Jest de longueur sur chaque fiche mensuelle** : le champ existe, se termine par « ? », et sa longueur est inférieure ou égale à la limite. Ordre de grandeur mesuré par @design sur la capture : 3 lignes de 150 à 165 caractères à 390 px. Limite définitive fixée au rendu à 360 px (cas le plus contraignant), puis codée dans le test. Ce test s'ajoute à ceux qui accompagnent chaque `fiches-vN.json` (même commit que le JSON, avec `FICHES_CARNET_RELUES`).
- Conséquence : le champ `apercu` doit être ajouté au carnet de janvier (en ligne) et prévu dans celui de février. Rattrapage de janvier à confier à @copywriter puis @fullstack avant l'activation.

**Hauteur (correction 7).** Le texte de réassurance est relevé dans le code (`apps/web/src/config/textes/offre.ts`, `REASSURANCE_UNIQUE`) et sa mise en forme dans `apps/web/src/components/ui/reassurance.tsx` : `text-sm leading-snug`, donc 14 px x 1,375 = 19,25 px par ligne. À 75 caractères pour une colonne utile d'environ 290 à 326 px, elle tient sur 2 lignes [ESTIMATION, non mesurée ; 3 lignes possibles à 360 px]. Hauteur de la réassurance : 8 (`mt-2`) + 2 x 19,25 = 46,5 px (3 lignes : 65,75 px).

Décompte à 390 px, `p-4` et `border-2` (36 px de cadre au total) [ESTIMATION, aucune valeur mesurée sur le bloc codé] :

| Élément | Minimum | Maximum |
|---|---|---|
| Cadre (bordure 2 x 2 + padding 2 x 16) | 36 | 36 |
| Étiquette | 20 | 20 |
| Accroche (2 ou 3 lignes de 28) + `mt-2` | 64 | 92 |
| Bouton (`mt-4` + `min-h-12`) | 64 | 64 |
| Réassurance (2 ou 3 lignes de 19,25 + `mt-2`) | 46,5 | 65,75 |
| Aperçu (`mt-4` + bordure 1 + `pt-4` + 3 ou 4 lignes de 20) | 93 | 113 |
| Lien (`mt-3` + `min-h-11`) | 56 | 56 |
| **Total** | **379,5** | **446,75** |

Fourchette retenue : **380 à 450 px [ESTIMATION]** (v2 : 380 à 440, sans chiffrer la réassurance). Seule la **hauteur mesurée dans la préversion** fait foi ; elle remplace cette fourchette. Contrôle à 60 % : avec un haut de bloc à 506 px sur 844, le bas du bouton est à environ 506 + 18 + 20 + 92 + 16 + 48 = 700 px au maximum, donc entièrement visible, réassurance comprise (environ 766 px) [ESTIMATION].

Écart noté pour @fullstack : la carte utilise la matière de la spec (`p-4 md:p-6`, `border-2`), pas `BLOC_APPEL` du gabarit (`p-5`, `px-4` sous 400 px, bord 1 px). Choix délibéré (distinction des CLEF) ; à ne pas « corriger » vers `BLOC_APPEL`.

## 3. Matière, aplat, mesure (correction 4)

- Matière inchangée (v2 §4) : `relative rounded-2xl border-2 border-accent-primary bg-background-card shadow-lg shadow-accent-primary/10 p-4 md:p-6`, `my-8` (sauf le `mt-16` du §1). Interdits : `border-l-*`, fond `accent-primary/10` ou plus, guillemets, pictogramme décoratif.
- **Définition de l'aplat violet** : fond violet plein, c'est-à-dire fond `accent-primary` plein (`#8B5CF6`) **ou** fond du bouton plein existant. Constat dans le code : la variante `primary` (`apps/web/src/components/ui/button.tsx`, ligne 12) utilise `bg-accent-secondary-hover` (`#7C3AED`), pas `accent-primary` ; les deux comptent comme aplat. **Hors définition** : le fond teinté sombre des encadrés CLEF, la barre latérale des CLEF, le bord de 2 px du bloc, l'en-tête fixe.
- **Règle** : dans le corps de l'article, un seul aplat plein par fenêtre de 844 px. **Critère de contrôle** : dans la fenêtre 390 x 844 de `repondre-moqueries-avec-humour`, avec le CLEF et le bloc visibles ensemble, un seul aplat plein dans le corps (le bouton du bloc). Le bloc de fin (plus de 4 000 px plus bas) ne partage jamais la fenêtre.
- **`src` distinctes** : le bouton de l'en-tête et celui du bloc portent des `src` différentes, sinon `abonnement-vu` les mélange. Bloc : `/abonnement?src=blog-offre-tot-<slug>` ; lien : `/carnet?src=blog-offre-tot-fiche-<slug>#fiche-…` (inchangés). En-tête : une `src` propre (par exemple `entete`) ; sa valeur actuelle n'est pas vérifiée ici [À VÉRIFIER par @fullstack] et, si elle est vide ou partagée avec le bloc de fin, la distinguer. Les clics de l'en-tête ne comptent pas dans `offre-tot`.

## 4. Contrastes WCAG calculés depuis les tokens (correction 6)

Sources des couleurs : `apps/web/tailwind.config.ts` (lignes 29 à 62) ; mêmes valeurs dans `apps/web/src/styles/globals.css` (lignes 13 à 27). Rapport = (L1 + 0,05) / (L2 + 0,05), luminance relative sRGB WCAG 2.x, calcul fait ici (à recouper à l'outil de contraste du navigateur en préversion).

| Couleur | Token | Fichier et valeur |
|---|---|---|
| Fond de carte | `background-card` | tailwind.config.ts : `#1F1F1F` (luminance 0,0137) |
| Fond de page | `background` | tailwind.config.ts : `#0D0D0D` (luminance 0,0040) |
| Texte courant | `text-primary` | tailwind.config.ts : `#FFFFFF` |
| Texte secondaire | `text-secondary` | tailwind.config.ts : `#B3B3B3` (luminance 0,450) |
| Lien | `accent-link` | tailwind.config.ts : `#A78BFA` (luminance 0,336) |
| Violet du bord | `accent-primary` | tailwind.config.ts : `#8B5CF6` (luminance 0,198) |
| Fond du bouton plein | `accent-secondary-hover` (variante `primary`, button.tsx l. 12) | tailwind.config.ts : `#7C3AED` (luminance 0,134) ; texte `text-white` |
| Réassurance | `text-text-primary/90` sur carte | mélange calculé : environ `#E9E9E9` |

| Paire | Rapport | Seuil | Résultat |
|---|---|---|---|
| Texte du bouton (`#FFFFFF`) sur fond du bouton `#7C3AED` | 5,70:1 | 4,5:1 (16 px semi-gras, pas du grand texte) | Réussi |
| Texte `#FFFFFF` sur `accent-primary` `#8B5CF6` (si le bouton prenait ce fond) | 4,23:1 | 4,5:1 | **Échec** : le bouton doit rester sur la variante `primary` existante (`#7C3AED`), jamais sur `bg-accent-primary` |
| Lien `accent-link` `#A78BFA` sur `background-card` `#1F1F1F` | 6,06:1 | 4,5:1 | Réussi |
| Texte courant `#FFFFFF` sur `background-card` | 16,5:1 | 4,5:1 | Réussi |
| Texte secondaire `#B3B3B3` sur `background-card` | 7,85:1 | 4,5:1 (ancienne exigence v2 : 7:1) | Réussi (7:1 atteint) |
| Réassurance (`#E9E9E9` environ) sur `background-card` | 13,6:1 | 4,5:1 | Réussi |
| Bord `accent-primary` `#8B5CF6` sur `background-card` | 3,89:1 | 3:1 (WCAG 1.4.11) | Réussi |
| Bord `accent-primary` sur fond de page `#0D0D0D` | 4,59:1 | 3:1 | Réussi |
| Anneau de focus `accent-link` `#A78BFA` sur fond de page | non calculé ici (supérieur à 6,06:1 sur carte, car la page est plus sombre) | 3:1 | Réussi par déduction, à contrôler en préversion |
| Bouton au survol (`accent-secondary` `#6D28D9`) | non calculé | 4,5:1 | non vérifié, à contrôler en préversion |

## 5. Mesure et tests (correction 5)

Mesure inchangée (v2 §6). **Contrôles de rendu par article à 360, 390, 768 et 1280 px** (v2 : 390, 768, 1280). À 360 px : bouton sur une ligne (28 caractères, `tracking-tight` et 15 px sous 400 px par `CORPS_APPEL_MOBILE` si le gabarit s'applique), **aucun défilement horizontal**, accroche et aperçu dans leurs limites de lignes (accroche 2 lignes, aperçu sans coupe), réassurance mesurée, hauteur mesurée. Mesure automatique de l'écart avec chaque CLEF (au moins 48 px, 64 px pour `repondre-moqueries`) et du pourcentage du haut du bloc (24-33 %). Diff réel du corps d'article (P0 s11) : déplacement de bloc seulement, aucun texte du corps touché.

| Test | Résultat attendu |
|---|---|
| Parcours persona sans aide | Le lecteur comprend en une lecture ce que le bouton ouvre ; friction possible H2 : « carnet » doit être connu, l'étiquette le nomme |
| Charge cognitive | 2 actions (bouton, lien) |
| Time-to-value | Clic, page `/abonnement`, paiement : 2 étapes |
| Edge cases | Abonné (masqué), JS coupé (rendu serveur), connexion lente (hauteur réservée), fenêtre 24-33 % sans point conforme (pas de bloc offre, l'ancien bloc reste), retour après 30 jours (abonné masqué), fiche sans champ `apercu` (le test Jest échoue avant la mise en ligne ; bloc non rendu en production plutôt qu'aperçu coupé) |
| Accessibilité | `<aside aria-labelledby>`, anneau de focus `focus-visible:ring-2 ring-accent-link ring-offset-2`, tabulation bouton puis lien, contrastes du §4, aucun niveau de titre créé (test lecteur d'écran), cibles 48 et 44 px |

## 6. À propos des « 17 % de clics » (correction 8)

Dans le refus partiel de la v2 (« 17 % de clics sur l'encart, v1 §2 ») le chiffre est mal qualifié. Il s'agit des **clics de l'ancien bloc (fiche offerte) sur `repondre-moqueries-avec-humour`, sur un petit effectif**. Ce n'est **pas** une conversion de l'offre à 1,99 € : aucun bloc d'offre n'a encore été montré à cet endroit. Il justifie seulement de ne pas supprimer l'emplacement (article où le bloc fiche attire le plus de clics), pas d'en attendre un taux d'abonnement. Le seuil de décision reste celui de la mesure `offre-tot` (3 clics sur 60 vues) et du J+28.

## 7. Annexe : à contrôler sur la préversion (liste de @design, §4 de la critique, recopiée)

Préversion à 360, 390, 768 et 1280 px, captures réelles du bloc codé :
- [ ] Écart au CLEF : 64 px sur `repondre-moqueries`, au moins 48 px ailleurs, au-dessus et au-dessous.
- [ ] Haut du bloc dans 24-33 % sur la nouvelle hauteur d'article.
- [ ] Bouton entier visible quand le haut du bloc est à 60 % de l'écran.
- [ ] Accroche et aperçu dans leurs lignes (limites définitives fixées à 360 et 390 px).
- [ ] Un seul aplat plein dans le corps (fenêtre 390 x 844 de `repondre-moqueries`).
- [ ] Hauteur 380-450 px, valeur mesurée consignée.
- [ ] Focus visible au clavier (bouton, lien).
- [ ] Abonné sans vide.
- [ ] Diff de corps d'article nul.

## 8. Tableau : correction v2 vers v3

| # | Correction de @design sur la v2 | Ce qui change dans la v3 | Section |
|---|---|---|---|
| 1 | `mt-16` (64 px) sur `repondre-moqueries`, repli supprimé, mesure à l'écran, fusion des marges | 56 px remplacé par 64 px (`mt-16`, `mb-8` conservé), repli supprimé, consigne de mesure 64 plus ou moins 1 px, contrôle de fusion des marges | §1 |
| 2 | Longueur de l'accroche incompatible avec la mesure | Limite prudente 60 caractères sur 2 lignes, limite définitive fixée au rendu à 360 et 390 px en préversion, sans recalcul à la main | §2 ligne 2 |
| 3 | Aperçu : calcul contredit par la capture | Champ rédigé terminé sur la question, sans `line-clamp` ni coupe, test Jest de longueur sur chaque fiche mensuelle (champ `apercu` dans `fiches-vN.json`) | §2 règle de l'aperçu |
| 4 | Aplat défini, `src` distinctes | Aplat = fond violet plein (`accent-primary` ou fond du bouton `primary` `#7C3AED`), hors CLEF et en-tête ; critère 390 x 844 ; `src` propre à l'en-tête | §3 |
| 5 | 360 px aux contrôles de rendu | 360, 390, 768, 1280 px ; bouton sur une ligne, pas de défilement horizontal | §5 |
| 6 | Contrastes chiffrés depuis les tokens | Tableau avec fichier, hexadécimal et rapports (6,06, 7,85, 16,5, 5,70, 3,89) ; alerte : `#8B5CF6` sous le texte blanc fait 4,23, échec | §4 |
| 7 | Réassurance relevée, hauteur recalculée | `REASSURANCE_UNIQUE` (75 caractères), `text-sm leading-snug` 19,25 px par ligne, 2 lignes [ESTIMATION] ; fourchette 380 à 450 px [ESTIMATION], mesure en préversion | §2 hauteur |
| 8 | « 17 % de clics » requalifiés | Clics de l'ancien bloc fiche, petit effectif, pas une conversion de l'offre | §6 |

## Handoff -> @design (validation 10 / 10), puis @copywriter via la session principale
- Fichier : `docs/ux/offre-tot-articles-v3-2026-12-18.md` (v1 et v2 intactes) ; 8 corrections appliquées, annexe de contrôle de @design en §7.
- Points d'attention : le bouton plein réel est `#7C3AED` (pas `accent-primary`, qui échoue à 4,23:1 avec du blanc) ; champ `apercu` à créer pour janvier et février ; `src` de l'en-tête à vérifier par @fullstack ; hauteurs et lignes marquées [ESTIMATION] à mesurer en préversion.
- Suite : étalons de Thomas puis @copywriter pour les textes ; aucune mise en ligne sans le go de Thomas.
