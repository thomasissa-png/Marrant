# Contrôle à l'aveugle v6 : traque de l'écriture IA, lecture sur téléphone (carnet de janvier 2027)

Date : 2026-12-07 · Relecteur : @reviewer (contrôle indépendant)
Fichiers lus : `docs/copy/carnet-2027-01/fiches-v6.json` (30 fiches) ; repères : `apps/web/src/data/carnet/2026-11.json`, `2026-12.json` (décembre à 10/10).
Périmètre : tous les champs sauf `reponse` (verrouillée) + `intro`. Barre : une fiche au niveau de décembre vaut 10.

## Verdict

**NO-GO : 13/30 fiches à 10.** Les 17 fiches restantes ont des défauts réels mais légers (aucune n'est sous 7). Les corrections sont mécaniques et ne touchent ni les `reponse` ni les chutes. Ce qui fait vraiment dévier le mois de décembre, ce sont des motifs en série : accroches construites sur « Nom : proposition » (6 contre 0 en décembre), « appuie sur » (3 contre 0), « un dimanche » posé comme horodatage (6 fiches contre 2), « Un + moment » en début de situation (5 contre 2). S'y ajoutent quelques gabarits de `pourquoi` qui reprennent novembre et décembre.

## Tableau des comptages

Compté par Grep sur les fichiers, puis vérifié à la lecture. Les longueurs sont estimées à la lecture (±10 %), sans script.

| Motif | Janv. v6 | Janv. corrigé | Déc. (réf.) | Fiches janv. concernées |
|---|---|---|---|---|
| `exercice` qui commence par « Dis « » | 8 | 7 | 6 | 01, 05, 15, 18, 21, 24, 25, 29 |
| `exercice` qui commence par « Dis » (avec « Dis la ») | 9 | 8 | 7 | + 02 |
| Deux « Dis « » d'affilée | 1 (24-25) | 0 | 0 (un « Dis » sur 15-16-17) | 24-25 |
| `situation` qui commence par « Un + moment » | 5 | 2 | 2 (08, 09) | 03, 05, 06, 15, 19 |
| « dimanche » en horodatage (fiches) | 6 | 3 | 2 (13, 25) | 02, 06, 09, 18, 19, 25 (pas 03 : le 15 août 2027 tombe bien un dimanche, c'est la chute) |
| `accroche` « Nom : proposition » (deux-points) | 6 | 0 | 0 (novembre : 0) | 07, 20, 22, 24, 25, 30 |
| « se tourne vers toi » dans les accroches | 2 | 1 | 1 | 20, 24 |
| « comme on » | 2 | 2 | 4 | 05, 24 |
| « imaginaire » | 1 | 1 | 1 | 04 |
| « appuie sur » | 3 | 0 | 0 (1 « en appuyant ») | 09, 14, 20 |
| « Toi, tu » / « et toi, tu » dans `pourquoi` | 3 (dont 08-09 d'affilée) | 1 | 1 | 08, 09, 14 |
| `pourquoi` qui ouvre sur « X demande/dit…, et tu Y » | 6 (dont 24-25 d'affilée) | 2 | 5 | 02, 05, 08, 15, 24, 25 |
| `pourquoi` qui ouvre sur « Tu » | 8 | 8 | 10 | sans objet |
| Gabarit « Tu avoues/admets X et tu corriges/discutes Y » | 2 | 1 | 0 (novembre 04 : 1) | 12, 29 |
| Phrase de commentaire ou de morale en fin de `pourquoi` | 2 | 0 | 1-2 | 06 (« c'est toi qui tiens »), 24 (« n'a pas bougé de tout l'automne ») |
| Énumération en trois temps | 2 | 1 | 0-1 | 14 (cordonnier, mercerie, disquaire), 10 (gardée : 3e terme de nature différente) |
| Symétrie qui recopie la réplique dans `pourquoi` | 5 | 4 | 4 environ | 01, 04, 19, 20, 30 (au niveau de décembre, sauf 20) |
| Adjectifs décoratifs | 1 | 1 | 1 environ | 02 (« aigu et grésillant », toléré) |
| Écho de gabarit de novembre ou décembre | 4 | 0 | sans objet | 01 titre (« La première bise », 29/12), 05 (« Il demande un poste, tu réponds par » nov. 11, déc. 02), 18 (« Choisir une famille, c'est » déc. 08), 29 (« Tu contestes le mot, pas les faits » nov. 04) |
| Titres « Le/La + objet + participe » | 3 (05, 17, 25) | 2 | 2 (06, 20) | 17 « repoussé » et 25 « reposée » : même gabarit, même table |
| Longueur moyenne `pourquoi` | ~185 car. | ~180 | ~210 | aucun champ au-delà de 1,3 fois la moyenne de décembre |
| Longueur moyenne `exercice` | ~190 car. | ~185 | ~180 | maximum janv. ~240 contre ~290 en déc. : aucun champ trop long |
| `intro` : écho du gabarit « Du X à Y, des répliques… » (nov. et déc.) | non | non | sans objet | l'intro de janvier échappe au gabarit : 10 |

Observation sans correction : presque tous les exercices de janvier sont en deux temps (« dis A de telle façon. Fais un geste, puis dis B »), alors que décembre en a une quinzaine en un seul temps. Ce n'est pas un défaut fiche par fiche, mais à surveiller pour février.

## Notes et corrections

Récapitulatif : `intro` 10 · 04, 08, 10, 11, 12, 13, 16, 17, 21, 23, 26, 27, 28 à **10** · 01, 02, 03, 05, 06, 07, 18, 19, 22, 29, 30 à **9** · 09, 14, 15, 24, 25 à **8** · 20 à **7**.

**01 : 9.** Le titre reprend le gabarit de « La première bise » (29/12), que l'abonné lit trois jours plus tôt.
- `titre` : « La première sonnerie » → « Les vœux au réveil »

**02 : 9.** Le `pourquoi` ouvre sur le gabarit « Ta sœur demande…, et tu… » et finit sur une apposition décorative qui décrit le modem sans dire pourquoi c'est drôle.
- `pourquoi` : « Ta sœur demande si tu as bien coupé, et tu lui fais entendre la remise en marche : le sifflement des vieux modems, ce moment où la ligne cherche encore et où rien ne s'affiche. » → « « Déconnecté », tu le reprends au pied de la lettre, avec le matériel d'époque. Le sifflement, c'est l'étape où la ligne cherche encore et où rien ne s'affiche : ton état exact, la veille de la reprise. »

**03 : 9.** Situation en « Un + moment » (série de 5).
- `situation` : « Un matin de reprise, un collègue passe devant ton bureau avec l'agenda papier que l'entreprise offre à chacun, encore sous plastique. » → « Jour de reprise au bureau. Un collègue passe devant toi avec l'agenda papier que l'entreprise offre à chacun, encore sous plastique. »

**05 : 9.** « On te demande un montant, et tu réponds avec… » reprend le gabarit de novembre 11 et de décembre 02.
- `pourquoi` : « On te demande un montant, et tu réponds avec le mot qu'on réserve aux soirées réussies. De décembre, ta mémoire n'a gardé que les lumières et les paquets. Les tickets, c'est le relevé qui les a. » → « « Une ambiance », c'est ce qu'on retient d'une soirée réussie. De décembre, ta mémoire n'a gardé que ça, les lumières et les paquets. Les tickets, c'est le relevé qui les a. »

**06 (offerte) : 9.** La clôture en boucle (« Aujourd'hui… c'est toi qui tiens ») est une signature IA, et sur la fiche offerte. La correction remplace la morale par la menace.
- `pourquoi`, dernière phrase : « Aujourd'hui, il est sur l'escabeau, et c'est toi qui tiens. » → « Aujourd'hui, il est sur l'escabeau, et tu connais la méthode. »

**07 : 9.** Accroche en « Nom : proposition » (6 en janvier, 0 en novembre et en décembre).
- `accroche` : « Réunion d'équipe de rentrée : le manager, debout… » → « Réunion d'équipe de rentrée. Le manager, debout devant un écran, montre une flèche qui monte »

**09 : 8.** « Toi, tu » juste après la fiche 08, « appuie sur », et une situation au passif avec un « un dimanche » plaqué.
- `situation` : « L'armoire de la chambre est vidée étage par étage, un dimanche. » → « Grand tri de l'armoire de la chambre, étage par étage. » (la suite ne change pas)
- `pourquoi` : « Toi, tu retournes la formule : » → « Tu la retournes : »
- `exercice` : « Prends un pull à bout de bras et appuie sur « rien » dans « plus rien à ne pas mettre », en le serrant contre toi. Garde le reste de la phrase très calme. » → « Prends un pull à bout de bras et dis « Si on le jette » d'un ton calme. Serre-le contre toi pour la suite, en ralentissant sur « rien ». »

**14 : 8.** Énumération en trois temps, « et toi, tu », « appuie sur ».
- `pourquoi` : « « Du coin » veut dire que tu connais les rues, et toi, tu les connais d'avant : le cordonnier, la mercerie, le disquaire. » → « « Du coin » veut dire que tu connais les rues, et tu les connais d'avant, du temps du cordonnier et du disquaire. » (la phrase finale ne change pas)
- `exercice` : « …et appuie sur « fermé », plus bas que le reste de la phrase, avec la voix réservée à un voisin parti. » → « …et baisse la voix sur « fermé », celle qu'on prend pour un voisin parti. » (le reste ne change pas)

**15 : 8.** Situation en « Un + moment ». Le `pourquoi` suit le gabarit « X voulait savoir…, et tu… » puis recopie la réplique.
- `situation` : « Un jeudi soir au café, ton ami revenu du ski s'assoit… » → « Au café, ton ami tout juste rentré du ski s'assoit en face de toi et pose son téléphone sur la table. »
- `pourquoi` → « La preuve que tu as tout vu : tu as compté les « incroyable ». Trente-huit sur quarante, il ne s'est arrêté de s'émerveiller que pour manger. »

**18 : 9.** « Choisir sa reine, c'est désigner quelqu'un » reprend le gabarit de décembre 08 (« Choisir une famille, c'est fâcher l'autre »).
- `pourquoi` : « Choisir sa reine, c'est désigner quelqu'un. » → « La tradition veut que tu désignes quelqu'un. » (la suite ne change pas)

**19 : 9.** Situation en « Un + moment », et « un dimanche » de plus.
- `situation` : « Un dimanche, avant que tu repartes de chez ta grand-mère, elle te glisse… » → « Au moment où tu repars de chez ta grand-mère, elle te glisse une enveloppe pliée dans la main et referme tes doigts dessus. »

**20 : 7.** Accroche à deux-points. Le président figure dans l'accroche et dans le `pourquoi`, mais pas dans la situation. L'`onTeDit` lance le tour de table alors que la voisine a déjà répondu. Le `pourquoi` a une formule-gadget (« fait deux métiers »), une symétrie stricte et recopie « neuve ». L'exercice dit « Appuie sur ».
- `accroche` → « Assemblée générale de ton club de sport. Ta voisine vient de répondre, et le président se tourne vers toi »
- `situation` : « …et tous les regards passent à toi. » → « …et le président se tourne vers toi. »
- `onTeDit` → « À toi : en une phrase, qu'est-ce que tu retiens de l'année ? »
- `pourquoi` → « Le président veut savoir ce que tu retiens de l'année, et ta phrase de l'an dernier, personne ne l'a retenue. Un an d'oubli l'a remise à neuf. »
- `exercice` : « Appuie sur « retenue », puis… » → « Marque un temps après « retenue », puis… »

**22 : 9.** Accroche à deux-points.
- `accroche` → « Entretien annuel. Ta manager a ton dossier sous les yeux, puis lève la tête »

**24 : 8.** Accroche à deux-points, et un deuxième « se tourne vers toi » (déjà en 20). Le `pourquoi` suit le gabarit « X dit…, et tu… » (comme en 25) et finit sur une phrase de commentaire.
- `accroche` → « Soirée blind test chez des amis. Dix secondes d'extrait, et l'animateur te montre du doigt »
- `pourquoi` → « Tu reprends l'été de l'animateur et tu laisses le titre où il est : sur le bout de ta langue, où la chanson s'est installée en juillet. »

**25 : 8.** Titre sur le même gabarit que 17 (« repoussé » / « reposée », même table). Accroche à deux-points. « Un dimanche » plaqué. Deuxième « Dis « » d'affilée.
- `titre` : « La fourchette reposée » → « L'annonce du déménagement »
- `accroche` → « Déjeuner de famille au restaurant. Tu viens d'annoncer ton déménagement, et ton père repose sa fourchette »
- `situation` : « Déjeuner de famille au restaurant, un dimanche. » → « Déjeuner de famille au restaurant. » (la suite ne change pas)
- `exercice` → « Avec le sourire d'une invitation à déjeuner, dis la réplique en tendant la main paume vers le haut sur « les cartons », comme pour en passer un. »

**29 : 9.** « Tu admets la dette et tu discutes le menu » reprend le gabarit de la fiche 12 (« Tu avoues la couette et tu corriges seulement le verbe ») et celui de novembre 04.
- `pourquoi` → « Depuis juillet, dans ta tête, la dette est passée d'un resto à un sandwich sans que tu rembourses un centime. Et tu le soutiens devant la péniche où vous avez dîné. »

**30 : 9.** Accroche à deux-points.
- `accroche` → « Soirée crêpes au foyer du quartier. La bénévole te tend la poêle bien chaude, tout le monde attend »

## Vérifications factuelles faites au passage
- 15 août 2027 : dimanche (fiche 03, exact). 1er mai 2027 : samedi (fiche 13, sans incidence).
- Chandeleur le 2 février : la fiche 30 dit « quelques jours avant », c'est cohérent.
- Aucun tiret cadratin dans les champs relus.

## Handoff → session principale
- Fichier produit : `docs/copy/carnet-2027-01/controle-v6-ia.md` (pas de commit)
- Décision : NO-GO, 17 fiches à corriger. Les corrections sont données à la virgule près et ne touchent aucune `reponse`.
- Attention : après correction, faire repasser la relecture à l'aveugle (règle d'or s18) au moins sur 20, 24 et 25, ainsi que sur 06 (fiche offerte).
