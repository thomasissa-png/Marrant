# Carnet de février 2027 : changements v4 vers v5

Sources : `controle-v4-justesse.md` (J) et `controle-v4-ia.md` (IA). Les 30 `reponse` et `onTeDit` sont identiques à la v4 (vérifié par comparaison des lignes). Zéro tiret cadratin ou demi-cadratin, zéro « devient / devenu ». Aucun accord sur « tu » ajouté.

## Changements par fiche

| Fiche | Champs changés | Source |
|---|---|---|
| 02 | siTendu (« Je la tiens bien. Passe-moi l'assiette, la crêpe va sauter. »), évite la redite avec la Chandeleur de janvier et retire un « Merci » | IA, option |
| 09 | siTendu (« Volontiers, ... ») | IA |
| 08 | exercice (« avec un zèle exemplaire » à la place de « en bon élève ») | J + IA (conflit réglé) |
| 11 | titre (« La tête dans l'embrasure »), siTendu (sans « Merci ») | IA |
| 12 | exercice (« laisse un silence avant « blanc cassé », le temps de peser un détail capital ») | IA |
| 13 | situation, pourquoi (fin : « sur un tuyau d'initié ») | IA + J |
| 14 | titre (« Le sourire en coin »), situation, pourquoi, exercice | IA |
| 15 | situation, pourquoi | IA |
| 16 | accroche, situation (« Près de l'imprimante » au lieu de « photocopieuse », voir écarts) | IA |
| 17 | titre (« Départ à la montagne »), siTendu | IA |
| 19 | titre (« Le voisin à la rampe »), situation, exercice, siTendu | IA |
| 20 | situation, pourquoi | IA |
| 21 | accroche, situation, siTendu (« Bien joué. ») | IA |
| 22 | titre (« Devant le restaurant »), situation, exercice | IA |
| 24 | titre (« L'affichette du frigo »), pourquoi, exercice, siTendu (« Bien noté. ») | J + IA |
| 28 | situation, pourquoi, exercice, siTendu | IA |
| 29 | accroche | IA |
| 30 | titre (« Le coiffeur du quartier »), exercice | IA |

Fiches inchangées : intro, 01, 03, 04, 05, 06, 07, 10, 18, 23, 25, 26, 27. Aucun champ `id`, `contexte`, `apercu`, `offerte` modifié.

### Conflits réglés
- **08 exercice** : « d'un ton appliqué » (J) aurait ajouté une indication de ton. Retenu : « dis « Matin et soir, d'accord » avec un zèle exemplaire ». Pas d'accord sur « tu », pas de « d'un ton / d'une voix », pas de « comme ».
- **13 pourquoi** : ouverture anti-IA (« Des roses qui ignorent encore leur hausse... », sans mot cité dès la 1re phrase) + fin de J (« sur un tuyau d'initié »). Phrase de fin : « La fleuriste t'a soufflé l'information elle-même, et tu achètes sur un tuyau d'initié. »
- **24 titre** : « L'affichette du frigo » (nomme la situation, jamais le pot).

## Comptages après corrections (recomptés sur fiches-v5.json)

| Tic | v4 | v5 | Barre (janv. / déc.) |
|---|---|---|---|
| Situations ouvertes sur un fragment sans verbe | 18 | **10** (02, 03, 06, 07, 09, 10, 18, 23, 26, 29) | 10 / 6 : égal à janvier |
| Titres « Le + nom + participe/adjectif » | 6 | **2** (01, 06) | 2 |
| Titres « Le X du / de la Y » | 11 | 11 | 9 / 13 |
| Titres qui révèlent la chute | 2 | 0 | 0 |
| siTendu ouverts par « Merci » | 7 | **3** (01, 05, 08) | 4 |
| siTendu ouverts par « Oui » | 6 | **4** (07, 22, 23, 30) | 4 |
| siTendu « Avec plaisir » / « Bravo » | 2 / 2 | 1 / 1 | 1 / 0 |
| Exercices avec indication de ton (« d'un ton », « d'une voix », « sur le ton », « d'un air ») | 13 | **11** (03, 06, 07, 18, 19, 21, 24, 25, 26, 27, 29) | 11 |
| dont « d'un ton » seul | 6 | 4 (19, 21, 24, 26) | 6 |
| Exercices avec repère « sur « X » » | 13 | **10** (03, 09, 10, 13, 15, 17, 20, 22, 25, 29) | 10 |
| Exercices commençant par « Dis » | 5 | 4 (01, 07, 14, 17) | 6 |
| 2e phrase d'exercice ouverte par « Pour la suite / la fin » | 4 | **2** (01, 23) | 2 |
| « Face à un miroir » en ouverture d'exercice | 2 | 1 (30) | 1 |
| « comme » dans les exercices (fiches, recompte à la main) | 16 | 14 | 13 / 18 |
| `pourquoi` qui cite un mot de la phrase reçue dès la 1re phrase | 9 | **7** (01, 03, 11, 12, 17, 18, 26) | 7 |
| `pourquoi` ouvert sur « [Interlocuteur] + verbe, et tu... » | 4 | **2** (02, 03) | 2 |
| `pourquoi` qui nomme le mécanisme (« au mot », « au pied de la lettre »...) | 5 | **3** (03, 11, 18) | 3 |
| `pourquoi` ouvert en « Tu + verbe » | 7 | 5 (05, 11, 12, 23, 27) | 8 |
| « palier » dans la fiche 14 | 5 | 2 (situation, reponse verrouillée) | |
| Plus longue accroche (caractères, approx.) | 110 | ~100 (02) ; 02-29 : ~97 | 105 |

Les 8 situations fondues (13, 14, 15, 19, 20, 21, 22, 28) ont toutes un verbe dans la première proposition. Les comptages « Fragment » et « Merci/Oui » sont égaux ou sous la barre de janvier ou de décembre.

## Corrections non appliquées ou modifiées
- **02-16 « photocopieuse »** : remplacé par « Près de l'imprimante » (accroche et situation). Raison : la `pourquoi` de 02-11 parle déjà de « photocopieur », ce qui aurait créé un nouvel écho de mot. Même structure, aucune autre différence avec la correction IA.
- **08 exercice** et **13 pourquoi** : formulations ci-dessus (conflit entre J et IA).
- Toutes les autres corrections IA et J sont appliquées à l'identique.

## Points d'attention (non corrigés, hors périmètre)
- **02-15** : l'accroche (« Dans le hall du cinéma, dix minutes avant la séance, ton ami te montre une cagnotte ») et la nouvelle situation se recouvrent presque mot pour mot. Reprise exacte de la correction IA, à surveiller à la relecture.
- **02-22** : le titre « Devant le restaurant » reprend les trois premiers mots de l'accroche.
- **02-17** : le titre « Départ à la montagne » reprend le début de l'accroche et de la situation.
- **Identifiants 2027-02-29 et 2027-02-30** : février 2027 compte 28 jours. À faire vérifier par @fullstack avant publication si un composant lit l'`id` comme une date.
- **Intro** : même gabarit qu'en janvier et décembre. Changer de structure pour mars.
