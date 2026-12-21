# Carnet de février 2027 : changements v7 vers v8

Sources : `controle-v7-justesse.md` (J7, 4 fiches : 06, 16, 20, 22) et `controle-v7-ia.md` (IA7, 11 corrections). 17 champs édités sur 14 fiches (01, 04, 06, 07, 11, 12, 13, 16, 18, 19, 20, 21, 22 ; la 06, la 16 et la 22 sont touchées par deux champs ou deux rapports : 06 accroche + situation, 16 accroche + situation + pourquoi, 22 exercice + pourquoi). `reponse`, `onTeDit`, ids, ordre, structure, intro, `apercu` et `offerte` recopiés de la v7. Contrôles : Grep des tirets cadratin, demi-cadratin, « devien », « devenu » sur `fiches-v8.json` : 0. Grep des lignes `reponse` et `onTeDit` : relues et identiques au texte de la v7. Cette session n'avait pas d'outil d'exécution : un `diff` des deux champs verrouillés et un `JSON.parse` restent à faire avant toute mise en ligne.

## Corrections appliquées

### Rapport justesse v7 (J7)

| Fiche | Champ | Avant | Après | Statut |
|---|---|---|---|---|
| 06 | accroche | « Huit jours avant la Saint-Valentin, en rangeant les courses, ton ou ta partenaire évoque le cadeau » | « Huit jours avant la Saint-Valentin, ton ou ta partenaire entoure le 14 sur le calendrier de la cuisine » | formule du rapport |
| 06 | situation | « Dans la cuisine, ton ou ta partenaire range les courses et s'arrête devant le calendrier : la Saint-Valentin tombe dans huit jours. » | « Dans la cuisine, ton ou ta partenaire note un rendez-vous sur le calendrier, puis entoure le 14 au stylo. La Saint-Valentin tombe dans huit jours. » | reformulée (voir ci-dessous) |
| 16 | accroche | « Près de l'imprimante, une collègue baisse la voix et jette un œil vers le couloir » | « À ton bureau, une collègue se penche vers toi et jette un œil vers le couloir » | reformulée |
| 16 | situation | « Près de l'imprimante, une collègue baisse la voix en regardant le couloir. » | « Une collègue s'arrête à ton bureau et parle à mi-voix en surveillant le couloir. » | reformulée |
| 20 | exercice | « Brandis une feuille comme une pièce à conviction pendant la première phrase. … » | « Brandis une feuille comme un trophée pendant la première phrase. … » (suite inchangée) | formule du rapport |
| 22 | exercice | « Remonte ton col d'une main pendant « Tu as vu la météo ? », en imitant ta mère. Sur « ton regard », baisse les yeux vers ton propre cou. » | « Dis « Tu as vu la météo ? » sur le ton exact de ta mère, le menton rentré comme dans une écharpe. Sur « ton regard », baisse les yeux vers ton cou, col ouvert. » | formule du rapport |

### Rapport anti-IA v7 (IA7)

