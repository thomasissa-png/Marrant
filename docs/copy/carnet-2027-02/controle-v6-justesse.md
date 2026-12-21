# Contrôle v6 : justesse du carnet de février 2027 (relecture à l'aveugle)

Date : 2026-12-21. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v6.json`, `apps/web/src/data/carnet/2026-10.json`, `2026-11.json`, `2026-12.json`, `2027-01.json`, `docs/copy/ton-alex.md`, `docs/copy/carnet-2027-01/controle-v7-justesse.md` (40 premières lignes, pour le format). Aucun autre fichier de `carnet-2027-02` n'a été ouvert. Barre : décembre et janvier = 10/10. Les `reponse` sont verrouillées : elles ne sont ni notées ni modifiées.

## Verdict

**NO-GO : 26/30 à 10, intro à 10.** Quatre fiches à 9 (01, 16, 26, 27). Chaque correction tient en un seul champ, hors `reponse` et `onTeDit`. Aucune ne demande de réécriture de fond.

## Vérifications transversales

| Contrôle | Résultat |
|---|---|
| Tiret cadratin, demi-cadratin | Aucun (Grep `—` et `–` : 0 résultat). |
| « devient » / « devenu » | Aucun (Grep : 0 résultat). |
| Double espace | Aucun. |
| Calendrier (1er février 2027 = lundi, 28 jours) | Tous les jours cités sont justes : 01 lundi, 04 « jeudi 4 février », 06 samedi « huit jours avant la Saint-Valentin » (6 → 14), 07 dimanche, 13 samedi veille du 14, 14 dimanche, 26 vendredi, 28 « dimanche 28 février, dernier jour du mois », lendemain lundi 1er mars. |
| Soldes (fiche 04) | Juste. Soldes d'hiver 2027 en métropole : du mercredi 6 janvier au mardi 2 février (quatre semaines). « Les soldes ont fini mardi », dit un jeudi 4, tombe juste. |
| Chandeleur (fiche 02) | Juste. La tradition : faire sauter la première crêpe de la main droite, une pièce dans la main gauche, pour la prospérité de toute l'année. La pièce d'or est aujourd'hui souvent remplacée par une pièce ordinaire. |
| Vacances d'hiver (fiches 09, 17) | Justes. Zone C du 6 au 22 février, zone A du 13 février au 1er mars, zone B du 20 février au 8 mars. Le 9 février tombe en zone C, le 17 en zones A et C. Les fiches ne citent pas de zone. |
| Lumière à 18 h (fiche 10) | Juste. À Paris, autour du 10 février, le soleil se couche vers 18 h : le ciel est encore clair, ce qu'on remarque après deux mois de nuit à 17 h. |
| Tutoiement / vouvoiement | Cohérent sur les 30 fiches : vous avec le pharmacien (08), l'inconnue (10), la fleuriste (13), le dentiste (23) et le coiffeur (30) ; tu partout ailleurs, `siTendu` compris. |
| Accords genrés sur « tu » | Un seul défaut, fiche 16 (« le dernier rescapé »). Fiche 30, « avec la fierté d'un habitué » est une comparaison de manière, sur le modèle de « en relecteur généreux » (décembre 04) : toléré. Fiche 03, la réponse verrouillée « Je suis cultivé » est un homophone à l'oral (cultivé, cultivée) : pas de défaut pour une réplique dite à voix haute. Non noté. |
| Titres | Un titre annonce la chute : 27 (voir plus bas). Les autres sont neutres ou ne reprennent que la phrase qu'on te dit. |
| Quasi-copies avec octobre à janvier | Aucune réplique ni mécanique reprise. Proximités de décor seulement, acceptables : 02 (Chandeleur) après janvier 30 (soirée crêpes) avec une autre chute ; 06 (rangement des courses en couple) et décembre 28 ; 29 (retard) et novembre 18-19, avec d'autres ressorts. |
| Répétition dans le mois | « La réorganisation » sert de ressort à 16 et à 23, mais dans les deux cas c'est la `reponse` qui la porte. À signaler, mais hors note. |
| Ton d'Alex | Pote bienveillant, la moquerie retombe sur « tu » ou sur la situation, jamais sur l'autre (19 : la chute ne rit pas des chutes de la voisine). Conforme. |

### Point de format à trancher (hors note)

Le carnet compte 30 fiches pour un mois de 28 jours. Les identifiants `2027-02-29` et `2027-02-30` ne sont pas des dates (2027 n'est pas bissextile). La fiche 28 dit « dernier jour du mois » et deux fiches la suivent. En décembre et en janvier, l'identifiant de chaque fiche restait une date valide, et ici les fiches 01 à 28 collent jour par jour au calendrier : l'identifiant est donc lu comme un jour. **À vérifier par @fullstack** : si le site associe une fiche à un jour (fiche du jour, tri ou affichage d'une date), les fiches 29 et 30 seront invisibles ou casseront le parsing. Le texte de ces deux fiches ne cite aucune date et ne pose aucun problème de contenu.

## Notes

| Fiche | Titre | Note | Motif si < 10 |
|---|---|---|---|
| Intro | | 10 | |
| 01 | Le mot de passe expiré | 9 | La présence du technicien n'est pas expliquée |
| 02 | La pièce de la Chandeleur | 10 | |
| 03 | Le quiz à trois | 10 | |
| 04 | Le dernier jour des soldes | 10 | |
| 05 | La bise à distance | 10 | |
| 06 | Le cadeau interdit | 10 | |
| 07 | Le parking du club | 10 | |
| 08 | Matin et soir | 10 | |
| 09 | Les enfants de ta sœur | 10 | |
| 10 | Les yeux au ciel | 10 | |
| 11 | La tête dans l'embrasure | 10 | |
| 12 | Les deux blancs | 10 | |
| 13 | Les roses de demain | 10 | |
| 14 | Le sourire en coin | 10 | |
| 15 | La cagnotte du mariage | 10 | |
| 16 | La confidence | 9 | Accord masculin imposé et contradiction dans `pourquoi` |
| 17 | Départ à la montagne | 10 | |
| 18 | La petite planche | 10 | |
| 19 | Le voisin à la rampe | 10 | |
| 20 | Les papiers du tiroir | 10 | |
| 21 | Quarante euros par an | 10 | |
| 22 | Emmitouflée jusqu'au menton | 10 | |
| 23 | L'usure des dents | 10 | |
| 24 | L'affichette du frigo | 10 | |
| 25 | Le réveil à régler (offerte) | 10 | |
| 26 | Le sac de placage | 9 | Image de jeu qui ne colle pas à la réplique |
| 27 | Le vocal trop long | 9 | Le titre annonce la chute |
| 28 | Le loyer du 1er | 10 | |
| 29 | Neuf heures dix | 10 | |
| 30 | Le coiffeur du quartier | 10 | |

## Corrections exactes (fiches sous 10)

### 01 « Le mot de passe expiré » : 9
On ne sait pas pourquoi le technicien est derrière toi au moment précis où ton écran s'allume. Il faut donner la raison de sa présence, la plus simple étant que tu l'as appelé. L'`accroche` reste juste.
`situation` : « Lundi matin, tu allumes ton ordinateur, et un écran rouge t'annonce que ton mot de passe a expiré. Le technicien du support, debout derrière toi, regarde l'écran. »
→ « Lundi matin, tu allumes ton ordinateur, et un écran rouge t'annonce que ton mot de passe a expiré. Tu appelles le support, et le technicien vient voir, debout derrière toi. »

### 16 « La confidence » : 9
Deux défauts dans la même phrase. (a) « le dernier rescapé » impose un masculin au lecteur. (b) Il y a contradiction : la collègue qui se confie fait elle aussi partie des rescapés, donc tu n'es pas « le dernier ».
`pourquoi` : « Tu promets le silence sans le moindre effort : la réorganisation précédente a emporté tous ceux à qui tu pouvais parler. Le secret de ta collègue est en sécurité chez le dernier rescapé de l'équipe. »
→ « Tu promets le silence sans le moindre effort : la réorganisation précédente a emporté tous ceux à qui tu pouvais parler. Le secret de ta collègue ne risque rien avec toi, faute de destinataire. »

### 26 « Le sac de placage » : 9
« En témoin à la barre » mélange deux images avec « lève un doigt pour demander la parole » (une réunion) et ne colle pas à « J'ai besoin d'un motif » : au tribunal, ce n'est pas le témoin qui a besoin d'un motif. La réplique sonne comme une objection de principe.
`exercice` : « Fixe le sac comme un adversaire et fronce les sourcils, puis relâche tout et lève un doigt pour demander la parole. Dis la réplique d'un ton très sérieux, en témoin à la barre. »
→ « Fixe le sac comme un adversaire et fronce les sourcils, puis relâche tout et lève un doigt pour demander la parole. Dis la réplique d'un ton très sérieux, comme on soulève un point de procédure. »

### 27 « Le vocal trop long » : 9
La chute aboutit à « c'était long ». Le titre donne cette conclusion d'avance, et avec un jugement (« trop ») que la réplique laisse au lecteur.
`titre` : « Le vocal trop long » → « Le vocal d'hier »

## Décisions à confirmer
1. Identifiants `2027-02-29` et `2027-02-30` : vérifier côté code (voir le point de format ci-dessus) avant de mettre en ligne.
2. « La réorganisation », portée par deux `reponse` (16 et 23), à une semaine d'écart : acceptée telle quelle, puisque les réponses sont verrouillées.
