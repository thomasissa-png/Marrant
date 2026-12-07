# Carnet de janvier 2027 : notes de fiches-v1.json

## Correspondance id et candidate (réplique inchangée)

| id | Candidate | Contexte | Lieu |
|---|---|---|---|
| 01 | J2-A 7 | famille | téléphone, au lit |
| 02 | J1-D 2 | boulot | devant ton bureau |
| 03 | J1-I 7 | quotidien | arrêt de bus |
| 04 | J2-L 10 | couple | table de la salle à manger |
| 05 | J2-C 4 (offerte) | famille | salon des parents |
| 06 | J1-F 12 | boulot | salle de réunion |
| 07 | J3-I 1 sans sa dernière phrase | soirée | crémaillère |
| 08 | V1-B 3 | quotidien | boulangerie |
| 09 | R-1 | famille | dîner chez la sœur |
| 10 | J3-F 3 | amis | sortie de cinéma |
| 11 | J1-B 3 | boulot | salle de pause |
| 12 | V1-E 1 | couple | petit déjeuner |
| 13 | J2-B 5 | famille | galette chez l'oncle |
| 14 | J1-G 11 | boulot | près de l'imprimante |
| 15 | J3-D 5 | amis | café |
| 16 | V1-C 4 | sport | gymnase |
| 17 | J3-B 2 | amis | galette chez un ami |
| 18 | J2-F 1 | famille | chez la grand-mère |
| 19 | V1-F 8 | couple | canapé |
| 20 | J1-H 11 | quotidien | cabine d'essayage |
| 21 | J3-C 10 | amis | marché |
| 22 | V2-A 2 | boulot | bureau de la manager |
| 23 | V1-G 1 | amis | sortie de restaurant |
| 24 | V2-D 1 | famille | restaurant |
| 25 | J3-E 5 | amis | salon, anniversaire |
| 26 | J2-K 11 | couple | cuisine, vaisselle |
| 27 | J3-L 6 | sport | piscine |
| 28 | V1-H 2 | soirée | salle louée |
| 29 | V2-E 7 | amis | bord du canal |
| 30 | J3-G 2 | soirée | foyer de quartier, crêpes |

Ordre : vœux et reprise (01 à 10), galettes (11, 13, 17) et soldes (20) au milieu, crêpes en 30.
Répartition : famille 6, boulot 5, amis 7, couple 4, quotidien 3, soirée 3, sport 2.

## Retouches de situation appliquées (jamais la réplique)

- J1-I (03) : titre « Sous l'abri à moins deux », scène à un arrêt de bus, plus de « quai ».
- J3-B (17) : phrase reçue neutre en genre (« Tu as la fève ! À toi de choisir ta reine ! »).
- J3-F (10) : l'interlocuteur est un ami, scène à la sortie du cinéma, aucun jour de semaine ne gêne (« jeudi » = le prochain).
- J3-G (30) : soirée crêpes en fin de mois, « quelques jours avant la Chandeleur ».
- V1-C (16) : « une collègue » levé ("tu retrouves une collègue pour une partie de badminton").
- V2-E (29) : l'ami retrouve dans ses messages la date du restaurant de l'été.
- J2-B (13) : l'oncle fait un discours à chaque roi depuis des années, donc la demande est crédible.
- R-1 (09) : en face à face chez la sœur, la veille de la reprise, espacée de J2-A (01) de 8 fiches.
- J2-A (01) : « au moins » retiré de la phrase reçue (écho du 10-07, option du départage).

Retouches de dédoublonnage de lieu (même contexte, même lieu) : J1-G passe du bureau à l'imprimante (J1-D est au bureau) ; J2-K passe du petit déjeuner à la vaisselle (V1-E est au petit déjeuner) ; V1-G passe de chez des amis à la sortie d'un restaurant ; V1-H passe de chez des amis à une salle louée ; V2-D passe de chez les parents à un restaurant (J2-C est chez eux) ; J2-B passe chez l'oncle ; V2-E passe du café au bord du canal (J3-D est au café) ; J3-G passe de chez des amis au foyer de quartier ; J3-E se tient chez toi (salon).

Hors liste mais modifié : « hein » retiré de la phrase reçue de V1-C (il en restait 3, le plafond est 2 : restent 05 et 18).

## Offerte

2027-01-05 (J2-C 4, la selle) : jugée la plus forte par les deux critiques, lisible sans contexte (père, escabeau, souvenir de vélo), chambrage adressé et tendre, sans mot technique ni date. Position 5 dans le carnet.

## Compteurs de tics (relevés à la main sur le fichier)

| Tic | Plafond | Relevé |
|---|---|---|
| Exercices au moule « geste, puis dis la réplique sur / avant « mot » » | 10 | 7 environ (01, 03, 10, 12, 18, 19, 21) |
| `pourquoi` finissant sur la réaction de l'interlocuteur | 8 | 1 (24) |
| `pourquoi` ouvert par « Tu prends « X » » | 2 | 0 |
| « en appuyant sur », « comme pour », « n'a plus qu'à », « devient » | 2 chacun | 0 chacun (grep) |
| `siTendu` finissant par « Et toi ? » | 1 | 0 |
| « hein » dans `onTeDit` | 2 | 2 (05, 18) |
| « imaginaire », « avec le calme d'un », « de janvier » superflu | 0 | 0 |
| Énumération en trois temps, symétrie à point-virgule | 0 | 0 (aucun point-virgule dans les `pourquoi`) |
| Tiret cadratin, demi-cadratin | 0 | 0 (grep) |

## Vérifications

- 30 fiches, 30 ids uniques (2027-01-01 à 30), une seule `offerte`, accroches toutes sous 110 caractères (comptées à la main, la plus longue : 107, fiche 24).
- Aucun outil d'exécution disponible dans cette session : le JSON n'a pas été passé au parseur. À lancer avant intégration : `node -e "JSON.parse(require('fs').readFileSync('docs/copy/carnet-2027-01/fiches-v1.json','utf8'))"`.
- Les 30 `reponse` ont été relues une à une contre les candidates (seule la ponctuation de J3-I 1 coupée change : point final conservé).

## Doutes

- J3-L 6 : « Je suis entré d'un coup » est au masculin, impossible à neutraliser sans toucher la réplique. À trancher.
- Galette : trois fiches (11, 13, 17), contextes différents (boulot, famille, amis), répliques sans rapport. À surveiller si on juge que c'est une de trop.
- 06 (J1-F) et 11 (J1-B) : même ressort « poste, ascenseur, service » sans lien de mécanique, mais deux répliques de boulot sur la hiérarchie à six fiches d'écart.
- 20 (soldes) : la date exacte des soldes d'hiver 2027 n'a pas été vérifiée, le texte dit seulement « pendant les soldes ».
- 30 : les crêpes à la fin du mois supposent un carnet lu avant la Chandeleur (mardi 2 février 2027).
- Les `pourquoi` n'ont pas passé de relecture à l'aveugle : à faire avant mise en ligne (règle d'or s18).