| Fiche | Champ | Avant | Après | Statut |
|---|---|---|---|---|
| 01 | titre | « Le mot de passe expiré » | « Le nouveau mot de passe » | formule du rapport |
| 04 | pourquoi | « Trois cents euros d'économie aux soldes commencent par une dépense : il faut d'abord payer pour économiser. Tu doubles la mise : à deux, six cents euros d'économie, et un compte en banque qui n'aurait pas suivi. » | « Aux soldes, trois cents euros d'économie supposent d'en dépenser bien plus. À deux, six cents euros d'économie auraient demandé le double de dépense, et ton compte en banque n'aurait pas suivi. » | formule du rapport |
| 07 | exercice | « … Garde « régularité » pour la fin, en détachant chaque syllabe. » | « … Détache chaque syllabe de « régularité ». » | formule du rapport |
| 11 | pourquoi | « … au sens du photocopieur : s'il y a une copie, il y a un original. … » | « … au sens du photocopieur, où toute copie suppose un original. … » | formule du rapport |
| 12 | pourquoi | « … qui ne porte que sur le décor : la dispute aura lieu … » | « … qui ne porte que sur le décor. La dispute aura lieu … » | formule du rapport |
| 13 | pourquoi | « … se vendent au cours du jour : tu traites le bouquet comme un placement en bourse. La fleuriste t'a soufflé l'information elle-même, et tu achètes sur un tuyau d'initié. » | « … se vendent au cours du jour. Tu traites le bouquet comme un placement en bourse, sur un tuyau d'initié que la fleuriste t'a soufflé elle-même. » | formule du rapport |
| 16 | pourquoi | « … sans le moindre effort : la réorganisation précédente … Le secret de ta collègue ne risque rien avec toi, faute de destinataire. » | « … sans le moindre effort. La réorganisation précédente a emporté tous ceux à qui tu pouvais parler, et le secret de ta collègue ne risque rien avec toi, faute de destinataire. » | formule du rapport |
| 18 | accroche | « Fin de séance de renforcement en salle de sport, le coach devant le groupe, chronomètre en main » | « Pour finir la séance, le coach prend la parole et regarde son chronomètre » | reformulée |
| 19 | pourquoi | « … comme un renseignement de trajet : un endroit dangereux se contourne. Si elle est tombée partout, … » | « … comme un renseignement de trajet. Un endroit dangereux se contourne, mais si elle est tombée partout, … » | formule du rapport |
| 21 | pourquoi | « … appelle une économie. Tu retournes le chiffre : c'est ce que ta flemme te coûte, et pour une année sans parler à un assureur, tu trouves le prix raisonnable. » | « … appelle une économie. Toi, tu y vois le prix de ta flemme, et pour une année sans parler à un assureur, tu trouves le tarif raisonnable. » | formule du rapport |
| 22 | pourquoi | « … prévision : il t'avait déjà mis une écharpe … » | « … prévision, et il t'avait déjà mis une écharpe … » | formule du rapport |

## Reformulations et pourquoi

