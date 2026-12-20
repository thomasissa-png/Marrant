# Contrôle à l'aveugle v1 (angle anti-IA et lecture mobile) : carnet de février 2027

Date : 2026-12-20. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v1.json`, `apps/web/src/data/carnet/2027-01.json` et `2026-12.json` (janvier et décembre = la référence 10/10), les titres seuls de `2026-11.json` (pour les gabarits), les 40 premières lignes de `docs/copy/carnet-2027-01/controle-v7-ia.md`. Aucun autre fichier du dossier carnet-2027-02 n'a été ouvert. Les `reponse` sont verrouillées : ni notées, ni modifiées.

## Verdict

**NO-GO : 5/30 fiches à 10** (02-08, 02-09, 02-11, 02-16, 02-18). Intro à 7/10.

Le mois n'a aucun défaut de fond (pas de tiret, pas de « devient », pas de fait faux : les jours de semaine collent au calendrier 2027 et la fin des soldes au mardi 2 février est exacte). Il pèche par la répétition, qui est précisément ce qui trahit une écriture machine quand on lit trente fiches d'affilée sur un téléphone :
1. **Les exercices sont tous coulés dans le même moule** : 30/30 s'ouvrent sur un geste, 27/30 suivent la séquence « geste, puis Dis X, puis changement sur la suite » (janvier 16, décembre 15). Aucun ne s'ouvre sur « Dis » ou sur un complément de circonstance (janvier 9, décembre 9). Dix d'entre eux finissent sur un rôle de métier (« en commercial qui… », « comme un détective… »), contre 2 en janvier.
2. **Les `pourquoi` s'ouvrent 13 fois sur « [Interlocuteur] fait X, et tu fais Y »** (« On te demande… » trois fois), contre environ 5 en janvier.
3. **Horodatages** : 14 accroches s'ouvrent sur un jour de la semaine (janvier 1, décembre 6), 7 situations portent une date complète (« Mercredi 3 février », « (mercredi 10) »), pour la plupart gratuites.
4. **Lecture mobile** : 12 accroches dépassent 100 caractères (janvier 6, décembre 4) et 5 situations dépassent 190 (janvier 1, décembre 0).

Les 55 corrections ci-dessous (25 fiches et l'intro, un champ par correction) suffisent à ramener chaque comptage au niveau de janvier ou de décembre. Une fois appliquées, le mois peut passer en v2 et repasser la relecture à l'aveugle.

**Point hors angle à signaler à @fullstack** : les fiches `2027-02-29` et `2027-02-30` portent des identifiants qui ressemblent à des dates inexistantes (février 2027 a 28 jours). En janvier et décembre, l'id n'est qu'un numéro d'ordre et ne gênait pas. Si une partie du site tire une date de l'id (fiche du jour, tri, sitemap, `new Date()`), ces deux fiches cassent ou glissent en mars. Non vérifié ici (lecture limitée aux fichiers cités).

## Tableau des comptages (février v1 / janvier / décembre)

| Tic traqué | Févr. v1 | Janv. | Déc. | Févr. après corrections | Lecture |
|---|---|---|---|---|---|
| Tirets cadratin ou demi-cadratin (tous champs) | 0 | 0 | 0 | 0 | OK |
| « devient / devenu » | 0 | 0 | 4 (dans `pourquoi`) | 0 | OK, mieux que décembre |
| « c'est ça, le… » / « voilà le… » | 1 (02-30 « voilà le vrai habitué ») | 0 | 0 | 0 | à corriger |
| Exercices sur le moule « geste, puis Dis X, puis changement sur la suite » | **27** | 16 | 15 | 16 | le rédacteur en annonce environ 20 ; au compte strict il y en a 27 (seuls 02-09, 02-10, 02-26 y échappent). 11 à varier (01, 03, 05, 07, 17, 19, 20, 21, 22, 27, 28) |
| Exercices qui s'ouvrent sur un geste | 30/30 | 21/30 | 21/30 | 20/30 | après correction : 4 s'ouvrent sur « Dis », 6 sur un complément de circonstance |
| Exercices qui finissent sur un rôle de métier (« en témoin à la barre », « d'un air d'expert »…) | 10 (01, 06, 07, 17, 19, 21, 24, 26, 27, 28) | 2 | 5 | 3 (06, 24, 26) | « expert » deux fois (01, 17) |
| Exercices qui s'ouvrent sur « Prends » | 5 (03, 04, 11, 15, 21) | 2 | 1 | 3 | OK une fois 03 et 21 corrigés |
| Ouvertures de `pourquoi` « [Interlocuteur] fait X, et tu / Toi, tu… » | **13** (01, 02, 03, 05, 07, 08, 10, 17, 22, 23, 25, 26, 29) | ≈ 5 | ≈ 6 | 5 | dont « On te demande » ×3 (01, 25, 26) et « Ton père te demande » (17) |
| Antithèse « Tu ne X pas, tu Y » dans `pourquoi` | 2 (09, 23) | 0 | 1 | 1 | corriger 23 |
| « Tout le monde sait / connaît » en ouverture de `pourquoi` | 1 (06) | 0 | 0 | 0 | le tic d'explication déjà relevé en janvier v7 |
| Phrases qui commentent au lieu d'expliquer (maxime, méta, redite de la réplique) | 9 (02, 13, 19, 20, 21, 25, 27, 29, 30) | 5 | 5 | 1 (12, conservée) | 19 « La réplique ne porte que sur toi » et 27 « Tu exposes ta déduction sans méchanceté » parlent de la blague au lieu de l'expliquer ; 21 recopie la `reponse` |
| Énumérations en trois temps (hors gestes simples) | 3 (intro, 21 `pourquoi`, 20 `exercice`) | 0 | 0 | 0 | à corriger |
| Formules en écho d'une fiche à l'autre | 8 | 0 | n.c. | 0 | « Recule d'un pas toi aussi » (05/12), « ferme les yeux et dis… Ouvre un œil » (25/28), « à ce tarif » (02 `pourquoi` / 21 `reponse`), « avec bonne volonté » (05/14), « expert » (01/17), « Tu traites X comme » (02/19), « Tu ne X, tu Y » (09/23), « Comme d'habitude » en titre de 30 alors que 08 cite déjà la formule |
| Titres sur un gabarit déjà utilisé | 3 | 0 | 1 | 0 | 10 « Le feu vert de six heures » (gabarit de novembre « Le train de 18 h 12 », « Le lundi de 9 h 40 », déjà repris par 25) ; 14 « La surprise qui sent » (janvier « La surprise sur commande ») ; 30 « Comme d'habitude » (novembre « Ce que tu apportes d'habitude » + écho de 08) |
| Accroches qui s'ouvrent sur un jour de la semaine | **14** | 1 | 6 | 7 | les 7 restants sont justifiés (01 lundi matin, 04 soldes, 06 huit jours avant le 14, 07 sortie du club, 13 veille, 20, 28 dernier jour du mois) |
| Dates complètes « Jour N février » dans `situation` | 7 (01, 03, 04, 10, 14, 20, 28) | 1 | 0 | 3 (04, 14, 28, toutes utiles) | 10 « (mercredi 10) » entre parenthèses est le plus visible |
| Heures gratuites (accroche ou situation) | 3 (01 « 9 h », 14 « 18 h », 24 « 12 h 30 ») | 0 | 0 | 1 (24 en situation) | 10 « 18 h » et 29 « 9 h 10 » sont nécessaires à la chute |
| Accroches ≥ 100 caractères | **12** | 6 | 4 | 5 | |
| Situations ≥ 190 caractères | 5 (02, 13, 14, 22, 29) | 1 | 0 | 1 (02) | |
| `pourquoi` ≥ 200 caractères (aucun ≥ 250) | 20 | 5 | 14 | ≈ 12 | au niveau de décembre après corrections |
| Exercices ≥ 200 caractères | 6 | 7 | 4 | ≈ 5 | OK |
| Accroche plus longue que la situation | 4 (05, 11, 16, 30) | 0 | 0 | 4 | simple constat, aucune note retirée |
| Intro sur le squelette de janvier « En [mois], on te…, et on te… Ce carnet te donne la réplique. » | oui | (référence) | non | oui | format de série accepté (novembre et décembre partageaient le leur) ; le défaut est ailleurs, voir l'intro |

Vérification externe : soldes d'hiver 2027 en métropole du mercredi 6 janvier au mardi 2 février (economie.gouv.fr), donc 02-04 « Jeudi 4 février… les soldes ont fini mardi » est exact. 1er, 3, 4, 6, 10, 13, 14, 20 et 28 février 2027 tombent bien les jours indiqués.

Lecture mobile, hors comptages : tous les exercices sont jouables seul, dans une pièce, avec un objet courant. Une seule incohérence de détail : 02-23 « avant que tu répondes » alors que le dentiste n'a encore rien demandé. Point typographique : l'`apercu` de 02-25 (fiche offerte) utilise l'apostrophe droite, ceux de janvier et décembre l'apostrophe courbe (’) ; à aligner à l'intégration.

## Notes par fiche (hors `reponse`)

| Fiche | Note | Motif principal |
|---|---|---|
| Intro | 7 | énumération en trois temps ; « on te tend une question… une affichette » ne tient pas (une affichette se colle) |
| 02-01 | 6 | accroche tronquée (« regarde par-dessus ») ; date gratuite ; ouverture « On te demande » ; exercice au moule + « expert » |
| 02-02 | 9 | « à ce tarif » en écho de la `reponse` de 02-21 ; « cela donne » |
| 02-03 | 8 | « Mercredi 3 février » gratuit ; exercice au moule |
| 02-04 | 8 | la situation dévoile l'`onTeDit` ; « il faut d'abord les dépenser » inexact |
| 02-05 | 9 | exercice : « Recule d'un pas toi aussi » repris tel quel en 12, « avec bonne volonté » repris en 14 |
| 02-06 | 9 | « Tout le monde sait » ; « face à l'autre et son cadeau » |
| 02-07 | 8 | ouverture en écho ; exercice au moule + rôle (« en athlète ») |
| 02-08 | 10 | |
| 02-09 | 10 | |
| 02-10 | 6 | titre sur gabarit de novembre ; « (mercredi 10) » ; « Mercredi » gratuit ; « devant ses pieds » faux (le feu est en face) |
| 02-11 | 10 | |
| 02-12 | 9 | « Vendredi soir » gratuit en accroche, accroche ≥ 100 |
| 02-13 | 8 | situation de 3 phrases (« te lance la phrase ») ; `pourquoi` dont la 2e phrase redit la 1re |
| 02-14 | 7 | titre en écho de janvier ; « dimanche » deux fois et « 18 h » gratuit ; « on devine une odeur » |
| 02-15 | 9 | « Lundi soir » gratuit, accroche ≥ 100 |
| 02-16 | 10 | |
| 02-17 | 8 | « Ton père te demande… » ; exercice au moule, « d'un air d'expert », « Plante… et enfonce-le » |
| 02-18 | 10 | |
| 02-19 | 8 | phrase méta en fin de `pourquoi` ; exercice au moule + « d'un air d'inspecteur » |
| 02-20 | 7 | « Samedi 20 février » ; « tu en tires une philosophie » ; exercice en trois temps |
| 02-21 | 7 | accroche bancale (« Au café d'un déjeuner ») ; `pourquoi` qui recopie la `reponse` + énumération ; exercice au moule + rôle |
| 02-22 | 7 | « Lundi midi » ×2 ; situation ≥ 190 ; exercice au moule, « ton interlocutrice » |
| 02-23 | 7 | « avant que tu répondes » incohérent ; antithèse « Tu ne… tu… » ; ouverture en écho |
| 02-24 | 8 | accroche horodatée ≥ 100 ; `pourquoi` qui redit la `reponse` et mêle CDI et titularisation |
| 02-25 | 9 | fiche offerte : ouverture « On te demande », maxime obscure en clôture |
| 02-26 | 9 | ouverture « On te demande » |
| 02-27 | 7 | « ni écrit ni appelé », clôture qui commente ; « Samedi matin » ; exercice au moule + « détective » |
| 02-28 | 9 | exercice calqué sur 25 (« ferme les yeux et dis… Ouvre un œil ») + « en technicien » |
| 02-29 | 8 | situation ≥ 190, « regarde… regarde » ; maxime « comme tous les bons progrès » |
| 02-30 | 8 | titre en écho ; « voilà le vrai habitué » + maxime |

## Corrections exactes

Un champ par ligne. Aucune `reponse` touchée. Les textes proposés ont été vérifiés contre les comptages : zéro tiret, zéro « devient », zéro « tout le monde », zéro « comme on », pas de nouvel écho entre fiches.

**Intro** (7)
- `intro` : actuel « En février, on te tend une pièce à la Chandeleur, une question sur le 14 et une affichette sur le frigo du bureau. Ce carnet te donne la réplique. » → proposé « En février, on te glisse une pièce à la Chandeleur et on te propose de ne rien s'offrir le 14. Ce carnet te donne la réplique. »

**02-01** (6)
- `accroche` : actuel « Lundi, 9 h, ton écran rouge annonce un mot de passe expiré, et le technicien du support regarde par-dessus » → proposé « Lundi matin, mot de passe expiré. Le technicien du support lit l'écran par-dessus ton épaule »
- `situation` : actuel « Lundi 1er février, 9 h. Tu allumes ton ordinateur, un écran rouge t'annonce que ton mot de passe a expiré. Le technicien du support, debout derrière toi, regarde l'écran. » → proposé « Lundi matin, tu allumes ton ordinateur, et un écran rouge t'annonce que ton mot de passe a expiré. Le technicien du support, debout derrière toi, regarde l'écran. »
- `pourquoi` : actuel « On te demande un secret que personne ne devine, et tu en as un à portée de main : ton salaire, que tout le service tente de percer à la machine à café depuis des années. Personne n'a trouvé, ce qui en fait le meilleur mot de passe de l'étage. » → proposé « Un bon mot de passe est un secret que personne ne devine. Ton salaire, tout le service tente de le percer à la machine à café depuis des années, sans succès : c'est le meilleur mot de passe de l'étage. »
- `exercice` : actuel « Fixe l'écran et tape lentement dans le vide, comme si tu saisissais chaque lettre. Dis « Je mets mon salaire » avec le sérieux d'un expert en sécurité, puis baisse la voix pour la suite, sur le ton d'un secret de bureau. » → proposé « Dis « Je mets mon salaire » en tapant lentement dans le vide, lettre par lettre, les yeux sur l'écran. Pour la suite, baisse la voix et penche-toi, comme pour un secret de bureau. »

**02-02** (9)
- `pourquoi` : actuel « Ton père te promet une année de chance, et tu en fais le calcul : un euro étalé sur douze mois, cela donne huit centimes par mois. Tu traites la tradition comme un forfait dont on lit le prix mensuel, et à ce tarif, on n'attend pas de miracle. » → proposé « Ton père te promet une année de chance, et tu en fais le calcul : un euro étalé sur douze mois, ça donne huit centimes par mois, le prix d'une chance d'entrée de gamme. »

**02-03** (8)
- `situation` : actuel « Mercredi 3 février, au bar, en début de soirée. Ton ami pose sur la table la feuille d'équipe du quiz, où trois noms sont déjà écrits. » → proposé « Au bar, en début de soirée. Ton ami pose sur la table la feuille d'équipe du quiz, où trois noms sont déjà écrits. »
- `exercice` : actuel « Prends la feuille d'équipe et regarde-la longuement. Dis la première moitié d'une voix fière, puis compte « trois pots » sur tes doigts et baisse le ton sur « dont deux morts ». » → proposé « Feuille d'équipe en main, annonce « Je suis cultivé comme mon balcon » d'une voix fière. Compte ensuite « trois pots » sur tes doigts et laisse retomber la main sur « dont deux morts ». »

**02-04** (8)
- `situation` : actuel « Jeudi 4 février, devant la boutique, ton ami te rejoint, trois grands sacs à chaque main. Les soldes ont fini mardi : il a fait ses achats le dernier jour et en est encore tout content. » → proposé « Jeudi 4 février, devant la boutique, ton ami te rejoint, trois grands sacs à chaque main, l'air ravi. » (la 2e phrase dévoilait l'`onTeDit`)
- `pourquoi` : actuel « Pour économiser trois cents euros aux soldes, il faut d'abord les dépenser. Tu fais le calcul à deux, six cents euros d'économie, et tu constates que ton compte n'aurait pas suivi. » → proposé « Pour économiser trois cents euros aux soldes, il faut dépenser bien davantage. Tu fais le calcul à deux, six cents euros d'économie, et tu constates que ton compte n'aurait pas suivi. »

**02-05** (9)
- `exercice` : actuel « Recule d'un pas toi aussi, puis tends la main ouverte, paume vers le haut, en réclamant un prêt. Dis « Prête-m'en un peu » avec bonne volonté, et prends un air détaché pour la dernière phrase. » → proposé « Paume tendue vers le haut, comme pour réclamer un prêt, dis « Prête-m'en un peu » d'un ton gourmand. La dernière phrase, lâche-la en détournant les yeux, l'air détaché. »

**02-06** (9)
- `pourquoi` : actuel « Tout le monde sait qu'un « pas de cadeau » ne tient pas toujours jusqu'au 14. Tu proposes de le mettre par écrit, pour que celui qui l'aura respecté ait au moins un document à montrer, face à l'autre et son cadeau. » → proposé « Un « pas de cadeau » tient rarement jusqu'au 14. Tu proposes de le mettre par écrit, pour que celui qui l'aura respecté ait au moins un document à opposer à l'autre, et à son cadeau. »

**02-07** (8)
- `pourquoi` : actuel « Ton coéquipier trouve l'idéal dans le froid, et tu t'avoues l'exception : tu transpires par tous les temps. C'est la seule chose qui ne varie pas chez toi, ni les chronos, ni les kilomètres. » → proposé « Trois degrés, ton coéquipier y voit l'idéal du coureur qui ne transpire pas. Tu lui opposes ton cas : tu transpires par tous les temps, et c'est même ta seule constance, plus fiable que tes chronos ou tes kilomètres. »
- `exercice` : actuel « Passe le dos de la main sur ton front, comme si tu venais de finir, et dis « Moi, je transpire à toute température » d'une voix posée. Ralentis sur « régularité », en athlète qui annonce son seul record. » → proposé « Dis la réplique d'une voix posée en t'essuyant le front du dos de la main, alors que tu n'as pas encore couru un mètre. Garde « régularité » pour la fin, en détachant chaque syllabe. »

**02-10** (6)
- `titre` : actuel « Le feu vert de six heures » → proposé « Les yeux au ciel »
- `accroche` : actuel « Mercredi, 18 h, à un feu piéton, ciel encore clair. Une inconnue attend à côté de toi et lève les yeux » → proposé « Vers 18 h, à un feu piéton, le ciel est encore clair. Une inconnue à côté de toi lève les yeux »
- `situation` : actuel « Un soir de février (mercredi 10), 18 h, à un feu piéton, le ciel encore clair. Une inconnue attend à côté de toi et lève les yeux. » → proposé « Un soir de février, vers 18 h, à un feu piéton, le ciel encore clair. Une inconnue attend à côté de toi et lève les yeux. »
- `pourquoi` : actuel « L'inconnue se réjouit de la lumière, et tu t'en sers avec politesse : si l'on y voit si clair, on voit aussi que le feu est vert. Elle regardait le ciel, tu lui fais regarder devant ses pieds. » → proposé « Elle se félicite d'y voir clair à six heures, les yeux au ciel, pendant que le feu piéton est vert juste devant elle. Ta réponse reste polie et suit sa logique : puisqu'on y voit si clair, autant regarder le feu. »
- `exercice` : actuel « Lève les yeux au ciel, puis baisse-les doucement vers le sol en désignant le feu du doigt. Dis la réplique avec une courtoisie parfaite, comme un renseignement rendu à une inconnue. » → proposé « Lève les yeux au ciel, puis ramène-les doucement devant toi en désignant le feu du doigt. Dis la réplique avec une courtoisie parfaite, comme un renseignement rendu à une inconnue. » (un feu piéton se regarde en face, pas au sol)

**02-12** (9)
- `accroche` : actuel « Vendredi soir, dans le salon, ton ou ta partenaire a peint deux carrés blancs sur le mur et te regarde » → proposé « Dans le salon, ton ou ta partenaire a peint deux carrés blancs sur le mur et te regarde »

**02-13** (8)
- `situation` : actuel « Samedi matin, chez la fleuriste du quartier, la veille de la Saint-Valentin. Les seaux de roses sont presque pleins, et tu hésites devant l'étiquette du prix. La fleuriste, qui finit un bouquet pour un autre client, te lance la phrase sans lever les yeux. » → proposé « Samedi matin, chez la fleuriste, la veille de la Saint-Valentin. Tu hésites devant l'étiquette des roses, et la fleuriste te prévient sans lever les yeux de son bouquet. »
- `pourquoi` : actuel « Les roses ne lisent pas les étiquettes : tu les prends pendant qu'elles ignorent encore leur prix de demain. Tu fais de l'achat du jour une affaire de confidences, et tu en profites avant qu'elles l'apprennent. » → proposé « Tu parles des roses comme d'actions en bourse : tant qu'elles ignorent la hausse de demain, elles se vendent au cours du jour. La fleuriste vient de te souffler l'information, et tu achètes en initié. »

**02-14** (7)
- `titre` : actuel « La surprise qui sent » → proposé « L'odeur du palier »
- `accroche` : actuel « Dimanche 14 février, 18 h. Tu rentres de ta course, on devine une odeur de cuisine depuis le palier » → proposé « Le 14 février au soir, tu rentres de ta course, et une odeur de cuisine t'attend dès le palier »
- `situation` : actuel « Dimanche 14 février, 18 h. Tu rentres de ta course du dimanche, et depuis le palier on devine que quelque chose cuit dans la cuisine. Ton ou ta partenaire t'ouvre la porte avec un sourire en coin. » → proposé « Le 14 février, en fin de journée. Tu rentres de ta course et, dès le palier, ça sent la cuisine. Ton ou ta partenaire t'ouvre la porte avec un sourire en coin. »

**02-15** (9)
- `accroche` : actuel « Lundi soir, dans le hall du cinéma, dix minutes avant la séance, ton ami te montre une cagnotte en ligne » → proposé « Dans le hall du cinéma, dix minutes avant la séance, ton ami te montre une cagnotte en ligne »
- `situation` : actuel « Lundi soir, dans le hall du cinéma, dix minutes avant la séance. Ton ami sort son téléphone et te montre une page de cagnotte en ligne. » → proposé « Un soir, dans le hall du cinéma, dix minutes avant la séance. Ton ami sort son téléphone et te montre une page de cagnotte en ligne. »

**02-17** (8)
- `pourquoi` : actuel « Ton père te demande un contrôle technique, et tu lui réponds avec sa propre méthode : celle qu'il applique aux melons, un pouce sur la peau pour décider. Si ça marche pour les fruits, ça marche pour les pneus, et il ne peut pas dire le contraire. » → proposé « La pression se mesure au manomètre, mais tu réponds avec la méthode de ton père, celle du pouce sur les melons. Si elle vaut pour les fruits, elle vaut pour les pneus, et il ne peut pas dire le contraire. »
- `exercice` : actuel « Plante ton pouce dans le dossier d'une chaise ou dans un coussin et enfonce-le en hochant la tête, d'un air d'expert. Dis la réplique, en retenant un sourire sur « comme tes melons ». » → proposé « Dis la réplique en enfonçant le pouce dans un coussin, la tête penchée comme au rayon des fruits. Sur « comme tes melons », retiens un sourire. »

**02-19** (8)
- `pourquoi` : actuel « Tu traites l'information comme un renseignement de trajet : un endroit dangereux se contourne, mais si les chutes sont partout, c'est tout le trottoir qu'on quitte. La réplique ne porte que sur toi et sur ta prudence. » → proposé « Tu traites l'information comme un renseignement de trajet : un endroit dangereux se contourne, mais si les chutes sont partout, c'est tout le trottoir qu'on quitte, et le seul chemin sans glace reste celui de ta porte. »
- `exercice` : actuel « Avance à petits pas, bras écartés, comme sur de la glace. Dis la première question d'un air d'inspecteur, puis fais demi-tour d'un pas lent sur « je rentre ». » → proposé « À petits pas, bras écartés comme sur de la glace, pose la première question d'un ton méthodique. Sur « je rentre », fais demi-tour, toujours à petits pas. »

**02-20** (7)
- `situation` : actuel « Samedi 20 février, chez un ami qui vide un tiroir de papiers sur la table du salon pour les ranger dans un classeur. Il en lève un, la facture d'un appareil, et te regarde. » → proposé « Samedi, chez un ami qui vide un tiroir de papiers sur la table du salon pour les ranger dans un classeur. Il en lève un, la facture d'un appareil, et te regarde. »
- `pourquoi` : actuel « Tu réponds par un inventaire : le papier de la perceuse est là, la perceuse non. Chez toi, on retrouve la preuve d'achat avant l'objet, et tu en tires une philosophie. » → proposé « Tu réponds par un inventaire : le papier de la perceuse est là, la perceuse non. Chez toi, on retrouve la preuve d'achat avant l'objet, si bien que tu peux prouver que tu as une perceuse, pas t'en servir. »
- `exercice` : actuel « Lève une feuille devant toi comme une pièce à conviction, puis cherche du regard autour de toi sans trouver ce que tu cherches. Dis la première phrase fièrement, la seconde avec lassitude, la dernière en haussant les épaules. » → proposé « Brandis une feuille comme une pièce à conviction pendant la première phrase. Sur « La perceuse, non », baisse-la et cherche du regard autour de toi, puis hausse les épaules pour finir. »

**02-21** (7)
- `accroche` : actuel « Au café d'un déjeuner entre amis, un ami raconte sa semaine, un papier d'assurance plié sur la table » → proposé « Fin de déjeuner entre amis, café servi. Un ami pose sur la table un papier d'assurance plié »
- `pourquoi` : actuel « Tu mets un prix sur ta flemme : quarante euros par an, le gain de ton ami. À ce tarif, elle est compétitive, puisqu'elle te dispense d'appeler, d'attendre et de négocier. » → proposé « Ton ami a passé sa semaine à négocier pour gagner quarante euros par an. Tu retournes le chiffre : c'est ce que ta flemme te coûte, et pour une année sans parler à un assureur, tu trouves le prix raisonnable. »
- `exercice` : actuel « Prends ta tasse, regarde le papier un instant et dis « Quarante euros » d'un ton modeste. Pose la tasse avant « ma flemme » et dis la fin en commercial qui défend sa gamme. » → proposé « Tasse à la main, dis « Quarante euros, c'est le prix de ma flemme » d'un ton modeste. Pose la tasse pour la seconde phrase, et dis-la en vantant ton produit. »

**02-22** (7)
- `accroche` : actuel « Lundi midi, devant un restaurant, ta mère arrive emmitouflée et son regard descend sur ton cou nu » → proposé « Devant le restaurant, ta mère arrive emmitouflée, et son regard descend sur ton cou nu »
- `situation` : actuel « Lundi midi, devant la porte d'un restaurant où tu retrouves ta mère pour déjeuner. Elle arrive emmitouflée jusqu'au menton, s'arrête devant toi, et son regard descend sur ton cou, que ton col ouvert laisse nu. » → proposé « Devant un restaurant où tu retrouves ta mère pour déjeuner. Elle arrive emmitouflée jusqu'au menton, et son regard descend sur ton cou, que ton col ouvert laisse nu. »
- `exercice` : actuel « Remonte ton col d'une main, lentement, en soutenant le regard de ton interlocutrice. Dis « Tu as vu la météo ? » d'un ton léger, puis baisse les yeux vers ton propre cou sur « ton regard ». » → proposé « Face à un miroir, remonte ton col d'une main en disant « Tu as vu la météo ? » d'un ton léger. Sur « ton regard », baisse les yeux vers ton propre cou. »

**02-23** (7)
- `accroche` : actuel « Chez le dentiste, fauteuil incliné et lampe braquée, il retire le miroir de ta bouche avant que tu répondes » → proposé « Chez le dentiste, fauteuil incliné et lampe dans les yeux, il retire le miroir de ta bouche »
- `situation` : actuel « Chez le dentiste, fauteuil incliné, la lampe braquée sur toi. Il a regardé de près, puis retire le miroir de ta bouche avant même que tu puisses répondre. » → proposé « Chez le dentiste, fauteuil incliné, la lampe braquée sur toi. Il examine tes dents de près, puis retire le miroir de ta bouche. » (répondre à quoi ? il n'a encore rien dit)
- `pourquoi` : actuel « Le dentiste constate l'usure, et tu lui demandes de la dater, comme un archéologue : l'arrivée de ton manager ou la réorganisation, les deux grands événements de ta vie au travail. Tu ne contestes pas le diagnostic, tu veux remonter à la source. » → proposé « Pour toi, l'usure de tes dents est une archive, et tu demandes au dentiste de la dater comme un archéologue : l'arrivée de ton manager ou la réorganisation, les deux grands événements de ta vie au travail. »

**02-24** (8)
- `accroche` : actuel « Mercredi, 12 h 30, cuisine de l'étage. Tu ranges ta gamelle, une collègue colle une affichette sur la porte » → proposé « Cuisine de l'étage. Tu ranges ta gamelle, une collègue colle une affichette sur le frigo »
- `pourquoi` : actuel « Le pot sans nom, au fond, est là depuis avant toi : en entreprise, cette ancienneté vaut un CDI. Tu proposes de le titulariser, comme on le fait d'un contractuel qui a trop duré pour qu'on ose le renvoyer. » → proposé « Le pot sans nom du fond a plus d'ancienneté que toi, et personne n'a jamais osé le jeter. Tu demandes pour lui ce qu'on accorde à un contractuel resté trop longtemps : la titularisation, et le droit de ne plus jamais être viré du frigo. »

**02-25** (9, fiche offerte)
- `pourquoi` : actuel « On te demande ton avis, et tu promets de le donner, mais pas tout de suite : la gêne se déclarera à 6 h 31, une minute après la sonnerie, quand elle t'aura réveillé pour de bon. Une protestation sert surtout à l'heure où elle fait mal. » → proposé « Ta réponse est honnête, à une minute près : ce soir, rien ne te dérange encore. La gêne se déclarera à 6 h 31, juste après la sonnerie, et c'est à ce moment-là que tu comptes la signaler. »

**02-26** (9)
- `pourquoi` : actuel « On te demande de la méchanceté, et tu cherches une raison : on n'en veut pas à un sac sans motif. Il te faut un grief pour plaquer, et à défaut, tu demandes à l'entraîneur de t'en fournir un. » → proposé « La méchanceté, chez toi, demande un motif : tu n'en veux pas à un sac qui ne t'a rien fait. Il te faut un grief pour plaquer, et à défaut, tu demandes à l'entraîneur de t'en fournir un. »

**02-27** (7)
- `accroche` : actuel « Samedi matin devant la boulangerie, ton ami agite son téléphone entre vous, messagerie ouverte » → proposé « Devant la boulangerie, ton ami agite son téléphone entre vous, messagerie ouverte »
- `pourquoi` : actuel « Tu raisonnes en catégories : un message urgent s'écrit, un message grave s'appelle. Le sien n'a été ni écrit ni appelé, donc il ne restait que la troisième catégorie, celle des vocaux, la longueur. Tu exposes ta déduction sans méchanceté. » → proposé « Tu classes les messages par gravité : l'urgent s'écrit, le grave se dit au téléphone. Ton ami a choisi le vocal, ni l'un ni l'autre, et par élimination il ne reste qu'une explication : il avait beaucoup à dire. »
- `exercice` : actuel « Compte sur tes doigts « urgent », puis « grave », en regardant le téléphone de ton ami d'un air navré. Dis la dernière phrase en grande conclusion, comme un détective à la fin de l'enquête. » → proposé « Les yeux sur un téléphone, compte « urgent », puis « grave », sur tes doigts, d'un air navré. La dernière phrase vient seule, lentement, sur le ton d'une conclusion. »

**02-28** (9)
- `exercice` : actuel « Pose deux doigts sur ta tempe, ferme les yeux et dis « Je te l'ai envoyé par la pensée » d'un ton concentré. Ouvre un œil et ajoute « Dis-moi si tu l'as reçu » en technicien qui vérifie une ligne. » → proposé « Dis « Je te l'ai envoyé par la pensée » deux doigts sur la tempe, d'un ton concentré. Pour la suite, tends l'oreille vers la porte, comme si tu attendais l'accusé de réception. »

**02-29** (8)
- `situation` : actuel « Samedi, premier jour du week-end de répétitions de ta troupe de théâtre amateur. Il est 9 h 10, tu pousses la porte de la salle des fêtes. Le metteur en scène, debout sur la scène, te regarde, puis regarde l'horloge au mur. » → proposé « Samedi, premier jour du week-end de répétitions de ta troupe de théâtre amateur. À 9 h 10, tu pousses la porte de la salle des fêtes, et le metteur en scène lève les yeux vers l'horloge. »
- `pourquoi` : actuel « On te reproche dix minutes, et tu promets d'en rattraper deux : demain, neuf heures huit. Le progrès est mesurable et presque invisible, comme tous les bons progrès : « à l'œil nu » promet une différence que seule une loupe pourrait confirmer. » → proposé « Sur les dix minutes de retard, ta promesse en rattrape deux : demain, neuf heures huit. Et « à l'œil nu » vante comme spectaculaire un progrès qu'il faudrait une loupe pour voir. »

**02-30** (8)
- `titre` : actuel « Comme d'habitude » → proposé « L'arrière de la tête »
- `pourquoi` : actuel « Le coiffeur ne sait pas ton prénom, mais il connaît l'arrière de ta tête, là où toi-même tu ne te vois jamais : voilà le vrai habitué. « Comme d'habitude » sert alors de signature, entre deux personnes qui ne se connaissent que par un côté. » → proposé « Le coiffeur ignore ton prénom, mais il connaît l'arrière de ta tête, que toi-même tu ne vois jamais. Votre « comme d'habitude » repose sur cette moitié-là, et elle suffit pour te couper les cheveux. »

## Après application

Les 11 exercices variés (01, 03, 05, 07, 17, 19, 20, 21, 22, 27, 28) ramènent le moule « geste, puis Dis, puis » de 27 à 16, soit le niveau de janvier, et les rôles de métier de 10 à 3. Les ouvertures « [Interlocuteur] fait X, et tu… » passent de 13 à 5. Les accroches horodatées passent de 14 à 7, toutes justifiées par la chute ou le calendrier. La v2 doit repasser une relecture à l'aveugle (règle d'or s18) ; les fiches 08, 09, 11, 16 et 18 n'ont pas à bouger.
