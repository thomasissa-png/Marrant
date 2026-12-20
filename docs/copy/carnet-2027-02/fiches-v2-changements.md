# Carnet de février 2027 : changements v1 vers v2

Fichier produit : `docs/copy/carnet-2027-02/fiches-v2.json`. Sources : J = `controle-v1-justesse.md`, IA = `controle-v1-ia.md`, fusion = les deux rapports touchent le champ (fond de J, forme de IA, une seule version finale), hors rapport = ajustement du rédacteur pour tenir une règle (le `pourquoi` nomme le mot détourné, ou une longueur). Aucune `reponse` touchée (comparaison ligne à ligne avec v1 : 30 sur 30 identiques).

## Par fiche

| Fiche | Champs changés | Source |
|---|---|---|
| Intro | `intro` | fusion (J : plus de « on te tend », affichette qui ne tient pas ; IA : plus d'énumération en trois temps). Deux éléments, « on pose une pièce près de ta poêle » (J) et « pas de cadeau » (J), frigo retiré |
| 01 | `accroche`, `situation`, `pourquoi`, `exercice` : IA. `siTendu` : J. `pourquoi` reprend aussi « deviner » (mot détourné) | IA + J + hors rapport (mot) |
| 02 | `exercice` : J. `pourquoi` : IA, plus « toute l'année » entre guillemets | fusion (pourquoi) + J |
| 03 | `accroche` raccourcie (hors rapport, 103 caractères). `situation`, `exercice` : IA. `siTendu` : J. `exercice` ne cite plus la réponse au masculin | IA + J + hors rapport |
| 04 | `accroche`, `situation` : fusion (J : raison de porter les sacs jeudi ; IA : ne pas dévoiler l'économie). `pourquoi` : IA, plus « économiser » entre guillemets | fusion + IA |
| 05 | `exercice` : IA. `pourquoi` : « se dit « contagieux » » (mot détourné) | IA + hors rapport |
| 06 | `pourquoi` : IA | IA |
| 07 | `pourquoi` : fusion (J : plus de contresens sur ce qui varie ; IA : ouverture sans « fait X, et tu »), ajout de « on ne transpire pas ». `exercice` : IA | fusion + IA |
| 08 | `accroche` raccourcie (hors rapport, 104 caractères). `pourquoi` : J, reformulé pour ne pas ouvrir sur « le pharmacien fait X, et tu » | fusion + hors rapport |
| 09 | `pourquoi` : « en congé » devient « en vacances » (mot détourné) | hors rapport |
| 10 | `titre`, `accroche`, `situation`, `pourquoi` : IA. `onTeDit`, `siTendu` : J. `exercice` : fusion (IA : devant toi ; J : feu imaginaire en face) | fusion + IA + J |
| 11 | `pourquoi` : J | J |
| 12 | `accroche` : IA. `exercice` : J | IA + J |
| 13 | `situation` : IA. `pourquoi` : IA, plus « demain » entre guillemets (mot détourné) | IA + hors rapport |
| 14 | `titre`, `accroche`, `situation` : IA | IA |
| 15 | `accroche`, `situation` : IA | IA |
| 16 | `pourquoi` : J, remanié pour ne pas ouvrir sur « ta collègue demande X, et tu » | J + hors rapport |
| 17 | `pourquoi` : fusion (J : « pression » nommé, plus de « contrôle technique » ; IA : plus d'ouverture « Ton père te demande »). `exercice` : IA | fusion + IA |
| 18 | aucun | |
| 19 | `pourquoi` : IA, ouverture sur « les « trois fois » de la chute » (mot détourné). `exercice` : IA | IA + hors rapport |
| 20 | `accroche` raccourcie (hors rapport, 102 caractères). `situation`, `exercice` : IA. `pourquoi` : IA, ouverture sur « Retrouvé » (mot détourné) | IA + hors rapport |
| 21 | `accroche`, `exercice` : fusion J et IA (même correction de fond). `pourquoi` : IA, avec « économise » entre guillemets | fusion + IA |
| 22 | `accroche`, `situation`, `exercice` : IA. `pourquoi` : « bulletin » devient « la météo » (mot détourné) | IA + hors rapport |
| 23 | `accroche`, `situation`, `pourquoi` : IA. `siTendu`, `exercice` : J | IA + J |
| 24 | `accroche` : IA, mais « sur la porte du frigo » au lieu de « sur le frigo » (la situation et J disent « porte »). `pourquoi` : IA, avec « sans nom » entre guillemets | IA + hors rapport |
| 25 | `pourquoi` : fusion (J : plus de genre, dernière phrase claire, « tiré du sommeil » ; IA : plus d'ouverture « On te demande », plus de maxime). `apercu` : J (« attrape son téléphone ») | fusion + J |
| 26 | `pourquoi` : IA, avec « méchant » entre guillemets | IA + hors rapport |
| 27 | `accroche`, `exercice` : IA. `pourquoi` : fusion (J : tu n'as pas écouté le vocal ; IA : plus de « ni écrit ni appelé » en clôture, plus de phrase qui commente) | fusion + IA |
| 28 | `exercice` : IA | IA |
| 29 | `contexte` : « amis ». `situation` : IA. `pourquoi` : IA, avec « neuf heures dix » (mot détourné) | J + IA + hors rapport |
| 30 | `titre`, `pourquoi` : IA | IA |

## Comptages mesurés sur fiches-v2.json

Mesures par recherche d'expressions régulières sur le fichier (longueurs, ouvertures, mots), et lecture fiche par fiche pour le moule des exercices.

| Critère | Cible | Obtenu | Détail |
|---|---|---|---|
| Exercices au moule « geste, puis Dis…, puis changement sur la suite » | ≤ 16 | **16** | 02, 04, 06, 08, 11, 12, 13, 14, 15, 16, 18, 23, 24, 25, 29, 30. Hors moule : 14 |
| Exercices qui ouvrent sur « Dis » | n.c. | 4 | 01, 07, 17, 28 |
| Exercices qui ouvrent sur un complément de circonstance | n.c. | 6 | 03, 05, 19, 21, 22, 27 |
| Exercices qui ouvrent sur « Prends » | n.c. | 4 | 04, 08, 11, 15 |
| Rôles de métier en fin d'exercice | ≤ 3 | **3** | 06 notaire, 24 directeur des ressources humaines, 26 témoin |
| `pourquoi` ouverts sur « [interlocuteur] fait X, et tu… » | ≤ 5 | **4** (5 en comptant 19) | 02, 03, 05, 22 ; 19 ouvre sur un complément, pas sur un interlocuteur |
| Accroches qui ouvrent sur un jour de la semaine | ≤ 7 | **7** | 01, 04, 06, 07, 13, 20, 28 |
| Accroches de plus de 100 caractères | ≤ 5 | **1** | 16 (106) |
| Situations de plus de 190 caractères | ≤ 1 | **1** | 02 (environ 205) |
| `apercu` 25 | ≤ 140, fin comme janvier | OK | environ 135 caractères, finit par « Tu réponds quoi ? » ; il ne contient aucune apostrophe, donc rien à courber |
| Tirets cadratin ou demi-cadratin, « devient / devenu » | 0 | 0 | recherche sur tout le fichier |
| Dates complètes dans une `situation` | n.c. | 3 | 04, 14, 28 |

## Corrections non appliquées telles quelles (avec la raison)

1. **J, 04 `accroche`** : « pour te montrer ses achats des soldes » fait 101 caractères. Raccourci en « pour te montrer ses soldes ».
2. **IA, 04 `situation`** : suppression de toute la seconde phrase. Gardée sous une autre forme (« Les soldes ont fini mardi, et il vient te montrer ses achats, l'air ravi »), parce que J exige une raison de porter les sacs jeudi. L'économie n'est plus dévoilée.
3. **J, 10 `situation`** (« Mercredi 10 février, 18 h ») : écartée au profit d'IA (« Un soir de février, vers 18 h »). Les deux rapports refusent la parenthèse ; IA refuse en plus la date gratuite, et l'heure suffit à la chute.
4. **IA, 24 `accroche`** (« sur le frigo ») : devient « sur la porte du frigo », pour rester d'accord avec la `situation` (« sur la porte ») et avec J (l'affichette est collée, pas posée sur le frigo).
5. **IA, 03 `exercice`** : la citation « Je suis cultivé comme mon balcon » n'est pas reprise, parce qu'elle attribue le masculin à « tu ». Remplacée par « la première moitié ».
6. **IA, 25 `pourquoi`** : « juste après la sonnerie » remplacé par « une minute après la sonnerie » (J, et la réplique dit 6 h 31 pour une sonnerie à 6 h 30). « Quand elle t'aura tiré du sommeil » (J) est conservé.
7. **IA, `intro`** (« on te glisse une pièce… on te propose de ne rien s'offrir le 14 ») : non reprise telle quelle, parce que « on te glisse » garde le tic de janvier (« on te… ») que J relevait et que « ne rien s'offrir » reformule mal le « pas de cadeau » de la fiche 06. Version fusionnée à deux éléments.
8. **J, 29 `contexte`** : appliquée (« amis »). Réserve pour @fullstack : si le type `contexte` du site est une liste fermée, « amis » y est déjà.
9. **Signalements de J sur les réponses verrouillées** (03 réponse au masculin, 16 et 23 deux réorganisations dans le mois, 04 et 21 deux « j'ai économisé ») : non traitables ici, les `reponse` sont verrouillées. À arbitrer par le fondateur.
10. **Point d'IA pour @fullstack** : les ids `2027-02-29` et `2027-02-30` ressemblent à des dates inexistantes (février 2027 a 28 jours). Je n'y ai pas touché ; à vérifier avant intégration (tri, fiche du jour, sitemap).

## Ajustements hors rapports (pour tenir « le `pourquoi` nomme le mot détourné » et les longueurs)

`pourquoi` de 01 (« deviner »), 04 (« économiser »), 05 (« contagieux »), 07 (« on ne transpire pas »), 09 (« vacances »), 13 (« demain »), 19 (« trois fois »), 20 (« Retrouvé »), 21 (« économise »), 22 (« la météo »), 24 (« sans nom »), 26 (« méchant »), 29 (« neuf heures dix »), 25 (« Ça ne te dérange pas ? »). `accroche` de 03, 08, 20 raccourcies sous 100 caractères.

La v2 doit repasser la relecture à l'aveugle avant mise en ligne (règle d'or s18).
