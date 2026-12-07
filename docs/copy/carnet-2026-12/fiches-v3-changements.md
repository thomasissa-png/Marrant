# Carnet de décembre 2026 : v2 vers v3

Sources : `controle-v2-justesse.md` (J) et `controle-v2-ia.md` (IA). Les `reponse` sont identiques à la v2 (aucune modification). Champs non signalés intacts, sauf deux ajustements hors contrôle listés en fin de document (16 exercice, 30 pourquoi), nécessaires pour atteindre les plafonds.

## Champs modifiés par fiche

| Fiche | Champs modifiés | Source |
|---|---|---|
| 01 | siTendu, exercice | J, IA |
| 02 | pourquoi, exercice | pourquoi fusionné (fond J : « chez toi », se décaler ; forme IA : plus de « On te demande X, tu réponds Y », « déjà » retiré) ; exercice IA |
| 03 | pourquoi | IA |
| 04 | pourquoi, exercice | pourquoi fusionné (fond J : « faute préférée » suppose plusieurs fautes ; chiot supprimé comme en IA, plus de « Tu acceptes ») ; exercice IA |
| 05 | pourquoi | J (le « déjà » demandé par IA disparaît avec la phrase réécrite) |
| 06 | pourquoi, exercice | pourquoi fusionné (forme IA, fond J : le plafond apprend qu'on peut dépenser le double) ; exercice fusionné (forme IA, « sept » à mi-voix de J) |
| 07 | exercice | IA |
| 08 | pourquoi, exercice | IA |
| 09 | pourquoi, exercice | IA |
| 10 | accroche, siTendu, pourquoi, exercice | accroche et siTendu J ; pourquoi et exercice IA |
| 11 | siTendu | J |
| 12 | pourquoi | IA |
| 13 | pourquoi, exercice | IA |
| 14 | pourquoi, exercice | IA |
| 16 | pourquoi, exercice | pourquoi IA ; exercice : ajustement hors contrôle (voir fin) |
| 17 | pourquoi, exercice | pourquoi fusionné (fond J : visage contre tout le reste ; forme IA : plus de « Dans la bouche », plus d'antithèse « croyait ») ; exercice IA |
| 18 | exercice | IA |
| 19 | pourquoi | IA |
| 20 | pourquoi | IA |
| 21 | titre | J (« Le toast malgré tout ») |
| 22 | pourquoi, exercice | IA |
| 24 | pourquoi | IA |
| 25 | pourquoi, exercice | pourquoi J ; exercice IA |
| 26 | pourquoi | IA |
| 28 | titre, pourquoi, exercice, siTendu | titre J (« Les bonnes résolutions ») ; reste IA |
| 29 | siTendu | J |
| 30 | pourquoi, siTendu, exercice | siTendu J ; pourquoi et exercice IA (+ retrait de « déjà », voir fin) |
| 15, 23, 27 | aucun | |

Fiches sans aucun changement : 15, 23, 27. Les ids, `offerte` (01 seule), `contexte`, `situation`, `onTeDit` sont inchangés partout (seule l'`accroche` de la 10 a bougé).

## Compteurs avant / après

| Tic | Plafond | v2 | v3 |
|---|---|---|---|
| Exercice sur le moule « geste, puis réplique sur / avant « X » » | 12 | 26 | **12** (03, 05, 11, 12, 20 à 27) |
| `pourquoi` qui finit sur la réaction de l'interlocuteur | 8 | 20 | **7** (01, 05, 07, 11, 15, 18, 21) |
| Antithèse « X croyait / voulait…, il… » | 1 | 4 (07, 16, 22, 26) | **1** (07) |
| « en appuyant sur » | 2 | 6 | **1** (23) |
| « comme pour » | 2 | 5 | **2** (12, 21) |
| « n'a plus qu'à » | 2 | 2 (09, 13) | **0** |
| « Tu parles de X comme d'un Y » | 2 | 3 (03, 12, 28) | **1** (28) |
| « déjà » dans les `pourquoi` | 3 | 7 | **3** (18, 27, 29) |

Autres compteurs IA, indicatifs : « en ralentissant sur » 3 vers 1 (20) ; « marque un temps » 3 vers 1 (03) ; exercices à trois gestes ou plus avant de parler 4 vers 0 ; « Dans la bouche d'un… » 1 vers 0 ; « au pied de la lettre » supprimé (24), « à la lettre » reste en 21 seule.

Vérifications : JSON relu, 30 fiches, ids identiques, une seule `offerte` (01), toutes accroches sous 110 caractères (la plus longue : 07, environ 103), zéro « — » et « – » (recherche sur le fichier), `reponse` recopiées à l'identique de la v2. Les compteurs ont été établis à la main et recoupés par recherche textuelle (« comme pour », « appuyant sur », « déjà » dans les `pourquoi`, « n'a plus qu'à ») ; aucun script n'a pu être exécuté dans cet environnement.

## Deux ajustements hors « après » des contrôles

Les contrôles laissaient 3 « comme pour » (12, 16, 21) et 4 « déjà » dans les `pourquoi` (18, 27, 29, 30) après application, au-dessus des plafonds demandés.
- **16, exercice** : « comme pour remettre un prix » devient « comme on remet un prix ». Même sens, mot visé « plus organisé » conservé.
- **30, pourquoi** : « tu as déjà fini ta nuit par terre » devient « tu as fini une nuit par terre ». Le reste suit l'« après » IA.

## Points à connaître

- Fiche 21 : le titre change, mais `pourquoi`, `exercice` et `siTendu` restent ceux de la v2 (IA les jugeait à 10).
- Fiche 02 : le `pourquoi` fusionné garde la consigne de J (se décaler en la disant, pour ne pas gêner la personne qui veut descendre).
- Remarque IA non appliquée (hors périmètre demandé) : `intro` « pour toutes les tables de décembre », piste « pour tout le mois ».
- Après application, J demande une relecture à l'aveugle limitée aux champs modifiés (règle d'or) avant mise en ligne.
