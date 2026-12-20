# Carnet de février 2027 : notes de fiches-v1.json

## Correspondance id, situation, lieu

| id | Situation (source) | Contexte | Lieu |
|---|---|---|---|
| 01 | F-01, mot de passe expiré | boulot | bureau, écran, support |
| 02 | F-02, pièce de la Chandeleur | famille | cuisine des parents |
| 03 | F-03, quiz à trois | amis | bar |
| 04 | F-04, soldes | amis | devant la boutique |
| 05 | F-05, bise et rhume | boulot | couloir du bureau |
| 06 | F-06, cadeau de la Saint-Valentin | couple | cuisine |
| 07 | F-07, trois degrés | loisir | parking du club de course |
| 08 | F-08, pharmacie | quotidien | comptoir de la pharmacie |
| 09 | F-09, garde des enfants | famille | téléphone |
| 10 | F-10, feu piéton à 18 h | quotidien | rue |
| 11 | F-11, mis en copie | boulot | ton bureau |
| 12 | F-12, deux blancs | couple | salon |
| 13 | F-13, roses | quotidien | chez la fleuriste |
| 14 | F-14, surprise | couple | palier, cuisine |
| 15 | F-15, cagnotte | amis | hall du cinéma |
| 16 | F-16, réorganisation | boulot | machine à café |
| 17 | F-17, pneus | famille | garage |
| 18 | F-18, planche | loisir | salle de sport |
| 19 | F-19, verglas | quotidien | trottoir |
| 20 | F-20, papiers | amis | salon d'un ami |
| 21 | F-21, assurance | amis | déjeuner, café |
| 22 | F-22, col ouvert | famille | devant un restaurant |
| 23 | F-23, dentiste | quotidien | cabinet dentaire |
| 24 | F-24, frigo commun | boulot | cuisine de l'étage |
| 25 | F-25, réveil (offerte) | couple | lit |
| 26 | F-26, rugby | loisir | terrain d'entraînement |
| 27 | F-27, vocal | amis | devant la boulangerie |
| 28 | F-28, loyer | quotidien | couloir de la colocation |
| 29 | F-29, théâtre (réserve) | loisir | salle des fêtes |
| 30 | F-30, coiffeur (réserve) | quotidien | salon de coiffure |

Les `onTeDit` et `reponse` sont ceux du tableau `situations-retenues.md`, répliques inchangées. Répartition : quotidien 7, amis 6, boulot 5, famille 4, couple 4, loisir 4.

## Fiche offerte

2027-02-25 (le réveil de 6 h 30). Universelle (tout le monde a un jour entendu cette question au lit), chambrage adressé à ton ou ta partenaire, chute courte et lisible sans contexte ni date, hors Saint-Valentin. Un `apercu` de 128 caractères environ est rédigé, terminé par « Tu réponds quoi ? » (à vérifier par le test Jest des 140 caractères).

## Modifications de situation appliquées

- F-04 : phrase reçue ajustée comme proposé (« J'ai économisé trois cents euros mardi, le dernier jour des soldes. »).
- F-03 : « On n'est que trois » retenu.
- F-14, F-20, F-22, F-23 : décors de `situations-retenues.md` repris tels quels.
- F-10 : l'accroche précise « Mercredi », la situation « Un soir de février (mercredi 10) » comme dans le document.

## Vérifications faites

- 30 ids 2027-02-01 à 30, une seule `offerte`, `contexte` en chaîne libre (le schéma ne fixe pas de liste).
- Grep : zéro tiret cadratin, zéro demi-cadratin, zéro « devient », zéro « imaginaire ». Accroches toutes de 107 caractères ou moins (limite 110).
- Calendrier : jours cités contrôlés (lundi 1er, mercredi 3, jeudi 4, samedi 6, dimanche 7, mardi 9 dans onTeDit F-09 non cité, mercredi 10, samedi 13, dimanche 14, lundi 15, samedi 20, lundi 22, mercredi 24, vendredi 26, samedi 27, dimanche 28).
- Aucun outil d'exécution : JSON non passé au parseur. À lancer : `node -e "JSON.parse(require('fs').readFileSync('docs/copy/carnet-2027-02/fiches-v1.json','utf8'))"`.
- Aucun genre attribué à « tu » repéré à la relecture (« réveillé » évité en F-25, « emmitouflée » ne porte que sur la mère).

## Doutes

- Contexte « loisir » : le carnet de janvier utilisait « sport » ; le schéma accepte toute chaîne, mais vérifier que filtres et libellés de l'espace connaissent « loisir ».
- F-04 : les soldes d'hiver 2027 terminés le mardi 2 février repose sur le relevé de la critique, non revérifié ici.
- F-29 : l'id 2027-02-29 est un id de fiche, pas une date, mais peut prêter à confusion avec un jour inexistant en février 2027. La fiche n'a pas de jour.
- F-12 : « limite » au départage ; le `pourquoi` ne fait que replacer la dispute, à regarder en relecture à l'aveugle.
- F-05 : `pourquoi` paraphrase « prête-m'en » (prêter une contagion) ; à contrôler à l'aveugle.
- F-19 : le dernier membre du `pourquoi` (« La réplique ne porte que sur toi ») est un peu méta, à raccourcir si la relecture le juge lourd.
- F-22 : l'exercice dit « ton interlocutrice », cohérent avec la mère, mais pas avec une mise en situation à un autre partenaire.
- Thèmes voisins déjà notés dans `situations-retenues.md` (argent F-04, F-15, F-21, F-28 ; Saint-Valentin F-06, F-13, F-14, F-15) : pas de répétition de formulation dans les `pourquoi`, mais F-04 et F-21 partagent « économiser x euros ».
- Tics à compter en relecture : exercices au moule « geste, puis dis » (plafond 10 en janvier), nombreux ici (environ 20), à alléger si le contrôle l'exige.
- Les `pourquoi` n'ont pas passé de relecture à l'aveugle (règle d'or s18) : à faire avant mise en ligne.
