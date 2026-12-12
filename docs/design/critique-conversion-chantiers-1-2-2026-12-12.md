# Critique design à l'aveugle : conversion chantiers 1 et 2 (12/12/2026)

Auteur : @design. Objet : `docs/ux/conversion-chantiers-1-2-2026-12-12.md`. Aucun autre avis lu. Rien codé, rien commité.
Preuves lues : captures `docs/captures/conversion-existant-2026-12-07/` (`blagues_390_fin-section-01`, `blagues_390_lettre-milieu`, `blagues_1280_lettre-milieu`, `phrases_390_fin-section-03`, `theme-soirees_390_fin-de-liste`, `theme-soirees_1280_fin-de-page`), `docs/design/design-system.md`, `tailwind.config.ts` (tokens réels), `components/layout/gabarit.ts`, `components/ui/liens.ts`, `components/vannes/vannes-theme-nav.tsx`, `components/lettre/lettre-inscription.tsx`, `components/blog/article-cta.tsx`.
Limite : l'existant seul est visible (captures du 07/12), aucune maquette ni capture de la proposition. Les notes jugent la spec écrite, pas un rendu. Contrastes calculés à partir des hex du `tailwind.config.ts`.
Décisions prises en compte (non rouvertes) : rangée qui REMPLACE la phrase de fin de section ; Se reconstruire socialement vers autoderision ; pas d'indice de clic sur les cartes thème ; offre de fin en contour ; articles hors CATALOGUE inchangés ; bouton lettre en contour ; plus de case de consentement (une ligne sous le bouton : fréquence, désinscription en un clic, Confidentialité).

## 0. Verdict

| Élément | Note | Pourquoi pas 10 en une ligne |
|---|---|---|
| Rangée « suite du thème » (article) | **8 / 10** | spec écrite pour DOUBLER la phrase ; bordure `border-input` qui la fait ressembler à un champ ; deux formats de rangée ; T1 à 12-13 px |
| Module « autres thèmes » (page thème) | **7 / 10** | ressemble à une carte de vanne ; 3 colonnes désalignées de la grille 2 colonnes à 1280 ; thèmes choisis par ordre circulaire |
| Bloc lettre unique compact | **8 / 10** | toute la structure repose encore sur la case ; titre de bloc, extrait et mention à recaler ; voisinage rangée + lettre dans l'article phrases |
| **Globale** | **7,7 / 10, arrondie à 8** | conception saine, trois corrections bloquantes de cohérence avec les décisions du 12/12 |

## 1. Corrections BLOQUANTES (la spec contredit une décision)

1. **Remplacement et non doublon.** La spec dit « la phrase est intouchable », « redondance visuelle assumée », « Markdown non touché » (§0.1, §1 ligne 1, §3.3, §10, Q2). La décision est de remplacer la ligne « Il t'en faut d'autres pour ce soir ? Elles t'attendent avec leur chute et leur décryptage : les blagues de soirée. ». Conséquences design :
   - La rangée prend la place exacte du paragraphe (même endroit, juste avant le filet). Elle porte l'ancre actuelle (« les blagues de soirée » et ses équivalents bureau, date, famille) en T2 : on garde le mot-clé, on ne le perd pas en passant à un libellé générique.
   - T1 reprend la question existante (« Il t'en faut d'autres pour ce soir ? », 36 caractères). Limite T1 portée de 28 à **38 caractères**, 14 px, une ligne à 390.
   - Le retrait du paragraphe est une modification du texte de l'article (Markdown ou filtre au rendu) : le diff réel à mesurer (P0 s11) doit le lister ; l'item « seul ajout autorisé : la rangée » du §10 est faux.
   - Mesure : la zone `suite-theme` remplace la zone `section` pour ce lien, la baseline (8 clics vers `/vannes/theme/soirees`) reste comparable lien à lien.
