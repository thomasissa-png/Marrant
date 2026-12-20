# Conversion A et B : promesses pour le chercheur de blagues (20/12/2026)

Sources lues : `docs/marrant/plan-conversion-2026-12.md`, `docs/growth/conversion-recos-2026-12-07.md`, `docs/ux/offre-tot-articles-v3-2026-12-18.md` (le fichier est dans `docs/ux/`, pas `docs/growth/`), `docs/data/umami-blog-releve-2026-12-17.md`, `docs/data/blog-encart-1-99-actualise-2026-12-17.md`, ligne du 20/12 de `docs/founder-preferences.md` (choix de Thomas, non re-questionnable), relevé Umami + Stripe du 20/12 transmis par la session, et le code : `config/premium.ts`, `config/textes/abonnement-vente.ts`, `config/textes/avantages-premium.ts`, `config/textes/cta-pages.ts`, `app/(dashboard)/abonnement`, `app/(dashboard)/vannes` (liste, fiche, pages thème), `components/premium/mur-liste.tsx`. Rien en ligne, rien commité. Aucun texte ci-dessous n'est final : ce sont des angles, qui passent par 3 à 5 étalons validés par Thomas avant tout brief @copywriter (P0 s8). Aucun benchmark concurrent : seuils tirés des chiffres du site, estimations marquées [HYPOTHÈSE].

## 0. Données du 20/12 (Umami + Stripe, lecture seule)

- 3 abonnés externes actifs : 2 à 1,99 € (depuis le 26/11 et le 13/12), 1 à 0,99 € (ancien prix). Les 2 récents ont payé 2 à 6 min après avoir vu `/abonnement` (l'un venu d'un conseil, « l'ironie bienveillante », l'autre du header depuis `/blog`) : l'achat d'impulsion existe, il suit l'intérêt perçu.
- 3 des 5 abonnés à 1,99 € depuis le 24/10 ont résilié après le premier mois. Une promesse non tenue se paie en résiliations : voir §1 et §4.
- Entrées sur 6 semaines : meilleures-blagues 632 visites (11 % de 2e page, 5 vers `/abonnement`), accueil 316, phrases-droles 149 (0 vers `/abonnement`), citation-drole 93, repondre-moqueries 66 (21 % de 2e page), exercices 55 (24 %), comment-avoir-de-la-repartie 18 (39 %). Plus l'intention est « apprendre », plus on poursuit.
- Lettre : 421 vues du bloc, dont 210 sur meilleures-blagues et 94 sur phrases-droles, 1 seul envoi (depuis le quiz).

## 1. Ce que Premium donne vraiment à un chercheur de blagues (vérifié dans le code)

| Ce qu'on pourrait promettre | Réalité du produit | Verdict |
|---|---|---|
| Toutes les vannes d'un thème, débloquées | Les pages `/vannes/theme/*` listent TOUTES les vannes du thème en public. Chaque fiche `/vannes/<slug>` est publique, chute et « pourquoi ça marche » compris (meta : « La chute est sur la page »). Seule la liste défilante de `/vannes` est limitée (10 vannes, 3 conseils, 3 vidéos). Dans les articles, les vannes sont lues en entier. | NE PAS promettre « débloquer » ni « réserver ». Vrai seulement : liste complète, sans limite, filtrée par situation. |
| Une nouvelle vanne chaque jour | La vanne du jour est GRATUITE (tableau : « Quiz et vanne du jour », gratuit coché). | FAUX comme avantage Premium. Argument de retour gratuit. |
| Garder ses vannes préférées | Favoris : Premium seulement. | VRAI, avantage le plus net pour « ressortir une vanne le jour J ». |
| S'entraîner à la placer | Exercice « À toi de jouer » sur chaque fiche (consigne + exemple), Premium, seul bloc de fiche réellement réservé. Peut être vide si la vanne n'est pas « back-fillée » [À VÉRIFIER en base]. | VRAI, à vérifier vanne par vanne. |
| Trouver quoi répondre | Carnet mensuel (situation, phrase reçue, réplique, pourquoi, sortie polie, exercice) : 1 fiche gratuite par carnet, le reste et les carnets passés en Premium. Parcours : étape 1 gratuite, le reste Premium. | VRAI, c'est la valeur centrale, et la promesse déjà validée (offre-tot). |
| Lettre chaque semaine | `LETTRE_HEBDO_PROMESSE = false` : non promise sur le site. | Ne pas la promettre dans A. |

