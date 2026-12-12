# Relecture à l'aveugle n° 2 : textes SEO, rangées thème, bloc lettre (12/12/2026)

> Relecteur neuf, sans accès aux relectures précédentes. Barre P0 s18 : 9/10 minimum sur CHAQUE critère, sinon NO-GO.
> Sources lues : `project-context.md`, `docs/copy/ton-alex.md`, `docs/copy/charte-refonte-copy-s11.md`, `CLAUDE.md`, `apps/web/src/lib/blog-articles.ts` (5 articles), `docs/ux/conversion-chantiers-1-2-2026-12-12.md` §3 et §4.4, `apps/web/src/lib/lettre/envoi.ts`, `apps/web/src/lib/seo-meta.ts`, `apps/web/src/lib/vannes-themes.ts`, `apps/web/src/data/lettre/numeros.json`.

## Résumé exécutif

Sur 11 textes, 7 passent la barre (GO) et 4 restent en dessous (NO-GO) : A1, A2, B3 et C2. Les titles, les meta descriptions et la ligne sous le bouton disent vrai et peuvent partir. Les quatre NO-GO ont chacun une réécriture exacte ci-dessous. **Chaque réécriture doit repasser un autre relecteur à l'aveugle avant mise en ligne** (règle d'or P0 s18) : elle n'est pas validée par ce rapport.

## Critères (notes sur 10)

V = voix Alex orale (tutoiement, ni corporate ni scolaire) · C5 = clarté en 5 s · EX = exactitude · EN = enchaînement avec la phrase précédente · VP = vocabulaire du persona · TC = zéro tiret cadratin ou demi-cadratin · CN = aucun concurrent nommé · PX = rien sur le prix. Pour A3 à A6, on ajoute SEO = intention, longueur, envie de cliquer.

## Tableau des verdicts

| Texte | V | C5 | EX | EN | VP | TC | CN | PX | SEO | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| A1 phrase ajoutée dans `repondre-moqueries` | 8 | 9 | 9 | 8 | 9 | 10 | 10 | 10 | 9 | **NO-GO** |
| A2 phrase modifiée dans `autoderision` | 8 | 9 | 9 | 9 | 9 | 10 | 10 | 10 | 9 | **NO-GO** |
| A3 title `comment-devenir-drole` | 9 | 10 | 9 | n/a | 9 | 10 | 10 | 10 | 10 | **GO** |
| A4 description `comment-devenir-drole` | 9 | 9 | 10 | n/a | 10 | 10 | 10 | 10 | 9 | **GO** |
| A5 title `comment-avoir-de-la-repartie` | 9 | 10 | 10 | n/a | 9 | 10 | 10 | 10 | 9 | **GO** |
| A6 description `comment-avoir-de-la-repartie` | 9 | 9 | 9 | n/a | 10 | 10 | 10 | 10 | 9 | **GO** |
| B1 « Pour lundi matin : d'autres blagues de boulot. » | 9 | 9 | 10 | 9 | 9 | 10 | 10 | 10 | n/a | **GO** |
| B2 « Avant de sonner : d'autres blagues de soirée. » | 9 | 9 | 10 | 9 | 9 | 10 | 10 | 10 | n/a | **GO** |
| B3 « Pour ton premier date : d'autres blagues de dating. » | 8 | 8 | 9 | 8 | 9 | 10 | 10 | 10 | n/a | **NO-GO** |
| C1 « Une lettre par mois, tu arrêtes quand tu veux. » | 9 | 10 | 10 | 9 | 9 | 10 | 10 | 10 | n/a | **GO** |
| C2 extrait de secours du numéro 1 | 9 | 7 | 8 | 9 | 8 | 10 | 10 | 10 | n/a | **NO-GO** |
| C3 « gratuit » sous le bouton | avis ci-dessous (le fondateur tranche) | | | | | | | | | **avis : oui** |

**Verdict global : NO-GO tant que A1, A2, B3 et C2 ne sont pas réécrits puis relus par un autre relecteur à l'aveugle.** A3, A4, A5, A6, B1, B2 et C1 sont GO et peuvent partir seuls.

