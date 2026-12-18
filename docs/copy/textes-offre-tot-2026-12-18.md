# Textes de l'offre placée tôt : accroches et aperçu de décembre (18/12/2026)

[Framework : PAS court (problème nommé par le thème, issue = tout ouvrir et s'entraîner)] [Conscience : Problem-Aware, lecteur en pleine lecture d'un article sur le thème]

Étalons validés par Thomas le 18/12 (non modifiés) : étiquette « Le carnet du mois » ; accroche de `repondre-moqueries-avec-humour` ; aperçu de janvier ; lien « Voir la réplique et l'exercice ». Spec : `docs/ux/offre-tot-articles-v3-2026-12-18.md` §2. Formule : « Tout ouvrir et t'entraîner à [verbe du thème] », 60 caractères au plus, 2 lignes.

Promesse tenue par l'offre (BLOC_FIN.phrase) : le catalogue, les parcours et leurs exercices. Aucune accroche ne promet autre chose (pas de « citations en plus », pas de résultat chiffré). Prix absent des textes (bouton seul).

## 1. Accroches

### exercices-developper-humour
Source : titre « 10 exercices pour développer ton humour », introduction (« Tu veux devenir plus drôle... 10 exercices concrets, classés par difficulté »), H2 « Niveau débutant / intermédiaire / ... ».

1. **Recommandée** : « Tout ouvrir et t’entraîner à développer ton humour » (50 caractères). Reprend le verbe du titre, aucun terme nouveau.
2. « Tout ouvrir et t’entraîner à faire rire pour de vrai » (52 caractères). Plus parlante, moins reliée au titre.

### citation-drole
Source : titre « Citation drôle : 40 perles à ressortir au bon moment » (capture 390 px, texte des H2 peu lisible, donc seul le titre sert de base). L'offre ne contient pas de citations : l'accroche parle de s'entraîner à les placer, pas d'en recevoir.

1. **Recommandée** : « Tout ouvrir et t’entraîner à sortir la bonne citation » (53 caractères).
2. « Tout ouvrir et t’entraîner à ressortir la bonne citation » (56 caractères). Écho du titre, mais proche de la limite (risque de 3 lignes à 360 px, à mesurer en préversion).

## 2. Aperçu de la fiche offerte de décembre 2026 (fiche 2026-12-01 « La promesse sur le trottoir »)

Forme de janvier : scène raccourcie, deux-points, phrase reçue entre guillemets, « Tu réponds quoi ? ». Plafond 140.

« Sur le trottoir, un ami que tu n’as pas vu depuis des mois te serre l’épaule : « On se voit avant les fêtes, hein ? » Tu réponds quoi ? » (135 caractères)

Fidèle à `accroche` et `onTeDit` de la fiche, sans la réponse. À copier dans le champ `apercu` de 2026-12-01 (le test Jest de la spec §2 vérifie « ? » final et la longueur).

## 3. Récapitulatif

| Élément | Article ou mois | Texte | Caractères |
|---|---|---|---|
| Accroche recommandée | exercices-developper-humour | Tout ouvrir et t’entraîner à développer ton humour | 50 |
| Accroche alternative | exercices-developper-humour | Tout ouvrir et t’entraîner à faire rire pour de vrai | 52 |
| Accroche recommandée | citation-drole | Tout ouvrir et t’entraîner à sortir la bonne citation | 53 |
| Accroche alternative | citation-drole | Tout ouvrir et t’entraîner à ressortir la bonne citation | 56 |
| Aperçu | décembre 2026 (2026-12-01) | Sur le trottoir, un ami que tu n’as pas vu depuis des mois te serre l’épaule : « On se voit avant les fêtes, hein ? » Tu réponds quoi ? | 135 |

Comptes faits à la main, espaces et apostrophes typographiques compris (aucun outil d'exécution disponible dans cette session) : à recouper par le test Jest et la mesure au rendu à 360 et 390 px.

## Handoff -> session principale
- Fichier : `docs/copy/textes-offre-tot-2026-12-18.md`. Objections traitées : « c'est quoi le carnet » (étiquette), « qu'est-ce que j'ouvre » (formule alignée sur BLOC_FIN.phrase).
- Point d'attention : textes de citation-drole fondés sur le titre seul (H2 non lisibles sur la capture).

## Textes finaux après deux relectures à l'aveugle (18/12, session principale)

Relecture 1 : `docs/reviews/relecture-aveugle-offre-tot-2026-12-18.md` ; relecture 2, autre instance, sans lire la 1 : `docs/reviews/relecture-aveugle-2-offre-tot-2026-12-18.md`. Les deux relecteurs retiennent les mêmes textes. Comptes vérifiés par script (Python `len`).

| Élément | Article ou mois | Texte final | Car. |
|---|---|---|---|
| Accroche | exercices-developper-humour | Tout ouvrir et t’entraîner à faire rire pour de vrai | 52 |
| Accroche | citation-drole | Tout ouvrir et t’entraîner à trouver tes propres répliques | 58 |
| Aperçu | décembre 2026 (2026-12-01) | Sur le trottoir, un ami pas vu depuis des mois te serre l’épaule en repartant : « On se voit avant les fêtes, hein ? » Tu réponds quoi ? | 136 |

Écartés : « … développer ton humour » (répète le titre), « … sortir / ressortir la bonne citation » (promet des citations, l'offre contient des répliques et des exercices), aperçu sans « en repartant » (perd le comique de la promesse vague).
Apostrophe : typographique (’) dans tout le bloc, comme le corps et les H2 des articles en production ; les étalons validés de Thomas sont recopiés avec ’ à l'identique sinon.