Conséquence : pour un pur chercheur de blague à copier, Premium n'apporte presque rien de ce qu'il vient chercher (tout est déjà public). L'intérêt réel est pour qui veut RESSORTIR une vanne (garder, répéter, répondre). A vise ce sous-groupe, pas tous les lecteurs. À signaler à Thomas : la reco du 19/12 (« toutes les vannes du thème ») est partiellement fausse telle quelle.

Risque de résiliation : un lecteur qui paie pour « plus de vannes » découvre en un mois que la liste est déjà publique, et résilie (3 résiliations sur 5 déjà observées, motif inconnu). Les angles A1 et A2 (garder, s'entraîner, répondre) sont livrés par le produit et donc sans risque ajouté ; A3 (« la liste du thème ») et toute promesse de volume de vannes AUGMENTENT le risque. Autre risque à contrôler : le mur de `/vannes` (chantier 3, en ligne) masque la chute de la 11e amorce, or cette chute est lisible sur la fiche publique ; ne pas répéter ce mécanisme et vérifier que le texte du mur parle de « la suite de la liste », jamais de chute « réservée » [À VÉRIFIER].

## 2. A : formuler l'intérêt de l'offre sur les pages de blagues

Principe de Thomas : l'abonnement est très peu cher, l'enjeu est de faire VOIR l'intérêt au bon moment, puis de raccourcir le chemin (le bouton « Tout ouvrir · 1,99 €/mois » et la réassurance existent dans le bloc offre-tot : 2 étapes jusqu'au paiement ; les 2 achats récents ont pris 2 à 6 minutes).

### Où le montrer
Au moment où le lecteur a ri : après le premier groupe de vannes, pas en fin. Mêmes règles que offre-tot (haut du bloc entre 24 et 33 % du texte, 48 px au moins de tout CLEF, jamais juste sous un H2). Chiffres : sur `meilleures-blagues-droles-2026`, 42 % des lecteurs atteignent 25 % du texte, 15 % atteignent 50 %, 3 % la fin ; l'encart de fin a eu 0 clic sur 163 vues cumulées. Réutiliser le composant offre-tot (@design 10/10), ciblage par liste de slugs, abonné masqué sans vide. Aucun nouveau design.

### Quoi montrer en avant-goût
- Recommandé : l'aperçu du carnet (champ `apercu`, terminé sur une question ouverte), validé le 18/12. Réel, réservé, aucun contenu à créer en plus.
- Alternative à tester ensuite : la consigne (une ligne) de l'exercice de la vanne qu'on vient de lire, exemple masqué. Colle à « tu as ri, écris la tienne », mais expose du texte Premium dans le HTML public : décision de Thomas, et `howToApply` à contrôler non vide.
- À ÉCARTER : amorce visible + chute masquée sur des vannes. Fausse porte (chute publique).

