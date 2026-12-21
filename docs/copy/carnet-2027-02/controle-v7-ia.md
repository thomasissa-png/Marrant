# Contrôle à l'aveugle v7 (angle anti-IA et lecture mobile) : carnet de février 2027

Date : 2026-12-21. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v7.json`, `apps/web/src/data/carnet/2026-12.json` et `apps/web/src/data/carnet/2027-01.json` (la référence 10/10), et les 40 premières lignes de `docs/copy/carnet-2027-01/controle-v7-ia.md` (pour le format). Je n'ai ouvert aucun autre fichier du dossier `carnet-2027-02`. Les `reponse` sont verrouillées : je ne les ai ni notées ni modifiées. Aucune correction ne touche `onTeDit`.

Méthode : chaque tic est compté sur février v7, janvier et décembre. Une fiche perd un point seulement quand février dépasse le plus haut des deux mois de référence (le plafond), et seulement pour les fiches en excès. Les longueurs ont été mesurées par seuils regex en caractères (`.{N,}`).

## Verdict

**NO-GO : 19/30 fiches à 10, intro à 10.** Trois comptages dépassent le plafond :
- **Deux-points explicatif dans le `pourquoi`** : 28/30 en février, contre 20 en décembre et 19 en janvier. C'est le défaut principal du mois : presque toutes les explications suivent le moule « phrase : reformulation ». 8 fiches en excès.
- **Titres dont tous les mots pleins sont déjà dans l'accroche** : 12 en février (lemmes), contre 11 en janvier. 1 fiche en excès.
- **Ouverture « lieu, moment, détail » sans verbe** : 2 en février, contre 1 en janvier comme en décembre. 1 fiche en excès.

S'ajoute un tic nouveau, absent des deux références : une consigne d'exercice vide (02-07). Les 11 fiches concernées se corrigent chacune en éditant un seul champ (ci-dessous). Une fois les corrections appliquées, février est au plafond ou en dessous sur tous les comptages.

## Tableau des comptages

| Tic traqué | Fév. v7 | Janv. | Déc. | Lecture | Après corrections |
|---|---|---|---|---|---|
| Tirets cadratin et demi-cadratin (tous champs) | 0 | 0 | 0 | OK | 0 |
| « devient / devenu » (hors `reponse`) | 0 | 0 | 4 | OK | 0 |
| Accroche ou situation : le champ le plus court se lit mot pour mot dans l'autre, à un mot près | 2 (05, 26) ; 28 aussi, à la date près | 4 (01, 05, 19, 27) | 3 (03, 14, 29) | OK | 2 |
| Écho fort accroche/situation (les deux champs commencent par les 3 mêmes mots ou plus) | 11 | 21 | 13 | OK | 11 |
| Titres dont tous les mots pleins sont dans l'accroche (lemmes) | **12** (01, 03, 09, 10, 12, 17, 19, 20, 24, 25, 26, 29) | 11 | 7 | **dépasse de 1** | 11 |
| Même comptage, formes exactes seulement | **9** | 8 | 7 | **dépasse de 1** | 8 |
| Titres qui révèlent la chute | 0 | 0 | 0 | OK | 0 |
| Situations ouvertes sur un fragment sans verbe | 8 (02, 03, 07, 09, 18, 23, 26, 29) | 10 | 6 | OK | 8 |
| Ouverture « lieu, moment, détail » sans verbe (au moins 3 segments, sans verbe conjugué) | **2** (18 accroche, 23 situation) | 1 (04) | 1 (29) | **dépasse de 1** | 1 |
| Accroches sans verbe | 1 (18) | 0 | 1 (29) | OK | 0 |
| Accroches sur le moule « fragment. Proposition » | 9 | 7 | 11 | OK | 9 |
| Jours de la semaine posés (accroche/situation) | 7 (01, 04, 07, 13, 26, 28, 29) | 3 | 8 | OK. Tous concordent avec le calendrier 2027 (1er = lundi, 4 = jeudi, 13 = samedi, 28 = dimanche) | 7 |
| Exercices ouverts sur une construction absolue | 2 (19, 27) | 1 | 2 | OK | 2 |
| Exercices avec « avant « X » » | 3 (02, 08, 12) | 3 | 1 | OK, au plafond | 3 |
| « promis » dans `siTendu` | 1 (16) | 1 | 1 | OK | 1 |
| « le temps de / d' » | 1 (02) | 0 | 1 | OK | 1 |
| « laisse un silence avant » | 0 | 0 | 0 | OK | 0 |
| « comme on » | 1 | 2 | 4 | OK | 1 |
| Lignes contenant « comme » (hors `reponse` et `onTeDit`) | 20 | 15 | 23 | OK | 20 |
| `pourquoi` ouverts sur un infinitif repris de l'`onTeDit` | 2 (26 « Être », 28 « Penser ») | 2 | 0 | OK, au plafond | 2 |
| Mot cité entre guillemets dans la 1re phrase du `pourquoi` | 7 | 6 | 8 | OK | 7 |
| `pourquoi` ouverts sur « Ton/Ta + personne » | 4 (02, 03, 07, 22) | 4 | 1 | OK, au plafond | 4 |
| Énumérations en trois temps (hors gestes d'exercice) | 0 | 0 | 0 | OK | 0 |
| **Autre tic : `pourquoi` contenant un deux-points explicatif** | **28** (tous sauf 05 et 30) | 19 | 20 | **dépasse de 8** | 20 |
| **Autre tic : consigne d'exercice vide** (« Garde « régularité » pour la fin » alors que le mot termine déjà la réplique) | **1** (07) | 0 | 0 | **dépasse de 1** | 0 |
| Autre tic : `pourquoi` ouverts sur une vérité générale (« Un bon mot de passe est… ») | 7 | 9 | 5 | OK | 7 |
| Autre tic : correction négative « tu ne X pas, tu Y » dans le `pourquoi` | 2 (09, 27) | 1 | 2 | OK | 2 |
| Autre tic : « Toi, tu » dans le `pourquoi` | 3 | 4 | 2 | OK | 4 (après 21) |
| Autre tic : « puisque » dans le `pourquoi` | 1 (10) | 1 | 1 | OK (aucune correction n'en ajoute) | 1 |
| Autre tic : titres commençant par un nombre | 2 (21, 29) | 2 | 0 | OK | 2 |

### Longueurs maximales par champ (caractères)

| Champ | Fév. v7 (plus long) | Plafond de référence | Lecture |
|---|---|---|---|
| titre | 27 (22) | 32 (janv. 11) | OK |
| accroche | 97 à 99 (02, 06, 13, 24, 26) | 100 ou plus (6 accroches de janvier, 4 de décembre) | OK |
| situation | 180 à 189 (29) | 190 ou plus (janv. 28) | OK |
| pourquoi | 252 à 257 (20) | 258 ou plus (janv. 03) | OK |
| exercice | 218 à 223 (23) | 224 ou plus (2 exercices de décembre) | OK |
| siTendu | environ 97 (03) | environ 110 (déc. 05) | OK |

Aucune correction n'allonge un champ au-delà de ces plafonds : 19 reste sous 258 et les autres `pourquoi` corrigés raccourcissent ou gardent leur longueur.

## Lecture mobile

Aucun champ ne dépasse les longueurs de référence. Les accroches finissent sans point et les situations avec un point, comme en décembre et en janvier. L'aperçu de la fiche offerte (02-25) reprend le gabarit des aperçus de référence (« … : « … » Tu réponds quoi ? »). Tous les exercices se jouent seul, avec un objet courant (coussin, feuille, tasse, porte, miroir).

Point commun aux trois mois, hors note : aucun fichier ne contient d'espace insécable (0 occurrence de U+00A0 ou U+202F). Sur un écran étroit, « 6 h » peut se séparer de « 30 », et « 9 h » de « 10 » (fiches 10, 25, 29), tout comme un guillemet « de son mot. C'est la même chose en décembre (« 14 h »), donc à régler côté site (typographie à l'affichage), pas dans la copie.

## Notes et corrections

**Intro : 10/10.** La structure est celle de janvier (« En [mois], on… et on… Ce carnet te donne la réplique. »). La série la garde d'un mois sur l'autre, comme décembre et novembre gardaient « Du X au Y », ce que le contrôle de janvier avait accepté. Les deux images renvoient à de vraies fiches (02 et 06) et le texte se lit d'un trait sur mobile.

| Fiche | Note | Motif (seulement si sous 10) |
|---|---|---|
| 02-01 Le mot de passe expiré | 9 | Titre copié de l'accroche (« mot de passe expiré ») : excès du comptage des titres |
| 02-02 La pièce de la Chandeleur | 10 | |
| 02-03 Le quiz à trois | 10 | |
| 02-04 Le dernier jour des soldes | 9 | Deux deux-points explicatifs dans le `pourquoi`, et la tournure figée « Tu doubles la mise » |
| 02-05 La bise à distance | 10 | |
| 02-06 Le cadeau interdit | 10 | |
| 02-07 Le parking du club | 9 | Consigne d'exercice vide : « Garde « régularité » pour la fin », alors que c'est déjà le dernier mot de la réplique |
| 02-08 Matin et soir | 10 | |
| 02-09 Les enfants de ta sœur | 10 | |
| 02-10 Les yeux au ciel | 10 | |
| 02-11 La tête dans l'embrasure | 9 | Deux-points explicatif (« : s'il y a une copie, il y a un original ») |
| 02-12 Les deux blancs | 9 | Deux-points explicatif (« : la dispute aura lieu… ») |
| 02-13 Les roses de demain | 9 | Deux-points explicatif (« : tu traites le bouquet… ») |
| 02-14 Le sourire en coin | 10 | |
| 02-15 La cagnotte du mariage | 10 | |
| 02-16 La confidence | 9 | Deux-points explicatif (« : la réorganisation précédente… ») |
| 02-17 Départ à la montagne | 10 | |
| 02-18 La petite planche | 9 | Accroche entièrement sans verbe, sur trois segments « lieu, moment, détail » : excès du comptage |
| 02-19 Le voisin à la rampe | 9 | Deux-points explicatif (« : un endroit dangereux se contourne ») |
| 02-20 Les papiers du tiroir | 10 | |
| 02-21 Quarante euros par an | 9 | Deux-points explicatif, plus l'anaphore « c'est ce que… c'est ce que… » |
| 02-22 Emmitouflée jusqu'au menton | 9 | Deux-points explicatif (« : il t'avait déjà mis une écharpe… ») |
| 02-23 L'usure des dents | 10 | |
| 02-24 L'affichette du frigo | 10 | |
| 02-25 Le réveil à régler (offerte) | 10 | |
| 02-26 Le sac de placage | 10 | |
| 02-27 Le vocal d'hier | 10 | |
| 02-28 Le loyer du 1er | 10 | |
| 02-29 Neuf heures dix | 10 | |
| 02-30 Le coiffeur du quartier | 10 | |

Choix des fiches en excès pour le deux-points (8 sur 28) : j'ai retenu celles où le deux-points introduit une reformulation ou un commentaire (le tic). J'ai gardé ceux qui annoncent un calcul, une liste ou une citation (02, 08, 17, 23, 27, 29), naturels en français.

### Corrections exactes (un seul champ par fiche, ni `reponse` ni `onTeDit`)

**02-01, `titre`**
- Avant : `Le mot de passe expiré`
- Après : `Le nouveau mot de passe`

**02-04, `pourquoi`**
- Avant : `Trois cents euros d'économie aux soldes commencent par une dépense : il faut d'abord payer pour économiser. Tu doubles la mise : à deux, six cents euros d'économie, et un compte en banque qui n'aurait pas suivi.`
- Après : `Aux soldes, trois cents euros d'économie supposent d'en dépenser bien plus. À deux, six cents euros d'économie auraient demandé le double de dépense, et ton compte en banque n'aurait pas suivi.`

**02-07, `exercice`**
- Avant : `Dis la réplique d'une voix posée en t'essuyant le front du dos de la main, alors que tu n'as pas encore couru un mètre. Garde « régularité » pour la fin, en détachant chaque syllabe.`
- Après : `Dis la réplique d'une voix posée en t'essuyant le front du dos de la main, alors que tu n'as pas encore couru un mètre. Détache chaque syllabe de « régularité ».`

