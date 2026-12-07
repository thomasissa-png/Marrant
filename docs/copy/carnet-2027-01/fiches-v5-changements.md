# Carnet de janvier 2027 : changements v4 → v5

Source : `fiches-v4.json` (30 fiches) + `controle-v4-justesse.md` + `controle-v4-ia.md`. Sortie : `fiches-v5.json` (28 fiches). Aucune `reponse` modifiée (vérifié ligne à ligne contre la v4).
Fiches retirées : 2027-01-10 (neveux) et 2027-01-20 (places d'humoriste). Deux fiches neuves viendront d'une autre vague.

## Table ancien id → nouvel id et champs modifiés

| Ancien | Nouveau | Champs modifiés |
|---|---|---|
| 01 | 01 | exercice |
| 02 | 02 | aucun |
| 03 | 03 | pourquoi, exercice |
| 04 | 04 | aucun (garde l'unique « imaginaire ») |
| 05 | 05 | pourquoi |
| 06 | 06 | pourquoi |
| 07 | 07 | pourquoi |
| 08 | 08 | pourquoi, exercice |
| 09 | 09 | pourquoi |
| 10 | retirée | |
| 11 | 10 | situation, exercice |
| 12 | 11 | situation, exercice |
| 13 | 12 | exercice |
| 14 | 13 | aucun |
| 15 | 14 | accroche, situation, pourquoi |
| 16 | 15 | accroche, situation, pourquoi, exercice (fusion justesse + IA) |
| 17 | 16 | situation, pourquoi |
| 18 | 17 | pourquoi, exercice |
| 19 | 18 | situation, exercice (fusion justesse + IA) |
| 20 | retirée | |
| 21 | 19 | accroche, situation, pourquoi |
| 22 | 20 | exercice |
| 23 | 21 | exercice |
| 24 | 22 | pourquoi, exercice (fusion justesse + IA) |
| 25 | 23 | aucun |
| 26 | 24 | exercice |
| 27 | 25 | situation, exercice |
| 28 | 26 | accroche, situation, exercice |
| 29 | 27 | situation, onTeDit, pourquoi (fusion) |
| 30 | 28 | titre, pourquoi, exercice |

## Arbitrages

- **15 (ex-16), fusion** : « un mardi » (IA) + « bâille sans se cacher » à la place de l'agenda (justesse). Pourquoi : « Tu acceptes » et « La vaisselle peut attendre » supprimés, la dernière proposition est rattachée au sprint (plus de phrase de commentaire).
- **Écart avec la justesse** : elle demande « second souffle » dans la `reponse` de la 15. La `reponse` étant verrouillée, elle reste « deuxième souffle », et `pourquoi` et `exercice` gardent « deuxième » pour citer la réplique exacte. L'écho avec « la deuxième part » (fiche 16) subsiste donc, à trancher par Thomas si la règle des réponses peut être levée pour ce seul mot.
- **18 (ex-19), fusion** : décor « dans le club-house » (justesse), situation raccourcie (IA), exercice « papier sorti de ta poche » (justesse, plus court et évite « ticket » qui reviendrait avec les tickets de la fiche 05).
- **22 (ex-24), fusion** : « elle n'a pas bougé » rattaché à la phrase au lieu d'une phrase finale ; « en claquant des doigts » (justesse) ; « Passe à un ton sec » ; « date d'arrivée d'un locataire ».
- **27 (ex-29)** : phrase reçue passée à « C'était ici, en juillet » et `pourquoi` « Depuis juillet » (justesse), situation raccourcie et « Tu admets la dette et tu discutes le menu » (IA).
- **Hors contrôles, pour tenir le compteur « décors »** : exercice de la 28, « du regard vers le plafond » → « une crêpe qui monte » (le plafond était déjà dans l'exercice de la 05).
- **Non appliqué** : le correctif « imaginaire » de la 04 (justesse, hors périmètre). Le compteur autorise une occurrence ; la 04 la garde, comme le précise le contrôle IA.

## Compteurs

| Marqueur | Cible | v4 (30) | v5 (28) |
|---|---|---|---|
| Exercices commençant par « Dis « » | ≤ 9, max 2 de suite | 23 (série de 14) | 8 (+ la 02 en « Dis la première phrase » : 9) ; plus longue série : 2 (01-02 et 22-23) |
| Situations commençant par « Un + moment » | ≤ 6 | 15 | 5 (03, 05, 06, 13, 17) |
| dont « Un soir » | 1 | 5 | 1 (05) |
| « comme on » | ≤ 4 | 7 | 2 (05, 22) |
| « imaginaire » | ≤ 1 | 3 | 1 (04) |
| « On te demande » | 1 | 3 | 1 (05) |
| « le mot que / qu' » | 1 | 3 | 1 (05) |
| Phrase de commentaire en fin de `pourquoi` | 0 | 3 | 0 |
| Écho de formule ou de titre de novembre ou décembre | 0 | 6 | 0 |
| Décors répétés (agenda, gymnase, café + téléphone, plafond) | 0 | 4 | 0 (agenda : 03 ; gymnase : 14 ; café : 13 ; plafond : 05) |

## Contrôles techniques

- 28 fiches, ids 2027-01-01 à 2027-01-28 uniques et dans l'ordre ; une seule `offerte` (06, la selle).
- Aucune accroche au-dessus de 110 caractères ; zéro « — » et « – » (Grep).
- Les compteurs ont été vérifiés par Grep. Je n'ai pas de shell dans cette session : la validité JSON a été contrôlée par structure (28 `id`, 28 `reponse`, virgules et accolades relues), pas par un parseur. À passer dans `JSON.parse` avant intégration.
- Les fiches modifiées repassent une relecture à l'aveugle avant mise en ligne (règle d'or s18).