### Angles de promesse (pas le texte final)
1. A1, « ressortir au bon moment » (recommandé) : garder ses vannes sous la main (favoris), s'entraîner à les placer. Verbe du thème pour la formule validée « Tout ouvrir et t'entraîner à [verbe] » : ressortir, placer. Livré par le produit.
2. A2, « quand c'est toi qu'on chambre » : prolonger le rire vers la répartie (pont validé en offre-tot ; l'article moqueries a 21 % de 2e page et 3 des 5 clics de la semaine). Comparable au test en cours. Livré par le produit.
3. A3, « la liste du thème, d'un seul tenant » : seulement sur une page thème ou liste, avec le nombre réel de vannes lu en base. Faible et à risque de résiliation (tout est déjà public) : à ne pas déployer en premier.
Interdits : « une nouvelle vanne chaque jour », « débloquer toutes les vannes », « chutes exclusives », toute promesse de lettre hebdomadaire.

### Pages par ordre de trafic et disponibilité
| Page | Entrées 6 sem. | Vues 28 j | Statut au 20/12 |
|---|---|---|---|
| meilleures-blagues-droles-2026 | 632 | 471 | chantiers 1 et 2 en ligne le 12/12 : libre à partir du 09/01/2027 |
| accueil | 316 | n.c. | chantier 4 (vanne du jour), ne pas toucher |
| phrases-droles-conversations | 149 | 110 | idem, libre le 09/01 |
| citation-drole | 93 | 78 | offre-tot en ligne le 19/12 : pas avant le 16/01 |
| blagues-sur-l-ia-assistants-vocaux | n.c. | 28 | libre si aucun chantier du 12/12 ne la touche [À VÉRIFIER dans `REPLIT_ACTIONS.md`] |
| voeux-drole-nouvelle-annee | n.c. | 24 | libre, saisonnière, retombe après le 01/01 |
| jeu-de-mots, mot-de-depart-collegue | n.c. | 15 et 10 | libres, trafic trop faible |
| Pages thème `/vannes/theme/*` | n.c. | n.c. | module ajouté le 12/12 : libre le 09/01 |
Les pages libres aujourd'hui font environ 80 vues par 28 jours : aucune mesure. Recommandation : A sur `meilleures-blagues` à partir du 09/01 (c'est le trafic), lecture groupée des pages libres en complément qualitatif seulement.