**02-11, `pourquoi`**
- Avant : `Tu entends « copie » au sens du photocopieur : s'il y a une copie, il y a un original. Dans un mail, l'original est le destinataire principal, celui qui reçoit la tâche, et tu remercies ton collègue d'avoir mis ton nom du bon côté.`
- Après : `Tu entends « copie » au sens du photocopieur, où toute copie suppose un original. Dans un mail, l'original est le destinataire principal, celui qui reçoit la tâche, et tu remercies ton collègue d'avoir mis ton nom du bon côté.`

**02-12, `pourquoi`**
- Avant : `Tu cherches la « différence » entre les deux blancs, et tu en annonces une énorme, qui ne porte que sur le décor : la dispute aura lieu quoi que vous choisissiez, dans un salon blanc ou dans un blanc cassé.`
- Après : `Tu cherches la « différence » entre les deux blancs, et tu en annonces une énorme, qui ne porte que sur le décor. La dispute aura lieu quoi que vous choisissiez, dans un salon blanc ou dans un blanc cassé.`

**02-13, `pourquoi`**
- Avant : `Des roses qui ignorent encore leur hausse se vendent au cours du jour : tu traites le bouquet comme un placement en bourse. La fleuriste t'a soufflé l'information elle-même, et tu achètes sur un tuyau d'initié.`
- Après : `Des roses qui ignorent encore leur hausse se vendent au cours du jour. Tu traites le bouquet comme un placement en bourse, sur un tuyau d'initié que la fleuriste t'a soufflé elle-même.`