2. **Case de consentement supprimée.** Encore présente dans §4.4 point 4, les deux wireframes, le total de hauteur, §4.5 (« Case non cochée »), §6 T8, §7 H5, §10 (`LETTRE_CONSENT_VERSION` v4), « Pourquoi pas un autre format ». À retirer ; budgets de hauteur recalculés au §4 ci-dessous ; un point pour @fullstack : `lettre-envoi` ne signifie plus « adresse valide + case » mais « adresse valide », ce qui est une rupture de série à noter dans la revue du samedi.
3. **Bordure de la rangée.** `border-input` (#707070, 3,3:1) est le token des CHAMPS. Sur une rangée-lien il la fait lire comme un champ ou un bouton, à l'opposé de « pas un bloc d'appel ». Un lien avec texte et chevron n'a pas besoin d'une bordure à 3:1 (WCAG 1.4.11 vise l'identification des composants sans texte). Utiliser `border-border`, comme toutes les cartes du système.

## 2. Rangée « suite du thème » (article), 8 / 10

| Critère | Note | Constat |
|---|---|---|
| Hiérarchie | 9 | un seul lien, bien situé entre le dernier paragraphe et le filet ; question puis réponse nommée, lecture claire |
| Cohérence design system | 7 | fond `background-card`, rayon `lg` : ok. Bordure `border-input` et survol `accent-primary/40` hors système (le DS interdit les bordures violettes surchargées). Chevron « > » en caractère |
| Lisibilité 390/768/1280 | 8 | deux formats (2 lignes à 390, 1 ligne à 768) : variante inutile, T1 à 12-13 px sous le plancher du corps (14 px) |
| Cibles 44 px | 10 | 64 px à 390, 48 px ensuite, rangée entière cliquable |
| Contraste AA | 9 | T2 `accent-link` #A78BFA sur carte #1F1F1F ≈ 6,7:1 ; T1 `text-secondary` ≈ 7,8:1 : conformes. Anneau de focus à préciser |
| Densité | 8 | phrases section 1 : la rangée arrive après deux liens de phrase (café) : trois sorties en 150 px |
| Bannière ignorée | 7 | un cadre carte sous un paragraphe ressemble à un encart (DemoVanne, ArticleCta, lettre) |

**Spécification qui la porte à 10 / 10**
- Une seule forme à toutes les largeurs : `<a>` en `flex min-h-16 w-full items-center justify-between gap-3 rounded-lg border border-border bg-background-card px-4 py-3`. T1 au-dessus, T2 dessous (même à 768 et 1280, la colonne fait 768 px max : pas de variante une ligne). Plus de wireframe 768 distinct.
- T1 : `text-sm leading-5 text-text-secondary` (14/20, pas 12-13). T2 : `text-base leading-6 font-semibold text-accent-link` (16/24), souligné au survol et au focus seulement (`group-hover:underline`).
- Chevron : icône `ChevronRight` 20 px, `text-accent-link`, `aria-hidden`, jamais le caractère « > ».
- Espacement : `mt-6` (24 px) au-dessus de la rangée (remplace la marge du paragraphe retiré) ; le dessous reprend l'espace existant avant le filet (capture : ~48 px ; à contrôler). Jamais de `mb` supplémentaire.
- États : repos ci-dessus ; survol `hover:border-border-hover hover:bg-background-elevated` ; focus-visible `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background` ; actif `active:bg-background-elevated` ; `transition-colors duration-150 motion-reduce:transition-none`. Pas de disabled ni de loading (lien).
- Anti-bannière : pas d'icône décorative dans un rond, pas de fond violet, pas de bordure violette. Le seul signe de lien est la couleur T2 et le chevron (cohérent avec la lecture de liens violets de l'article). T1 est la phrase du texte de l'article : le lecteur la lit comme la fin de la section, pas comme un encart.
- Article phrases, section Machine à café (deux liens de phrase juste avant) : mettre la rangée avec `mt-8` (32 px) pour qu'elle ne se colle pas au dernier lien.
- Contrôle capture avant mise en ligne : un contraste pixel T2/T1 mesuré, rangée absente du premier écran à 390x844 et 1280x800, bords de la rangée alignés avec les bords du texte (aucune marge latérale propre).

## 3. Module « autres thèmes » (page thème), 7 / 10

| Critère | Note | Constat |
|---|---|---|
| Hiérarchie | 7 | rangées pleines `bg-card` identiques aux cartes de vanne juste au-dessus : le lecteur ne distingue pas « contenu » et « navigation » ; or il n'y a volontairement aucun indice de clic sur les cartes |
| Cohérence DS | 7 | le système a déjà une forme pour « lien vers un thème » : la pastille `chipClass` de `VannesThemeNav` (« même pastille que les filtres », audit forme s14). La spec crée une troisième forme |
| Lisibilité | 7 | à 1280 les cartes sont en 2 colonnes (≈ 602 px), le module en 3 colonnes (≈ 390 px) : bords non alignés (critère ALIGNÉ) |
| Cibles 44 px | 9 | rangées 48 px ok ; « Voir toutes les vannes » mesure 40 px à 1280 sur la capture (44 px à 390) : à passer `min-h-11` |
| Contraste AA | 10 | ok si texte `text-primary` ou `text-secondary` |
| Densité | 8 | étiquette, 3 rangées, bouton : 4 étages en bas de page ; acceptable en chips |
| Bannière ignorée | 7 | une rangée de fiches grises, sans accent, après 9 cartes grises : risque de lecture comme « encore des cartes » |

