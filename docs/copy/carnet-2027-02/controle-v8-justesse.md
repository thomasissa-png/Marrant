# Contrôle v8 : justesse du carnet de février 2027 (relecture à l'aveugle)

Date : 2026-12-21. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v8.json`, `apps/web/src/data/carnet/2026-10.json`, `2026-11.json`, `2026-12.json`, `2027-01.json`, `docs/copy/ton-alex.md`, les 40 premières lignes de `docs/copy/carnet-2027-01/controle-v7-justesse.md` (format). Aucun autre fichier du dossier `carnet-2027-02` ouvert. Barre : décembre et janvier = 10/10. Les `reponse` sont verrouillées (ni notées ni modifiées).

## Verdict

**NO-GO : 27/30 à 10, intro à 10.** Trois fiches à 9 (01, 15, 23), toutes pour un `exercice` qui ne tient pas dans la scène ou qui suppose une personne absente. Une correction d'un seul champ par fiche, sans toucher `reponse` ni `onTeDit`.

## Vérifications transversales

- **Tirets et « devient »** : Grep `—|–|devien|devenu` sur `fiches-v8.json` → zéro occurrence. PASS.
- **Calendrier (1er février 2027 = lundi, 28 jours)** : 01 « Lundi matin » (1er = lundi) ; 04 « Jeudi 4 février » ; 06 « huit jours » avant le 14 (6 + 8) ; 07 « Dimanche matin » (7 = dimanche) ; 13 « Samedi matin, la veille de la Saint-Valentin » ; 14 = dimanche, sans contradiction ; 26 « vendredi soir » (26 = vendredi) ; 28 « Dimanche 28 février, dernier jour du mois » (année non bissextile). PASS. Les ids 29 et 30 sont des clés opaques ; le « Samedi » de la 29 ne cite aucune date.
- **Faits externes (vérifiés sur le web)** :
  - 04 : soldes d'hiver 2027 du mercredi 6 janvier au **mardi 2 février** en métropole → « Les soldes ont fini mardi » est juste le jeudi 4.
  - 09 : vacances d'hiver de la zone C du 6 au 22 février 2027 (A : 13 février au 1er mars ; B : 20 février au 8 mars) → « Vacances d'hiver » le 9 et la garde du mercredi 10 tiennent. 17 : départ à la montagne le 18 possible en zones A et C.
  - 02 : Chandeleur, pièce dans la main gauche pendant qu'on fait sauter la première crêpe de la main droite, pour la prospérité de l'année → conforme. 100 centimes / 12 = 8,3 : « huit centimes » juste.
  - 10 : coucher du soleil vers 18 h à Paris autour du 10 février, crépuscule civil jusque vers 18 h 30 → « À six heures, on y voit encore clair » est une observation vraie.
  - 26 : la FFR délivre une licence « Rugby Loisir avec plaquage » (XV, X), distincte du rugby à 5 sans plaquage → un placage au sac en rugby loisir est plausible.
  - 17 : la pression des pneus se contrôle au manomètre ; le melon se tâte au pouce côté pédoncule → `pourquoi` juste.
- **Accords sur « tu » hors `reponse`** : aucun adjectif ou participe accordé sur « tu ». Les accords présents portent sur « voix » (09 « essoufflée », 25 « endormie »), « air » (27 « navré ») ou la mère (22 « Emmitouflée »). « Enthousiaste » (04) est épicène. PASS.
- **Tutoiement / vouvoiement** : vouvoiement cohérent avec le pharmacien (08), l'inconnue (10), la fleuriste (13), le dentiste (23), le coiffeur (30), dans `onTeDit`, `reponse` et `siTendu`. Tutoiement cohérent avec le technicien interne (01), le coach (18), l'entraîneur (26), le voisin (19), le metteur en scène (29). PASS.
- **Titres** : aucun ne livre la chute (18 « La petite planche » reprend la phrase dite, comme décembre 24 « Une petite part »). PASS.
- **Offerte** : une seule (25), `apercu` conforme à la scène. PASS.
- **Intro** : même gabarit que janvier, deux scènes exactes (02 la pièce près de la poêle, 06 « pas de cadeau » pour le 14). 10.

## Notes

| Fiche | Titre | Note | Motif |
|---|---|---|---|
| Intro | | 10 | |
| 01 | Le nouveau mot de passe | **9** | `exercice` : tourner la tête « vers le technicien », absent pendant l'exercice |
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
| 15 | La cagnotte du mariage | **9** | `exercice` : « le téléphone de ton ami », ami absent pendant l'exercice |
| 16 | La confidence | 10 | |
| 17 | Départ à la montagne | 10 | |
| 18 | La petite planche | 10 | |
| 19 | Le voisin à la rampe | 10 | |
| 20 | Les papiers du tiroir | 10 | |
| 21 | Quarante euros par an | 10 | |
| 22 | Emmitouflée jusqu'au menton | 10 | |
| 23 | L'usure des dents | **9** | `exercice` : bouche entrouverte « la lampe dans les yeux », alors que le dentiste a retiré le miroir |
| 24 | L'affichette du frigo | 10 | |
| 25 | Le réveil à régler | 10 | |
| 26 | Le sac de placage | 10 | |
| 27 | Le vocal d'hier | 10 | |
| 28 | Le loyer du 1er | 10 | |
| 29 | Neuf heures dix | 10 | |
| 30 | Le coiffeur du quartier | 10 | |

## Corrections exactes (fiches sous 10)

### 01 « Le nouveau mot de passe » : 9
Pendant l'exercice, il n'y a pas de technicien vers qui tourner la tête. C'est le défaut relevé et corrigé en janvier 14 (« Regarde le passant ») ; la référence passe toujours par un « comme vers » ou par un repère présent : décembre 20 « tourne lentement la tête vers la porte, comme vers un collègue qui vient d'entrer », novembre 13 « comme vers quelqu'un debout devant toi ».
`exercice` : « Dis « Je mets mon salaire » en tapant lentement dans le vide, chiffre par chiffre, les yeux sur l'écran. Tourne à peine la tête vers le technicien pour la seconde phrase, sans cesser de taper. »
→ « Dis « Je mets mon salaire » en tapant lentement dans le vide, chiffre par chiffre, les yeux sur l'écran. Tourne à peine la tête par-dessus ton épaule pour la seconde phrase, sans cesser de taper. »

### 15 « La cagnotte du mariage » : 9
Même défaut : l'exercice se fait seul, et il demande le téléphone d'un ami qui n'est pas là. La référence donne un objet que tu as sous la main (janvier 23 « en levant les yeux de ton téléphone », décembre 07 « sans lever les yeux de ton téléphone ») ou rend la personne imaginaire (décembre 27 « un Karim imaginaire »).
`exercice` : « Prends le téléphone de ton ami entre deux doigts et parcours la page de haut en bas, comme un menu. Dis « Je donnerai ce que je veux » sans temps mort, puis lève un sourcil sur « repas assis ». »
→ « Prends un téléphone entre deux doigts et parcours la page de haut en bas, comme un menu. Dis « Je donnerai ce que je veux » sans temps mort, puis lève un sourcil sur « repas assis ». »

### 23 « L'usure des dents » : 9
L'exercice ne joue pas le bon moment. L'accroche et la situation insistent sur le fait que le dentiste « retire le miroir de ta bouche » : tu parles donc bouche libre. Or l'exercice fait dire la première phrase « bouche entrouverte », « en articulant à peine », comme pendant l'examen. C'est le même décalage que celui relevé en janvier 06 (« Descends doucement » pendant que le père monte encore) ; la référence colle au moment de la scène, par exemple décembre 26 « tiens-la sous ton nez sans boire » pour une réplique dite « avant de goûter ».
`exercice` : « Garde la bouche entrouverte et dis la première phrase en articulant à peine, la lampe dans les yeux. Pour la fin, retrouve une diction normale et dis « mon manager », puis « la réorganisation » en pesant des deux mains. »
→ « Renverse la tête en arrière comme dans le fauteuil, et dis la première phrase sur le ton d'une demande d'expertise. Pour la fin, redresse-toi et dis « mon manager », puis « la réorganisation » en pesant des deux mains. »

## Suggestions (sans retrait de point)

Échos repérés en comparant chaque fiche aux quatre mois de référence. Aucun ne retire de point, parce que la référence contient le même type d'écho au moins aussi souvent (motif indiqué).

- **02 / janvier 30** : crêpe qu'on fait sauter, à trois fiches d'intervalle pour un lecteur des deux carnets. C'est le décor imposé par la date, comme la galette deux fois en janvier (11 et 18). L'exercice de la 02 évite d'ailleurs la poêle, ce qui est bien.
- **02, `exercice`** : « Fixe ensuite le plafond en remuant les lèvres, le temps d'une division » rappelle janvier 05 (« en cherchant le total du regard au plafond ») et décembre 22 (« Lève les yeux au plafond, le temps de rédiger ta lettre de tête »). Décembre et janvier ont déjà le plafond deux fois. Option : « Griffonne ensuite la division du bout du doigt sur la table, en remuant les lèvres, avant « huit centimes ». »
- **05, `exercice`** : « Tends la paume vers le haut » est proche de janvier 25 (« en tendant la main paume vers le haut »). Geste courant, fonction différente (réclamer contre donner).
- **10, `exercice`** : « Lève les yeux au ciel » se lit d'abord comme un signe d'agacement, alors que la suite demande « une courtoisie parfaite ». Option : « Lève le regard vers le ciel, puis ramène-le doucement devant toi… ». Le titre peut garder l'expression, puisque l'inconnue lève vraiment les yeux.
- **19** : « Le voisin à la rampe », cramponné sur la glace, fait écho à décembre 09 « Deux mains sur la rambarde ». La référence a le même type d'écho de titre (novembre 02 « Le voisin en bonnet », janvier 15 « Le bonnet sur les oreilles »). Option, titre seul : « Le trottoir verglacé ».
- **27** : un ami, son téléphone ouvert sur la messagerie, un message de la veille que tu n'as pas suivi : même ressort que décembre 07 (« Tu as vu le groupe ? ») et janvier 23 (« Tu as vu mes stories ? »). La réplique est neuve, l'ouverture l'est moins.
- **29** : l'ouverture « À 9 h 10, tu pousses la porte… et le metteur en scène lève les yeux » rappelle novembre 18 (« tu entres dans l'open space à 9 h 40 et un collègue lève les yeux »). Novembre a déjà deux retards (18 et 19).
- **04 / 21** : deux amis qui annoncent une économie (« trois cents euros », « quarante euros »). 17 fiches d'écart, au-delà des 6 fiches jugées suffisantes en v7 (janvier 20 et 22).
- **16 / 23** : la réorganisation revient dans deux `reponse` verrouillées, à 7 fiches d'écart. Rien à corriger ; à garder en tête pour l'arbitrage.
- **23, `pourquoi`** : « les deux grands événements de ta vie au travail » laisse le lecteur faire seul le lien entre le stress et les dents serrées. Option : « les deux grandes sources de tension de ta vie au travail ».

Sources des vérifications : [economie.gouv.fr, soldes d'hiver 2027](https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/les-dates-des-soldes-dhiver-en-2027) ; [vacances-scolaires.com, hiver 2027](https://vacances-scolaires.com/vacances-hiver.php) ; [icalendrier.fr, vacances d'hiver 2027](https://icalendrier.fr/vacances/hiver) ; [FFR, Rugby Loisir avec plaquage](https://api.www.ffr.fr/wp-content/uploads/2025/09/rl-a-plaquer-maj-du-13-6-25.pdf) ; [FFR, Échos du rugby à 5](https://api.www.ffr.fr/wp-content/uploads/2020/06/LES-ECHOS-DU-RUGBY-A-5-n%C2%B030-Juin-2020.pdf) ; [Chandeleur et pièce d'or](https://dubocalalassiette.fr/blog/crepe-et-louis-d-or/) ; [lever et coucher du soleil à Paris](https://www.calendriergratuit.fr/calendrier-solaire/paris.html).
