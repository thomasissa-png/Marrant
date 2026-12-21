# Contrôle v9 : justesse du carnet de février 2027 (relecture à l'aveugle)

Date : 2026-12-21. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v9.json`, `apps/web/src/data/carnet/2026-10.json`, `2026-11.json`, `2026-12.json`, `2027-01.json`, `docs/copy/ton-alex.md`, `docs/copy/carnet-2027-01/controle-v7-justesse.md` (lignes 1 à 40, pour le format). Aucun autre fichier du dossier `carnet-2027-02` ouvert. Barre : décembre et janvier = 10/10. Les `reponse` sont verrouillées : ni notées ni modifiées.

## Verdict

**NO-GO : 28/30 à 10, intro à 10.** Deux fiches à 9 (08, 10). Les deux défauts sont dans l'`exercice`, un seul champ par fiche, et se corrigent en quelques mots, sans réécriture.

## Vérifications transversales

- **Calendrier** (février 2027 : lundi 1er, 28 jours) : 01 « Lundi matin » = lundi 1er ; 02 Chandeleur = mardi 2 ; 04 « Jeudi 4 février » exact ; 06 « Huit jours avant la Saint-Valentin » = samedi 6, exact ; 07 « dimanche matin » = dimanche 7 ; 13 « Samedi matin [...] la veille de la Saint-Valentin » = samedi 13 ; 14 = dimanche ; 20 « ce week-end » posé un samedi ; 24 « Vendredi, on vide le frigo » posé un mercredi ; 26 « vendredi soir » = vendredi 26 ; 28 « Dimanche 28 février, dernier jour du mois » et « Demain, c'est le 1er » exacts (année non bissextile). 29 et 30 : clés opaques, « Samedi » en 29 n'entre en conflit avec rien. **PASS.**
- **Faits externes (vérifiés sur le web)** :
  - 04 : soldes d'hiver 2027 en métropole du mercredi 6 janvier au mardi 2 février inclus, donc « Les soldes ont fini mardi » (jeudi 4) et « mardi, le dernier jour des soldes » sont exacts (economie.gouv.fr, entreprendre.service-public.gouv.fr).
  - 09 : vacances d'hiver de la zone C du samedi 6 au lundi 22 février 2027 (zone A à partir du 13, zone B à partir du 20) ; un appel le mardi 9 pour garder les enfants « mercredi » tient en zone C (arrêté du 22 octobre 2025, relayé par vacances-scolaires-gouv.com, onisep.fr).
  - 10 : coucher du soleil à Paris vers 18 h 02 le 10 février (calendar.center, valeur 2026, la même à une minute près chaque année) : « Vers 18 h [...] le ciel est encore clair » est exact.
  - 02 : la coutume (première crêpe sautée de la main droite, pièce tenue dans la main gauche, prospérité promise pour l'année) est bien décrite (lonelyplanet.fr, rtbf.be). « Ça porte chance toute l'année » est une formulation fidèle.
  - 02 : un euro divisé par douze = 8,3 centimes, « huit centimes » est juste.
- **Tirets** : zéro tiret cadratin, zéro demi-cadratin (Grep). **PASS.**
- **« devient »** : zéro occurrence, ni « devenu » (Grep). **PASS.**
- **Accords genrés sur « tu » hors `reponse`** : aucun adjectif ni participe accordé sur « tu ». Les seuls accords portent sur un nom (09 « ta voix d'adulte, un peu essoufflée », 25 « d'une voix déjà endormie », 03 « d'une voix fière ») ou sur un nom générique au masculin (30 « la fierté d'un habitué », même usage que décembre 30 « l'intérêt d'un client »). Le masculin de 03 « cultivé » est dans la `reponse`. **PASS.**
- **Tutoiement / vouvoiement** : constant dans chaque fiche. Vouvoiement avec pharmacien (08), inconnue (10), fleuriste (13), dentiste (23), coiffeur (30). Tutoiement avec collègues, technicien du support (01), coachs et entraîneurs (18, 26), metteur en scène de troupe amateur (29), voisin qui tutoie en premier (19). **PASS.**
- **Titres** : aucun ne livre la chute. **PASS.**
- **Ton d'Alex** : pote bienveillant, la moquerie retombe sur « toi » ou sur la situation, jamais sur l'interlocuteur. Le seul écart est l'eye-roll de l'exercice 10 (voir correction). Les `siTendu` sont sobres et utiles. **PASS hors 10.**
- **Quasi-copies avec octobre à janvier** : aucune réplique, situation ou exercice repris. Proximités de décor seulement, et déjà présentes dans la référence : 02 et janvier 30 (poêle et crêpe à la Chandeleur, ce qu'impose la coutume de la pièce ; chute et geste différents) ; 11 et décembre 04 (collègue, ordinateur, mail ; décembre 04 et janvier 13 partagent déjà ce décor) ; 07 et novembre 11 (dimanche matin, froid, sport ; chute différente). Comptage sur les doigts en 03, 27, 29, au même rythme que la référence (décembre 01 et 19, janvier 21, novembre 11). **PASS.**
- **Format accroche / situation** : la situation reprend l'accroche dans le même ordre en ajoutant un détail (01, 03, 05, 08, 13, 26...), ce qui est le format de référence. **PASS.**
- **Intro** : même gabarit que janvier (« En [mois], on te... Ce carnet te donne la réplique. »), deux scènes bien choisies (02, 06), sans révéler de chute. **10.**

## Notes

| Fiche | Titre | Note |
|---|---|---|
| Intro | | 10 |
| 01 | Le nouveau mot de passe | 10 |
| 02 | La pièce de la Chandeleur | 10 |
| 03 | Le quiz à trois | 10 |
| 04 | Le dernier jour des soldes | 10 |
| 05 | La bise à distance | 10 |
| 06 | Le cadeau interdit | 10 |
| 07 | Le parking du club | 10 |
| 08 | Matin et soir | **9** |
| 09 | Les enfants de ta sœur | 10 |
| 10 | Les yeux au ciel | **9** |
| 11 | La tête dans l'embrasure | 10 |
| 12 | Les deux blancs | 10 |
| 13 | Les roses de demain | 10 |
| 14 | Le sourire en coin | 10 |
| 15 | La cagnotte du mariage | 10 |
| 16 | La confidence | 10 |
| 17 | Départ à la montagne | 10 |
| 18 | La petite planche | 10 |
| 19 | Le voisin à la rampe | 10 |
| 20 | Les papiers du tiroir | 10 |
| 21 | Quarante euros par an | 10 |
| 22 | Emmitouflée jusqu'au menton | 10 |
| 23 | L'usure des dents | 10 |
| 24 | L'affichette du frigo | 10 |
| 25 | Le réveil à régler | 10 |
| 26 | Le sac de placage | 10 |
| 27 | Le vocal d'hier | 10 |
| 28 | Le loyer du 1er | 10 |
| 29 | Neuf heures dix | 10 |
| 30 | Le coiffeur du quartier | 10 |

## Corrections exactes (fiches sous 10)

### 08 « Matin et soir » : 9
`exercice` : « Prends la boîte » désigne la boîte posée par le pharmacien, absente quand on fait l'exercice seul, et l'exercice demande de la manipuler et de la lire. La référence ne fait jamais manipuler un objet de la scène avec l'article défini : elle passe par l'indéfini (décembre 26 « Prends une tasse », janvier 30 « Tiens une poêle par le manche », janvier 11 « Pose un dessous-de-plat »).
« Prends la boîte, lis-la en hochant la tête, puis dis « Matin et soir, d'accord » avec un zèle exemplaire. Toussote une fois avant « le midi ». »
→ « Prends une boîte de médicaments, lis-la en hochant la tête, puis dis « Matin et soir, d'accord » avec un zèle exemplaire. Toussote une fois avant « le midi ». »

### 10 « Les yeux au ciel » : 9
`exercice` : « Lève les yeux au ciel » se lit d'abord comme l'expression figée (signe d'agacement), et fait donc lever les yeux au ciel devant une inconnue juste avant une réplique à dire « avec une courtoisie parfaite ». Le geste contredit le ton demandé et met la moquerie sur la personne. Pour ce même geste, la référence écrit « Lève les yeux au plafond » (décembre 22), qui ne prête pas à confusion.
« Lève les yeux au ciel, puis ramène-les doucement devant toi et dis la réplique avec une courtoisie parfaite, en désignant du doigt un feu imaginaire sur « le feu est vert ». »
→ « Lève les yeux au plafond, puis ramène-les doucement devant toi et dis la réplique avec une courtoisie parfaite, en désignant du doigt un feu imaginaire sur « le feu est vert ». »

## Suggestions (sans effet sur la note)

1. **Objets absents qu'on regarde ou qu'on désigne** : 13 « Désigne les seaux », 16 « dans le couloir » et « les bureaux vides autour de toi », 26 « Fixe le sac ». La référence en a autant pour un regard ou un geste vers un objet absent (décembre 24 « regarde le couteau s'approcher », décembre 21 « vers le plat », janvier 18 « les yeux sur le plat »), donc pas de point retiré. Pour s'aligner sur les meilleurs cas (janvier 04 « un écran imaginaire », décembre 27 « un Karim imaginaire ») : 13 « Désigne des seaux imaginaires », 26 « Fixe un sac imaginaire ».
2. **12 `exercice`** : « en gestes larges » est rare en français courant ; « avec de grands gestes » se lit plus vite.
3. **10 `titre`** : « Les yeux au ciel » joue sur l'expression figée et fonctionne puisque c'est l'inconnue qui lève les yeux. À garder, mais c'est ce double sens qui a déteint sur l'exercice.
4. **14 `accroche` et `situation`** : « ta course » peut se lire comme une course à pied ou comme une course à faire. Les deux marchent avec « je me change » du `siTendu`, aucune correction nécessaire.
5. **Février, deux fiches « réorganisation »** (16 et 23, toutes deux dans la `reponse`) : à huit jours d'écart, elles se répondent plutôt qu'elles ne se répètent. Rien à faire, signalé pour mémoire.

Sources web : [economie.gouv.fr, soldes d'hiver 2027](https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/les-dates-des-soldes-dhiver-en-2027) · [service-public, soldes](https://entreprendre.service-public.gouv.fr/actualites/A17952) · [vacances d'hiver 2027](https://www.vacances-scolaires-gouv.com/vacances-d-hiver-fevrier-2027) · [Onisep, calendrier 2026-2027](https://www.onisep.fr/vacances-scolaires-calendrier-2026-2027) · [coucher du soleil à Paris](https://calendar.center/fr/lever-et-coucher-de-soleil/paris/) · [Chandeleur, Lonely Planet](https://www.lonelyplanet.fr/article/savez-vous-ce-que-lon-fete-la-chandeleur) · [Chandeleur, RTBF](https://www.rtbf.be/article/la-chandeleur-pourquoi-mange-t-on-des-crepes-le-2-fevrier-9827920)