**02-16, `pourquoi`**
- Avant : `Tu promets le silence sans le moindre effort : la réorganisation précédente a emporté tous ceux à qui tu pouvais parler. Le secret de ta collègue ne risque rien avec toi, faute de destinataire.`
- Après : `Tu promets le silence sans le moindre effort. La réorganisation précédente a emporté tous ceux à qui tu pouvais parler, et le secret de ta collègue ne risque rien avec toi, faute de destinataire.`

**02-18, `accroche`**
- Avant : `Fin de séance de renforcement en salle de sport, le coach devant le groupe, chronomètre en main`
- Après : `En fin de séance de renforcement, le coach se poste devant le groupe, chronomètre en main`

**02-19, `pourquoi`**
- Avant : `Les trois chutes de la femme de ton voisin, tu les traites comme un renseignement de trajet : un endroit dangereux se contourne. Si elle est tombée partout, c'est tout le trottoir qu'on quitte, et le seul chemin sans glace reste celui de ta porte.`
- Après : `Les trois chutes de la femme de ton voisin, tu les traites comme un renseignement de trajet. Un endroit dangereux se contourne, mais si elle est tombée partout, c'est tout le trottoir qu'on quitte, et le seul chemin sans glace reste celui de ta porte.`

**02-21, `pourquoi`**
- Avant : `Une semaine de négociation pour quarante euros par an, c'est ce que ton ami appelle une économie. Tu retournes le chiffre : c'est ce que ta flemme te coûte, et pour une année sans parler à un assureur, tu trouves le prix raisonnable.`
- Après : `Une semaine de négociation pour quarante euros par an, c'est ce que ton ami appelle une économie. Toi, tu y vois le prix de ta flemme, et pour une année sans parler à un assureur, tu trouves le tarif raisonnable.`