### Mesure
- Existants : `blog-cta-vu`, `blog-cta-clic` (position), `abonnement-vu` avec `src`, `abonnement-clic`, `checkout-ouvert`, `abonnement-reussi`, `blog-scroll`.
- À ajouter (@data-analyst) : position `offre-tot` à la visibilité réelle du bloc et `src` distincte par page (`blog-offre-tot-<slug>`), déjà prévues par la spec offre-tot ; propriété « type de page » (blagues, apprentissage).
- Seuil à 4 semaines (le même que offre-tot, pour comparer) : au moins 5 % de clics sur les vues du bloc (3 clics sur 60 vues), contre 0 sur 163 pour l'encart de fin ; sur `meilleures-blagues`, environ 190 vues attendues [HYPOTHÈSE : 40 % des 471 vues] donc au moins 9 clics. Garde-fou : les clics `demo-fiche` du milieu (21 en 28 j) ne baissent pas.
- Abonnés attendus [HYPOTHÈSE] : 0 à 1 par 4 semaines sur cette page (9 clics, passage à l'achat observé de 2 sur 26 `abonnement-vu`). Aucune conclusion sur l'achat avant des mois : on juge sur les clics et `abonnement-vu`. Indicateur de rétention à suivre : résiliations des abonnés arrivés par ces pages (3 sur 5 aujourd'hui), lecture à 2 mois.

## 3. B : promesse de la lettre adaptée à la page

État mesuré : 421 vues du bloc (210 sur meilleures-blagues, 94 sur phrases-droles), 1 envoi au total (quiz), 0 confirmation depuis le 09/11. La promesse en ligne depuis le 12/12 (« Quand on te chambre, tu réponds quoi ? Une situation, trois répliques et un exercice, chaque mois ») est trop jeune pour être relue (8 jours, découpage depuis le 12/12 non mesuré).

### Ce que la lettre peut tenir
Lettre du mois gratuite, adresse seule, premier jeudi à 8 h ; format validé : une situation, trois répliques et comment choisir, un exercice, un lien vers un article ; ou un décryptage d'humoriste récent. 22 numéros préparés jusqu'au 01/04/2027, chacun approuvé par Thomas. L'hebdomadaire = lettres réservées aux abonnés.

### Pages de blagues : angles
1. B1 (recommandé) : « une réplique prête à copier » : chaque mois, une situation de la vraie vie et trois répliques à ressortir. Même contenu que la lettre réelle, seul le cadrage change (verbe du chercheur : copier, envoyer, ressortir). Tenable à 100 %.
2. B2 : « le passage d'humoriste du mois, décortiqué » : seulement les mois au format décryptage [À VÉRIFIER : combien des lettres gratuites jusqu'en avril]. Sinon promesse fausse certains mois.
3. B3 : « une vanne prête à envoyer chaque vendredi » : NON tenable. La lettre gratuite est mensuelle et part le jeudi ; l'hebdomadaire gratuit défait la décision du 17/10 (1 par mois gratuit, 4 pour Premium) ; la vanne seule est le format rejeté par Thomas le 25/10 (« la vanne du jour avec les explications », aucune valeur ajoutée) ; les vannes sont déjà publiques.

### Pages d'apprentissage
Garder la promesse actuelle : la changer maintenant brouille la mesure du 12/12 et viole « un changement par page par 4 semaines ». Relecture au 09/01 ; amélioration possible alors : nommer la situation de l'article.

### Pages et ordre
B joke là où A n'est PAS sur la même page dans la même fenêtre : A sur `meilleures-blagues` (09/01), B1 sur `phrases-droles-conversations` (09/01, public mixte, 149 entrées, 0 vers `/abonnement`, donc peu à perdre), puis `citation-drole` après le 16/01. Lire B en ensemble.

### Mesure
- Existants : `lettre-vu`, `blog-lettre-vu`, `lettre-focus`, `blog-lettre-envoi`, `lettre-echec`, `lettre-confirmee`.
- À ajouter : propriété « type de page » sur `blog-lettre-vu` et `lettre-focus`.
- Seuil à 4 semaines : au moins 8 `lettre-focus` (0 aujourd'hui) et 4 inscriptions confirmées sur environ 160 vues (2 ou 3 = bruit). Un `lettre-echec` : corriger avant de lire.
- Attendu [HYPOTHÈSE] : 1 à 3 inscrits, 0 abonné direct ; le gain se lit à 3 mois via le PS Premium.

### Contenu récurrent et automatisation
- B1 : aucun nouveau contenu, la lettre existe, préparée mois par mois en session avec approbation de Thomas (décisions 01/10 et 25/10 : aucune IA ne produit seule). Non automatisable de bout en bout, par choix ; l'ajout mensuel est déjà dans la routine.
- A : un champ `apercu` par carnet mensuel, écrit avec la fiche (déjà dans la spec), test Jest de longueur.
- B3 : 52 vannes inédites par an, à la barre Alexa, approuvées à la main : charge nouvelle, non automatisable. Raison de plus de ne pas le promettre.

## 4. Économie et rétention
ARPU 1,99 €/mois ; LTV [HYPOTHÈSE : churn 15 à 30 %/mois] 6,6 à 13,3 € ; or 3 résiliations sur 5 après le 1er mois suggèrent un churn au-dessus de cette fourchette (LTV plus proche de 2 à 4 €), donc plafond de CAC pour 3:1 plus proche de 0,7 à 1,3 € [HYPOTHÈSE, 5 observations]. CAC cash nul (organique) : le coût est une session de préparation. Payant non recommandé. Règle : une promesse n'entre dans A ou B que si le produit la livre dès le premier mois ; sinon elle crée des abonnés qui résilient.

## 5. Contraintes respectées
Pas de changement de prix, pas de compte gratuit, pas de pop-up, un changement par page par fenêtre de 4 semaines (pages du 12/12 libres le 09/01, offre-tot le 16/01), pas d'A/B test, étalons avant @copywriter, aucun tiret cadratin dans les exemples visibles, rien en ligne sans go de Thomas.

## Handoff → @orchestrator
- Fichier : `/home/user/Marrant/docs/growth/conversion-a-b-promesses-2026-12-20.md`
- Décisions proposées : A1 « ressortir au bon moment » avec aperçu du carnet (réutilise offre-tot) et A2 en second ; B1 « réplique prête à copier » ; B3 hebdomadaire écarté ; pas de « débloquer » ni « chaque jour » ; A sur meilleures-blagues et B1 sur phrases-droles à partir du 09/01.
- Points d'attention : confirmer dans `REPLIT_ACTIONS.md` les pages touchées le 12/12 ; vérifier le texte du mur de `/vannes` ; compter les lettres au format décryptage avant B2 ; `howToApply` non vide ; Thomas tranche l'exposition d'une consigne Premium en public ; faire dire aux 3 abonnés résiliés (motif) ce qui a manqué.
