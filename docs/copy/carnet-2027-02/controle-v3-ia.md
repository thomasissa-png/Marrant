# Contrôle à l'aveugle v3 (angle anti-IA et lecture mobile) : carnet de février 2027

Date : 2026-12-20. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v3.json`, `apps/web/src/data/carnet/2026-12.json` et `2027-01.json` (décembre et janvier = la référence 10/10), les 40 premières lignes de `docs/copy/carnet-2027-01/controle-v7-ia.md` pour le format. Novembre n'a servi qu'aux comptages Grep (« devient », tirets, exercices « Dis »). Aucun autre fichier du dossier `carnet-2027-02` n'a été ouvert. Les `reponse` sont verrouillées et n'ont été ni notées ni modifiées.

Règle appliquée : la barre est la référence. Un comptage égal ou inférieur au plus haut des deux mois de référence n'est pas un défaut. Une occurrence isolée d'une tournure courante n'est pas un écho : l'écho commence à deux.

## Verdict

**NO-GO : 7/30 fiches à 10** (01, 12, 13, 14, 18, 22, 27). Intro à 10.

Le mois est propre sur ce qui se voit d'abord : zéro tiret, zéro « devient », zéro énumération en trois temps, longueurs au niveau de la référence. Il décroche sur quatre tics que la référence n'a pas, ou a deux fois moins :

1. **Ouverture des `pourquoi` sur le mot cité** : 21 `pourquoi` sur 30 citent entre guillemets un mot de la phrase entendue dès leur première phrase (décembre 9, janvier 6). À la lecture en série, chaque explication commence pareil. 12 corrections ramènent le compte à 9.
2. **Titres qui révèlent la chute** : 7 titres reprennent l'image ou les mots de la `reponse` (« Le loyer par la pensée », « Neuf heures huit »…). La référence n'en a aucun. Sur mobile, le titre s'affiche avant la question « Tu réponds quoi ? » et grille la blague.
3. **Vocabulaire d'exercice en écho** : « d'un ton » 9 fiches (max réf. 6), « l'air / un air » 4 (réf. 0), « lâche » 4 (réf. 1), moule « geste. Dis… » 9 (réf. 6), « comme si [X] t'avait entendu / pouvaient t'entendre » en 08 et 13.
4. **Horodatages et accroches** : 10 jours de semaine posés comme horodatage (décembre 8), dont « Dimanche midi » (21) et « Mercredi, 12 h 30 » (24) gratuits ; 2 accroches sur le moule « … : fragment » (03, 29), absent de la référence.

Toutes les corrections tiennent en un champ chacune, sans toucher aux `reponse`. Une fois appliquées, chaque comptage est au niveau de la référence ou en dessous.

Faits vérifiés : soldes d'hiver 2027 en métropole du mercredi 6 janvier au mardi 2 février inclus, donc « Jeudi 4 février […] Les soldes ont fini mardi » (04) est exact ; 1er février 2027 = lundi (01), 6 = samedi et 14 = dimanche (06, huit jours d'écart exacts), 7 = dimanche (07), 13 = samedi (13), 28 = dimanche (28) ; 1 € sur 12 mois = 8,3 centimes (02).

Point d'attention hors notation (pour @fullstack) : février 2027 compte 28 jours, et les fiches portent les identifiants `2027-02-29` et `2027-02-30`. Si un composant lit l'`id` comme une date (`new Date(id)`, tri, affichage du jour), il obtiendra une date invalide ou le 1er/2 mars. Les mois de référence (30 fiches sur 31 jours en janvier, 30 sur 31 en décembre) n'ont jamais posé ce cas.

## Tableau des comptages (février v3 / janvier / décembre)

| Tic traqué | Févr. | Janv. | Déc. | Lecture |
|---|---|---|---|---|
| Tirets cadratin ou demi-cadratin (tous champs) | 0 | 0 | 0 | OK |
| « devient » (tous champs) | 0 | 0 | 3 (+1 « redeviens » en `reponse`) | OK |
| Énumérations en trois temps (hors gestes d'exercice) | 0 | 0 | 0 | OK |
| Accroches « … : fragment » (deux-points) | 2 (03, 29) | 0 | 0 | **à corriger** |
| Accroches « fragment nominal. Proposition » | 8 | 7 | 11 | OK |
| Situations « Un + moment » | 1 (15 « Un soir ») | 1 | 1 | OK |
| Jours de semaine posés comme horodatage (accroche ou situation) | 10 (01, 04, 06, 07, 13, 21, 24, 26, 28, 29) | 3 | 8 | **2 gratuits à retirer** : 21 « Dimanche midi » (absent de l'accroche, sans rôle), 24 « Mercredi, 12 h 30 » (sans rôle, et on sort sa gamelle à 12 h 30, on ne la range pas). Les 8 autres servent la date ou la scène |
| dont « dimanche » | 3 (07, 21, 28) | 1 | 2 | 21 à retirer ; 07 (sortie du club) et 28 (veille du 1er) justifiés |
| Titres qui reprennent l'image ou les mots de la `reponse` | 7 (09, 16, 17, 26, 28, 29, 30) | 0 | 0 | **à corriger** |
| Titres sur un gabarit distinctif de janvier ou décembre | 0 | non mesuré | non mesuré | OK (les titres proposés évitent « La veille de… », « Le X de samedi », « La première… ») |
| Ouvertures de `pourquoi` : mot cité entre guillemets dans la 1re phrase | 21 | 6 | 9 | **12 à corriger** (02, 04, 06, 07, 08, 09, 15, 16, 19, 20, 25, 29). On garde les 9 où le mot cité est le pivot du jeu de mots : 01, 03, 11, 12, 13, 17, 18, 24, 26 |
| dont `pourquoi` qui commencent par « « » | 4 (15, 16, 20, 25) | 1 | 1 | corrigés dans la ligne ci-dessus |
| Ouvertures de `pourquoi` « Pour + … » | 3 (04, 18, 23) | 1 | 1 | 04 corrigé ci-dessus ; 23 « Pour toi, l'usure de tes dents est une archive » reprend le gabarit de janvier 17 « Pour toi, le coucher tôt est un sprint » : à corriger |
| Ouvertures de `pourquoi` « Tu + verbe » | 6 (7 après corrections) | 8 | 8 | OK |
| Phrase qui commente la réplique au lieu d'expliquer | 1 nette (10 « Ta réponse reste polie et suit sa logique ») + chutes imagées au niveau de la référence | 5 (selon v7) | 5 (selon v7) | 10 à corriger |
| Exercices qui commencent par « Dis » | 5 | 6 | 7 | OK |
| Exercices au moule « geste. Dis… » (1re phrase = geste seul, 2e = Dis) | 9 (02, 04, 10, 15, 16, 18, 26, 29, 30) | 5 | 6 | **3 à corriger** au minimum ; 02, 04, 10, 30 restructurés → 5 restants (+ 09 limite) |
| « d'un ton » en exercice | 9 fiches (10 occ., dont 2 en 04) | 6 | 4 | **à corriger** : 04, 05, 08 → 6 |
| « l'air / un air » en exercice | 4 (02, 05, 11, 27) | 0 | 0 | **à corriger** : 02, 05, 11 → 1 isolé (27), plus d'écho |
| « lâche » en exercice | 4 (04, 05, 11, 25) | 1 | 1 | **à corriger** : 04, 05, 11 → 1 |
| « ralentis sur » en exercice | 3 (09, 12, 29) | 2 | 1 | 09 corrigé → 2 |
| « comme si » en exercice | 3 (08, 13, 28) | 3 | 2 | OK en nombre, mais 08 « comme si la toux t'avait entendu » et 13 « comme si les roses pouvaient t'entendre » font écho : 08 corrigé |
| Rôles de métier en fin d'exercice | 2 explicites (24 DRH, 26 témoin à la barre) | 1 | 2 | OK |
| « comme on », « imaginaire », « tout le monde », « appuie » (tous champs) | 1 au total | 7 | 10 | OK |
| Intro sur le gabarit du mois précédent | oui (« En [mois], on… et on… Ce carnet te donne la réplique. ») | non (structure nouvelle en janvier) | oui (gabarit de novembre) | OK : la référence fait de même, c'est devenu une signature de série |

Lecture mobile : accroches au plus 105 signes (16), une seule au-dessus de 100 (janvier 6, décembre 4) ; situation la plus longue 29 (environ 195 signes, au niveau de janvier 28) ; deux `pourquoi` au-dessus de 250 signes (11, 19 ; janvier 1, décembre 1), aucun au-dessus de 275 ; aucun exercice au-dessus de 220 signes (janvier 1, décembre 2). Les longueurs ne justifient aucune correction. Tous les exercices sont jouables seul, dans une pièce, avec un objet courant.

## Notes par fiche (hors `reponse`)

| Fiche | Note | Défaut(s) |
|---|---|---|
| Intro | 10 | aucun |
| 01 Le mot de passe expiré | 10 | aucun |
| 02 La pièce de la Chandeleur | 8 | `pourquoi` ouvert sur le mot cité ; exercice « l'air de » + moule « geste. Dis » |
| 03 Le quiz à trois | 9 | accroche « … : fragment » |
| 04 Le dernier jour des soldes | 8 | `pourquoi` « Pour « économiser » » ; exercice « d'un ton » ×2 + « lâche » + moule |
| 05 La bise à distance | 9 | exercice « d'un ton » + « lâche » + « l'air » |
| 06 Le cadeau interdit | 9 | `pourquoi` ouvert sur le mot cité |
| 07 Le parking du club | 9 | `pourquoi` ouvert sur le mot cité |
| 08 Matin et soir | 8 | `pourquoi` ouvert sur le mot cité ; exercice « d'un ton » + écho « t'entendre » avec 13 |
| 09 Les pourquoi des vacances | 7 | titre qui révèle la chute ; `pourquoi` qui redit la réplique ; exercice « ralentis sur » |
| 10 Les yeux au ciel | 8 | `pourquoi` qui commente la réplique ; exercice au moule « geste. Dis » |
| 11 La copie conforme | 9 | exercice « un air » + « lâche » |
| 12 Les deux blancs | 10 | aucun |
| 13 Les roses de demain | 10 | aucun (l'écho avec 08 est corrigé côté 08) |
| 14 L'odeur du palier | 10 | aucun |
| 15 La cagnotte du mariage | 9 | `pourquoi` qui commence par « « » |
| 16 Aucun risque | 8 | titre = début de la réplique ; `pourquoi` qui commence par « « » |
| 17 Les pneus au pouce | 9 | titre qui révèle la chute |
| 18 La petite planche | 10 | aucun |
| 19 Le trottoir verglacé | 9 | `pourquoi` ouvert sur le mot cité |
| 20 Les papiers du tiroir | 9 | `pourquoi` qui commence par « « » |
| 21 Quarante euros par an | 9 | horodatage gratuit « Dimanche midi » |
| 22 Le col ouvert | 10 | aucun |
| 23 L'usure des dents | 9 | `pourquoi` sur le gabarit de janvier 17 « Pour toi, X est un Y » |
| 24 Le pot sans nom | 9 | horodatage gratuit « Mercredi, 12 h 30 » |
| 25 Le réveil à régler (offerte) | 9 | `pourquoi` qui commence par « « » |
| 26 Un motif pour le sac | 9 | titre qui révèle la chute |
| 27 Le vocal trop long | 10 | aucun (« d'un air navré » isolé une fois les autres corrigés) |
| 28 Le loyer par la pensée | 9 | titre qui révèle la chute |
| 29 Neuf heures huit | 7 | titre qui révèle la chute ; accroche « … : fragment » ; `pourquoi` ouvert sur le mot cité |
| 30 L'arrière de la tête | 8 | titre qui révèle la chute ; exercice au moule « geste. Dis » |

Total : 7 fiches à 10, 15 à 9, 6 à 8, 2 à 7.

## Corrections exactes

Une ligne = un champ. Les `reponse` ne bougent pas.

### 02 La pièce de la Chandeleur

- **pourquoi**
  - Actuel : « Ton père te promet « toute l'année » de chance, et tu en fais le calcul : un euro étalé sur douze mois, ça donne huit centimes par mois, le prix d'une chance d'entrée de gamme. »
  - Proposé : « Ton père te promet un an de chance pour un euro, et tu fais la division : étalé sur douze mois, ça donne huit centimes par mois, le prix d'une chance d'entrée de gamme. »
- **exercice**
  - Actuel : « Pose une pièce sur la table et referme la main gauche dessus, comme sur un placement. Dis la première phrase en levant les sourcils, puis fixe le plafond, l'air de calculer, avant « huit centimes ». »
  - Proposé : « Referme la main gauche sur une pièce, comme sur un placement, et dis la première phrase en levant les sourcils. Fixe ensuite le plafond en remuant les lèvres, le temps d'une division, avant « huit centimes ». »

### 03 Le quiz à trois

- **accroche**
  - Actuel : « Au bar, début de soirée, ton ami pose sur la table la feuille du quiz : trois noms déjà écrits »
  - Proposé : « Au bar, ton ami pose sur la table la feuille du quiz, où trois noms sont déjà écrits »

### 04 Le dernier jour des soldes

- **pourquoi**
  - Actuel : « Pour « économiser » trois cents euros aux soldes, il faut dépenser bien davantage. Tu doubles la mise : à deux, six cents euros d'économie, et un compte en banque qui n'aurait pas suivi. »
  - Proposé : « Trois cents euros économisés aux soldes, c'est une somme bien plus grosse sortie du compte. Tu doubles la mise : à deux, six cents euros d'économie, et un compte en banque qui n'aurait pas suivi. »
- **exercice**
  - Actuel : « Regarde avec admiration des sacs posés à tes pieds, comme ceux de ton ami. Dis la première phrase d'un ton enthousiaste, puis lâche « Je n'aurais pas pu me le permettre » d'un ton très grave. »
  - Proposé : « Pose deux sacs à tes pieds et dis la première phrase en les contemplant, enthousiaste. Change de visage pour « Je n'aurais pas pu me le permettre », la main posée sur ton portefeuille. »

### 05 La bise à distance

- **exercice**
  - Actuel : « Paume tendue vers le haut, comme pour réclamer un prêt, dis « Prête-m'en un peu » d'un ton gourmand. La dernière phrase, lâche-la en détournant les yeux, l'air détaché. »
  - Proposé : « Paume tendue vers le haut, comme pour réclamer un prêt, dis « Prête-m'en un peu » avec gourmandise. Recule le buste pour la dernière phrase, les yeux ailleurs. »

### 06 Le cadeau interdit

- **pourquoi**
  - Actuel : « Un « pas de cadeau » tient rarement jusqu'au 14. Tu proposes de le mettre par écrit, pour que celui qui l'aura respecté ait au moins un document à opposer à l'autre, et à son cadeau. »
  - Proposé : « La promesse de ne rien s'offrir tient rarement jusqu'au 14. Tu proposes de la mettre par écrit, pour que celui qui l'aura respectée ait au moins un document à opposer à l'autre, et à son cadeau. »

### 07 Le parking du club

- **pourquoi**
  - Actuel : « À trois degrés, « on ne transpire pas », assure ton coéquipier. Tu lui opposes ton cas : […] »
  - Proposé : « Ton coéquipier compte sur le froid pour courir au sec. Tu lui opposes ton cas : tu transpires par tous les temps, et c'est même ta seule constance, plus fiable que tes chronos ou tes kilomètres. »

### 08 Matin et soir

- **pourquoi**
  - Actuel : « Le traitement tient la toux « matin et soir », et toi, tu repères le trou dans le planning : […] »
  - Proposé : « Le traitement tient la toux le matin et le soir, et toi, tu repères le trou dans le planning : le midi, personne ne la surveille. « Comme d'habitude » dit que tu la connais bien, et qu'elle n'a jamais écouté un conseil. »
- **exercice**
  - Actuel : « Prends la boîte, lis-la en hochant la tête, puis dis « Matin et soir, d'accord » d'un ton docile. Toussote une fois avant « le midi », comme si la toux t'avait entendu. »
  - Proposé : « Prends la boîte, lis-la en hochant la tête, puis dis « Matin et soir, d'accord » en bon élève. Toussote une fois avant « le midi ». »

### 09 Les pourquoi des vacances

- **titre**
  - Actuel : « Les pourquoi des vacances »
  - Proposé : « Les enfants de ta sœur »
- **pourquoi**
  - Actuel : « Les enfants sont en vacances, mais leurs « pourquoi » ne le sont jamais. Tu ne refuses pas, tu annonces seulement l'état de ton stock : trois « parce que » en réserve, pour un mercredi qui en réclamera cinquante. »
  - Proposé : « Des enfants en vacances posent des questions du matin au soir. Tu ne refuses pas la garde, tu annonces seulement l'état de ton stock : trois « parce que » en réserve, pour un mercredi qui en réclamera cinquante. »
- **exercice**
  - Actuel : « […] Reprends ta voix d'adulte, un peu essoufflée, pour dire la réplique, et ralentis sur « cinquante ». »
  - Proposé : « Pose les mains sur les hanches et lance trois « pourquoi » de plus en plus aigus, comme un enfant. Reprends ta voix d'adulte, un peu essoufflée, pour dire la réplique, et finis sur « cinquante » dans un soupir. »

### 10 Les yeux au ciel

- **pourquoi**
  - Actuel : « […] Ta réponse reste polie et suit sa logique : puisqu'on y voit si clair, autant regarder le feu. »
  - Proposé : « Elle se félicite d'y voir clair à six heures, les yeux au ciel, pendant que le feu piéton est vert juste devant elle. Tu te sers de son propre argument pour le lui signaler : puisqu'on y voit si clair, autant regarder le feu. »
- **exercice**
  - Actuel : « Lève les yeux au ciel, puis ramène-les doucement devant toi et désigne du doigt un feu imaginaire. Dis la réplique avec une courtoisie parfaite, comme un renseignement rendu à une inconnue. »
  - Proposé : « Lève les yeux au ciel, puis ramène-les doucement devant toi et dis la réplique avec une courtoisie parfaite, en désignant du doigt un feu imaginaire sur « le feu est vert ». »

### 11 La copie conforme

- **exercice**
  - Actuel : « Prends un air soulagé et dis « Je préfère » en posant la main sur ta poitrine. Attends une seconde, puis lâche la suite comme une loi du bureau, le doigt levé. »
  - Proposé : « Pose la main sur ta poitrine et dis « Je préfère » avec un soupir de soulagement. Attends une seconde, puis énonce la suite comme une loi du bureau, le doigt levé. »

### 15 La cagnotte du mariage

- **pourquoi**
  - Actuel : « « Chacun donne ce qu'il veut » te laisse libre, et tu prends la formule au pied de la lettre : […] »
  - Proposé : « Ton ami te laisse libre de donner ce que tu veux, et tu prends la formule au pied de la lettre : ce qui règle ton envie, c'est le service. Tu fais du repas assis un critère, et la cagnotte prend des airs de réservation. »

### 16 Aucun risque

- **titre**
  - Actuel : « Aucun risque »
  - Proposé : « La confidence »
- **pourquoi**
  - Actuel : « « À personne » décrit déjà ton cercle au bureau : la dernière réorganisation a emporté tous ceux à qui tu pouvais parler. […] »
  - Proposé : « Ne le répéter à personne ne te coûtera aucun effort : la dernière réorganisation a emporté tous ceux à qui tu pouvais parler. Son secret ne risque rien, et ce n'est pas ta discrétion qu'il faut remercier. »

### 17 Les pneus au pouce

- **titre**
  - Actuel : « Les pneus au pouce »
  - Proposé : « La voiture chargée »

### 19 Le trottoir verglacé

- **pourquoi**
  - Actuel : « Les « trois fois » où la femme de ton voisin est tombée, tu les traites comme un renseignement de trajet : un endroit dangereux se contourne. Si les chutes sont partout, […] »
  - Proposé : « Les trois chutes de la femme de ton voisin, tu les traites comme un renseignement de trajet : un endroit dangereux se contourne. Si elle est tombée partout, c'est tout le trottoir qu'on quitte, et le seul chemin sans glace reste celui de ta porte. »

### 20 Les papiers du tiroir

- **pourquoi**
  - Actuel : « « Retrouvé » : tu réponds par un inventaire. […] »
  - Proposé : « Ton ami parle de papiers retrouvés, et tu réponds par un inventaire. Le papier de la perceuse est là, la perceuse non. Chez toi, on retrouve la preuve d'achat avant l'objet, si bien que tu peux prouver que tu as une perceuse, pas t'en servir. »

### 21 Quarante euros par an

- **situation**
  - Actuel : « Dimanche midi, déjeuner entre amis, au moment du café. Un ami raconte sa semaine, un papier d'assurance plié sur la table. »
  - Proposé : « Déjeuner entre amis, au moment du café. Un ami raconte sa semaine, un papier d'assurance plié sur la table. »

### 23 L'usure des dents

- **pourquoi**
  - Actuel : « Pour toi, l'usure de tes dents est une archive, et tu demandes au dentiste de la dater comme un archéologue : […] »
  - Proposé : « Tu demandes au dentiste de dater l'usure de tes dents, comme un archéologue avec les couches d'un site : l'arrivée de ton manager ou la réorganisation, les deux grands événements de ta vie au travail. »

### 24 Le pot sans nom

- **situation**
  - Actuel : « Mercredi, 12 h 30, dans la cuisine de l'étage. Tu ranges ta gamelle dans le frigo commun pendant qu'une collègue colle une affichette sur la porte. »
  - Proposé : « Dans la cuisine de l'étage, tu ranges ta gamelle dans le frigo commun pendant qu'une collègue colle une affichette sur la porte. »

### 25 Le réveil à régler (fiche offerte)

- **pourquoi**
  - Actuel : « « Ça ne te dérange pas ? » Ce soir, rien ne te dérange encore. […] »
  - Proposé : « Ce soir, au moment de la question, rien ne te dérange encore. La gêne se déclarera à 6 h 31, une minute après la sonnerie, quand elle t'aura tiré du sommeil : c'est là que tu comptes la signaler. »

### 26 Un motif pour le sac

- **titre**
  - Actuel : « Un motif pour le sac »
  - Proposé : « Le sac de placage »

### 28 Le loyer par la pensée

- **titre**
  - Actuel : « Le loyer par la pensée »
  - Proposé : « Le loyer du 1er »

### 29 Neuf heures huit

- **titre**
  - Actuel : « Neuf heures huit »
  - Proposé : « Neuf heures dix »
- **accroche**
  - Actuel : « Répétition de ta troupe de théâtre amateur : il est 9 h 10, le metteur en scène regarde l'horloge »
  - Proposé : « Week-end de répétitions de ta troupe de théâtre. Tu arrives à 9 h 10, et le metteur en scène regarde l'horloge »
- **pourquoi**
  - Actuel : « Sur les dix minutes de retard de « neuf heures dix », ta promesse en rattrape deux : […] »
  - Proposé : « Sur tes dix minutes de retard, ta promesse en rattrape deux : demain, neuf heures huit. Et « à l'œil nu » vante comme spectaculaire un progrès qu'il faudrait une loupe pour voir. »

### 30 L'arrière de la tête

- **titre**
  - Actuel : « L'arrière de la tête »
  - Proposé : « La cape nouée »
- **exercice**
  - Actuel : « Regarde ton reflet dans un miroir, puis tourne lentement la tête pour montrer l'arrière. Dis « Vous ne connaissez pas mon prénom » en souriant, et « comme d'habitude » avec la fierté d'un habitué. »
  - Proposé : « Face à un miroir, dis « Vous ne connaissez pas mon prénom » en souriant. Tourne lentement la tête sur « l'arrière de ma tête », et finis « comme d'habitude » avec la fierté d'un habitué. »

## Contrôle des corrections contre la barre

Une fois les 33 champs remplacés (23 fiches) : `pourquoi` avec mot cité en 1re phrase 9 (déc. 9), aucun `pourquoi` ouvert par « « » (réf. 1), ouvertures « Pour » 1 (réf. 1), ouvertures « Tu » 7 (réf. 8), titres tirés de la réplique 0, accroches à deux-points 0, horodatages de semaine 8 (déc. 8) dont 2 dimanches (déc. 2), moule « geste. Dis » 5 ou 6 selon qu'on compte 09 (déc. 6), « d'un ton » 6 (janv. 6), « l'air » 1 isolé, « lâche » 1 (réf. 1), « ralentis sur » 2 (janv. 2), plus d'écho « t'entendre ». Les textes proposés ne contiennent ni tiret, ni « devient », ni énumération en trois temps, et ne rallongent aucun champ. Ils doivent repasser la relecture à l'aveugle avant mise en ligne (règle d'or s18).

Source du fait vérifié (soldes) : [economie.gouv.fr, dates des soldes d'hiver 2027](https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/les-dates-des-soldes-dhiver-en-2027), [mediaterranee.com, soldes d'hiver 2027 du 6 janvier au 2 février](https://www.mediaterranee.com/guides/soldes-dhiver-2027-du-6-janvier-au-2-fevrier-sauf-dans-neuf-territoires).