**02-22, `pourquoi`**
- Avant : `Ta mère te cite la météo, tu lui cites ses yeux. Son regard sur ton cou vaut mieux que n'importe quelle prévision : il t'avait déjà mis une écharpe avant qu'elle ne parle.`
- Après : `Ta mère te cite la météo, tu lui cites ses yeux. Son regard sur ton cou vaut mieux que n'importe quelle prévision, et il t'avait déjà mis une écharpe avant qu'elle ne parle.`

### Contrôle des corrections contre les plafonds

- Deux-points dans le `pourquoi` : 28 → 20 (plafond 20). Titres entièrement dans l'accroche : 12 → 11 en lemmes (plafond 11), 9 → 8 en formes exactes (plafond 8). Ouverture « lieu, moment, détail » : 2 → 1 (plafond 1). Accroches sans verbe : 1 → 0. Consigne vide : 1 → 0.
- Aucune correction n'introduit de « devient », de tiret, de « puisque », de « car », de triple énumération, de jour de la semaine ni de « avant « X » ». « Toi, tu » passe à 4 (plafond 4). Les « comme » restent à 20 lignes (13 garde son « comme un placement »).
- 02-01 : « nouveau » n'est pas dans l'accroche, le titre ne trahit pas la chute (le salaire), aucun autre titre de décembre à février n'a ce gabarit, et le titre ne commence pas par un nombre (ces titres sont déjà au plafond, 2).
- 02-18 : la nouvelle accroche a un verbe (« se poste ») et ne se lit plus mot pour mot dans la situation, qui s'ouvre sur « Salle de sport ».

