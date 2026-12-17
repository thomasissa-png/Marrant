# Masquer une partie des articles gratuits : recommandation SEO (17/12/2026)

Question de Thomas (17/12) : « Il y a peut-être trop de contenu gratuit. Est-ce qu'on pourrait masquer une partie du contenu pour lire la suite, débloquer tout ? Et la page resterait-elle indexée proprement ? » Analyse en lecture seule : aucun code touché, rien en ligne. Sources de chiffres : `docs/data/parcours-visiteur-2026-12-07.md` (Umami), `docs/marrant/releves-j14-s27.md` et `bilan-j14-s27.md` (Search Console), `docs/seo/plan-pages-qui-vendent-s27.md`, `docs/marrant/plan-conversion-2026-12.md`, code du dépôt.

## Réponse courte

Oui, c'est possible et Google le documente, mais pas maintenant et pas sur les pages qui rankent. Recommandation : ne rien changer avant le bilan J+28 du 23/12, puis tester UNE seule forme, la plus sûre : verrouiller un bonus de fin d'article (ex. « 10 répliques en plus ») sur 2 à 3 articles qui ne se positionnent pas, en ne mettant pas le bonus dans le HTML (un texte d'aperçu visible par tous, Googlebot compris). Pas de mur sur le corps des articles qui apportent le trafic.

## 1. État des lieux

| Élément | Constat | Source |
|---|---|---|
| Articles du blog | 30 articles statiques dans `apps/web/src/lib/blog-articles.ts` ; les docs citent 36 à 42 articles en ligne (36 au 12/10, 38 en lettre, 42 dans les chiffres de copy), le reste vient de la table `BlogArticle`. **Chiffre exact non compté** (pas d'accès à la base ici) : à faire par @data-analyst avant toute décision de périmètre | code, docs |
| Articles : part gratuite | 100 %. Aucun mur dans le corps d'un article, aucun balisage `isAccessibleForFree` sur les articles (la seule occurrence est le JSON-LD du Course Premium, `components/seo/json-ld.tsx` l. 491). Le HTML est servi en entier (ISR 1 h, `app/(dashboard)/blog/[slug]/page.tsx`) | code |
| Appels à l'offre dans l'article | Bloc d'appel au milieu (position `milieu-1`) et bloc de fin (`ArticleCta`, `data-blog-cta`). Le bloc du milieu existe déjà : 310 vus, 21 clics (7 %) ; le bloc de fin : 121 vus, 0 clic | Umami 4 semaines au 07/12 |
| Lecture des articles | Paliers de défilement : 25 % 534, 50 % 306, 75 % 213, 100 % 147. Seul un quart des lecteurs arrive en bas, d'où le bloc de fin très peu vu | Umami |
| Vannes (catalogue) | Mur déjà en place : 10 vannes gratuites (`FREE_JOKE_LIMIT = 10` dans `config/premium.ts`), 3 conseils, 3 vidéos dans les listes défilantes. Liste limitée calculée côté serveur (`liste.limited` dans `app/(dashboard)/vannes/page.tsx`) : les vannes au-delà de la dixième ne sont pas envoyées au visiteur, pas de contenu masqué en CSS. Les fiches détail et les pages catalogue paginées restent lisibles sans compte (choix du 04/10). Mur affiché : `MurListe` + carte floutée (fermé) | code, `founder-preferences.md` 04/10 |
| Mur des vannes : performance | 159 `mur-vu` toutes listes confondues dont 95 sur les vannes ; **1 seul passage du mur des vannes vers /abonnement** en 4 semaines | Umami |
| Carnet, parcours | Carnet du mois : visible aux abonnés, cartes en aperçu visiteur ; parcours : étape 1 gratuite, étapes 2+ en aperçu sans contenu payant (choix du 07/10) | `founder-preferences.md` |
| Conversion globale | 19 vues de /abonnement en 4 semaines, 5 clics sur une formule, 1 abonnement (26/11, 1,99 €) depuis le 25/11 ; lettre : 0 inscription sur 192 vues | `bilan-j14-s27.md` |
| Trafic | 1 190 visites en 4 semaines, 1,43 page par visite, 50 % de rebond. `meilleures-blagues-droles-2026` = 442 entrées (37 % des visites), 422 sorties, 47 % des clics Google du site (146 sur 311 en 12 jours) ; Google = 555 des visites, Bing = 124 | Umami, Search Console |

Lecture : le problème n'est pas d'abord « trop de gratuit ». Le trafic est petit, très concentré sur une page de blagues (visiteurs venus chercher des blagues, pas à s'entraîner), et aucun parcours fréquent ne passe par une 2e page. Un mur sur le contenu gratuit existe déjà sur /vannes et convertit à ~1 sur 95 vues de mur.

## 2. Peut-on masquer la suite et rester indexé ?

### Ce que Google documente (sources officielles)

- **Données structurées pour contenu payant** : [developers.google.com/search/docs/appearance/structured-data/paywalled-content](https://developers.google.com/search/docs/appearance/structured-data/paywalled-content). Principe : `isAccessibleForFree: false` sur la page (ou la partie payante) avec `hasPart` de type `WebPageElement` portant `isAccessibleForFree: false` et un `cssSelector` qui désigne la zone payante par une classe (sélecteurs `.classe` seulement, sections non imbriquées, plusieurs sections possibles en tableau). Google présente ce balisage comme ce qui permet de distinguer un contenu sous mur du cloaking, qui est une infraction aux règles anti-spam. À valider au Rich Results Test. Pas d'affichage enrichi garanti.
- **Échantillonnage flexible** : [developers.google.com/search/docs/appearance/flexible-sampling](https://developers.google.com/search/docs/appearance/flexible-sampling). Depuis 2017 (fin de « First Click Free », annonce : [developers.google.com/search/blog/2017/10/enabling-more-high-quality-content](https://developers.google.com/search/blog/2017/10/enabling-more-high-quality-content)), l'éditeur choisit son niveau de gratuité. Google décrit deux méthodes, le compteur (metering : N articles gratuits puis mur) et l'aperçu (lead-in : début de l'article visible), et précise que « mur » vaut aussi pour une simple inscription. Le chiffre de départ du compteur (autour de 10 par mois, recommandé par Google d'après les sources secondaires lues) : **non vérifié sur la page officielle**, à ne pas citer à Thomas comme certain.
- **Cloaking** : montrer à Googlebot un contenu différent de ce que voit l'utilisateur est du cloaking (règles anti-spam, [developers.google.com/search/docs/essentials/spam-policies#cloaking](https://developers.google.com/search/docs/essentials/spam-policies#cloaking), URL non rouverte dans cette session, **à vérifier**). Les deux montages sûrs sont donc : (a) texte entier dans le HTML pour tous, partie payante masquée côté navigateur et balisée `isAccessibleForFree` + `cssSelector` ; (b) aperçu seul pour tous, Googlebot compris, sans balisage nécessaire.
- Critique connue du montage (a) : le texte payant est dans le HTML, donc lisible par quiconque « voir la source » (« leaky » dans la presse spécialisée, [seroundtable.com](https://www.seroundtable.com/google-paywalled-subscription-structured-data-leak-36765.html), source secondaire). Pour nous, c'est aussi une fuite de la valeur Premium.

### Ce que cela donne par montage

| Montage | Indexation | Risque | Ce que Google voit |
|---|---|---|---|
| (a) Tout dans le HTML, partie masquée par CSS/JS + balisage payant | Texte entier indexable, requêtes de longue traîne conservées | Faible si le balisage est exact ; contenu payant « récupérable » par quiconque | Texte entier |
| (b) Aperçu seul dans le HTML pour tout le monde (comme les vannes au-delà de la 10e) | Seul l'aperçu est indexé : longue traîne perdue sur la partie verrouillée | Aucun risque de cloaking ; baisse possible de pertinence et de temps passé | Aperçu seul |
| (c) Contenu entier pour Googlebot, mur pour les humains | Indexé en entier | **Cloaking si non balisé, à proscrire** | Texte entier |

### Bing

Je n'ai pas trouvé de documentation officielle de Bing sur les données structurées de contenu payant : **non vérifié**. Règle de prudence (Bing plus strict, rendu JavaScript faible, poids du mot-clé dans title/H1/premier paragraphe) : le premier paragraphe, le H1 et le title restent entiers et visibles pour tous ; ne jamais s'appuyer sur un masquage JavaScript pour Bing. Bing = 124 visites sur 1 190, et sert des réponses IA tierces.

### Risques concrets pour nos pages qui se positionnent

Pages à ne pas toucher : `meilleures-blagues-droles-2026` (position 4,6, 47 % des clics, saison blagues et vœux), `phrases-droles-conversations` (32 clics, position 8,3), `repondre-moqueries-avec-humour` (15 clics, position 6,7), `autoderision-interactions` (1 233 impressions, position 9,0), `comment-devenir-drole` et `comment-avoir-de-la-repartie` (pages cibles en reconquête), `exercices-developper-humour` (9 clics, position 14,5, meilleure conversion d'encart), `5-types-humour`, `citation-drole`, `voeux-drole-nouvelle-annee`, `blagues-sur-l-ia`, `comment-faire-rire-une-fille` et `un-homme`, accueil, `/vannes`.

- Un mur sur le corps d'une page à position 4 à 9 fait perdre la correspondance avec la requête (« 50 blagues » avec 15 blagues visibles) et le temps passé ; avec 1,43 page par visite et 50 % de rebond, on dégraderait les signaux d'engagement des pages qui font vivre le site. Effet exact **non mesurable d'avance** : aucune donnée sur une page du site avec mur d'article.
- Changer le contenu visible d'une page ou son balisage dans la fenêtre J+28 brouille le bilan (`bilan-j14-s27.md` : lot 1 + actions 1, 2, 5 déjà mélangés, rien d'attribuable). Les gains de décembre viennent surtout de la saison, sans N-1 pour contrôler.
- L'URL ne change pas dans aucune des options, donc aucun risque de 301 ni de perte de positions par URL (règle du 29/09 respectée).

### Effet attendu sur le trafic et sur les IA

- Trafic Google : un aperçu seul sur des pages déjà sans impressions (16 articles sur 36 à zéro au 12/10) ne coûte rien de mesurable. Sur les pages qui rankent, risque de baisse non chiffrable, à éviter.
- Visibilité dans les IA : les robots de recherche IA lisent le HTML servi. Avec le montage (b), ils ne citent que l'aperçu : la partie verrouillée disparaît des réponses, ce qui est cohérent (elle est payante) mais retire des extraits citables. Avec (a), le texte est lisible par eux (fuite). Comportement précis des robots IA face au balisage payant : **non vérifié**, à traiter avec @geo. Mesure IA actuelle : 0 citation sur 10 (revue S50), donc peu à perdre à court terme.

## 3. Options comparées

| Option | Effet SEO | Effet conversion attendu | Coût | Réversibilité |
|---|---|---|---|---|
| A. Rien ne change | Nul | Nul : le blog continue d'envoyer des lecteurs vers /vannes, parcours et lettre via les chantiers 1 et 2 déjà en ligne ou à venir | 0 | Totale |
| B. Masquer la fin d'articles qui ne se positionnent pas (aperçu, suite après déverrouillage) | Faible si l'article n'a presque pas d'impressions ; (b) = longue traîne perdue sur ces pages seulement, (a) = balisage à poser et surveiller | Faible, sans étalonnage possible : ces articles reçoivent peu de visites (donc très peu de conversions) ; le test est quasi aveugle | Moyen : gabarit de mur dans l'article, balisage, tests, relecture à l'aveugle du texte du mur (concision, choix du 18/10) | Bonne (retirer le mur et revalider ; Google réindexe en quelques semaines) |
| **C. Masquer seulement un bonus de fin (« 10 répliques en plus », modèle d'amorce du mur des vannes)** | **Nul sur le corps de l'article ; le bonus n'est pas ce qui rank (à confirmer par requête)** ; montage (b), pas de cloaking possible | Moyenne : proposition concrète, cohérente avec l'offre (« tout ouvert »), pas de gêne à la lecture de l'article ; seuil de lecture mesurable via `mur-vu` et `abonnement-vu` src dédiée | Moyen : bonus à écrire avec @copywriter (étalons avec Thomas, P0 s8, relecture à l'aveugle, vérité de la promesse), bloc de mur réutilisant `MurListe` | Très bonne (retirer le bloc) |
| D. Mur à compteur d'articles (N gratuits puis mur) | Selon Google, valide en flexible sampling mais demande un état par visiteur : pages ISR 1 h partagées donc mur géré côté navigateur ; Googlebot ne compte pas, voit tout, ce qui oblige au balisage (a) sur tous les articles. Risque maximal sur les pages qui rankent | Incertaine, probablement négative avec 1,43 page par visite : la plupart des visiteurs ne dépassent pas le premier article, le compteur ne se déclencherait presque jamais ; ceux qui le déclenchent sont les plus engagés. Contredit « pas de pop-up » et « pas de compte gratuit » (choix du 05/10) | Élevé : cookie ou stockage local, mesure, balisage global, tests e2e | Moyenne : exclusions de pages à gérer, signaux d'engagement à reconstruire |

Recommandation : **A jusqu'au 23/12, puis C en test**, sur 2 à 3 articles à zéro impression, jamais sur les pages listées en §2. Raisons : la page qui apporte le trafic reste intacte ; C attaque l'inquiétude de Thomas (« trop de gratuit ») sans toucher au contenu qui sert à se positionner ; D et B ne sont pas justifiés par les volumes actuels. À réévaluer si C donne un signal net : élargir à d'autres bonus, pas au corps des articles.

Tout ce qui suit est **[HYPOTHÈSE]** (pas de donnée sur ce mécanisme) : un bonus verrouillé en fin d'article convertit au mieux comme le mur des vannes (1 sur 95 vues) ; seuls 27 % des lecteurs atteignent le bas de page. Le mur ne résout pas à lui seul le manque de trafic : à ce volume, un bonus sur 3 articles produira quelques dizaines de vues par mois. Ne pas annoncer de gain d'abonnements.

Rappel pour la question jumelle de Thomas (inscription à 1,99 € trop tardive) : le plus gros levier est la position du bloc d'appel (le bloc du milieu convertit à 7 % mais un quart des lecteurs seulement atteint la fin), traité séparément.

## 4. Contraintes à respecter

1. **Bilan SEO J+28 le 23/12** : aucun changement de page, de balisage ou de gabarit d'article avant. Préparer la spec (texte du bonus, liste des articles candidats) avant, en lecture seule, sans rien déployer.
2. **« Un seul changement par page et par fenêtre de 4 semaines »** (`plan-conversion-2026-12.md`). Chantier 2 (bloc lettre) en ligne depuis le 12/12 sur les articles `CATALOGUE` hors meilleures-blagues : leur fenêtre court jusqu'au 09/01 au plus tôt. Chantier 1 sur `meilleures-blagues` et `phrases-droles` après le 23/12 : fenêtre jusqu'à ~20/01, puis chantier 2. **Aucun bonus verrouillé sur ces deux pages**, de toute façon exclues. Premier créneau réaliste pour C : après le 09/01, sur des articles hors chantier 2 ou hors fenêtre.
3. **Jamais changer une URL qui se positionne** (`founder-preferences.md` 29/09) : C n'ajoute aucune URL et ne retire aucune URL. Ne pas créer de page « bonus » séparée indexable sans besoin.
4. **Règle d'or P0 s18** : le texte du bonus et du mur passe la relecture à l'aveugle (barre étalons, 2 avis sur 3) avant toute mise en ligne ; aucun contenu sous la barre. P0 s8 : 3 à 5 étalons validés par Thomas avant le brief au copywriter.
5. **Mise en ligne** : seulement sur le go explicite de Thomas, par @infrastructure, consignée dans `REPLIT_ACTIONS.md` ; diff réel mesuré (intouchables : slugs, H2, FAQ, liens, chiffres, prix, P0 s11) ; test d'empreinte du corps d'article.
6. **Cohérence de l'offre** : « Premium = tout Deviens Marrant ouvert » (19/10), pas de compte gratuit, pas de pop-up, pas de « gratuit » sous le bouton ; fiches détail et catalogue paginé restent lisibles sans compte (04/10, SEO).
7. **Bing et IA** : title, H1 et premier paragraphe entiers pour tous ; pas de masquage JavaScript ; IndexNow après toute modification ; coordination @geo pour la présence dans les réponses IA.
8. **Mesure** : à 2 et 4 semaines, Search Console (impressions, position, clics des pages concernées), Umami (`mur-vu`, `abonnement-vu` avec une `src` propre, lecture jusqu'à 100 %). Retour arrière si la position ou les clics baissent à saison comparable.

## 5. Suite proposée (pour décision de Thomas)

1. Maintenant à 23/12 : rien ne change. @data-analyst compte les articles en base et liste ceux à zéro impression sur 90 jours (Search Console) pour choisir 2 à 3 candidats.
2. 24/12 : lecture du J+28 ; si Thomas veut tester, 3 à 5 étalons du bonus verrouillé à lui présenter (P0 s8).
3. Après le 09/01 : build, recette, relecture à l'aveugle, go de Thomas, mise en ligne par @infrastructure.

Sources non vérifiées dans cette session : politique anti-spam « cloaking » (URL citée mais non rouverte), chiffre officiel du compteur gratuit, position de Bing, comportement des robots IA face au balisage payant.