## A. SEO : détail

### A1 (NO-GO) : `blog-articles.ts:2086`
- Défaut 1 (V, EN) : « Si tu veux aussi savoir… » est suivi tout de suite de « Et si tu veux un parcours complet… ». Deux « si tu veux » d'affilée, à l'oral ça fait une liste plaquée.
- Défaut 2 (V) : « savoir comment devenir drôle » et « le guide part de zéro » sonnent comme une fiche, pas comme Alex.
- Ce qui marche, et qu'on garde : l'idée « sans attendre qu'on te chambre » (on passe de la défense à l'initiative), c'est exactement la bonne passerelle après un article sur les moqueries. « Part de zéro » est exact : le guide s'adresse à qui pense « je suis pas drôle » (`blog-articles.ts:102`, `:118`).
- **Réécriture proposée** (remplace uniquement la phrase ajoutée, ancre exacte conservée) :
  > Faire rire sans attendre qu'on te chambre, ça s'apprend aussi : on t'explique [comment devenir drôle](/blog/comment-devenir-drole) en partant de zéro.
- Pourquoi : plus de « si tu veux » répété, la phrase suivante (« Et si tu veux un parcours complet… ») s'enchaîne naturellement sur « Et ». « Ça s'apprend » reprend le refrain du guide lui-même (`blog-articles.ts:34`). L'ancre reste une vraie question indirecte, pas un titre plaqué. « On t'explique » est déjà la tournure du site (`blog-articles.ts:1286`).

### A2 (NO-GO) : `blog-articles.ts:458`
- Défaut (V) : « un des piliers du guide comment devenir drôle ». Un titre mis en apposition, en minuscules et sans guillemets : à voix haute, personne ne dit ça. L'ancien texte (« un des piliers pour devenir drôle ») était plus naturel. Ici, l'ancre a été rajoutée au prix de la phrase.
- Exactitude OK : l'autodérision est le pilier 4 (`:81`) et le test avec des proches relève du pilier 5 et de l'étape 3 (`:87`, `:97`). Le « C'est » est ambigu (le test ou l'autodérision ?), mais les deux sont vrais. Cette ambiguïté existait déjà avant la modification.
- **Réécriture proposée** :
  > C'est d'ailleurs un des piliers quand on cherche [comment devenir drôle](/blog/comment-devenir-drole).
- Pourquoi : l'ancre exacte devient une question indirecte, comme on la dit à l'oral. La phrase garde la structure d'origine, et le paragraphe suivant (« L'autodérision, ça se travaille… ») ne reçoit pas un deuxième « L'autodérision » en tête.

### A3 (GO)
- Rendu : « Comment devenir drôle en 30 jours | deviens-marrant.fr » = 53 caractères. Le template s'applique (≤ 60, `seo-meta.ts:52`), donc la marque est visible.
- Le mot-clé est en tête et colle à l'intention (une question « comment »). La durée donne envie de cliquer.
- Exact : l'article a un H2 « Comment devenir drôle en 30 jours ? Le plan d'action » (`:93`) et la clé « En 30 jours de pratique quotidienne (5-10 minutes)… » (`:102`).
- **Signalement, sans toucher (charte §1 règle 1)** : le title s'appuie sur « la plupart des gens passent de… » (`:102`), une phrase qui n'a pas de source dans l'article. Ce n'est pas créé par le title, mais le title la met en avant. À faire trancher par Thomas.

### A4 (GO)
- 119 caractères (sous la coupe de 160 de `fitDescription`, sous ~155 Google).
- Chaque promesse est dans l'article : 5 piliers (`:54-91`), plan sur 30 jours (`:93`), « 5 à 10 minutes par jour » (`:32` et `:102`).
- « Sans être « né drôle » » reprend la phrase de l'oncle du chapeau et touche le persona timide en plein.
- Point faible mineur, qui ne bloque pas : trois nombres en 12 mots, dont deux « 5 » qui ne mesurent pas la même chose.

