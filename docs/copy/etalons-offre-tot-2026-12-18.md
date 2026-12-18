# Étalons candidats, encart « Tout ouvrir · 1,99 €/mois » dans les articles (18/12/2026)

Pour calibrage avec Thomas (P0 s8). Aucun texte n'est validé : ce sont des candidats, pas de déclinaison. Après choix : brief @copywriter, relecture à l'aveugle (P0 s18), puis @design.
Sources : `docs/ux/offre-tot-articles-v3-2026-12-18.md` §2 (rôles et longueurs), `docs/copy/etalons-conversion-chantiers-1-2-2026-12-12.md` (format), étalons validés le 12/12 (barre de ton), `apps/web/src/config/textes/cta-articles-accueil.ts` (`DEMO_VANNE`, `BLOC_FIN`), `offre.ts` (`OFFRE_NOM` = « Premium », `REASSURANCE_UNIQUE`), fiche offerte de janvier (`2027-01.json`, id `2027-01-06`, « Trois marches »).
Longueurs en caractères, espaces compris, comptées à la main (≈). Le bouton et la réassurance ne changent pas : le prix n'est répété nulle part.

## Ce qu'on peut dire de l'offre (constat dans le code)

- `BLOC_FIN.phrase` : « Premium ouvre le catalogue, les parcours et leurs exercices. » Donc « exercices », « parcours », « catalogue » sont vérifiés.
- Le carnet (situations, répliques) n'est pas cité dans cette phrase. L'étiquette et le lien le nomment : **à confirmer par Thomas que le carnet entier fait partie de « Tout ouvrir »** avant de promettre « toutes les répliques » (candidat 2A).
- Interdits respectés : pas de « gratuit » pour l'offre, pas de chiffre, pas de promesse de résultat.

---

## Étalon 1. Étiquette (≤ 20 caractères)

**Texte actuel** (28 caractères, trop long) : « Situation offerte ce mois-ci » (`DEMO_VANNE.surtitre`).

| | Proposition | Car. | Pourquoi |
|---|---|---|---|
| **A (recommandée)** | Le carnet du mois | 17 | Nomme le carnet comme le demande la spec, sans promesse. Durable : aucune réécriture chaque mois. |
| B | Carnet de répliques | 19 | Dit ce qu'on y trouve, mais « répliques » ressemble à une liste, moins à une situation. |
| C | Ta situation du mois | 20 | Plus proche de l'actuel et du tutoiement, mais ne nomme pas le carnet (le lecteur ne sait pas où le lien mène). |

## Étalon 2. Accroche (≤ 60 caractères, 2 lignes), article `repondre-moqueries-avec-humour`

Aucun texte actuel (le bloc actuel n'a pas d'accroche d'offre). Bénéfice relié au thème (se faire chambrer), « tout ouvrir » fusionné, même barre de ton que « Quand on te chambre, tu réponds quoi ? ».

| | Proposition | Car. | Pourquoi |
|---|---|---|---|
| A | Quand on te chambre, ouvre toutes les répliques | 47 | Reprend la question validée. Court. Dépend de la confirmation sur le carnet (« toutes »). |
| B | Muet quand on te chambre ? Tout ouvrir, exercices compris | 59 | Frustration du persona, avec un contenu vérifié (exercices). Un peu piquant : à valider. |
| **C (recommandée)** | Tout ouvrir et t'entraîner à répondre quand on te chambre | 57 | Fait du bouton le moyen d'un bénéfice (s'entraîner), sans promettre de résultat. Entièrement couvert par `BLOC_FIN.phrase`. |

**Formule à décliner** (C), sans les décliner : « Tout ouvrir et t'entraîner à [verbe du thème de l'article]. » (les 2 autres articles : exercices-developper-humour, citation-drole).

## Étalon 3. Aperçu de la fiche offerte (début réel de la situation, terminé sur la question)

Fiche réelle `2027-01-06` « Trois marches » : situation « Dans le salon, ton père monte sur un escabeau de trois marches pour décrocher l'étoile du sapin, et tu te tiens juste à côté. » ; il te dit « Tu me tiens l'escabeau, hein ? Je te fais confiance. » La réplique et le « pourquoi » ne sont pas montrés. Ordre de grandeur de la spec : 150 à 165 caractères, limite fixée au rendu.
**Texte actuel** : `DEMO_VANNE.situation` (accroche + « et on te lance : « … »») puis « Tu réponds quoi ? ».

| | Aperçu | Car. | Pourquoi |
|---|---|---|---|
| A | Ton père monte sur un escabeau pour décrocher l'étoile du sapin, et te lance : « Tu me tiens l'escabeau, hein ? Je te fais confiance. » Tu réponds quoi ? | ≈ 152 | Scène complète et phrase entière de la fiche. Dans la limite, une vraie question à la fin. |
| B | Dans le salon, ton père monte sur un escabeau pour décrocher l'étoile du sapin, et tu es à côté. « Tu me tiens l'escabeau, hein ? » Tu réponds quoi ? | ≈ 152 | Reprend mot pour mot l'accroche du JSON ; la phrase de « on te dit » est coupée. |
| **C (recommandée)** | Ton père sur l'escabeau pour décrocher l'étoile du sapin : « Tu me tiens l'escabeau, hein ? Je te fais confiance. » Tu réponds quoi ? | ≈ 132 | Marge de sécurité à 360 px, garde « Je te fais confiance », qui fait la chute de la fiche. |

## Étalon 4. Lien de sortie (≤ 30 caractères, vers la fiche offerte en entier)

**Texte actuel** : « Voir la réplique » (16, `DEMO_VANNE.bouton`).

| | Proposition | Car. | Pourquoi |
|---|---|---|---|
| **A (recommandée)** | Voir la réplique et l'exercice | 30 | Répond à « Tu réponds quoi ? » et dit que la fiche est entière (réplique + exercice existent dans le JSON). Pile à la limite. |
| B | Lire la fiche en entier | 23 | Claire mais neutre ; n'évoque pas la réponse. |
| C | Ouvrir la fiche offerte | 23 | Lève toute ambiguïté sur la gratuité de cette fiche, mais le mot « offerte » à côté d'une offre payante peut embrouiller. |

## Recommandation d'ensemble

1A « Le carnet du mois », 2C « Tout ouvrir et t'entraîner à répondre quand on te chambre », 3C (aperçu « Trois marches », 132 car.), 4A « Voir la réplique et l'exercice ». Une question à trancher : le carnet entier fait-il partie de « Tout ouvrir » (condition de 2A) ?