Question de fond : un ordre circulaire de `VANNES_THEMES` fait proposer à « soirées » des thèmes sans lien (gaming, autodérision). Pour un lecteur venu d'un article, la suite pertinente est la même famille que les 4 thèmes liés depuis les articles (soirees, boulot, dating, famille).

**Spécification qui la porte à 10 / 10**
- Forme : les pastilles du système, pas des rangées. `<nav aria-label="Autres thèmes de vannes"><ul className="flex flex-wrap gap-2">` avec `chipClass("idle")` (même composant que `VannesThemeNav`, même rendu serveur). Vérifier que `chipClass` donne une hauteur ≥ 44 px (`min-h-11`), sinon l'ajouter dans `chip.tsx` pour les deux usages. Pas de grille : aucune colonne à aligner, même rendu à 390, 768 et 1280, pastilles qui passent à la ligne (pas de défilement horizontal ici : c'est une fin de page).
- Choix des thèmes : liste curatée, pas circulaire. Priorité aux thèmes liés depuis les articles (soirees, boulot, dating, famille, autoderision), le thème courant exclu, les 3 premiers dans cet ordre fixe ; pas de thème sous 6 vannes actives (relevé Q1). Sans relevé, ne pas afficher gaming ni couple.
- Étiquette : `<p className="mb-3 text-sm font-medium text-text-secondary">` (14/20), pas de H2 ; `mt-8` (32 px) sous la dernière carte ou la pagination.
- Espaces : étiquette 12 px au-dessus des pastilles, `mt-6` (24 px) avant « Voir toutes les vannes ». Le bouton passe à `min-h-11` à toutes les largeurs (40 px aujourd'hui à 1280).
- États : repos, survol, actif, focus-visible = ceux de `chipClass` (aucune surcharge locale) ; pas de disabled ni de loading ; liste de cartes vide : module affiché, avec le bouton « Voir toutes les vannes » dessous.
- Contrôle capture : bord gauche du module = bord gauche des cartes (16 px à 390, 32 px à 1280, coque `max-w-7xl px-4 md:px-6 xl:px-8`).

## 4. Bloc lettre unique compact, 8 / 10

| Critère | Note | Constat |
|---|---|---|
| Hiérarchie | 8 | titre, extrait, champ, bouton : ordre juste. Le bouton contour (décidé) pèse moins que le champ : le champ doit rester le point d'entrée |
| Cohérence DS | 7 | extrait en « fond distinct ou filet gauche 2 px » sans token ; `DemoVanne` impose « jamais de filet violet » ; case et T8 encore dans la spec ; champ de l'article : bordure `border-border` (1,2:1 sur `background-light`) dans la branche actuelle du composant, sous 3:1 (le token `border-input` existe, s22) |
| Lisibilité | 8 | extrait 14-15 px ; budget de hauteur à refaire sans case ; deux colonnes à seuil « conteneur » inimplémentable (pas de container queries dans le Tailwind du projet) |
| Cibles 44 px | 9 | champ et bouton 48 px ; lien Confidentialité déjà à 44 px par pseudo-élément : à garder sur une mention plus courte |
| Contraste AA | 9 | mention `text-muted` #9A9A9A sur carte ≈ 5,9:1 ok ; placeholder du champ (capture : gris plus sombre que `text-muted`) à contrôler, il doit tenir 4,5:1 |
| Densité | 8 | aujourd'hui 428 px à 390 ; la case retirée libère ~60 px |
| Bannière ignorée | 7 | même carte `bg-card` que DemoVanne et ArticleCta : trois cartes semblables par article ; l'extrait réel est ce qui la distingue |

**Spécification qui la porte à 10 / 10**
- Cadre : inchangé, `BLOC_APPEL` du système (`rounded-lg border border-border bg-background-card p-5 max-[399px]:px-4 md:p-6`), `my-10`. Pas de variante locale.
- Structure (DOM = ordre visuel = ordre clavier) : titre T5 (garder `text-base font-semibold text-text-primary` du composant actuel, une ligne, ≤ 28 caractères) ; `<figure>` extrait ; label ; champ ; bouton ; mention. Plus de case ni de message d'erreur de case.
- Extrait : `<figure className="mt-3 border-l-2 border-border-hover pl-4">`, `figcaption` T6 `text-xs leading-4 text-text-secondary`, texte T7 `mt-1 text-sm leading-5 text-text-secondary` (14/20, multiple de 4). Filet NEUTRE (`border-hover` #3A3A3A), jamais violet (règle DemoVanne). Pas de second cadre « objet sombre » : il coûte +32 px et crée une carte dans la carte.
- Champ : `h-12`, bordure **`border-input`** (3,3:1 sur carte, token du système s22), `placeholder:text-text-muted`, focus `focus:border-accent-primary focus:ring-2 focus:ring-accent-primary` (comportement actuel).
- Bouton : outline-accent (décision), `h-12 w-full md:w-auto md:min-w-[200px]`, libellé inchangé ; occupé : `aria-busy`, libellé d'envoi existant.
- Mention T9 : une ligne courte, `mt-2 text-xs leading-4 text-text-muted` (ou `text-secondary` si la mesure du placeholder l'exige), contenu : fréquence, désinscription en un clic, lien Confidentialité (pseudo-élément 44 px conservé). Tient en 2 lignes à 390 (32 px), 1 ligne à 768 et plus.
- Hauteur 390 (somme des étages) : 20 (haut) + 24 (titre) + 12 + 16 (étiquette) + 4 + 80 (extrait 4 lignes) + 16 + 20 (label) + 4 + 48 (champ) + 12 + 48 (bouton) + 8 + 32 (mention) + 20 (bas) = **364 px**, plafond **≤ 380 px** (inférieur au plafond DemoVanne de 400). Sans extrait : ~250 px. À 768 et plus, 2 colonnes : ≈ **212 px**, plafond ≤ 230 px.
- Deux colonnes : `md:grid md:grid-cols-2 md:gap-6` (gauche titre + extrait, droite label, champ, bouton, mention), sur la largeur de fenêtre `md` (768 px), pas un seuil de conteneur : le projet n'a pas de container queries. Entre 640 et 767 px reste une colonne. Ordre DOM identique.
- États à figer : repos, focus champ, erreur e-mail (`text-error-text`, rôle alert, focus au champ), envoi (`aria-busy`), lent, succès avec `minHeight` figé, drapeau « déjà inscrit », absence d'extrait (le bloc se replie sur titre + formulaire, ~250 px). Plus d'état « case ».
- Voisinage rangée + lettre (phrases-droles, section « Date » porte les deux) : espace entre le dernier élément et le bloc = filet existant + `my-10` (40 px) ; vérifier sur capture que les deux ne tiennent pas dans les 480 px d'un même écran à 390, sinon décaler la lettre à la fin de la section « Se reconstruire socialement » (61 % à 1280, dans la fenêtre 45-65 %).
- Anti-fond identique : la lettre porte le seul champ de saisie de la page ; ne pas ajouter d'icône enveloppe ni de pastille.

## 5. Points hors périmètre, à ne pas perdre
- Sans case, la preuve du consentement repose sur la double confirmation existante (e-mail puis bouton « Confirmer mon adresse »). Décision de Thomas, donc non rouverte ; la mention T9 doit rester vraie (fréquence exacte, lien actif). Relecture finale de @legal sur la ligne.
- `lettre-echec` perd son motif « case » ; garder `email-local`/`email-serveur` pour lire le taux d'échec du bloc unique.
- Contrôle visuel obligatoire à produire par @fullstack (390, 768, 1280, clair non applicable : site sombre seul) : rangée (section 1 blagues, section 1 phrases), module sur `soirees`, lettre avec extrait et sans extrait. Cette critique ne peut pas valider un rendu qui n'existe pas encore.
- Tokens modifiés : aucun nouveau token. Seule action DS : `min-h-11` sur `chipClass` si absent et sur « Voir toutes les vannes ».

## Handoff, @orchestrator
- Fichier produit : `/home/user/Marrant/docs/design/critique-conversion-chantiers-1-2-2026-12-12.md`
- Notes : rangée 8, module autres thèmes 7, bloc lettre 8, globale 7,7 (8 arrondie).
- Corrections bloquantes : (1) spec à réécrire en remplacement de la phrase, pas en doublon (T1 reprend la question, T2 garde l'ancre, diff Markdown à mesurer) ; (2) retirer la case de tout le document et recalculer les hauteurs (364 px à 390, ≈ 212 px dès 768) ; (3) bordure de rangée en `border-border`, pas `border-input` ; module en pastilles `chipClass`, thèmes curatés ; extrait en filet neutre sans carte imbriquée.