## Points à surveiller (dans les plafonds, aucun point retiré)

- Situations qui reprennent l'accroche dans un autre ordre, sans rien ajouter : 02-09 (« Vacances d'hiver… »), 02-18, 02-13, 02-17. Décembre a le même cas (12-03, 12-12), donc pas de retrait, mais sur mobile le lecteur lit deux fois la même scène.
- 02-06 : « ton ou ta partenaire range les courses et s'arrête » reprend presque mot pour mot la scène de 12-28 (« vous rangez les courses. Ton ou ta partenaire s'arrête »). C'est visible pour un abonné qui suit les carnets d'un mois à l'autre.
- « placement » revient d'une fiche à l'autre (exercice 02-02 « comme sur un placement », `pourquoi` 02-13 « placement en bourse »).
- Les identifiants 2027-02-29 et 2027-02-30 ne sont pas des dates réelles (février 2027 a 28 jours). En décembre et en janvier, les identifiants sont des rangs (12-29 se passe le 31), donc ce n'est pas un défaut de copie. À vérifier seulement si le site déduit une date de l'identifiant.

## Vérification externe

- Soldes d'hiver 2027 en métropole : du mercredi 6 janvier au mardi 2 février. La situation de 02-04 (« Jeudi 4 février… Les soldes ont fini mardi ») est exacte. Source : [economie.gouv.fr](https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/les-dates-des-soldes-dhiver-en-2027), [mediaterranee.com](https://www.mediaterranee.com/guides/soldes-dhiver-2027-du-6-janvier-au-2-fevrier-sauf-dans-neuf-territoires).
- Vacances d'hiver 2027 : zone C à partir du 6 février, zone A à partir du 13, zone B à partir du 20. 02-09 (vacances en cours, garde le mercredi) et 02-17 (départ à la montagne) sont plausibles. Source : [onisep.fr](https://www.onisep.fr/vacances-scolaires-calendrier-2026-2027), [icalendrier.fr](https://icalendrier.fr/vacances/hiver).