### A5 (GO)
- « Comment avoir de la répartie : 10 techniques » = 45 caractères. Avec la marque, ce serait 65 : `fitTitle` sert alors le titre seul en absolu (`seo-meta.ts:53`), sans le couper. La marque ne tient pas, ce qui est accepté par le critère.
- 10 techniques vérifiées (`:155-165`, H2 `:167` à `:213`). Le mot-clé est en tête.

### A6 (GO)
- 131 caractères. « Sous la douche 2h après » reprend l'article (« sous la douche, 2 heures plus tard », `:147`). « 10 techniques concrètes » est vrai.
- « En soirée comme au bureau » : l'article ne fait pas de rubriques par contexte, mais ses exemples valent pour les deux (pique devant tout le monde, « T'es toujours en retard »). C'est un champ d'usage plausible, pas un chiffre.
- Clarté à 9 : « sans trouver la réplique sous la douche » demande un demi-temps de lecture. Variante possible, **non exigée** : « Comment avoir de la répartie sur le moment, pas sous la douche 2h après ? 10 techniques concrètes, en soirée comme au bureau. » (si elle est retenue, elle repasse un relecteur).

## B. Rangées « suite du thème » : détail

Contrôle commun : les libellés T2 (« blagues de boulot / de soirée / de dating ») correspondent aux H1 des pages thème (`vannes-themes.ts:29`, `:51`, `:62`). Le lecteur trouve donc à l'arrivée les mots qu'il a cliqués. Les T1 font tous ≤ 28 caractères (gabarit §3.5).

### B1 (GO)
- Phrase précédente (`:1231`) : « …notre guide sur la conversation à la machine à café s'en occupe. »
- « Pour lundi matin » renvoie aux phrases 2 (« encore mieux un lundi ») et 5 (« Classique du lundi matin ») de la section. C'est un clin d'œil gagné par le contenu, avec une date concrète qui donne une raison d'y aller maintenant.

### B2 (GO)
- Phrase précédente (`:1260`) : « Tu bosses les techniques qui correspondent à ta vraie vie. »
- « Avant de sonner » met une image précise sur le moment de trac du persona timide, et fait écho à la phrase 7 (« En arrivant à une soirée »). « Soirée », dans la même ligne, lève l'ambiguïté de « sonner » en une seconde.

### B3 (NO-GO)
- Phrase précédente (`:1286`) : « **Pour** transformer ces phrases en vraie répartie… ». La rangée commence elle aussi par « **Pour** » : lu d'une traite, ça fait un écho (EN 8).
- « Ton premier date » se lit facilement comme « ton tout premier date » : à un lecteur timide de 20 ans, c'est un peu condescendant. Et la section ne parle pas que du premier rendez-vous (phrase 17 : « Quand le date se passe bien »). Enfin, « date… dating » fait doublon dans la même ligne (V 8, C5 8). L'image est aussi plus faible que celles de B1 et B2.
- **Réécriture proposée** :
  > En cas de blanc : d'autres blagues de dating.
- Pourquoi : « le blanc » est LA peur du persona sur un date, et la section la nomme (phrase 16 : « Quand il y a un silence »). « En cas de » donne un ton de trousse de secours, léger et utile. La ligne ne commence plus par « Pour » et ne répète plus « date ». T1 = 15 caractères.

## C. Bloc lettre : détail

### C1 (GO)
- Exact. Fréquence : un numéro par mois et par audience (clé `periodKey` « AAAA-MM », `envoi.ts:64-69`), envoyé le premier jeudi du mois à 8 h (`envoi.ts:5`, `:77`). Le gratuit ne reçoit que la mensuelle, la lettre hebdo est réservée au Premium (`envoi.ts:485`). L'e-mail de confirmation n'est pas une lettre, il ne contredit pas la promesse.
- Désinscription : lien dans le pied de chaque numéro (`corpsNumero`, `envoi.ts:206-208`) et en-têtes `List-Unsubscribe` + `List-Unsubscribe-Post` (`envoi.ts:43`, `:512`, `:525`). « Tu arrêtes quand tu veux » est donc vrai.
- La phrase est orale et rassurante, et fait 10 mots (≤ 16, gabarit T9).

