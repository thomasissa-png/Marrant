# Où se perd le lecteur des articles, et où est l'encart « Tout ouvrir · 1,99 €/mois » (17/12/2026)

Demande de Thomas (17/12) : « l'inscription à 1,99 € arrive beaucoup trop tard, personne ne peut la voir ni cliquer dessus ». Analyse en lecture seule (code relu, aucun commit, aucune clé lue ni écrite). Destinataire suivant : @ux (nouvel emplacement).

## 0. Limite de cette analyse (à lire d'abord)

- **Les 28 et 90 derniers jours d'Umami n'ont PAS pu être extraits** : cet agent n'avait aucun accès shell ni réseau, donc aucun appel à l'API Umami. Je n'invente rien : les chiffres Umami ci-dessous viennent des deux relevés déjà versionnés, `docs/data/parcours-visiteur-2026-12-07.md` (4 semaines, 09/11 au 06/12, sur le site entier) et `docs/data/umami-hebdo-2026-S50.md` (S50, 07/12 au 12/12), plus `docs/data/cta-chiffres-s21.md` (18/10). Ils ne distinguent pas toujours les articles ni ne retirent les tests du 12/12 et 13/12 (le S50 les dit non isolables : au plus une dizaine d'événements sur plus de 500).
- Aucun relevé par article des paliers de lecture n'existe dans le dépôt. La requête à lancer par la session principale est donnée au § 5.
- Les positions de l'encart au § 1 sont des **[ESTIMATION]** par numéro de ligne du Markdown dans `apps/web/src/lib/blog-articles.ts` (le code réel pèse le texte visible en caractères, `lib/blog-encarts.ts`). Marge d'erreur de quelques points. Les articles modifiés en base ou par `src/data/blog-article-rewrites.json` peuvent différer.

## 1. Où sont les encarts aujourd'hui dans un article

Ordre dans `components/blog/blog-article-view.tsx` : corps (avec l'encart milieu et, selon la catégorie, un bloc lettre au fil du texte), partage, **bloc de fin**, articles liés, lettre du bas (si pas de lettre au fil du texte), FAQ.

| Encart | Où | Contenu | Événement |
|---|---|---|---|
| Milieu-1 (`DemoVanne`) | Après la fin de la section H2 la plus proche de 40 % du texte (fenêtre 35 à 45 %) ; 3 H2 minimum ; masqué pour l'abonné | Une fiche offerte du carnet et un bouton vers `/carnet?src=blog-demo-milieu-1#fiche-…`. **Ce n'est pas l'offre à 1,99 €** | `blog-cta-vu` position `milieu-1`, `blog-cta-clic` bouton `demo-fiche` |
| Bloc de fin (`ArticleCta`) | **Après tout le corps**, le partage et (articles « blagues ») la lettre. Il contient le seul bouton « Tout ouvrir · 1,99 €/mois » (`data-blog-cta="abonnement"`, vers `/abonnement?src=blog-<slug>`) et le lien gratuit « étape 1 » | Offre payante | `blog-cta-vu` position `fin`, `blog-cta-clic` bouton `abonnement` ou `etape-1` |
| Lettre « blagues » (catégorie CATALOGUE) | Après la 1re section H2 (les deux grands articles) ; l'encart milieu descend d'une section s'il tombait au même endroit. Bloc de fin passé en contour | Inscription lettre | `blog-lettre-vu`, `lettre-focus`, `blog-lettre-envoi` |
| Lettre bloc unique (chantier 2, 12/12) | Autres articles CATALOGUE (tous en base, aucun dans le fichier statique) : un bloc vers 55 % (fenêtre 45 à 65 %) | Inscription lettre | idem, variante `extrait-v2` |
| Lettre du bas | Autres catégories : après les articles liés | Inscription lettre | idem |
| Rangée « suite du thème » (chantier 1, 12/12) | Fin de section sur `phrases-droles-conversations` | Liens internes | `blog-sortie-clic` zone `suite-theme` |
| Bouton d'en-tête « Tout ouvrir » | Haut de toutes les pages (hors blog-article-view) | Offre | `abonnement-vu` (11 des 19 vues de /abonnement en 4 semaines viennent de ce bouton) |

**Constat clé** : dans le corps de l'article, **aucun encart ne porte l'offre à 1,99 €**. L'unique bouton payant est le bloc de fin, donc à 100 % du texte au mieux (plus bas encore sur les articles « blagues » : lettre au-dessus, et sur les autres la FAQ et la lettre viennent après).

### Position estimée de chaque encart, articles les plus vus [ESTIMATION par lignes]

Classement par entrées (07/12 : 442, 87, 38, 28, 23 ; 18/10 : article n°1 = 50 % des entrées). Fenêtre « mots avant l'encart / total » remplacée par lignes avant / lignes du corps (le comptage de mots exact n'a pas pu être lancé, voir § 0).

