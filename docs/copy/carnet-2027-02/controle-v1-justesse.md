# Contrôle v1 : justesse du carnet de février 2027 (relecture à l'aveugle)

Date : 2026-12-20. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v1.json`, `apps/web/src/data/carnet/2026-10.json`, `2026-11.json`, `2026-12.json`, `2027-01.json`, `docs/copy/ton-alex.md`. Barre : décembre et janvier = 10/10. Les `reponse` sont verrouillées : non notées, aucune modification proposée.

## Verdict

**NO-GO : 14/30 à 10, intro à 9.** Seize fiches à 9 (01, 02, 03, 04, 07, 08, 10, 11, 12, 16, 17, 21, 23, 25, 27, 29). Aucune fiche sous 9. Toutes les corrections portent sur des champs hors `reponse` et tiennent en une passe d'édition.

Contrôles mécaniques : zéro tiret cadratin ou demi-cadratin, zéro « devient » (Grep sur le fichier). Partenaire toujours « ton ou ta partenaire » (06, 12, 14, 25). Jours de la semaine tous justes (1er février 2027 = lundi) ; 29 et 30 ne sont pas datées.

Faits vérifiés :
- Soldes d'hiver 2027 en métropole : du mercredi 6 janvier au mardi 2 février. « Les soldes ont fini mardi » le jeudi 4 est juste.
- Vacances d'hiver 2027 : zone C du 6 au 22 février, zone A du 13 février au 1er mars, zone B du 20 février au 8 mars. La fiche 09 (mardi 9) et la fiche 17 (mercredi 17, départ à la montagne) tombent bien en vacances (zone C, puis zones A et C).
- Coucher du soleil à Paris le 10 février : vers 18 h 00. « 18 h, ciel encore clair » est juste.
- Chandeleur : tenir une pièce dans la main gauche en faisant sauter la première crêpe de la droite. La tradition est juste, et le calcul aussi (100 centimes / 12 = 8,3).
- Roses : 3,50 à 5 € hors fête, avec une hausse de 30 à 100 % à la Saint-Valentin. « De cinq à huit euros » est plausible (+60 %) dans la bouche d'une fleuriste.

**Contexte « loisir » (29) : oui, il gêne.** C'est la seule occurrence en cinq mois. D'octobre à février, les contextes sont quotidien, boulot, amis, famille, couple, sport et soirée. Il crée un filtre à une seule fiche, et si le type `contexte` du site est une liste fermée, la valeur casse l'affichage ou la compilation. Je propose « amis » (troupe d'amateurs qui se tutoient, comme le club de janvier 20 rangé en « soirée »). Ne garder « loisir » que si le site l'accepte et qu'on prévoit d'autres fiches dans cette catégorie.

Signalements hors note (réponses verrouillées, pour information) :
- 03 : la réponse accorde au masculin (« Je suis cultivé »), donc elle attribue un genre à « tu ».
- 16 et 23 : deux réponses sur la réorganisation dans le même mois.
- 04 et 21 : deux fiches « j'ai économisé X euros » dans le même mois.

## Notes

| Fiche | Titre | Note | Constat |
|---|---|---|---|
| Intro | | 9 | Reprend « on te tend » de l'intro de janvier, et « on te tend [...] une affichette sur le frigo » ne tient pas : l'affichette est collée sur la porte, pas tendue. La pièce non plus n'est pas tendue (02 : posée sur le plan de travail). |
| 01 | Le mot de passe expiré | 9 | Le technicien tutoie (« Choisis-en un »), la sortie sobre le vouvoie (« Vous avez un conseil »). |
| 02 | La pièce de la Chandeleur | 9 | Exercice quasi copié de janvier 30 (poêle, geste de faire sauter la crêpe), à trois jours d'écart dans le carnet. |
| 03 | Le quiz à trois | 9 | Sortie sobre : « tu me gardes les autres » dit l'inverse de ce qu'il faut (tu laisses les autres questions à l'équipe). |
| 04 | Le dernier jour des soldes | 9 | Jeudi, « devant la boutique », avec six sacs d'achats faits mardi : on ne voit pas pourquoi il les porte encore deux jours après, ni de quelle boutique il s'agit. |
| 05 | La bise à distance | 10 | Juste. |
| 06 | Le cadeau interdit | 10 | Juste : samedi 6, 14 = huit jours plus tard. |
| 07 | Trois degrés au compteur | 9 | Pourquoi : « la seule chose qui ne varie pas chez toi, ni les chronos, ni les kilomètres » dit que chronos et kilomètres ne varient pas non plus. Contresens. |
| 08 | Matin et soir | 9 | Pourquoi confus : « elle a ses horaires, matin et soir d'accord » fait accepter les horaires par la toux, alors que la chute est que le médicament couvre matin et soir et laisse le midi libre. |
| 09 | Les pourquoi des vacances | 10 | Juste (zone C en vacances le 9). |
| 10 | Le feu vert de six heures | 9 | « (mercredi 10) » entre parenthèses ; « devant ses pieds » et « baisse-les vers le sol » alors qu'un feu piéton est en face, à hauteur d'yeux ; « Ça fait du bien » répété à l'identique d'octobre 01 (inconnu, météo, même ouverture, même sortie sobre). |
| 11 | La copie conforme | 9 | Le pourquoi ne dit pas le mot détourné : « copie » pris au sens copie / original. |
| 12 | Les deux blancs | 9 | L'exercice commence par « Recule d'un pas toi aussi », exactement comme celui de 05, sept jours avant. |
| 13 | Les roses de demain | 10 | Juste (samedi 13, veille du 14 ; prix plausible). |
| 14 | La surprise qui sent | 10 | Juste. |
| 15 | La cagnotte du mariage | 10 | Juste (lundi 15). |
| 16 | Aucun risque | 9 | Le pourquoi ne nomme pas « à personne », et « tu lui montres ce qui l'attend » vise la collègue (sa propre mise à l'écart). |
| 17 | Les pneus au pouce | 9 | « Contrôle technique » désigne l'inspection officielle du véhicule, pas un coup d'œil aux pneus ; le mot détourné (« pression ») n'est pas nommé. |
| 18 | La petite planche | 10 | Juste. |
| 19 | Le trottoir verglacé | 10 | Juste ; la sortie sobre rattrape la femme tombée. |
| 20 | Les papiers du tiroir | 10 | Juste (samedi 20 ; « déjà » couvre la déclaration d'avril). |
| 21 | Quarante euros par an | 9 | Accroche : « Au café d'un déjeuner entre amis » se lit comme un lieu (le café du déjeuner). |
| 22 | Le col ouvert | 10 | Juste (lundi 22). |
| 23 | L'usure des dents | 9 | Sortie sobre genrée : « je me sens tendu ». Exercice : « ferme la bouche et dis » est impossible à faire. |
| 24 | Le pot sans nom | 10 | Juste (mercredi 24). |
| 25 | Le réveil de 6 h 30 (offerte) | 9 | Pourquoi genré : « quand elle t'aura réveillé » ; dernière phrase obscure (« Une protestation sert surtout à l'heure où elle fait mal »). Aperçu : « règle le réveil : « Je mets le réveil » », répétition. |
| 26 | Un motif pour le sac | 10 | Juste (vendredi 26 ; l'entraîneur tutoie, la sortie sobre aussi). |
| 27 | Le vocal trop long | 9 | Le pourquoi ne dit pas que tu n'as pas écouté le vocal (c'est toute la chute), et « celle des vocaux, la longueur » est bancal. |
| 28 | Le loyer par la pensée | 10 | Juste (dimanche 28, dernier jour, 2027 non bissextile). |
| 29 | Neuf heures huit | 9 | Contexte « loisir » (voir plus haut). Reste juste : non daté, « demain » tenu par le week-end de répétitions. |
| 30 | Comme d'habitude | 10 | Juste, non daté. |

## Corrections exactes (intro et fiches à 9)

### Intro : 9
`intro` : « En février, on te tend une pièce à la Chandeleur, une question sur le 14 et une affichette sur le frigo du bureau. Ce carnet te donne la réplique. »
→ « En février, on pose une pièce près de ta poêle, on t'annonce « pas de cadeau » pour le 14 et on menace de vider le frigo du bureau. Ce carnet te donne la réplique. »

### 01 « Le mot de passe expiré » : 9
`siTendu` : le technicien tutoie, la sortie doit suivre.
« Merci, j'en choisis un solide. Vous avez un conseil pour ne pas l'oublier ? »
→ « Merci, j'en choisis un solide. Tu as un conseil pour ne pas l'oublier ? »

### 02 « La pièce de la Chandeleur » : 9
`exercice` : quasi-copie de janvier 30 (« Tiens une poêle par le manche et fais un petit mouvement de poignet »). L'exercice doit porter sur la pièce, qui est le sujet de la réplique.
« Serre une pièce dans la main gauche et fais mine de sauter une crêpe de la droite. Dis la première phrase en levant les sourcils, puis fixe le plafond, l'air de calculer, avant « huit centimes ». »
→ « Pose une pièce sur la table et referme la main gauche dessus, comme sur un placement. Dis la première phrase en levant les sourcils, puis fixe le plafond, l'air de calculer, avant « huit centimes ». »

### 03 « Le quiz à trois » : 9
`siTendu` : « tu me gardes les autres » veut dire « réserve-moi les autres ».
« Avec plaisir, je prends la place. Je me charge des questions de cinéma, tu me gardes les autres. »
→ « Avec plaisir, je prends la place. Je me charge des questions de cinéma, je vous laisse les autres. »

### 04 « Le dernier jour des soldes » : 9
Les achats datent de mardi : il faut une raison de porter les sacs jeudi.
1. `accroche` : « Jeudi, devant la boutique, ton ami te rejoint, trois grands sacs à chaque main, tout content de ses soldes »
   → « Jeudi, ton ami passe chez toi, trois grands sacs à chaque main, pour te montrer ses achats des soldes »
2. `situation` : « Jeudi 4 février, devant la boutique, ton ami te rejoint, trois grands sacs à chaque main. Les soldes ont fini mardi : il a fait ses achats le dernier jour et en est encore tout content. »
   → « Jeudi 4 février, ton ami passe chez toi, trois grands sacs à chaque main. Les soldes ont fini mardi : il a fait ses achats le dernier jour, et il vient te les montrer, encore tout content. »

### 07 « Trois degrés au compteur » : 9
`pourquoi` : contresens sur ce qui varie.
« Ton coéquipier trouve l'idéal dans le froid, et tu t'avoues l'exception : tu transpires par tous les temps. C'est la seule chose qui ne varie pas chez toi, ni les chronos, ni les kilomètres. »
→ « Ton coéquipier trouve l'idéal dans le froid, et tu t'avoues l'exception : tu transpires par tous les temps. Tes chronos et tes kilomètres changent d'une semaine à l'autre, ta transpiration jamais : c'est ta seule régularité de coureur. »

### 08 « Matin et soir » : 9
`pourquoi` : remettre la logique dans le bon sens (le médicament couvre deux horaires, la toux garde le troisième).
« Le pharmacien décrit un traitement, et tu décris la toux : elle a ses horaires, matin et soir d'accord, mais le midi elle n'obéit à personne. « Comme d'habitude » dit que tu la connais bien, et qu'elle n'a jamais écouté un conseil. »
→ « Le pharmacien donne un horaire au médicament, et tu en déduis celui de la toux : matin et soir, elle sera tenue, mais le midi, elle reste libre. « Comme d'habitude » dit que tu la connais bien, et qu'elle n'a jamais écouté un conseil. »

### 10 « Le feu vert de six heures » : 9
1. `situation` : « Un soir de février (mercredi 10), 18 h, à un feu piéton, le ciel encore clair. Une inconnue attend à côté de toi et lève les yeux. »
   → « Mercredi 10 février, 18 h, à un feu piéton, le ciel encore clair. Une inconnue attend à côté de toi et lève les yeux. »
2. `onTeDit` (écart avec octobre 01, « Ça fait du bien ce soleil, hein ? ») : « Ça fait du bien : à six heures, on y voit encore clair. »
   → « Vous avez vu ? À six heures, on y voit encore clair. »
3. `siTendu` (octobre 01 : « Oui, ça fait du bien. Bonne journée à vous. ») : « C'est vrai, ça fait du bien. Les jours rallongent, enfin. »
   → « C'est vrai, et ça fait plaisir. Les jours rallongent, enfin. »
4. `pourquoi`, dernière phrase : « Elle regardait le ciel, tu lui fais regarder devant ses pieds. »
   → « Elle regardait le ciel, tu lui fais regarder le feu, juste en face. »
5. `exercice` : « Lève les yeux au ciel, puis baisse-les doucement vers le sol en désignant le feu du doigt. Dis la réplique avec une courtoisie parfaite, comme un renseignement rendu à une inconnue. »
   → « Lève les yeux au ciel, puis redescends-les doucement vers un feu imaginaire, en face de toi, et désigne-le du doigt. Dis la réplique avec une courtoisie parfaite, comme un renseignement rendu à une inconnue. »

### 11 « La copie conforme » : 9
`pourquoi` : nommer le double sens de « copie ».
« Dans un mail, le destinataire principal reçoit la tâche, et ceux qui sont en copie reçoivent seulement l'information. Tu remercies ton collègue de t'avoir placé du bon côté. »
→ « Tu entends « copie » au sens du photocopieur : s'il y a une copie, il y a un original. Dans un mail, l'original, c'est le destinataire principal, celui qui reçoit la tâche. La copie reçoit seulement l'information, et tu remercies ton collègue de t'avoir placé du bon côté. »

### 12 « Les deux blancs » : 9
`exercice` : ouverture identique à 05.
« Recule d'un pas toi aussi, plisse les yeux devant le mur et dis « J'en vois une, énorme » en gestes larges. Pointe la gauche, puis la droite, et ralentis sur « blanc cassé » comme sur un détail capital. »
→ « Plisse les yeux devant un mur, la tête penchée d'un côté puis de l'autre, et dis « J'en vois une, énorme » en gestes larges. Pointe la gauche, puis la droite, et ralentis sur « blanc cassé » comme sur un détail capital. »

### 16 « Aucun risque » : 9
`pourquoi` : nommer « à personne » et retirer la pique contre la collègue.
« Ta promesse ne coûte rien, et elle en dit long : la dernière réorganisation a emporté tous ceux à qui tu pouvais parler. Tu rassures ta collègue sur le secret, et tu lui montres ce qui l'attend. »
→ « Ta collègue te demande de ne le répéter « à personne », et tu la rassures au pied de la lettre : la dernière réorganisation a emporté tous ceux à qui tu pouvais parler. Son secret ne risque rien avec toi, et ce n'est pas ta discrétion qu'il faut remercier. »

### 17 « Les pneus au pouce » : 9
`pourquoi` : « contrôle technique » est faux (c'est l'inspection officielle), et « pression » doit être nommé.
« Ton père te demande un contrôle technique, et tu lui réponds avec sa propre méthode : celle qu'il applique aux melons, un pouce sur la peau pour décider. Si ça marche pour les fruits, ça marche pour les pneus, et il ne peut pas dire le contraire. »
→ « Ton père parle de « pression », et tu l'entends comme au marché : le pouce qu'il enfonce dans chaque melon pour juger s'il est bon. Si sa méthode marche pour les fruits, elle marche pour les pneus, et il ne peut pas dire le contraire. »

### 21 « Quarante euros par an » : 9
`accroche` : « Au café d'un déjeuner entre amis, un ami raconte sa semaine, un papier d'assurance plié sur la table »
→ « Fin de déjeuner entre amis, au moment du café, un ami raconte sa semaine, un papier d'assurance plié sur la table »

### 23 « L'usure des dents » : 9
1. `siTendu` (genre attribué à « tu ») : « Oui, c'est possible, je me sens tendu en ce moment. Qu'est-ce que vous me conseillez ? »
   → « Oui, c'est possible, je traverse une période chargée. Qu'est-ce que vous me conseillez ? »
2. `exercice` : « Pour la fin, ferme la bouche et dis « mon manager », puis « la réorganisation » en pesant des deux mains. »
   → « Pour la fin, retrouve une diction normale et dis « mon manager », puis « la réorganisation » en pesant des deux mains. »

### 25 « Le réveil de 6 h 30 » (offerte) : 9
1. `pourquoi` (genre attribué à « tu », dernière phrase obscure) : « On te demande ton avis, et tu promets de le donner, mais pas tout de suite : la gêne se déclarera à 6 h 31, une minute après la sonnerie, quand elle t'aura réveillé pour de bon. Une protestation sert surtout à l'heure où elle fait mal. »
   → « On te demande si ça te dérange, et tu promets de le dire, mais pas tout de suite : la gêne se déclarera à 6 h 31, une minute après la sonnerie, quand elle t'aura tiré du sommeil. On ne se plaint bien que de ce qu'on vient de subir. »
2. `apercu` (répétition de « réveil ») : « Le soir, au lit, ton ou ta partenaire règle le réveil : « Je mets le réveil à 6 h 30, ça ne te dérange pas ? » Tu réponds quoi ? »
   → « Le soir, au lit, ton ou ta partenaire attrape son téléphone : « Je mets le réveil à 6 h 30, ça ne te dérange pas ? » Tu réponds quoi ? »

### 27 « Le vocal trop long » : 9
`pourquoi` : dire que tu n'as pas écouté, et réparer « celle des vocaux, la longueur ».
« Tu raisonnes en catégories : un message urgent s'écrit, un message grave s'appelle. Le sien n'a été ni écrit ni appelé, donc il ne restait que la troisième catégorie, celle des vocaux, la longueur. Tu exposes ta déduction sans méchanceté. »
→ « Tu n'as pas écouté le vocal, mais tu l'as classé : un message urgent s'écrit, un message grave s'appelle. Le sien n'était ni écrit ni appelé, il ne restait qu'une catégorie, celle que ton ami annonçait lui-même : long. Ta déduction t'a épargné l'écoute. »

### 29 « Neuf heures huit » : 9
`contexte` : « loisir » → « amis » (seule occurrence en cinq mois, filtre à une seule fiche, risque sur le type du site). À garder seulement si le site accepte la valeur et si d'autres fiches « loisir » sont prévues.
