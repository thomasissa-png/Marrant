# Méthode de production des carnets d'octobre et de novembre 2026 (retrouvée dans le dépôt)

Sources lues : `docs/copy/carnet-mensuel-etalons.md`, `docs/copy/carnet/` (octobre : `candidates-situations-*.md`, `critique-B.md`, `departage-2026-10.md`, `carnet-2026-10.md`), `docs/copy/carnet/novembre/` (candidates lots 1 à 3 et vague 2, critiques A et B par moitié, départages r1 à r3, `departage-2026-11.md`, packs de fiches à l'aveugle v1 à v4, réécritures v3 et v4, `verdicts-fiches/`), `project-context.md` (ligne de suites datées : « carnet de décembre avant le 30/11 »), schéma `apps/web/src/lib/carnet.ts`.
Non retrouvé : le texte exact des prompts donnés aux critiques et relecteurs (seuls leurs résultats et leur barre sont dans les fichiers), l'identité des relecteurs (le dépôt dit « critique A », « critique B », « 3 relecteurs » sans nom de modèle), et un GO écrit de Thomas sur les 5 étalons d'octobre (le fichier `carnet-mensuel-etalons.md` pose 3 questions Q1 à Q3 « à trancher par Thomas », leur réponse n'est pas consignée dans ce que j'ai lu). Je n'ai pas lu les 669 fichiers qui contiennent « carnet » ni l'historique git (pas d'accès à un shell dans cette session).

## 0. Cadrage (une fois)

- Décision Thomas du 03/10/2026 d'un carnet mensuel Premium (en-tête de `carnet.ts`).
- Format validé : fiche de 7 champs, environ 100 mots, UNE réplique et UNE sortie polie par fiche, un exercice à dire à voix haute (jamais de réplique à compléter), 30 fiches visibles d'un coup, rangées du moins tendu au plus tendu (`carnet-mensuel-etalons.md` §1 et §3). Le schéma actuel ajoute `titre`, `accroche` (≤ 110) et `offerte` (une seule par carnet).
- Règles de fond : le rire tombe sur le lecteur ou la situation, jamais sur la personne en face ; aucune remarque physique en vanne ; réplique inédite (jamais publiée dans un article, le catalogue ou les réseaux) ; tutoiement ; zéro tiret cadratin ; zéro statistique inventée.

## 1. Étalons calibrés avec Thomas (règle P0 s8)

5 fiches de référence soumises à Thomas avant toute production en masse (`carnet-mensuel-etalons.md`). Pour décembre : `etalons-v1.md` (ce dossier).

## 2. Production des situations et des candidates

- Octobre : 15 situations (S1 à S15), candidates en deux fichiers (`candidates-situations-1-8.md`, `9-15.md`), puis une vague 2 pour S14 (25 candidates) quand la première n'a rien donné au niveau.
- Novembre : 30 situations en 3 lots (lot 1 soirée et boulot ; lots 2 et 3 amis, famille, sport, commerçants, transports, voisins, rencontres, couple), 10 situations par lot, 12 candidates par situation, soit 360 candidates numérotées globalement, avec une vague 2 de 32 candidates pour la situation « l'âge » qui n'avait rien donné (remplacée par la photo de la carte de vœux).
- Chaque situation précise son type : chambrage (« On te dit » est une pique adressée au lecteur) ou question piège. Novembre : 8 situations de chambrage sur 10 dans le lot 1, pour fournir des candidates à la fiche offerte.
- Rendement mesuré en s14 : environ 14 % de répliques au niveau sur un lot départagé, environ 5 % sur le lot des articles. D'où l'ordre de grandeur de 215 à 600 candidates pour 30 fiches (calcul du fichier étalons).

## 3. Critique indépendante à l'aveugle (2 critiques)

- Deux critiques, A et B, qui voient les candidates mélangées (numéros aveugles, origine cachée), par moitié de carnet en novembre.
- Pour chaque candidate : note `=` (au niveau ET jamais entendue) ou `<` (tous les autres cas), mention « connue » (non, proche, oui) et un motif court. Doute = `<`. Chaque critique désigne aussi la meilleure réplique par situation.
- **Barre** : octobre, « `=` seulement si niveau étalons ET jamais entendue » (formulation du fondateur, `critique-B.md`) ; novembre, la barre devient les 15 répliques retenues en octobre (`critique-A-moitie1.md`). Niveau de référence permanent : « J'ai dit à Alexa de me raconter une blague. Elle m'a lu mon historique de recherches. » (`docs/copy/ton-alex.md`).
- Critères de refus (charte s11 §3) : calembour phonétique, constat ou dramatisation sans retournement, vanne de comptoir ou de tonton, chute plus longue que le setup, même amorce qu'une autre vanne, moquerie d'un groupe ; en plus, motifs récurrents des critiques : image qui ne passe pas à l'oral, trop long à dire, chute expliquée, trope connu, logique contestable.

## 4. Départage

- Consensus A et B sur une même candidate : retenue sans discussion (octobre : 5 consensus ; novembre : 16 situations sur 30).
- Désaccord : départage par 3 relecteurs indépendants, 2 avis sur 3 retiennent (octobre : départage orchestrateur à 2 avis sur 3 ; novembre : `departage-r1` à `r3`, 13 situations disputées). Une réplique par situation. Réserve validée gardée de côté.
- Situation sans réplique au niveau : vague 2 de nouvelles candidates sur la même situation ou une variante, de nouveau critiquée à l'aveugle (S14 octobre, S26 novembre).
- Résultat consigné dans `departage-AAAA-MM.md` : situation, numéro aveugle, origine, réplique retenue.

## 5. Rédaction des fiches autour de la réplique retenue

Situation, « Pourquoi », sortie polie, exercice, accroche, rédigés autour de la réplique et du « On te dit » qui restent mot pour mot ceux du départage. Règles du « pourquoi » (dérivées des verdicts) : expliquer la mécanique sans redire la chute, nommer le mot qui porte le rire, dire sur qui il tombe, pas de superlatif gratuit, pas de moule répété d'une fiche à l'autre (« c'est ce calme qui fait la chute »). La sortie polie ne contredit pas la réplique et n'invente aucun fait.

## 6. Relecture à l'aveugle des fiches rédigées

- 3 relecteurs par passe, trois angles : justesse (logique, mécanique, faits), abonné lisant sur téléphone (clarté, longueur), sceptique de l'écriture IA (tics, moules, signature).
- Note de 1 à 10 par fiche, 10 = publiable telle quelle ; retouches mot pour mot proposées par les relecteurs, appliquées, nouvelle passe.
- Novembre : 5 passes (v1 environ 7,5 sur 10 de moyenne, v2 9,0 à 9,3, v3 9,3 à 9,5, v4 9,9, v5 les 6 dernières à 10). **Barre de sortie : 30 fiches sur 30 à 10/10/10** avant dépôt. Règle d'or du dépôt (P0 s18) : un contenu sous la barre ne se remet jamais en ligne, une version corrigée repasse la relecture à l'aveugle.
- Contrôles de moules en fin de passe (pauses dans les exercices, sorties polies en forme de question, « Enregistre-toi », clausule « comme... »), vérification des erreurs de fait (ex. 2026-11-25, « aux points » = décision des juges), zéro tiret cadratin.

## 7. Qui valide

- Production et critiques : agents (copywriter pour les candidates et fiches, critiques et relecteurs indépendants, orchestrateur pour le départage).
- Thomas : calibre les étalons (P0 s8), reçoit le brouillon final (`carnet-2026-10.md` : « brouillon pour relecture Thomas »), tranche les points laissés (novembre : 2026-11-18, prémisse de l'heure d'été, gardée par défaut), choisit ou confirme la fiche offerte (novembre : 2026-11-10, le gratin, proposée sur consensus A et B).
- Mise en ligne : JSON déposé dans `apps/web/src/data/carnet/AAAA-MM.json` (schéma zod validé au build, fichier invalide écarté en silence côté site), documenté dans `REPLIT_ACTIONS.md`, pre-commit code et CI verte. Un mois n'est visible qu'une fois commencé (heure de Paris), et la page d'abonnement et les encarts d'articles ne montrent rien d'un mois sans carnet ni sans `accroche` sur la fiche offerte.

## 8. À propos de décembre

- Le calendrier prévoyait « carnet de décembre avant le 30/11 » (`project-context.md`). Le fichier n'existe pas au 07/12.
- Étape 1 faite (5 étalons, `etalons-v1.md`). Reste : calibrage avec Thomas, génération des 25 situations restantes avec 12 candidates chacune (soit au moins 360 candidates avec les 5 déjà posées), critiques A et B à l'aveugle avec comme barre les répliques d'octobre et de novembre au niveau, départage, vague 2 si besoin, fiches, 5 passes de relecture à 3 relecteurs, dépôt du JSON.
- Dédoublonnage obligatoire : octobre et novembre (60 situations), articles, catalogue de vannes, planning social.
- Écart constaté, non investigué : pour trois fiches de novembre, la réplique du JSON diffère du tableau `departage-2026-11.md` (2026-11-22 « On m'a dit à bientôt... » contre « Je passe devant tous les jours, en bus » ; 2026-11-27 « J'étais là à Pâques » contre « Je suis venu à Pâques » ; 2026-11-30 « Depuis qu'on a commandé » contre « Depuis que je suis assis »). Les fiches ont été réécrites pour les passes v2 à v5, probablement avec accord de Thomas, mais le fichier de départage dit que la réplique n'a jamais été modifiée. À vérifier avant de s'en servir comme référence de procédure.