### C2 (NO-GO)
- La réplique est conforme mot pour mot au numéro 1 (`numeros.json`, section « La joueuse ») et elle est déjà validée : rien à redire sur la vanne.
- Défaut (C5 7) : « une langue perdue en soirée » se lit d'abord comme « une langue disparue » (une langue morte). La situation réelle est la question « Alors, t'as perdu ta langue ? » (l'objet du numéro 1). Sans elle, la réplique perd sa nature de répartie et ne tient plus que sur l'écho langue / objets trouvés.
- Défaut (EX 8) : le §4.4 de la conception demande « situation puis une réplique, texte repris mot pour mot ». La situation est ici paraphrasée au lieu d'être citée.
- Défaut (VP 8) : « une réponse joueuse » reprend un nom de rubrique interne (« la joueuse ») que le lecteur ne connaît pas encore.
- **Réécriture proposée** (introduction, puis réplique inchangée sur sa ligne) :
  > Dans le dernier numéro, en soirée, on te lance : « Alors, t'as perdu ta langue ? »
  > « J'ai essayé les objets trouvés, mais ils ferment à 18 h. Je repasse lundi. »
- Pourquoi : la question est citée telle quelle, donc la réplique se lit tout de suite comme une réponse. Plus d'ambiguïté « langue morte », plus de jargon interne. Total : 13 + 14 = 27 mots (≤ 28, gabarit T7).
- À vérifier par @fullstack ou @ux : l'introduction dépasse l'étiquette T6 (≤ 5 mots) dans les deux versions. Il faut soit la rendre comme une partie de T7, soit réserver T6 à « Dans le dernier numéro ». Et contrôler la hauteur du bloc (≤ 400 px à 390). Vérifier aussi en base que le numéro 1 a bien le statut `ENVOYE` : le JSON dit seulement `VALIDE`, et c'est `apercu.ts:17` qui lit le statut en base.

### C3 : « gratuit » sous le bouton (avis, Thomas tranche)
- **Avis : oui, en un seul mot ajouté** : « Une lettre gratuite par mois, tu arrêtes quand tu veux. »
- Argument : le lecteur vient de croiser « 1,99 €/mois » et du Premium dans l'article. Au moment de donner son e-mail, « c'est payant ? » est le dernier doute, et un adjectif le lève sans ajouter une ligne ni casser le rythme. Si le titre T5 dit déjà « gratuite », ne pas le répéter.

## Point à confirmer (hors texte)

- Le brief dit « pas de case à cocher », alors que le §4.4 de la conception prévoit une case de consentement T8 non cochée. Il faut que la conception soit mise à jour (@ux) ou que l'arbitrage soit noté (double confirmation plus mention claire), pour que les deux documents ne se contredisent pas.

## Relance

Réécritures A1, A2, B3 et C2 : à relire par **un autre relecteur à l'aveugle**, qui ne lira pas ce rapport, avant toute mise en ligne (P0 s18). Ce rapport n'a modifié aucun fichier source et n'a rien commité.

---
**Handoff → @orchestrator**
- Fichier produit : `/home/user/Marrant/docs/reviews/relecture-aveugle-2-conversion-seo-2026-12-12.md`
- Décisions : GO pour A3, A4, A5, A6, B1, B2, C1 ; NO-GO pour A1, A2, B3, C2, avec une réécriture exacte pour chacun ; C3 : avis « oui », forme « Une lettre gratuite par mois, tu arrêtes quand tu veux. »
- Points d'attention : la claim sans source « la plupart des gens » (`blog-articles.ts:102`) est portée par le title A3 ; l'introduction C2 ne rentre pas dans le gabarit T6 ; le statut `ENVOYE` du numéro 1 est à vérifier en base ; la case de consentement du §4.4 contredit le brief.
---
