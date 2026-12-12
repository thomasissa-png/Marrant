# Conception des chantiers 1 et 2 du plan conversion (12/12/2026)

Auteur : @ux. Statut : spécification de conception, rien codé, rien commité. Aucun texte final écrit : seulement des emplacements (rôle, longueur max, contraintes) pour @copywriter, puis @legal pour la case et la mention.
Sources lues : `docs/marrant/plan-conversion-2026-12.md`, ligne du 07/12 de `docs/founder-preferences.md` ([CHOIX UTILISATEUR], non re-questionnée), `docs/growth/conversion-recos-2026-12-07.md`, `docs/marrant/bilan-j14-s27.md` (§3 et feu vert SEO), `docs/qa/lettre-formulaire-2026-12-07.md`, captures `docs/captures/conversion-existant-2026-12-07/` (README, `theme-soirees_390_page-entiere`, `theme-soirees_1280_page-entiere`, `blagues_390_fin-section-01`, `blagues_390_lettre-milieu`, `phrases_390_fin-section-03`), code (`blog-article-body.tsx`, `blog-article-view.tsx`, `blog-article-tracking.tsx`, `lettre-inscription.tsx`, `lib/blog-encarts.ts`, `config/lettre.ts`, `config/textes/lettre-s21.ts`, `config/textes/cta-articles-accueil.ts`, `lib/vannes-themes.ts`, `lib/catalogue-pages.ts`, `app/(dashboard)/vannes/theme/[slug]/page.tsx`, `lib/blog-clusters.ts`).

## 0. Décisions clés (lecture en 1 minute)

