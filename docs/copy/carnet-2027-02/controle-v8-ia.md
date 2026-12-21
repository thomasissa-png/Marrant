# Contrôle à l'aveugle v8 (angle anti-IA et lecture mobile) : carnet de février 2027

Date : 2026-12-21. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v8.json`, `apps/web/src/data/carnet/2026-12.json` et `2027-01.json` (les références 10/10), les 40 premières lignes de `docs/copy/carnet-2027-01/controle-v7-ia.md` (pour le format). Aucun autre fichier du dossier `carnet-2027-02` n'a été ouvert. Les `reponse` sont verrouillées : elles ne sont ni notées ni modifiées.

## Verdict

**NO-GO : 21/30 à 10.** L'intro est à 10.

Sur 23 tics, février dépasse le plafond (le plus haut de janvier et décembre) sur trois :
- **tic 4, situation qui redit l'accroche dans un autre ordre : 12 contre 4.** C'est le seul vrai défaut du mois. Janvier et décembre reprennent souvent l'accroche dans la situation, mais toujours dans le même ordre (tic 3, 15 fiches chacun). Février a remplacé une partie de ces reprises par des remaniements (lieu ou heure déplacés en tête, éléments permutés), et c'est justement cette reformulation qui sonne IA. Il faut corriger 8 fiches pour revenir à 4 : on garde les 4 cas les moins marqués (11, 14, 22, 25), qui ajoutent un vrai élément.
- **tic 8, ouverture « lieu, moment, détail » sans verbe : 14 contre 13.** Le dépassement disparaît avec les corrections de 07 et 09, qui donnent un verbe à la première phrase de la situation. Aucune fiche de plus ne perd de point.
- **tic 13, pause « avant « X » » dans un exercice : 3 contre 2.** Il faut corriger 12, le cas le plus marqué (« marque un temps avant », la forme canonique).

Les 9 corrections tiennent chacune dans un seul champ (8 `situation`, 1 `exercice`). Aucune ne touche `reponse` ni `onTeDit`. Avec elles, tous les comptages sont au plafond ou en dessous : **30/30 à 10, intro à 10.**

Vérification externe des faits datés :
- 04 : les soldes d'hiver 2027 en métropole vont du 6 janvier au mardi 2 février 2027. Le 4 février tombe un jeudi, donc « Les soldes ont fini mardi » est exact.
- 09 : en zone C, les vacances d'hiver commencent le 6 février 2027. Le 9 février est donc bien en vacances.
- 06, 13, 14, 28 : les jours de la semaine et les écarts annoncés sont justes (le 1er février 2027 est un lundi).

## Méthode de comptage

- Les comptages portent sur tous les champs, sauf `reponse` et `onTeDit`, qui ne peuvent pas être modifiés.
- Tic 3 (situation qui reprend l'accroche) : le champ le plus court doit se lire dans l'autre, dans le même ordre. Les ajouts sont tolérés, et un seul mot peut manquer ou être remplacé.
- Tic 4 (situation qui redit l'accroche dans un autre ordre) : les mêmes éléments, dont au moins un a été déplacé, même s'il s'agit d'une simple inversion dans une proposition.
- Tic 7 (situation ouverte sur un fragment) : la première phrase de la situation n'a pas de verbe.
- Tic 8 (ouverture « lieu, moment, détail ») : une phrase sans verbe, en tête d'accroche ou de situation, qui enchaîne au moins deux de ces éléments.
- Tic 11 (jours de la semaine) : un jour posé dans l'accroche ou la situation, compté par fiche.
- Tic 19 (deux-points d'explication) : sont exclus les deux-points qui introduisent un calcul (02, 29), une liste (23) ou une citation.
- Tic 23 (longueurs) : en caractères, mesurées par expressions régulières à seuils. Quand la valeur exacte n'a pas été mesurée, la ligne donne une fourchette.

## Tableau des comptages (février v8 / janvier / décembre / lecture / après corrections)

| # | Tic | Févr. v8 | Janv. | Déc. | Lecture | Après corr. |
|---|---|---|---|---|---|---|
| 1 | Tirets cadratin et demi-cadratin | 0 | 0 | 0 | OK | 0 |
| 2 | « devient » | 0 | 0 | 3 (d05, d08, d23 ; d14 « redeviens » est dans une `reponse`) | OK | 0 |
| 3 | Accroche lisible dans la situation à un mot près | 8 (02, 03, 05, 08, 15, 26, 28, 29) | 15 | 15 | OK | 13 (+06, 07, 09, 10, 21) |
| 4 | Situation qui redit l'accroche dans un autre ordre | **12** (06, 07, 09, 10, 11, 13, 14, 16, 17, 21, 22, 25) | 4 (j02, j09, j12, j21) | 4 (d02, d06, d27, d30) | **dépassement de 8** | 4 (11, 14, 22, 25) |
| 5 | Titre dont tous les mots pleins sont dans l'accroche, en formes exactes | 8 (03, 09, 10, 12, 19, 20, 24, 26) | 8 | 7 | OK | 8 |
| 5 | Idem, en lemmes | 9 (+25 règle/régler ; 10 si on assimile « Neuf heures dix » à « 9 h 10 », 29) | 10 (+j05 ouvre/ouvert, j17 repousse/repoussé) | 7 | OK | 9 (10) |
| 6 | Titre qui révèle la chute | 0 | 0 | 0 | OK | 0 |
| 7 | Situation ouverte sur un fragment sans verbe | 8 (02, 03, 07, 09, 18, 23, 26, 29) | 10 | 6 | OK | 6 |
| 8 | Ouverture « lieu, moment, détail » sans verbe | **14** (accroches 01, 02, 19, 20, 21, 26 ; situations 02, 03, 07, 09, 18, 23, 26, 29) | 13 (4 accroches + 9 situations) | 13 (8 + 5) | **dépassement de 1** | 12 |
| 9 | Accroche sans verbe | 0 | 0 | 1 (d29) | OK | 0 |
| 10 | Moule « fragment. Proposition » dans l'accroche | 9 (01, 02, 09, 19, 20, 21, 24, 26, 29) | 7 | 11 | OK | 9 |
| 11 | Jour de la semaine posé (par fiche) | 7 (01, 04, 07, 13, 26, 28, 29 ; 04, 13, 28 justifiés par la date) | 3 | 8 | OK | 7 |
| 12 | Exercice ouvert sur une construction absolue | 2 (19, 27) | 1 | 2 | OK | 2 |
| 13 | Pause « avant « X » » dans un exercice | **3** (02, 08, 12) | 2 | 1 | **dépassement de 1** | 2 |
| 14 | « laisse un silence avant » | 0 | 0 | 0 | OK | 0 |
| 15 | Consigne d'exercice vide | 0 | 0 | 0 | OK | 0 |
| 16 | « promis » | 1 (16) | 2 | 3 | OK | 1 |
| 16 | « le temps de » | 1 (02) | 0 | 1 | OK | 1 |
| 16 | « comme on » | 1 (26) | 2 | 4 | OK | 1 |
| 16 | « comme » (tous emplois) | 24, dont 4 qui reprennent une réplique ou une demande | 16 | 25 | OK | 24 |
| 17 | `pourquoi` ouvert sur un infinitif repris de l'`onTeDit` | 2 (26 « Être », 28 « Penser ») | 2 (j14, j30) | 0 | OK | 2 |
| 18 | Mot entre guillemets dans la 1re phrase du `pourquoi` | 7 (01, 03, 11, 12, 17, 18, 26) | 6 | 8 | OK | 7 |
| 19 | Deux-points d'explication dans le `pourquoi` | 17 | 18 | 18 | OK | 17 |
| 20 | Ouverture « Ton/Ta + personne » | 5 (accroche 17 ; `pourquoi` 02, 03, 07, 22) | 5 | 1 | OK | 5 |
| 21 | « Toi, tu » en tête de phrase | 2 (18, 21) ; 4 en comptant le milieu de phrase | 3 ; 4 | 0 ; 2 | OK | 2 |
| 22 | Énumération en trois temps (hors gestes d'exercice) | 0 | 0 | 0 | OK | 0 |
| 23 | Longueur max du titre | 27 (22) | 32 | 30 | OK | 27 |
| 23 | Longueur max de l'accroche | 102 (06) | 103 à 105 | 103 à 105 | OK | 102 |
| 23 | Longueur max de la situation | 185 à 188 (29) | 189 à 194 | 165 à 169 | OK | inchangée |
| 23 | Longueur max du `pourquoi` | 245 à 254 (19, 20) | 255 à 264 | 245 à 254 | OK | inchangée |
| 23 | Longueur max du `siTendu` | 90 à 99 (03) | 100 à 114 | 115 et plus | OK | inchangée |
| 23 | Longueur max de l'exercice | 215 à 219 (23) | 220 à 229 | 230 et plus | OK | 215 à 219 |

Aucun nouveau tic n'a été ajouté. Deux constats restent sous le seuil et ne retirent aucun point. D'abord, un écho de « placement » entre l'exercice de 02 (« comme sur un placement ») et le `pourquoi` de 13 (« comme un placement en bourse ») : à onze jours d'écart, il n'est pas nettement au-dessus des échos de décembre. Ensuite, l'intro reprend le gabarit de janvier (« En février, on… Ce carnet te donne la réplique. ») : c'est le même précédent que décembre sur novembre, jugé OK en v7.

## Lecture mobile

Sur chaque champ, la longueur maximale de février est inférieure à celle de janvier ou de décembre. Aucune correction n'allonge un champ au-delà de ces plafonds : la plus longue situation corrigée, 06, fait environ 150 caractères. Les exercices se jouent tous seul, avec un objet courant. Deux accroches restent raides mais sous les plafonds : 08 (« À la pharmacie, ordonnance pour une toux qui dure, le pharmacien pose… ») et la situation de 23 (« Chez le dentiste, fauteuil incliné, la lampe braquée sur toi. »). Elles ne sont pas pénalisées, et on peut y revenir si une version v9 est ouverte.

## Notes par fiche

| Fiche | Note | Motif |
|---|---|---|
| Intro | 10 | Gabarit de janvier repris, précédent accepté. Aucun tic. |
| 01 Le nouveau mot de passe | 10 | Tics présents (8, 10, 11, 18, 19), tous sous plafond |
| 02 La pièce de la Chandeleur | 10 | Tics 3, 7, 8, 10, 13, 20 sous plafond (13 revient à 2 grâce à la correction de 12) |
| 03 Le quiz à trois | 10 | Tics 3, 5, 7, 8, 18, 19, 20 sous plafond |
| 04 Le dernier jour des soldes | 10 | Faits vérifiés (fin des soldes le mardi 2 février 2027) |
| 05 La bise à distance | 10 | Tic 3 (« puis » contre « et »), sous plafond |
| **06 Le cadeau interdit** | **9** | Tic 4 : la situation remet la cuisine en tête et rejette « huit jours avant la Saint-Valentin » à la fin |
| **07 Le parking du club** | **9** | Tic 4 (dimanche matin, club, coéquipier, météo, permutés) et ouverture sans verbe (tics 7 et 8) |
| 08 Matin et soir | 10 | Tic 13 (« Toussote une fois avant ») gardé : geste plus que pause |
| **09 Les enfants de ta sœur** | **9** | Tic 4 le plus net du mois : la situation n'ajoute rien et déplace seulement « en fin d'après-midi ». Ouverture sans verbe (tics 7 et 8). |
| **10 Les yeux au ciel** | **9** | Tic 4 : « Vers 18 h, à un feu piéton » devient « À un feu piéton, vers 18 h », et le reste est redit |
| 11 La tête dans l'embrasure | 10 | Tic 4 gardé dans le plafond : la situation ajoute la porte restée ouverte et l'embrasure du titre |
| **12 Les deux blancs** | **9** | Tic 13 : « marque un temps avant « blanc cassé » », la pause canonique |
| **13 Les roses de demain** | **9** | Tic 4 : « chez la fleuriste » déplacé, le reste redit |
| 14 Le sourire en coin | 10 | Tic 4 gardé dans le plafond : la seconde phrase apporte l'élément du titre |
| 15 La cagnotte du mariage | 10 | Tic 3 sous plafond |
| **16 La confidence** | **9** | Tic 4 : bureau et collègue permutés, gestes paraphrasés |
| **17 Départ à la montagne** | **9** | Tic 4 : « la veille » passe en tête, le reste est redit |
| 18 La petite planche | 10 | Tics 7, 8, 18, 19, 21 sous plafond |
| 19 Le voisin à la rampe | 10 | Tics 5, 8, 10, 12 sous plafond |
| 20 Les papiers du tiroir | 10 | Tics 5, 8, 10, 19 sous plafond |
| **21 Quarante euros par an** | **9** | Tic 4 : le café passe en tête. En plus, l'accroche dit « tapote du doigt » et la situation « raconte sa semaine », sans lien entre les deux. |
| 22 Emmitouflée jusqu'au menton | 10 | Tic 4 gardé dans le plafond : la situation ajoute l'attente, le menton et le col ouvert |
| 23 L'usure des dents | 10 | Situation en « lieu, détail, détail », sous plafond une fois les autres fiches corrigées |
| 24 L'affichette du frigo | 10 | Tics 5, 10, 19 sous plafond |
| 25 Le réveil à régler | 10 | Tic 4 gardé dans le plafond : la situation ajoute la lumière éteinte |
| 26 Le sac de placage | 10 | Tics 3, 5, 7, 8, 10, 11, 17, 18, 19 sous plafond. Fiche la plus chargée, mais chaque compte tient. |
| 27 Le vocal d'hier | 10 | Tics 12, 19 sous plafond |
| 28 Le loyer du 1er | 10 | Tics 3, 11 (justifié par la date), 17, 19 sous plafond |
| 29 Neuf heures dix | 10 | Tics 3, 7, 8, 10, 11 sous plafond |
| 30 Le coiffeur du quartier | 10 | Aucun tic au-dessus du plafond |

## Corrections exactes

Chaque correction touche un seul champ. Les nouvelles situations suivent l'ordre de l'accroche, comme en janvier et en décembre. Celles de 07 et 09 ont un verbe dès la première phrase.

| Fiche | Champ | Avant | Après |
|---|---|---|---|
| 06 | situation | Dans la cuisine, ton ou ta partenaire note un rendez-vous sur le calendrier, puis entoure le 14 au stylo. La Saint-Valentin tombe dans huit jours. | Huit jours avant la Saint-Valentin, ton ou ta partenaire entoure le 14 en rouge sur le calendrier de la cuisine, puis se tourne vers toi, le stylo encore levé. |
| 07 | situation | Dimanche matin, sur le parking du club de course. Un coéquipier consulte la météo avant le départ. | Avant la sortie du dimanche matin, sur le parking, un coéquipier du club de course consulte la météo sur son téléphone, déjà en short. |
| 09 | situation | Vacances d'hiver, en fin d'après-midi. Ta sœur t'appelle, les enfants crient derrière elle. | Pendant les vacances d'hiver, ta sœur t'appelle en fin d'après-midi, et tu entends les enfants se disputer derrière elle. |
| 10 | situation | À un feu piéton, vers 18 h, tu attends à côté d'une inconnue. Au-dessus des toits, il fait encore jour, et elle lève les yeux. | Vers 18 h, tu attends à un feu piéton, et le ciel est encore clair au-dessus des toits. Une inconnue à côté de toi lève les yeux. |
| 12 | exercice | Plisse les yeux devant un mur, la tête penchée d'un côté puis de l'autre, et dis « J'en vois une, énorme » en gestes larges. Pointe la gauche, puis la droite, et marque un temps avant « blanc cassé ». | Plisse les yeux devant un mur, la tête penchée d'un côté puis de l'autre, et dis « J'en vois une, énorme » en gestes larges. Pointe la gauche, puis la droite, et lâche « blanc cassé » du bout des lèvres. |
| 13 | situation | Samedi matin, la veille de la Saint-Valentin, tu hésites chez la fleuriste devant l'étiquette des roses. Elle te prévient sans lever les yeux de son bouquet. | Samedi matin chez la fleuriste, la veille de la Saint-Valentin, tu hésites devant l'étiquette des roses rouges. Elle te prévient sans lever les yeux de son bouquet. |
| 16 | situation | Une collègue s'arrête à ton bureau et parle à mi-voix en surveillant le couloir. | À ton bureau, une collègue se penche vers toi et parle à mi-voix, sans quitter le couloir des yeux. |
| 17 | situation | La veille d'un départ à la montagne, ton père vient voir la voiture chargée dans le garage. | Dans le garage, ton père vient inspecter ta voiture, chargée jusqu'au toit pour la montagne. Tu pars demain matin. |
| 21 | situation | Au moment du café, en fin de déjeuner entre amis, un ami raconte sa semaine, un papier d'assurance plié près de sa tasse. | En fin de déjeuner entre amis, le café vient d'être servi. Un ami raconte sa semaine en tapotant du doigt un papier d'assurance plié. |

Effet des corrections sur les autres plafonds :
- Le tic 3 passe de 8 à 13 (06, 07, 09, 10 et 21 reprennent l'accroche dans l'ordre). Le plafond est de 15.
- Le tic 7 passe de 8 à 6 et le tic 8 de 14 à 12.
- Les nouvelles situations n'ajoutent :
  - aucun « comme », « promis » ou « le temps de » ;
  - aucun jour de la semaine (07 garde « dimanche » et 13 garde « Samedi », déjà comptés) ;
  - aucune ouverture « Ton/Ta » : 17 ouvre sur « Dans le garage » exprès, pour ne pas porter le tic 20 à 6 ;
  - aucune énumération en trois temps (16 a été formulée avec deux verbes, pas trois).
- La correction de 12 n'introduit pas de « comme ». Les pauses « avant « X » » reviennent à 2 (02, 08).

Ces versions corrigées doivent repasser une relecture à l'aveugle avant toute mise en ligne (règle d'or P0 s18).

Sources de la vérification externe : [economie.gouv.fr, dates des soldes d'hiver 2027](https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/les-dates-des-soldes-dhiver-en-2027) ; [Onisep, calendrier scolaire 2026-2027](https://www.onisep.fr/vacances-scolaires-calendrier-2026-2027).