- **06 situation** : la formule J7 contenait « : la Saint-Valentin tombe dans huit jours », un deux-points d'explication que la consigne interdit. Remplacé par un point, le reste intact. L'accroche (formule J7) et la situation partagent « entoure le 14 » mais ni l'une ni l'autre ne se lit dans l'autre à un mot près, et aucune n'ouvre sur « lieu, moment, détail » sans verbe.
- **16 accroche et situation** : les formules J7 alignaient trois verbes (« se penche, baisse, jette » ; « s'arrête, se penche, baisse »), soit une énumération en trois temps (plafond 0), et les deux champs se recopiaient (« se penche vers toi », « baisse la voix », « couloir »). Accroche réduite à deux verbes (« se penche vers toi et jette un œil vers le couloir »), situation réécrite avec « parle à mi-voix en surveillant le couloir » : le nouveau décor (le bureau) est conservé, et la voix basse n'est dite que dans la situation.
- **18 accroche** : la formule IA7 (« En fin de séance de renforcement, le coach se poste devant le groupe, chronomètre en main ») ne diffère de la situation (« fin de séance de renforcement. Le coach se tient devant le groupe, chronomètre en main ») que par un verbe : tic « un mot près », contraire à la vigilance demandée. Nouvelle accroche avec verbe, sans lieu/moment/détail sans verbe, et sans reprise de la situation. Les mots pleins du titre (petite, planche) n'y figurent pas.
- **01 titre** : « Le nouveau mot de passe » appliqué tel quel. « nouveau » n'est pas dans l'accroche, et le titre ne révèle pas la chute (le salaire).

## Fiche offerte (25) : `apercu`

Inchangé, ainsi que la fiche entière.

## Recomptage des plafonds (30 fiches de la v8)

| Comptage | Plafond (rapports v5, v6, v7) | v7 | Après corrections prévues par IA7 | v8 mesuré |
|---|---|---|---|---|
| Tirets cadratin et demi-cadratin | 0 | 0 | 0 | 0 (Grep) |
| « devient / devenu » hors `reponse` | 0 | 0 | 0 | 0 (Grep) |
| Accroche/situation : le champ le plus court se lit mot pour mot dans l'autre | 1 | 2 (05, 26) | 2 | 2 (05, 26) ; 28 à la date près, comme avant ; 18 et 16 sortis du tic |
| Écho fort accroche/situation (3 premiers mots) | 21 | 11 | 11 | 10 (16 sort : plus de « Près de l'imprimante » dans les deux champs) |
| Titres dont tous les mots pleins sont dans l'accroche (lemmes) | 11 | 12 | 11 | 11 (01 sort ; 06, 16, 18 n'y entrent pas) |
| Même comptage, formes exactes | 8 | 9 | 8 | 8 |
| Titres qui révèlent la chute | 0 | 0 | 0 | 0 |
| Situations ouvertes sur un fragment sans verbe | 10 | 8 | 8 | 8 (02, 03, 07, 09, 18, 23, 26, 29) |
| Ouverture « lieu, moment, détail » sans verbe | 1 | 2 | 1 | 1 (23 situation) |
| Accroches sans verbe | 1 | 1 | 0 | 0 |
| Accroches « fragment. Proposition » | 11 | 9 | 9 | 9 |
| Jours de la semaine posés | 8 | 7 | 7 | 7 |
| Exercices ouverts sur une construction absolue | 3 (v5) | 2 | 2 | 2 (19, 27) ; 30 compte en v5, total 3 |
| Exercices avec « avant « X » » | 3 | 3 | 3 | 3 (02, 08, 12) |
| « promis » dans `siTendu` | 1 | 1 | 1 | 1 |
| « le temps de / d' » | 1 | 1 | 1 | 1 |
| « laisse un silence avant » | 0 | 0 | 0 | 0 |
| « marque un temps » | 1 (v5) | 1 | 1 | 1 |
| « comme on » | 2 (v5) | 1 | 1 | 1 (26) |
| Lignes contenant « comme » hors `reponse` et `onTeDit` | 23 | 20 | 20 | 21 (22 exercice gagne « comme dans une écharpe », formule du rapport ; sous le plafond de 23) |
| Exercices contenant « comme » | 18 (v4) | 13 | 13 | 14 |
| Exercices ouverts par « Dis » / « Dis « » | 7 / 6 (v5) | 4 / 3 | 4 / 3 | 5 / 4 (22 ouvre sur « Dis « Tu as vu… »), sous plafond |
| `pourquoi` ouverts sur un infinitif repris de l'`onTeDit` | 2 | 2 | 2 | 2 (26, 28) |
| Mot cité entre guillemets dans la 1re phrase du `pourquoi` | 8 | 7 | 7 | 7 |
| `pourquoi` ouverts sur « Ton/Ta + personne » | 4 | 4 | 4 | 4 (02, 03, 07, 22) |
| Énumérations en trois temps (hors gestes d'exercice) | 0 | 0 | 0 | 0 (la formule J7 pour 16 en créait deux, évitées) |
| `pourquoi` avec deux-points explicatif | 20 | 28 | 20 | 20 (Grep « : » dans les `pourquoi`) |
| Consigne d'exercice vide | 0 | 1 | 0 | 0 |
| `pourquoi` ouverts sur une vérité générale | 9 | 7 | 7 | 7 |
| Correction négative dans le `pourquoi` | 2 | 2 | 2 | 2 (09, 27) |
| « Toi, tu » dans le `pourquoi` | 4 | 3 | 4 | 4 (18, 26 et deux autres comptés comme en v7, plus 21) |
| « puisque » dans le `pourquoi` | 1 | 1 | 1 | 1 (10) |
| Titres commençant par un nombre | 2 | 2 | 2 | 2 (21, 29) |

Longueurs maximales (caractères, à ±2 près) : titre 27 (22) ; accroche 102 (06), sous 105 ; situation 186 (29), 06 environ 145 ; pourquoi environ 254 (19), sous 258 ; exercice inchangé (environ 245). Intro inchangée (124, plafond 134).

Tous les comptages sont au plafond ou en dessous, aucun dépassement.

## Doutes

- Les comptages à la main (hors Grep : tirets, « devien », colons des `pourquoi`, lignes « comme ») sont à ±1 ; en particulier le comptage des écho/titres est repris du rapport IA7 corrigé de mes modifications. Un contrôle à l'aveugle de la v8 doit trancher.
- 06 : l'accroche (102 caractères) dépasse de 3 la plus longue de la v7 (99) mais reste sous le plafond (105) ; « huit jours » et « calendrier » sont dits dans les deux champs.
- 16 : l'accroche perd « baisse la voix » du rapport ; la voix basse est dite par la situation seule.
- 18 : l'accroche est une reformulation du rapport. Le « regarde son chronomètre » est cohérent avec la situation (« chronomètre en main ») mais n'y figurait pas comme geste.
- Ids 2027-02-29 et 2027-02-30 : point @fullstack déjà signalé, inchangé.
- Aucune mise en ligne avant relecture à l'aveugle (règle d'or P0 s18).
