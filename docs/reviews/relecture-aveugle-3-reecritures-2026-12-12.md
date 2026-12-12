# Relecture à l'aveugle : 3 réécritures + extrait de secours du n°1 (12/12/2026)

Relecteur neuf, sans lecture des avis précédents ni de l'auteur. Barre P0 s18 : 9/10 minimum sur chaque critère, sinon NO-GO. Références lues : `docs/copy/ton-alex.md`, `docs/copy/charte-refonte-copy-s11.md`, passages de `apps/web/src/lib/blog-articles.ts`, `apps/web/src/data/lettre/numeros.json` (corps du n°1), `apps/web/src/config/textes/conversion-chantiers-1-2.ts`, spec UX §4.4 et textes §3.2.

## Verdicts

| # | Texte | Verdict |
|---|---|---|
| 1 | Fin de `repondre-moqueries-avec-humour`, phrase du milieu | GO |
| 2 | `autoderision-interactions`, fin de l'Étape 3 | GO |
| 3 | `phrases-droles-conversations`, rangée « En cas de blanc : d'autres blagues de dating. » | GO |
| 4 | Bloc lettre, extrait de secours du n°1 | GO (une réserve de longueur, non bloquante) |

## Texte 1 : « Faire rire sans attendre qu'on te chambre, ça s'apprend aussi : on t'explique comment devenir drôle en partant de zéro. »

| Critère | Note | Remarque |
|---|---|---|
| Voix Alex orale | 9 | « on te chambre », « ça s'apprend aussi », « en partant de zéro » : se dit à voix haute sans accroc, zéro corporate. |
| Clarté en 5 s | 9 | L'idée est lue d'un coup : après la défense (moqueries), l'attaque (faire rire de soi-même). |
| Exactitude | 9 | Le lien mène au guide qui part de zéro (l'ancienne phrase le disait aussi). Rien de promis en plus. |
| Enchaînement | 9 | Phrase 1 « au-delà des moqueries » → phrase 2 « sans attendre qu'on te chambre » : la bascule se fait naturellement. Phrase 3 « Et si tu veux un parcours complet » repart bien. « aussi » relie à « ça s'apprend ». |
| Vocabulaire persona | 9 | « chambrer » est déjà le mot de la lettre n°1 et de l'article. |
| Longueur | 9 | 21 mots, la rubrique de fin reste un paragraphe court de 3 phrases. |
| Tiret cadratin/demi-cadratin | 10 | Aucun. Le trait d'union de « au-delà » est normal. |

Ancre exacte « comment devenir drôle » : présente, en position naturelle de complément de « on t'explique ». Mieux que l'ancienne formulation (« Si tu veux aussi savoir ... le guide part de zéro »), qui détachait le lien de son explication. GO.

## Texte 2 : « C'est d'ailleurs un des piliers quand on cherche comment devenir drôle. »

Passage lu en entier (Étape 3 : tester avec des proches, sourire en la disant, retravailler le ton).

| Critère | Note | Remarque |
|---|---|---|
| Voix Alex orale | 9 | « quand on cherche » est un peu moins direct que « pour devenir drôle » mais reste parlé, avec « d'ailleurs » qui garde le côté aparté. |
| Clarté en 5 s | 9 | « C'est » renvoie à ce que décrit l'étape (tester et ajuster), ce qui est la « pratique » des 5 piliers du guide. Le renvoi était déjà aussi vague avant : pas de régression. |
| Exactitude | 9 | Le guide `comment-devenir-drole` détaille bien 5 piliers dont la pratique et l'autodérision. Vrai. |
| Enchaînement | 9 | Après « retravaille le ton », l'aparté mène au paragraphe suivant (« L'autodérision, ça se travaille comme le reste ») sans heurt. |
| Vocabulaire persona | 9 | Mots simples. |
| Longueur | 9 | 14 mots, une phrase. |
| Tiret cadratin | 10 | Aucun. |

Réserve (non bloquante) : « C'est » reste un peu flottant. Si l'on veut 10 plutôt que 9, « Tester, c'est d'ailleurs un des piliers quand on cherche comment devenir drôle. » lève le doute sans toucher à l'ancre. Non nécessaire pour le GO. GO.

## Texte 3 : rangée « En cas de blanc : d'autres blagues de dating. »

Fin de section lue : la section « Phrases drôles pour un date » se termine sur « Pour transformer ces phrases en vraie répartie, l'art de la répartie s'apprend ... les gens qui ont "toujours le bon mot". » Le paragraphe « Pour le prochain date, ou pour le prochain blanc » appartient à l'autre article (meilleures-blagues), donc aucune collision ici.