| Article (catégorie) | Lignes du corps | Encart milieu (démo, pas l'offre) | Lettre au fil du texte | Bloc offre 1,99 € |
|---|---|---|---|---|
| meilleures-blagues-droles-2026 (CATALOGUE) | 209 | ~35 % (imposé après « soirée » = 21 %, déplacé après « bureau » car la lettre prend la place) | ~21 % | 100 % (contour) |
| phrases-droles-conversations (CATALOGUE) | 189 | ~34 % | ~19 % | 100 % (contour) |
| citation-drole | non calculé (article en base, texte hors du fichier statique) | non calculé | non calculé | 100 % |
| exercices-developper-humour (PRATIQUE) | 113 | ~35 % | lettre du bas | 100 % |
| repondre-moqueries-avec-humour (REPARTIE) | 127 | ~37 % | lettre du bas | 100 % |
| comment-faire-rire-une-fille (CONTEXTE) | 88 | ~39 % | lettre du bas | 100 % |
| comment-avoir-de-la-repartie (REPARTIE) | 95 | ~38 % | lettre du bas | 100 % |
| conversation-machine-a-cafe (CONTEXTE) | 138 | ~46 % | lettre du bas | 100 % |
| storytelling-drole-5-structures (STORYTELLING) | 172 | ~41 % | lettre du bas | 100 % |
| autoderision-interactions (AUTODERISION) | 61 | ~39 % | lettre du bas | 100 % |

Non calculés : `techniques-humoristes-pros` (9 entrées en 28 j à l'automne) et `citation-drole` ne sont pas dans le fichier statique ; position non calculée, à mesurer sur la page rendue (script du § 5). Le fichier statique contient 30 articles ; les autres sont en base. Règle commune : milieu vers 40 %, offre à 100 %.

## 2. Ce que mesure Umami (événements du blog, liste tirée du code)

Source : `components/blog/blog-article-tracking.tsx`, `article-cta.tsx`, `demo-vanne.tsx`, `config/lettre.ts`.

| Événement | Propriétés | Sens |
|---|---|---|
| `blog-scroll` | slug, palier 25, 50, 75, 100 | Une fois par palier et par page : (bas de l'écran moins haut du corps) / hauteur du corps. **Mesure bien la profondeur de lecture, par article (propriété `slug`)** |
| `blog-cta-vu` | slug, position (`milieu-1`, `fin`), parcours | Encart visible à 50 %, une fois par encart et par vue |
| `blog-cta-clic` | slug, bouton (`abonnement`, `etape-1`, `parcours`, `demo-fiche`), position, parcours | Clic sur un bouton de l'encart |
| `blog-sortie-clic`, `blog-ancre-clic` | slug, zone, section, cible | Clics sur liens internes, ancres du sommaire |
| `blog-lettre-vu`, `lettre-vu`, `lettre-focus`, `blog-lettre-envoi`, `lettre-envoi`, `lettre-confirmee`, `lettre-echec` | emplacement, position (milieu, fin), variante | Entonnoir lettre |
| `mur-vu` | type de mur | Mur Premium (vannes, parcours), pas les articles |
| `blog-vanne-partage` | slug | Partage d'une vanne |
| `abonnement-vu` (src `blog-<slug>`), `abonnement-clic`, `checkout-ouvert` (src), `abonnement-reussi` | src, formule | Tunnel après le clic. `checkout-ouvert` par `src` est l'indicateur retenu (`docs/data/mesure-apres-s21.md`) |

Test du 12/12 et 13/12 : 4 événements d'inscription lettre et un `mur-vu` repérés par leur nature, pas par filtre ; aucun ne touche `blog-scroll`, `blog-cta-*` ni le tunnel d'abonnement (impact sur ce diagnostic : nul à négligeable).

## 3. Chiffres disponibles (sources, aucun chiffre inventé)

### Profondeur de lecture, 4 semaines du 09/11 au 06/12 (`parcours-visiteur-2026-12-07.md`)

| Palier de `blog-scroll` | Passages | Part de ceux qui ont passé 25 % |
|---|---|---|
| 25 % | 534 | 100 % |
| 50 % | 306 | 57 % |
| 75 % | 213 | 40 % |
| 100 % | 147 | 28 % |

Contexte : 618 entrées sur les 5 articles les plus entrants (442 + 87 + 38 + 28 + 23), 50 % de rebond sur le site (89 s par visite en moyenne). Pour `blog-scroll`, le S50 donne 283 en 5,6 jours (stable, `umami-hebdo-2026-S50.md`).

### Ce que voit et fait le lecteur (même période)

| Élément | Vues | Clics |
|---|---|---|
| Encart milieu (demo-fiche) | 310 | 21 (6,8 %), tous au milieu |
| **Bloc de fin (offre 1,99 €)** | **121** | **0 clic sur l'offre** (les 21 clics sont tous au milieu) |
| Page /abonnement | 19 vues (11 par le bouton d'en-tête, 5 en accès direct, 1 du mur des vannes) | 5 clics sur une formule, 2 paiements ouverts, **1 abonnement** |

Autres repères : 18/10 (avant la refonte des encarts), article n°1 : 55 pages vues, bloc de fin vu 3 fois (5 %), 0 clic (`cta-chiffres-s21.md`). S50 : `blog-cta-vu` 111, `blog-cta-clic` 6 (positions non détaillées dans ce relevé). Mur Premium des vannes : 95 vues, 1 passage vers /abonnement.

## 4. Conclusion chiffrée

1. **Moitié des lecteurs perdue** : sur ceux qui passent 25 % du corps (534), il en reste 306 à 50 % (57 %) et 213 à 75 % (40 %). La moitié (267) est perdue **entre 50 % et 75 %** du texte. Sur l'ensemble des entrées, la perte commence avant : 534 passages à 25 % contre au moins 618 entrées sur 5 articles [ESTIMATION, les bases ne se recouvrent pas exactement : environ 14 % ne dépassent jamais le premier quart]. Biais à connaître : sur mobile le palier 25 % est franchi dès le premier écran.
2. **Combien voient l'encart actuel** : 121 vues du bloc de fin sur 534 passages à 25 % (23 %), soit 82 % des 147 qui arrivent à 100 % (le reste : bloc à moitié hors écran). Moins d'un lecteur sur quatre qui s'engage dans l'article voit le seul bouton à 1,99 €, et sur 4 semaines 0 a cliqué dessus. Thomas a donc raison : l'offre est quasi invisible.
3. **Combien le verraient à X %** (nombre de lecteurs ayant passé la profondeur, le bloc devant être visible à 50 % ; compter le palier suivant en dessous par prudence) :

| Position | Lecteurs qui l'atteignent (4 semaines) | Rapport à 121 |
|---|---|---|
| ~25 % | environ 534 | x 4,4 |
| ~40 % (là où est l'encart démo) | 310 vues d'encart mesurées, cohérent avec 306 passages à 50 % | x 2,6 |
| 50 % | 306 | x 2,5 |
| 75 % | 213 | x 1,8 |
| 100 % (actuel) | 121 | x 1 |

Lecture : un bouton d'offre posé vers 40 % aurait été vu environ 2,5 fois plus (310 contre 121). Placé tout en haut (25 %), environ 4 fois plus, au prix d'une offre montrée avant que l'article ait donné quoi que ce soit.
4. **Ce qu'on ne peut pas dire** : le taux de clic sur l'offre. Il est de 0 sur 121 vues, ce qui est trop peu pour conclure (aucun intervalle utile). Les 6,8 % de l'encart démo concernent une fiche gratuite, pas un paiement : ne pas les transposer. Aucune estimation d'abonnés n'est donnée : 1 abonnement en 4 semaines sur tout le site, dont aucun attribuable à un article (le `src` `blog-…` est absent des sources de `abonnement-vu` listées). Calcul d'ordre de grandeur uniquement : chaque point de clic sur 300 vues = 3 clics par 4 semaines.
5. **Contrainte de volume** : environ 30 visiteurs par jour, donc aucun test A/B valide (`plan-conversion-2026-12.md`). Comparer avant / après sur 4 semaines, avec une position `src` distincte.

## 5. À faire par la session principale (hors de mon périmètre : pas d'accès Umami ici)

1. Extraire, 28 et 90 jours, pour les chemins `/blog/*` : pages vues, visiteurs, temps moyen, rebond (endpoint `metrics` type `path` et `stats` avec filtre `path`) ; et `blog-scroll` par slug et palier (valeurs de la propriété `palier` pour l'événement, filtrée par `slug`) ; `blog-cta-vu` et `blog-cta-clic` par `position` et `bouton`. Exclure les 12/12 et 13/12 pour les événements lettre. Clés : variables d'environnement uniquement (`UMAMI_API_KEY`, `NEXT_PUBLIC_UMAMI_WEBSITE_ID`), jamais écrites. Les noms exacts de routes de l'API Umami Cloud sont à confirmer dans sa documentation avant l'appel.
2. Mesurer les positions réelles (en poids de texte rendu) sur la préversion, article par article, plutôt que par lignes.
3. **Plus petit ajout de mesure** (non codé) : aucun nouvel événement de profondeur n'est nécessaire, `blog-scroll` fait déjà 25/50/75/100 avec le slug. Seul ajout utile : donner à un éventuel nouvel encart d'offre une valeur de `position` distincte (par exemple `haut` ou `milieu-offre`) pour que `blog-cta-vu`, `blog-cta-clic` et le `src` d'`abonnement-vu` (`blog-<slug>` ou `blog-<slug>-milieu`) se comparent à l'ancien bloc de fin. Un palier 40 % dans `blog-scroll` si l'on veut caler le nouvel emplacement au plus juste.

## 6. Contraintes à rappeler pour la suite

- **Bilan SEO J+28 le 23/12** : ne pas modifier les articles avant sans en tenir compte. Le gabarit d'article est commun : toute modification de `blog-article-view.tsx` ou `article-cta.tsx` touche toutes les pages d'un coup. Un déplacement de bloc n'altère ni slugs, ni H2, ni FAQ, ni liens, ni chiffres, ni prix (intouchables, P0 s11) ; diff réel à mesurer.
- **Règle du plan conversion** : un seul changement par page et par fenêtre de 4 semaines. Chantiers 1 et 2 en ligne le 12/12 (version `4c05ef7c`) : la fenêtre court jusqu'au **09/01/2027** pour les pages touchées (phrases-droles et articles CATALOGUE ; `meilleures-blagues` attend le chantier 1 après le 23/12). Un déplacement de l'offre sur ces pages est un changement de plus : arbitrage de Thomas ou limiter aux pages non touchées (par exemple `repondre-moqueries`, `exercices`, `citation-drole`).
- **Chantier 2 (bloc lettre vers 55 %)** : en ligne depuis le 12/12. Ne pas empiler offre et lettre dans le même écran (règle « jamais deux appels empilés »). La lettre se place après l'encart, avec au moins une section entre les deux (`placerLettreUnique`).
- Choix de Thomas déjà documentés : pas de pop-up, rien sur le prix, pas de compte gratuit (`plan-conversion-2026-12.md`). Zéro tiret cadratin dans les textes publics, juridique au strict minimum (`founder-preferences.md`, 12/12).
- Mur de contenu (« lire la suite ») : la question de Thomas n'est pas traitée ici. Contrainte à porter à @seo : le texte masqué doit rester dans le HTML initial pour être indexé ; un contenu retiré du DOM ou servi différemment au robot risque d'être traité comme du camouflage.