1. **Chantier 1, article** : une ligne-lien « suite du thème » (rangée bordée de 48 px, pas un bloc d'appel, jamais de bouton plein) insérée **dans la section, juste avant le filet `<hr>` de fin**, donc entre le dernier paragraphe et le H2 suivant. Le contenu Markdown (`blog-articles.ts`) n'est pas touché : la ligne est ajoutée au rendu, ce qui garde title, H1, H2, FAQ, JSON-LD, les 2 liens de l'action 1 et tous les paragraphes à l'identique. 4 lignes sur chaque article, soit 8 au total : blagues = soirees, boulot, dating, famille ; phrases = boulot, soirees, dating, autoderision. Les sections sans thème évident (potes, WhatsApp, pépites, réunions, l'art, mémorise) n'ont pas de ligne : on n'invente pas de lien.
2. **Chantier 1, pages thème** : trouver une vraie suite veut dire deux choses. (a) Un module de bas de page « autres thèmes » (3 rangées/cartes, sans H2) pour que le lecteur qui a fini la liste ne remonte pas aux pastilles du haut. (b) Une profondeur de contenu : `soirees` n'a que **9 vannes** (une demi-page de 12, aucune pagination, capture du 07/12). Une « suite » de 9 amorces après 8 vannes lues dans l'article est mince : prérequis de contenu ci-dessous (§3.6), à décider par Thomas.
3. **Chantier 2** : un seul bloc lettre à **~55 % du texte** (fin de la section H2 la plus proche de 55 %, sans ligne « suite » si possible). Disparaissent : la lettre « milieu » après la 1re section (24 % blagues, 21 % phrases, bouton contour) ET la lettre « fin » au-dessus du bloc payant (bouton plein). Le bloc devient : titre court, extrait réel du dernier numéro envoyé, champ, case courte, bouton, mention courte. Budget de hauteur honnête : **≤ 400 px à 390** (428 aujourd'hui) et **≤ 280 px à 768 et 1280** (340 aujourd'hui, grâce à 2 colonnes). Le vrai gain de compacité est le passage de 2 blocs à 1 (environ 430 px de moins sur la page à 390), pas la hauteur du bloc : un extrait coûte ~80 px à 390.
4. **Séquence** (règle « un seul changement par page par fenêtre de 4 semaines ») : chantier 2 **tout de suite** sur les articles `CATALOGUE` autres que les deux grands ; sur `meilleures-blagues-droles-2026` et `phrases-droles-conversations`, chantier 1 d'abord, chantier 2 4 semaines après sa mise en ligne (§4.6).
5. Rien sur le prix, aucun compte gratuit, aucun pop-up. Aucun tiret cadratin dans les libellés proposés.

## 1. Constats de l'existant utiles à la conception

| Constat | Source | Conséquence |
|---|---|---|
| Chaque fin de section « blagues » 1 à 4 contient déjà une phrase-lien vers le thème (« Il t'en faut d'autres pour ce soir ? … : les blagues de soirée. »), lien souligné 16 px, hauteur de ligne 20 px | captures `blagues_390_fin-section-01`, README §3 | La phrase est intouchable (SEO). La nouvelle ligne ne la remplace pas : elle double le même lien avec une cible tactile de 48 px. Redondance visuelle assumée, à juger sur captures (question ouverte Q2) |
| Article phrases : aucun lien de fin de section vers une page thème | README §3 et §7 | Les 4 lignes de l'article phrases sont de vrais nouveaux liens |
| Un `<hr>` suit la phrase-lien et précède le H2 suivant ; la lettre milieu s'insère après ce filet | capture `blagues_390_lettre-milieu` | La ligne doit se placer AVANT le filet (dans le HTML de la section), sinon elle apparaît sous la séparation et se lit comme l'intro de la section suivante |
| `linkZone()` ne sait mesurer un clic « section » que si le lien est DANS le `div[data-blog-section]` (il remonte jusqu'à un H2 frère). Un lien posé comme frère du `div` serait compté « sommaire / intro » : mauvaise mesure | `blog-article-tracking.tsx` l. 128-152 | Insérer dans le HTML de la section (avant le dernier `<hr>`) ET marquer `data-blog-suite` pour une zone dédiée (§5) |
| Lettre : catégorie `CATALOGUE` = 2 blocs (milieu après la 1re section H2, fin au-dessus de `ArticleCta`, bouton plein, l'encart payant passe en `discret` = contour). Autres catégories = 1 bloc, tout en bas après « À lire ensuite », ni mesure `position` | `blog-article-view.tsx` l. 55, 143-173 ; `config/lettre.ts` l. 61 | Règle du chantier 2 = `lettreEnPremierSurArticle(category)` |
| Bloc lettre : 428 px à 390, 340 px à 1280 ; case 36 mots (5 lignes à 390) ; mention 20 mots (3 lignes à 390) ; 0 tentative valide sur 164 vues (formulaire sain) | QA 07/12, README §3 | La barrière est l'envie, pas la technique |
| Pages thème : 12 cartes par page (`JOKES_PAGE_SIZE`), cartes = amorce seule, aucun H2, aucune offre, aucune lettre, un seul bouton « Voir toutes les vannes » en contour ; `soirees` = 9 cartes, 1 colonne à 390, 2 à 1280 | `page.tsx`, captures theme-soirees | Les pages thème n'ont aucun « après » : c'est le trou du chantier 1 |
| 7 thèmes dans le code : boulot, couple, dating, soirees, famille (catégorie PARENTS), gaming, autoderision | `lib/vannes-themes.ts` | Cibles possibles. couple et gaming n'ont aucune section d'article correspondante |
| Encart `DemoVanne` absent en décembre (aucun carnet du mois) mais présent dès qu'un carnet existe, placé vers 40 % | README §7, `blog-encarts.ts` | Le placement à 55 % doit rester à distance de l'encart (§4.3) |

## 2. Vérification des pages thème (code et production)

**Limite de cet environnement** : aucun accès shell ni `curl` dans ma session (outils de lecture de fichiers seulement). Je n'ai donc pas pu lancer les `curl` demandés. Ce que j'ai vérifié, et à quel niveau de preuve :

| Page cible | Code (`vannes-themes.ts`, route `/vannes/theme/[slug]`) | Production |
|---|---|---|
| `/vannes/theme/soirees` | existe | **vérifiée en ligne le 07/12** : HTTP 200, 9 cartes, 0 erreur JS (QA, captures theme-soirees) ; 8 clics sur ce lien en 4 semaines (Umami) |
| `/vannes/theme/boulot` | existe | non vérifiée par moi. Liée depuis le texte en production (README §3), donc probablement en 200 : **à confirmer par curl** |
| `/vannes/theme/dating` | existe | idem |
| `/vannes/theme/famille` | existe (catégorie `PARENTS`) | idem |
| `/vannes/theme/autoderision` | existe | aucun lien actuel dans les articles : **à confirmer par curl** avant de coder la ligne de l'article phrases |

Commande à passer par l'appelant (lecture seule) : `for t in soirees boulot dating famille autoderision; do curl -sI -o /dev/null -w "%{http_code} $t\n" https://deviens-marrant.fr/vannes/theme/$t; done`, plus un `curl -s` pour compter les liens `/vannes/theme/` du HTML de chaque page (nombre de cartes réellement servies). Résultat attendu : 5 fois 200. Un 404 ou une page à 0 carte retire la ligne correspondante de ce plan.

## 3. Chantier 1 : « la suite du même thème »

### 3.1 Principe d'interaction

- **But du lecteur, ici et maintenant** : il vient de lire 8 vannes ou phrases d'une situation (soirée, bureau, date…). La question n'est pas « que faire de plus ? » mais « y en a-t-il d'autres pour cette situation ? ». La ligne répond à cette question, au moment où la lecture s'arrête (fin de section).
- Une ligne = une sortie = un thème. Jamais de prix, jamais de « Premium », jamais de bouton plein (un seul plein par fenêtre, règle du 18/10 ; l'en-tête collant en porte déjà un).
- Elle n'a pas le poids d'un encart (`data-blog-cta*` interdit : la mesure du lot 1 reste isolée) : rangée bordée, fond de carte, pas de titre H2/H3.

### 3.2 Table par section

Les % sont ceux du README (position du lien de fin de section, 390 / 1280, en % du corps). La ligne se place juste après le dernier paragraphe de la section, avant le `<hr>`.

**Article `meilleures-blagues-droles-2026`** (8 H2)

| # | Section (H2, ancre) | Ligne ? | Page thème | Placement | Remarque |
|---|---|---|---|---|---|
| 1 | Soirée (`quelles-blagues-sortir-en-soiree-…`) | oui | `/vannes/theme/soirees` | après « les blagues de soirée. » (22,9 / 21,1 %) | Aujourd'hui la lettre milieu suit : voir §4.6 pour l'ordre |
| 2 | Bureau | oui | `/vannes/theme/boulot` | fin de section (39,8 / 39,6 %) | |
| 3 | Date | oui | `/vannes/theme/dating` | fin de section (50,3 / 49,6 %) | |
| 4 | Famille | oui | `/vannes/theme/famille` | fin de section (59,0 / 57,7 %) | |
| 5 | Potes (labo d'essai) | **non** | | | Son lien actuel (`exercices-developper-humour`, milieu de section) est la page qui convertit le mieux (2 clics sur 13 vues, bilan J+14) : on n'y met pas de sortie concurrente. Un 2e lien vers `soirees` doublonnerait la section 1 |
| 6 | WhatsApp / réseaux | **non** | | | Aucun thème correspondant. On ne crée pas de thème « messages » ici |
| 7 | Pépites inclassables | **non** | | | Sa sortie est `/quiz-humour` (cohérent avec « pas sûr de ton style »). Pas de thème |
| 8 | Comment bien raconter | **non** | | | Sortie `comment-devenir-drole` déjà en place ; dernière section, le bloc de fin suit |

**Article `phrases-droles-conversations`** (8 H2)

| # | Section | Ligne ? | Page thème | Placement | Remarque |
|---|---|---|---|---|---|
| 1 | Machine à café, le stand-up du bureau | oui | `/vannes/theme/boulot` | après les liens `comment-avoir-de-la-repartie` et `conversation-machine-a-cafe` (18,4 / 16,4 %) | La ligne passe après 2 liens de phrase : c'est la 3e sortie de la section, mais la seule en forme de rangée |
| 2 | Soirées | oui | `/vannes/theme/soirees` | après le lien `/parcours` (39,5 / 38,1 %) | |
| 3 | Date | oui | `/vannes/theme/dating` | après « l'art de la répartie s'apprend » (53,0 / 51,1 %) | Voir capture `phrases_390_fin-section-03` |
| 4 | Se reconstruire socialement | oui | `/vannes/theme/autoderision` | après le lien Parcours Confiance (63,3 / 61,3 %) | Choix de thème à valider par Thomas (Q3) : autodérision colle au ton de la section (phrases 20 à 22), couple ne colle pas |
| 5 | WhatsApp et SMS | **non** | | | Aucun thème |
| 6 | Réunions | **non** | | | Même cible que la section 1 (boulot) : un doublon dilue, la section 1 est plus haute dans la page |
| 7 | L'art de la phrase drôle | **non** | | | Section de méthode, sortie `/conseils` |
| 8 | Mémorise 5, pas 30 | **non** | | | Dernière section, liens déjà nombreux (`/vannes`, parcours) |

Critère de cette table : une ligne n'existe que si (1) un thème existe dans le code, (2) la section parle de cette situation, (3) la section n'a pas déjà sa sortie dominante, (4) aucun doublon de cible dans l'article.

### 3.3 Placement technique (pour @fullstack, sans code)

- Données : une table de config `slug → {ancre du H2 → slug du thème}` (8 entrées). Pas de lecture du contenu pour deviner : si l'ancre n'existe plus (article modifié), la ligne ne s'affiche pas, sans erreur.
- Insertion : dans le HTML de la section correspondante, **avant le dernier `<hr>`** (ou en fin de section s'il n'y en a pas). Le Markdown source, le `visibleTextLength` des sections et le JSON-LD ne changent pas. Le poids de la ligne est exclu du calcul de placement des encarts et de la lettre (§4.3), sinon l'ajout déplacerait l'encart existant.
- Visible pour tous les états : visiteur, compte gratuit, Premium. Aucune condition de session (rendu serveur, identique pour tous, donc aucun risque de scintillement ni de masquage `dm_lecteur`).
- Sous la ligne de flottaison uniquement : la première ligne est à 21 % du texte (>1 écran à 390 et 1280). Contrôle QA : à 390x844 et 1280x800, aucune ligne dans le premier écran.

### 3.4 États par profil (article)

| Profil | Ce qu'il voit | Différence |
|---|---|---|
| Visiteur | Les lignes, identiques | aucune |
| Compte gratuit (connecté, non Premium) | idem | aucune (la ligne ne dépend pas de la session) |
| Premium | idem | aucune. La destination (page thème) est la même ; la fiche ouverte ensuite suit les droits habituels |
| JavaScript coupé | idem (lien HTML simple) | la mesure Umami seule disparaît |

### 3.5 Wireframes de la ligne article

**Anatomie** (identique aux trois largeurs, sauf la disposition interne) :

```
[dernier paragraphe de la section, 16 px, liens soulignés]      <- inchangé
          espace 16 px
+-----------------------------------------------------------+
| {T1 étiquette}                                            |   12-13 px, text-secondary
| {T2 libellé du thème}                                   > |   16 px / 600, accent-link
+-----------------------------------------------------------+
          espace 24 px
------------------- <hr> existant ----------------------------   <- inchangé
## H2 de la section suivante                                      <- inchangé
```

**390 px** (colonne utile 358 px, marges de 16)
```
|<------------------- 358 px ------------------->|
+------------------------------------------------+
| {T1}  (1 ligne, ≤ 28 car.)                     |  hauteur mini 64 px
| {T2}  (1 à 2 lignes)                        >  |  padding 12 px 16 px
+------------------------------------------------+
```
- Rangée entière cliquable (un seul `<a>`), pleine largeur, hauteur mini 64 px (2 lignes : étiquette puis libellé). Flèche `>` à droite, décorative (`aria-hidden`), 44 px de zone de frappe couverte par la rangée entière.
- Ordre de lecture : étiquette puis libellé dans le même `<a>` (nom accessible = texte visible, WCAG 2.5.3).

**768 px** (colonne 736 px utile)
```
+---------------------------------------------------------------+
| {T1}   {T2}                                                 > |  hauteur mini 48 px, 1 ligne
+---------------------------------------------------------------+
```
- Étiquette et libellé sur la même ligne (séparés par un espace de 12 px), flèche alignée à droite. Si T1 + T2 dépassent la largeur : retour au format 2 lignes du 390.

**1280 px** : colonne d'article plafonnée à `max-w-3xl` (768 px), donc **même rendu qu'à 768** (la ligne ne s'étire pas dans la marge). Survol : bordure `accent-primary/40`, libellé souligné ; focus clavier : anneau 2 px visible (`focus-visible`), jamais supprimé.

**Style et accessibilité**
- Bordure 1 px couleur `border-input` (contraste ≥ 3:1 sur le fond de carte, WCAG 1.4.11 ; la couleur `border` à 1,15:1 est interdite, constat du 26/11), fond `background-card`, rayon identique aux cartes existantes.
- Texte du libellé : `accent-link` sur fond de carte ≥ 4,5:1 (à mesurer sur capture, pas supposé). Étiquette en `text-secondary` ≥ 4,5:1, pas de `text-muted` à 12 px.
- Cible : rangée entière ≥ 44 px (48 à 64 px réels). Espace de 16 px au-dessus pour éviter un clic accidentel sur le dernier lien de la phrase.
- Pas de `data-blog-cta*`. Attribut `data-blog-suite="{ancre du H2}"` pour la mesure (§5).

### 3.6 Pages thème : « une vraie suite »

**Ce qui existe** : H1, intro, pastilles (7 thèmes, défilantes à 390, en haut), liste de cartes-amorces, pagination si plus de 12, bouton « Voir toutes les vannes » (contour), pied de page.

**Ce qui manque pour le lecteur venu d'un article** :
1. Après la dernière carte, rien ne l'invite à continuer : il faut remonter aux pastilles (à 390 elles sont à 3 écrans au-dessus).
2. Les cartes ne disent pas ce qui se passe au clic (amorce seule). Le lecteur d'article a lu chute et décryptage ; ici il ne voit que des débuts.
3. Pour `soirees`, la liste s'arrête à 9 : « la suite » tient en un écran.

**Spécification (le haut de la page, H1, intro, title, description, pastilles ne changent pas : mêmes intouchables que les articles, par prudence SEO)**

A. **Module « autres thèmes »** (nouveau, après la liste et la pagination, avant « Voir toutes les vannes ») : `<nav aria-label="Autres thèmes de vannes">`, **sans H2/H3** (pas de nouvelle structure indexée), précédé d'une étiquette de texte simple (T3). Contenu : les 3 thèmes suivants dans l'ordre circulaire de `VANNES_THEMES` à partir du thème courant (déterministe, aucune donnée, aucun comptage). Un thème ne se propose jamais lui-même.

390 px (1 colonne, rangées de 48 px, gap 8)
```
{T3 étiquette, ≤ 5 mots, 14 px text-secondary}        espace 32 px au-dessus
+------------------------------------------------+
| {nom du thème 1}                            >  |  48 px
+------------------------------------------------+
| {nom du thème 2}                            >  |
+------------------------------------------------+
| {nom du thème 3}                            >  |
+------------------------------------------------+
[ Voir toutes les vannes ]   (contour, inchangé)      espace 24 px au-dessus
```
768 px : 3 colonnes égales (grille `grid-cols-3`, gap 12), une rangée de 48 px, libellé sur 1 ligne (le plus long, « Boulot & Collègues », tient à ~150 px). 1280 px : idem, dans la largeur du conteneur (3 cartes ~390 px).

B. **Indice de clic sur les cartes** (recommandé, à valider par Thomas, Q4) : une ligne d'indice (T4, ≤ 4 mots, 13 px text-secondary) au bas de chaque carte, pour dire que le clic ouvre la fiche avec la chute. Rôle : lever l'ambiguïté « amorce seule ». N'ajoute aucune action : la carte entière reste le lien.

C. **Prérequis de contenu** (hors UX, décision de Thomas) :

| Thème | Vannes actives (dédoublonnées) | Seuil visé | Action |
|---|---|---|---|
| soirees | 9 (capture 07/12) | 12 (une page pleine) | produire au moins 3 vannes via le pipeline habituel (Stand-Up Director) avant la mise en ligne de la ligne « soirée » |
| boulot, dating, famille, autoderision | **à relever** (lecture seule, `@data-analyst`) | 12 | idem selon le relevé ; sous 12, la ligne de l'article reste mais l'ordre de mise en ligne favorise les thèmes pleins |

Sans ce relevé, je ne peux pas dire si « la suite » est réelle pour les 4 thèmes ; c'est un point bloquant pour le go du chantier 1 (Q1).

D. **États de la page thème** : liste vide ou base indisponible (`listPage` nul) : le module « autres thèmes » reste affiché (il ne dépend d'aucune donnée) ; chargement lent : rendu serveur, pas d'état de chargement ; thème inconnu : 404 existante ; `?page=999` : 404 existante. Profils : visiteur, gratuit et Premium voient la même page (aucun mur ni offre sur ces pages, et on n'en ajoute pas).

## 4. Chantier 2 : un seul bloc lettre à ~55 %

### 4.1 Ce qui disparaît, ce qui reste (sur les articles concernés)

| Élément | Aujourd'hui (25/11) | Après |
|---|---|---|
| Lettre « milieu » après la 1re section H2 (`positionBlog="milieu"`, bouton contour, 428 / 340 px, à 21-24 %) | présente | **supprimée** |
| Lettre « fin » au-dessus de `ArticleCta` (`positionBlog="fin"`, `boutonPlein`, 100,4 %) | présente | **supprimée** (le bloc devient unique) |
| `placerLettreEnPremier` (l'encart `DemoVanne` descend d'une section pour laisser la place à la lettre) | actif | **plus appelé** : l'encart retrouve son placement automatique (~40 %) |
| `ArticleCta` en `discret` (offre payante en contour car la lettre pleine est au-dessus) | actif | **inchangé** par défaut (on ne touche pas à l'offre). Conséquence à décider (Q5) : la fin d'article n'a plus aucun bouton plein |
| Textes : sous-titre « Gratuite, par e-mail, avec un exercice. », case 36 mots, mention 20 mots | présents | remplacés par extrait, case courte, mention courte (§4.4) |
| Lettre du bas pour les catégories non `CATALOGUE` (après « À lire ensuite ») | présente | **inchangée** (hors périmètre, Q6) |
| Champ, bouton « Envoie-moi la lettre », libellé « Ton adresse e-mail », erreurs, état succès, état « déjà inscrit », double confirmation | présents | **inchangés** |

### 4.2 Articles concernés (règle du code)

Règle : `LETTRE_INSCRIPTIONS_OUVERTES && lettreEnPremierSurArticle(article.category)`, c'est-à-dire la catégorie `CATALOGUE`, article statique ou en base. Elle ne dépend pas du cluster « Blagues et vannes à ressortir » (`fort-volume`), même si elle a été pensée pour lui : un article du cluster dont la catégorie n'est pas `CATALOGUE` n'a pas le bloc du 25/11.
**Liste exacte : [À VÉRIFIER]**. Je n'ai pas pu lister les articles `category: "CATALOGUE"` (pas d'outil de recherche dans le contenu de `blog-articles.ts`, ni d'accès à la base). Confirmés par la production : `meilleures-blagues-droles-2026` et `phrases-droles-conversations` (blocs mesurés le 07/12). Candidats du cluster `fort-volume` à contrôler : `comment-faire-rire-une-fille`, `comment-faire-rire-un-homme`, `comment-faire-rire-ses-amis`, `creer-ses-propres-blagues` ; `citation-drole` (38 entrées sur 4 semaines) à contrôler aussi. @fullstack sort la liste par `grep 'category: "CATALOGUE"'` sur `blog-articles.ts` plus un `SELECT slug FROM BlogArticle WHERE category='CATALOGUE' AND status publié` en lecture seule.

### 4.3 Placement à ~55 %

Règle de calcul (même mécanique que `computeEncartPlacements`, sur le poids de texte visible des sections, jamais sur le HTML ajouté par le chantier 1) :
1. Candidats : fin de chaque section H2, sauf l'intro et la dernière section (le bloc de fin suit).
2. Cible : 55 %, fenêtre acceptée 45 à 65 %. Hors fenêtre : l'article n'a pas de bloc au fil du texte (articles à moins de 3 H2), et on ne replace pas la lettre ailleurs (pas de bloc « fin » de remplacement : c'est la décision de Thomas, un seul bloc).
3. Écart avec l'encart `DemoVanne` : au moins **une section complète** entre les deux (jamais deux appels d'affilée). Si conflit : la lettre passe à la fin de la section suivante, si elle reste dans la fenêtre ; sinon elle prend la section précédente.
4. Préférence : à égalité de fenêtre, une section **sans ligne « suite »** (chantier 1) pour ne pas empiler rangée de sortie, filet et bloc d'inscription. Sinon la ligne reste dans la section (au-dessus du filet) et le bloc suit après le filet avec 40 px d'espace : la ligne est une navigation, le bloc est la destination.

Placements attendus **[HYPOTHÈSE : calculés à la main sur les % du README, à recalculer par la fonction]** :
- `meilleures-blagues` : fin de la section « Potes » (60,9 / 59,9 %), car « Date » (50,3) et « Famille » (59,0) portent une ligne ; « Potes » est dans la fenêtre et n'en porte pas.
- `phrases-droles-conversations` : fin de la section « Date » (53,0 / 51,1 %) : « Date » et « Se reconstruire » (63,3) portent toutes deux une ligne, on garde la plus proche de 55 %.
- Contrôle QA : mesurer en pixels (haut du bloc / hauteur du corps) à 390 et 1280, attendu entre 50 et 62 %.

### 4.4 Structure et hiérarchie du bloc

Ordre du DOM = ordre visuel = ordre clavier, aux trois largeurs (WCAG 2.4.3).

1. **Titre** (T5) : seul élément en 16 px / 600, pas de sous-titre.
2. **Extrait** (T6 étiquette + T7 extrait) : `figure` avec `figcaption` (T6), citation du dernier numéro envoyé (situation puis une réplique). Texte repris mot pour mot, aucune retouche. Aucun lien dans l'extrait (une seule action par bloc). Fond légèrement distinct (`background-light`) ou filet gauche 2 px, 14-15 px `text-secondary` ≥ 4,5:1.
3. **Libellé du champ** (« Ton adresse e-mail », inchangé) puis **champ** (48 px).
4. **Case de consentement** (T8) : 14 px minimum, cible ≥ 44 px (étiquette entière cliquable), pas cochée par défaut.
5. **Bouton** « Envoie-moi la lettre » (inchangé), 48 px, **contour (`outline-accent`) comme la lettre milieu qui portait les 145 vues** : on ne change pas deux choses à la fois (variante du bouton = Q7).
6. **Mention** (T9) + lien « Confidentialité » (zone de frappe 44 px conservée).

**Wireframe 390 px** (colonne 358 px, padding 16, objectif ≤ 400 px)
```
+--------------------------------------------------+
| {T5 titre, 1 ligne, ≤ 32 car.}                   |  26 px
|                                                  |  8
| | {T6 ≤ 5 mots}                      12 px muted |  16
| | {T7 extrait, ≤ 28 mots, 3 à 4 lignes}          |  ~84
|                                                  |  16
| Ton adresse e-mail                               |  20
| [ toi@exemple.fr                               ] |  48
| [ ] {T8 case, ≤ 20 mots, 3 lignes}               |  60 (mini 44)
| [        Envoie-moi la lettre                  ] |  48 (contour)
| {T9 mention, ≤ 16 mots + Confidentialité}        |  ~32
+--------------------------------------------------+
Total visé : 16 + 26 + 8 + 84 + 16 + 20 + 48 + 12 + 60 + 12 + 48 + 8 + 32 + 16 = 406, à ramener à ≤ 400
(si T5 tient sur 1 ligne et T7 sur 3 lignes). Plus de 400 : retirer d'abord du texte (T7), jamais la case.
```

**Wireframe 768 px et 1280 px** (colonne d'article 736 px utile, donc rendu identique, objectif ≤ 280 px). Deux colonnes : gauche 40 %, droite 60 %, gap 24 px, padding 20 px.
```
+----------------------------------------------------------------------+
| {T5 titre}                         | Ton adresse e-mail              |
|                                    | [ toi@exemple.fr              ] |
| | {T6}                             | [ ] {T8 case, 2 à 3 lignes}     |
| | {T7 extrait, 4 à 5 lignes)       | [   Envoie-moi la lettre      ] |
|                                    | {T9 mention, 2 lignes}          |
+----------------------------------------------------------------------+
```
- Lecture : colonne gauche entière (titre, extrait) puis colonne droite (formulaire). Si la colonne droite est plus haute, la gauche s'aligne en haut (pas d'étirement).
- Sous 640 px de colonne : retour au format 390 (une colonne). Seuil à poser sur la largeur du conteneur, pas de la fenêtre.

**Pourquoi pas un autre format** : champ et bouton sur une même ligne à 390 px (358 px - 32 de padding : champ ~190 px) coupe l'adresse e-mail à l'écran, risque de saisie erronée ; la case obligatoire reste visible avant l'envoi (obligation RGPD, pas de case révélée au focus, qui ajouterait un geste et un saut de page).

### 4.5 États du bloc (tous profils, tous états)

| État | Comportement |
|---|---|
| Visiteur | Bloc affiché, case vide, champ vide |
| Compte gratuit connecté | Bloc affiché, adresse du compte pré-remplie et modifiable (comportement existant, « zéro duplication ») |
| Premium | Bloc absent. Pour éviter le flash (le composant ne sait qu'après lecture de la session), poser `data-masque-abonne` sur la section, comme l'offre (cookie d'indice `dm_lecteur`, correctif D2 du 26/11) [À VÉRIFIER : que le CSS masque bien un bloc non offre]. Le bloc est à 55 % du texte : le saut éventuel est hors écran, mais il fausse le calcul de position |
| Adresse invalide | Message d'erreur existant sous le champ, focus au champ, rien n'est effacé |
| Case non cochée | Message existant, focus sur la case |
| Envoi (>3 s ?) | Bouton « Envoi de l'e-mail », `aria-busy` ; au-delà de 8 s message existant « ça traîne » ; abandon à 15 s, la saisie reste |
| Erreur serveur ou réseau | Message existant, l'adresse reste dans le champ (jamais de saisie perdue) |
| Succès | `LettreSucces` existant (« Regarde ta boîte mail ») avec `minHeight` figé à la hauteur du bloc : aucun saut de page |
| Déjà inscrit (7 jours) | état « drapeau » existant |
| Aucun numéro envoyé / extrait indisponible | Le bloc s'affiche sans T6 ni T7 (titre, formulaire), hauteur ~310 px à 390. Jamais d'extrait inventé ni d'extrait de brouillon |
| Dernier numéro trop ancien (>60 jours sans envoi) | on garde le dernier envoyé ; si l'envoi a été interrompu, @fullstack alerte l'admin (la mensualité est un engagement affiché) |
| Sans JavaScript | formulaire en POST classique (existant), l'extrait est rendu serveur |
| Connexion lente | formulaire rendu serveur, interactif à l'hydratation ; aucune dépendance à un fetch pour l'extrait |
| Retour après 30 jours | le drapeau a expiré (7 jours), le formulaire revient ; extrait = nouveau dernier numéro |

**Source de l'extrait** : le dernier numéro **réellement envoyé** (statut envoyé, approuvé par Thomas pour son contenu exact, `approbationValide`), lu au rendu serveur (ISR 1 h comme l'encart carnet). Le choix du passage (situation et une réplique) est fait par @copywriter parmi le texte approuvé, repasse la relecture à l'aveugle (règle d'or s18) et le go de Thomas : un extrait est un texte dérivé, pas une copie automatique. Prochain changement d'extrait : premier jeudi du mois (07/01/2027), prévu dans le calendrier de la revue du samedi.
**Fait à confirmer** : `numeros-1-a-6.md` décrit l'ancien format (« une vanne décryptée par mois ») ; le format depuis le 25/10 est « une situation, trois répliques, un exercice ». L'extrait suit le format réel du dernier numéro envoyé (3/12 attendu, n°2 « repas de famille de Noël » dans le stock : à relire dans `data/lettre/numeros.json` et en base), pas ce document.

### 4.6 Séquence et pages où le chantier 2 peut partir tout de suite

Règle : un seul changement par page et par fenêtre de 4 semaines ; pas de lecture pendant la mesure SEO (J+28 le 23/12).

| Page | Chantier 2 | Raison |
|---|---|---|
| `meilleures-blagues-droles-2026` | **après** le chantier 1 : mise en ligne du 2 à J+28 du 1. En outre la page a une passation 2027 du titre prévue du 15 au 20/12 (plan conversion, suivi) : c'est déjà un changement ; ordre recommandé : passation 2027, puis J+28 SEO du 23/12 lu, puis chantier 1, puis 4 semaines plus tard chantier 2 (≈ fin janvier) | Page à 47 % des clics du site : on ne superpose pas |
| `phrases-droles-conversations` | **après** le chantier 1 (4 semaines) | Même règle. Pas de passation de titre prévue : le chantier 1 peut partir sur cette page en premier (87 entrées, 2 sections de lettre) |
| `comment-faire-rire-ses-amis`, `creer-ses-propres-blagues` (si `CATALOGUE`) | **tout de suite** | Pas de chantier 1 prévu ; pas dans le lot SEO 2 (ancres et titles : `autoderision-interactions`, `repondre-moqueries-avec-humour`, `5-types`, `comment-devenir-drole`, `comment-avoir-de-la-repartie`) |
| `citation-drole` (si `CATALOGUE`) | **tout de suite** (à confirmer par la liste §4.2) | 38 entrées, pas de chantier SEO annoncé [À VÉRIFIER] |
| `comment-faire-rire-une-fille` (+ `un-homme`) | **à garder en dernier (après le 23/12)** | `une-fille` est la page témoin de saison du bilan J+14 (« non retouchée et non saisonnière ») : un changement de bloc d'inscription brouille la lecture comparée du 23/12. `un-homme` sous surveillance sans action |
| Articles hors `CATALOGUE` | hors périmètre | Bloc unique déjà en bas de page (Q6) |

Volume honnête : ~70 vues de lettre sur 192 viennent des autres pages `CATALOGUE` ; une vague A à ~70 vues ne se lit pas seule. Elle sert à **valider le rendu, la hauteur, l'absence de régression (`lettre-echec`, saut de page)** ; la lecture du seuil (≥ 4 inscriptions pour ~160 vues) se fait sur l'ensemble des pages passées au nouveau bloc, avec la vague B (les deux grands articles).

## 5. Mesure (Umami)

### 5.1 Événements existants à garder tels quels

| Événement | Où | Garde |
|---|---|---|
| `blog-sortie-clic` {slug, zone, section, cible} | clics de liens des articles | Garder. Baseline : 63 clics en zone `section` sur 84 (dont 8 vers `/vannes/theme/soirees`) |
| `lettre-focus` | premier focus du champ e-mail, une fois par bloc | Garder (chantier 0, en ligne depuis le 07/12) |
| `lettre-vu`, `blog-lettre-vu` {slug, position} | visibilité du bloc | Garder (`position: "milieu"` pour le nouveau bloc : le seul bloc est celui du milieu ; la série continue en nombre mais **change de nature**, voir rupture ci-dessous) |
| `lettre-envoi`, `blog-lettre-envoi` {slug, position} | adresse valide + case | Garder (parti avant l'appel serveur) |
| `lettre-echec` {emplacement, raison} | validation | Garder |
| `lettre-confirmee` {emplacement} | bouton « Confirmer mon adresse » | Garder : c'est l'inscription réelle (double opt-in) |
| `blog-scroll` {slug, palier 25/50/75/100} | lecture | Garder : sert de dénominateur (ratio `blog-lettre-vu` / `blog-scroll` 50 puis 75 %) |
| `blog-cta-vu`, `blog-cta-clic` | encart d'appel | Garder : garde-fou (le clic encart ne doit pas baisser, 21 clics) |

### 5.2 À ajouter

| Événement / propriété | Chantier | Rôle |
|---|---|---|
| Zone `suite-theme` dans `blog-sortie-clic` (`data-blog-suite="{ancre}"` lu par `linkZone`, priorité sur `section`), propriétés `section` = ancre du H2, `cible` = chemin du thème | 1 | Sépare le clic de la rangée du clic du lien dans la phrase (même URL). Lecture : (`section` + `suite-theme`) comparé à la baseline 63 ; la rangée seule dit si la forme apporte quelque chose |
| `theme-suite-clic` {theme, cible} (cible = slug du thème suivant ou `vannes`) | 1 | Clic sur le module « autres thèmes » des pages thème : mesure la « vraie suite » |
| `theme-fiche-clic` {theme} | 1 | Clic sur une carte vers une fiche : la 3e page de la visite |
| `blog-lettre-vu` / `lettre-vu` propriété `variante: "extrait-v2"` | 2 | Sépare les cohortes ancien bloc / nouveau bloc sans casser les noms d'événement |
| `lettre-echec` `raison: "email-local"` / `"email-serveur"` (déjà proposé par la QA du 07/12) | 2 | Lever l'ambiguïté du seul échec observé |
| Rapport hebdomadaire : ligne « extrait du numéro de {mois} » dans la revue du samedi | 2 | Une rupture de série à signaler : (a) bloc à 55 % au lieu de 21-24 % ; (b) mois de l'extrait |

Ruptures de série à noter dans la revue du samedi (même règle que `mur-vu`) : `blog-lettre-vu` après chantier 2 compte un seul bloc ; son niveau n'est pas comparable à 145 (milieu) + 19 (fin) d'avant.

### 5.3 Seuils (du plan, non modifiés) et lecture

- Chantier 1 : 2e page de ~11 % à ~16 % [HYPOTHÈSE du plan] ; ≥ 28 clics vers pages thème et suivantes en 4 semaines ; garde-fous : clics encart d'appel (21) et position/CTR SEO de `meilleures-blagues` (position 4,6) ne baissent pas.
- Chantier 2 : ≥ 4 inscriptions (`blog-lettre-envoi` puis `lettre-confirmee`) pour ~160 vues ; 2 ou 3 = bruit. Entonnoir à publier : vu, focus, envoi, confirmée (4 ratios), pas seulement le dernier.

## 6. Emplacements de texte (rien d'écrit ici)

| ID | Où | Rôle | Longueur max | Contraintes | Qui |
|---|---|---|---|---|---|
| T1 | Ligne article, étiquette | dire qu'on poursuit le même thème | 4 mots, 28 caractères | pas de prix, pas de « Premium », pas de point d'exclamation | @copywriter |
| T2 | Ligne article, libellé | nommer le thème cible (même nom que `theme.label` ou son équivalent courant) et ce qu'on y trouve | 8 mots, 48 caractères | 1 libellé par thème, identique entre les 2 articles ; lisible hors contexte (nom accessible) | @copywriter |
| T3 | Page thème, étiquette du module | introduire les 3 thèmes suivants | 5 mots | simple paragraphe, pas un titre | @copywriter |
| T4 | Page thème, indice sous chaque carte (si validé) | dire que la carte ouvre la fiche avec la chute | 4 mots | même formule sur les cartes, 13 px | @copywriter |
| T5 | Bloc lettre, titre | promesse de la lettre en une ligne | 6 mots, 32 caractères | tient sur 1 ligne à 390 ; vocabulaire « la lettre » (jamais « newsletter », « abonnement ») | @copywriter |
| T6 | Bloc lettre, étiquette de l'extrait | situer l'extrait dans le dernier numéro | 5 mots | peut porter le mois, jamais une date en dur sans lien avec l'extrait affiché | @copywriter |
| T7 | Bloc lettre, extrait | preuve de la valeur : une situation et une réplique réelles | 28 mots (situation ≤ 16, réplique ≤ 12) | verbatim du dernier numéro envoyé et approuvé ; aucune chute spoilée si elle est dans le corps ; zéro tiret cadratin | @copywriter, aveugle, go Thomas |
| T8 | Bloc lettre, case de consentement | consentement libre, spécifique, éclairé | **20 mots** (36 aujourd'hui), 3 lignes à 390, 2 à 768/1280 | **nouvelle version du consentement** (`lettre-mensuelle-v4`, ancien texte archivé) ; mots à tenir : lettre mensuelle, désinscription en un clic ; le maintien de « mention de Premium » est une décision @legal | @copywriter écrit, @legal relit |
| T9 | Bloc lettre, mention sous le bouton | identité du responsable, usage de l'adresse | **16 mots** hors lien (20 aujourd'hui), 2 lignes à 390 | lien « Confidentialité » conservé (zone 44 px) | @legal valide |
| Inchangés | libellé du champ, texte du bouton, erreurs, succès, drapeau | | | | |

## 7. Audit heuristique Nielsen (flows livrés)

| # | Heuristique | Chantier 1 (ligne et module) | Chantier 2 (bloc lettre) |
|---|---|---|---|
| H1 | Visibilité de l'état | PASS : la ligne dit où elle mène (T2) ; sur la page thème le module montre les thèmes restants | PASS : états envoi, lent, succès avec hauteur figée ; à contrôler : le bloc ne doit pas apparaître puis disparaître pour un Premium (FAIL tant que `data-masque-abonne` n'est pas posé) |
| H2 | Vocabulaire du persona | PASS si T2 reprend le mot de la situation (soirée, boulot, rencard), pas « catégorie » | PASS si T5 et T7 parlent de la situation vécue (Yanis, Sophie) et jamais de « newsletter » |
| H3 | Contrôle et annulation | PASS : lien simple, retour navigateur ramène à la même position | PASS : « Mauvaise adresse ? La corriger », renvoi à 60 s ; pas de pop-up |
| H4 | Cohérence | PASS : même rangée sur les 8 sections, même nom de thème que `VannesThemeNav` | PASS : mêmes composants et erreurs que `/lettre` |
| H5 | Prévention des erreurs | PASS : cible de 48 px, 16 px d'espace au-dessus (pas de clic accidentel sur le lien voisin) | À vérifier : vérification navigateur plus large que le serveur (accent) ; aligner (proposition QA) |
| H6 | Reconnaissance plutôt que rappel | PASS : le nom du thème est écrit sur la rangée | PASS : l'extrait montre ce qu'on reçoit sans rappel |
| H7 | Raccourcis experts | n/a (lien) ; pastilles du haut conservées | PASS : e-mail pré-rempli pour un compte, `autocomplete=email` |
| H8 | Minimalisme | PASS sous condition : 4 rangées par article au plus, aucune dans les sections sans thème | PASS : 2 blocs deviennent 1 ; FAIL si T7 dépasse 28 mots |
| H9 | Messages d'erreur humains | n/a | PASS (textes validés, saisie conservée) ; `email-local/serveur` à ajouter |
| H10 | Aide contextuelle | n/a | PASS : mention et lien Confidentialité dans le flux, double confirmation expliquée au succès |

### Cognitive walkthrough, first-time user (390 px, arrive de Google sur l'article blagues)

| Étape | Sait-il quoi faire ? Action visible ? Lien but-action ? Feedback ? |
|---|---|
| 1. Il finit les 8 vannes « soirée » | Il cherche « encore des vannes de soirée » : la rangée est juste sous le dernier paragraphe. OUI, OUI, OUI (le libellé nomme la soirée), feedback = navigation vers la page thème |
| 2. Arrivée sur `/vannes/theme/soirees` | Voit des amorces seules. [FRICTION H6] : il ne sait pas que cliquer montre la chute. Solution : T4 sur chaque carte. [FRICTION H1] : 9 cartes seulement, il atteint la fin vite. Solution : prérequis de contenu §3.6, module « autres thèmes » |
| 3. Il arrive en bas de la page thème | [FRICTION H4] : les pastilles sont à 3 écrans au-dessus. Solution : module « autres thèmes » en bas |
| 4. Lettre à 55 % | Il lit l'extrait, comprend la valeur, voit le champ. OUI. [FRICTION H8] : à 390 le bloc fait ~400 px, soit un demi-écran. Solution : T7 ≤ 28 mots, T5 sur 1 ligne, case ≤ 20 mots ; pas de sous-titre |
| 5. Après l'envoi | Message « Regarde ta boîte mail » : action suivante claire (ouvrir l'e-mail, bouton « Confirmer »). [FRICTION H1 déjà documentée] : 3 gestes après le clic ; pas touchée ici (protection @legal L5) |

## 8. Métriques HEART

| Flow | Dimension | Signal | Cible | Mesure |
|---|---|---|---|---|
| Chantier 1 (articles) | Task success / Engagement | clics `blog-sortie-clic` zone `suite-theme` + `section` vers `/vannes/theme/*` | ≥ 28 en 4 semaines (plan) ; seuil d'activation indicatif ≥ 60 % des clics de rangée suivis d'une fiche ouverte [HYPOTHÈSE] | Umami, revue du samedi |
| Chantier 1 (pages thème) | Engagement | `theme-suite-clic` + `theme-fiche-clic` / visites de page thème | à fixer après 2 semaines de référence [HYPOTHÈSE] : pas de cible sans base | Umami |
| Chantier 2 | Adoption | `lettre-focus` / `blog-lettre-vu`, puis `lettre-envoi` / `lettre-focus`, puis `lettre-confirmee` / `lettre-envoi` | ≥ 4 inscriptions confirmées sur ~160 vues (plan) ; complétion du parcours d'envoi ≥ 90 % de ceux qui cochent (hors abandon d'intention) | Umami, `/admin` (abonnés) |
| Les deux | Task success (régression) | `lettre-echec` par 100 envois, erreurs JS | 0 erreur JS ; `lettre-echec` < 30 % des tentatives [HYPOTHÈSE] | Umami + e2e |
| Les deux | Happiness | pas de CSAT à ce volume | non mesuré (≈ 300 visites/semaine) | : |

## 9. Tests UX du bloc livré

| Test | Critère | Résultat de conception |
|---|---|---|
| Parcours persona sans aide | frictions documentées | §7, 3 frictions traitées dans la spec |
| Charge cognitive | ≤ 3 actions principales par écran | Article : lire, rangée, bloc lettre : jamais 2 appels dans le même écran à 390 (distance ≥ 1 section ; rangée + bloc voisins = exception documentée §4.3). Page thème : carte, thème suivant, « Voir toutes les vannes » = 3 |
| Time-to-value | premier résultat ≤ 3 étapes | article, ligne, page thème, fiche : 3 clics pour voir la chute d'une vanne en plus ; lettre : champ, case, bouton |
| Edge cases | vide, erreur, chargement, lent, retour à 30 jours | §3.6 D et §4.5 |
| Accessibilité WCAG 2.2 AA | clavier complet, focus visible, cibles ≥ 44 px, contrastes | ligne 48 à 64 px, module 48 px, case 44 px, champ et bouton 48 px ; bordures 3:1 (`border-input`) ; textes ≥ 4,5:1 (étiquette, extrait, mention en `text-secondary`, jamais `text-muted` en 12 px) ; focus 2 px visible ; ordre du DOM = ordre visuel ; `figure/figcaption` pour l'extrait ; aucun piège clavier ; `prefers-reduced-motion` : aucune animation d'apparition |
| Captures de recette (à faire par @qa) | 390, 768, 1280, visiteur / gratuit | haut du bloc en %, hauteur ≤ 400 / ≤ 280, aucune ligne dans le premier écran, ligne et bloc adjacents si cas §4.3 |

## 10. Surface de code à prévoir (pour @fullstack, sans code ici)

- Chantier 1 : `blog-article-body.tsx` (insertion avant le dernier `<hr>` de la section), nouvelle config `suite-theme` par slug, composant de rangée, `blog-article-tracking.tsx` (`data-blog-suite` dans `linkZone`), `vannes/theme/[slug]/page.tsx` (module + indice de carte), `lib/vannes-themes.ts` (fonction « thèmes suivants »), tests unitaires et e2e (aucune ligne dans le premier écran, hash du Markdown inchangé, JSON-LD identique).
- Chantier 2 : `blog-article-body.tsx` et `lib/blog-encarts.ts` (placement à 55 %, plus de `placerLettreEnPremier`), `blog-article-view.tsx` (suppression du bloc fin, `discret` inchangé), `lettre-inscription.tsx` (variante avec extrait, deux colonnes ≥ 640 px de conteneur, `data-masque-abonne`), `config/textes/lettre-s21.ts` et `config/lettre.ts` (T5 à T9, `LETTRE_CONSENT_VERSION` = v4, ancien texte archivé), lecture du dernier numéro envoyé, tests.
- Diff réel à mesurer (P0 s11) : intouchables des 2 articles = slugs, title, H1, H2, FAQ, liens du texte, chiffres ; seul ajout autorisé : la rangée (HTML ajouté).

## 11. Questions ouvertes (à trancher par Thomas ou la session)

1. **Q1, bloquante pour le chantier 1** : relevé en lecture seule du nombre de vannes actives par thème (boulot, dating, famille, autoderision ; soirees = 9). Si moins de 12, produit-on des vannes avant la mise en ligne ? Et les `curl` des 5 pages thème (§2), que je n'ai pas pu lancer.
2. **Q2** : on garde la phrase-lien existante ET la rangée (redondance, SEO intact) : ok ? Sinon la seule option sûre SEO est de ne pas ajouter la rangée aux sections 1 à 4 de l'article blagues, ce qui ne laisse que l'article phrases.
3. **Q3** : thème cible de « Se reconstruire socialement » (reco `autoderision`).
4. **Q4** : indice de clic sur les cartes des pages thème (T4) : oui / non.
5. **Q5** : après suppression de la lettre pleine de fin, la fin d'article n'a que des boutons en contour (offre `discret`) : on garde (reco, on ne touche pas à l'offre), ou on rend le plein à l'offre ?
6. **Q6** : les articles hors `CATALOGUE` (lettre en bas, après « À lire ensuite ») restent-ils tels quels ? Reco : oui dans cette vague.
7. **Q7** : variante du bouton du bloc unique : contour (reco, continuité avec le milieu qui a les vues) ou plein.
8. **Q8** : date de mise en ligne du chantier 1 sur `meilleures-blagues` face à la passation « 2027 » du titre (15 au 20/12) et au J+28 SEO (23/12) ; reco : `phrases-droles-conversations` d'abord, `meilleures-blagues` après le 23/12.
9. Liste exacte des articles `CATALOGUE` (§4.2) et extrait retenu du dernier numéro envoyé (format réel depuis le 25/10).

## Handoff, @orchestrator (ou @design)

- Fichier produit : `/home/user/Marrant/docs/ux/conversion-chantiers-1-2-2026-12-12.md`
- Décisions prises : ligne « suite du thème » insérée dans la section avant le filet (Markdown intact), 8 lignes sur 2 articles, aucune sur les sections sans thème ; module « autres thèmes » en bas des pages thème ; lettre unique à ~55 % (milieu 21-24 % et fin 100 % supprimés), extrait réel, deux colonnes dès 640 px, case ≤ 20 mots avec nouvelle version de consentement ; séquence par page.
- Points d'attention : pas de `curl` possible (à lancer par l'appelant) ; `soirees` n'a que 9 vannes ; `data-masque-abonne` à poser sur le bloc ; mesure `linkZone` à adapter sinon les clics de rangée sont comptés « sommaire » ; `comment-faire-rire-une-fille` est la page témoin du 23/12 ; liste `CATALOGUE` à extraire ; tous les textes (T1 à T9) restent à écrire (calibrage de 3 à 5 étalons avec Thomas avant brief, relecture à l'aveugle, @legal sur T8 et T9).