| Critère | Note | Remarque |
|---|---|---|
| Voix Alex orale | 9 | Se lit « En cas de blanc, d'autres blagues de dating » : image d'urgence légère, un peu comique, naturelle. |
| Clarté en 5 s | 9 | « Blanc » = silence en conversation : évident dans une section de date, et la vanne 16 de la section parle justement du silence (« hors de mes fiches »). |
| Exactitude | 9 | Le lien mène bien aux blagues du thème dating. Le glissement « phrases » → « blagues » est celui des pages thème, assumé par la spec. |
| Enchaînement | 9 | Ne répète rien de la phrase qui précède (qui parle de répartie). |
| Vocabulaire persona | 9 | « dating » est déjà dans le site (thème, vanne 20 : « profil de dating »). |
| Longueur | 10 | Étiquette 3 mots + libellé 4 mots, tient en 1 ligne à 390 px (T1 ≤ 28 car.). |
| Tiret cadratin | 10 | Aucun. |

Test de non-répétition sur les 4 rangées contre la phrase qui les précède :
- « Pour lundi matin » : la phrase d'avant parle de « conversation à la machine à café », pas de lundi. OK. (La vanne 5 dit « Classique du lundi matin » mais elle est plus haut, pas en position précédente.)
- « Avant de sonner » : la phrase d'avant parle d'étudiant, jeune actif, reconstruction. OK.
- « En cas de blanc » : la phrase d'avant parle de répartie. OK.
- « Après l'hibernation » : la phrase d'avant parle du Parcours Confiance et de « retrouver ta légèreté ». OK (l'écho avec la vanne 20 « 6 mois d'hibernation » est un clin d'œil, pas une répétition).
- Les quatre étiquettes ont des tournures distinctes (Pour / Avant de / En cas de / Après), donc pas de tic de répétition entre rangées.

Remarque hors périmètre : « Avant de sonner » (sonner à la porte) est la plus opaque des quatre. Elle était déjà là, je ne la note pas, mais c'est la plus faible si une seconde passe a lieu. GO.

## Texte 4 : extrait de secours du n°1

Texte jugé :
> Dans le dernier numéro, en soirée, on te lance : « Alors, t'as perdu ta langue ? »
> « J'ai essayé les objets trouvés, mais ils ferment à 18 h. Je repasse lundi. »

Vérification mot pour mot contre `numeros.json` n°1 (`corps`) :
- Pique : « Alors, t'as perdu ta langue ? » figure à l'identique dans le corps (Hugo la lance dans le salon de la coloc de Léa). Identique à l'objet du mail.
- Situation « en soirée » : le corps dit « Samedi soir, il pleut. Vous êtes huit dans le salon ». Exact, sans surpromesse.
- Réplique : « J'ai essayé les objets trouvés, mais ils ferment à 18 h. Je repasse lundi. » figure à l'identique dans la section « La joueuse » (même ponctuation, « 18 h » avec espace simple dans le JSON comme dans la constante `LETTRE_EXTRAITS`). Le contrôle automatique « réplique identique au corps » passera.
- Le texte n'invente rien : pas de prénom, pas de chute annoncée.

| Critère | Note | Remarque |
|---|---|---|
| Voix Alex orale | 9 | « on te lance » est parlé, concret, mieux que « une réponse joueuse » (étiquette de classement qui sonne rubrique). |
| Clarté en 5 s | 9 | Pique puis réponse : l'enchaînement logique (langue perdue / objets trouvés) fait comprendre sans étiquette que la 2e ligne est la réponse. |
| Exactitude | 10 | Voir vérification ci-dessus. |
| Enchaînement | 9 | La réplique seule sur sa ligne se lit comme la réponse. Deux blocs « » à la suite, mais le mécanisme de la vanne rend l'attribution évidente. |
| Vocabulaire persona | 9 | Aucun jargon. |
| Longueur / gabarit | 9 | Voir ci-dessous. |
| Tiret cadratin | 10 | Aucun (virgules et deux-points). |

Longueur : introduction 14 mots (le gabarit §3.2 plafonne à 12, l'étalon n°2 en fait 11) et réplique 14 mots (plafond 16). Écart nominal de 2 mots sur l'introduction. Il ne pèse pas dans le budget mobile : 14 mots, environ 80 caractères, tiennent sur 2 lignes à 12 px sur 358 px, comme l'étalon n°2 (67 caractères, déjà 2 lignes). La réplique tient sur 2 lignes à 14-15 px. Total environ 4 lignes pour un budget T6 + T7 de 100 px (16 + 84) : ça rentre. Le plafond de la spec UX (≤ 400 px) n'est donc pas franchi par ce texte. Réserve non bloquante : la règle de génération §3.2 (12 mots max) est dépassée de 2 mots par une entrée de secours écrite à la main. Si @qa mesure plus de 400 px à 390 px, la version à 12 mots est : « Dans le dernier numéro, on te lance : « Alors, t'as perdu ta langue ? » » (on perd seulement « en soirée », que la pique rend déjà évident). GO.

## Synthèse

Aucun NO-GO. Quatre textes au niveau, aucune note sous 9, zéro tiret cadratin ou demi-cadratin dans les textes jugés. Aucune réécriture requise. Deux améliorations facultatives (texte 2 : « Tester, c'est d'ailleurs ... » ; texte 4 : version à 12 mots si la mesure QA dépasse 400 px).
