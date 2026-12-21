# Contrôle v10 : justesse du carnet de février 2027 (relecture à l'aveugle)

Date : 2026-12-21. Fichiers lus : `docs/copy/carnet-2027-02/fiches-v10.json`, `apps/web/src/data/carnet/2026-10.json`, `2026-11.json`, `2026-12.json`, `2027-01.json`, `docs/copy/ton-alex.md`, `docs/copy/carnet-2027-01/controle-v7-justesse.md` (40 premières lignes, pour le format). Aucun autre fichier de `carnet-2027-02/` ouvert. Barre : décembre et janvier = 10/10. Les `reponse` sont verrouillées : ni notées ni modifiées.

## Verdict

**NO-GO : 29/30 à 10, intro à 10.** Une seule fiche à 9 (18, « La petite planche ») : le geste de l'exercice précède la phrase qui l'annonce. La correction tient en un champ (`exercice`) et ne touche ni `reponse` ni `onTeDit`. Une fois appliquée, le carnet passe à 30/30.

## Vérifications transversales

| Contrôle | Résultat |
|---|---|
| Tiret cadratin ou demi-cadratin | 0 (Grep `—` et `–` sur le fichier) |
| « devient » | 0 (Grep `devien`) |
| Calendrier (1er = lundi, 28 jours) | Conforme : 01 lundi matin ; 04 jeudi 4 février ; 06 samedi, huit jours avant le 14 ; 07 dimanche ; 13 samedi, veille de la Saint-Valentin ; 14 dimanche ; 26 vendredi soir ; 28 dimanche 28, dernier jour du mois, « demain, c'est le 1er » (lundi 1er mars). Ids 29 et 30 : clés opaques, sans date affirmée (29 dit seulement « samedi »). |
| Fait externe : fin des soldes (04) | Soldes d'hiver 2027 en métropole : du mercredi 6 janvier au **mardi 2 février** 2027. « Les soldes ont fini mardi », dit un jeudi 4, est exact. |
| Fait externe : vacances d'hiver (09, 17) | Zone C du 6 au 22 février, zone A du 13 février au 1er mars, zone B du 20 février au 8 mars 2027. La 09 (garde « mercredi » vers le 10) tombe en vacances en zone C ; la 17 (départ à la montagne le lendemain du 17) tombe en vacances en zones A et C. |
| Fait externe : Chandeleur (02) | Tradition attestée : on fait sauter la première crêpe de la main droite, une pièce dans la main gauche, pour la prospérité de l'année. La situation reprend exactement le geste (poêle à droite, pièce à gauche, première crêpe). Un euro sur douze mois = 8,3 centimes : « huit centimes » tient. |
| Fait externe : lumière à 18 h (10) | Coucher du soleil à Paris le 10 février 2027 : 18 h 03. « Vers 18 h, le ciel est encore clair » est exact. |
| Accords genrés sur « tu » hors `reponse` | Aucun adjectif accordé sur « tu » ; « essoufflée » (09) et « endormie » (25) s'accordent avec « voix ». |
| Tutoiement / vouvoiement | Cohérent dans chaque fiche : vouvoiement avec pharmacien (08), inconnue (10), fleuriste (13), dentiste (23), coiffeur (30) ; tutoiement avec technicien interne (01), coach (18), entraîneur (26), metteur en scène de troupe amateur (29), cohérent entre `onTeDit`, `reponse` et `siTendu`. |
| Titres | Aucun ne révèle la chute. 08, 18, 21, 29 reprennent l'élément de la phrase reçue, pas la réplique (même usage que novembre 10, « Le gratin « intéressant » »). |
| Format accroche / situation | La situation reprend l'accroche et ajoute un détail (format de référence). 05 reprend l'accroche presque mot pour mot, ce que fait aussi décembre 03 : pas un défaut. |
| Quasi-copies octobre à janvier | Aucune. Rapprochement le plus proche : janvier 30 (poêle tendue par la bénévole, « Tu sais la faire sauter ? ») et février 02 (pièce de la Chandeleur) : même décor, mais réplique, mécanique et geste distincts. Les mises en scène récurrentes (collègue avec son ordinateur en 11, comme en décembre 04 et janvier 13 ; compter sur ses doigts en 03 et 27, comme en décembre 19 et janvier 21) sont admises par la référence. |
| Ton d'Alex | Pas de tournure coach ni corporate dans les `pourquoi` et les `siTendu` ; les sorties sobres sont neutres et bienveillantes. |
| `apercu` / `offerte` (25) | Format conforme à décembre 01 et janvier 06 (scène, phrase reçue entre guillemets, « Tu réponds quoi ? »). |

## Notes

| Fiche | Titre | Note | Motif si < 10 |
|---|---|---|---|
| intro | | 10 | |
| 01 | Le nouveau mot de passe | 10 | |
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
| 16 | La confidence | 10 | |
| 17 | Départ à la montagne | 10 | |
| 18 | La petite planche | 9 | Exercice : geste avant la phrase qui l'annonce |
| 19 | Le voisin à la rampe | 10 | |
| 20 | Les papiers du tiroir | 10 | |
| 21 | Quarante euros par an | 10 | |
| 22 | Emmitouflée jusqu'au menton | 10 | |
| 23 | L'usure des dents | 10 | |
| 24 | L'affichette du frigo | 10 | |
| 25 | Le réveil à régler | 10 | |
| 26 | Le sac de placage | 10 | |
| 27 | Le vocal d'hier | 10 | |
| 28 | Le loyer du 1er | 10 | |
| 29 | Neuf heures dix | 10 | |
| 30 | Le coiffeur du quartier | 10 | |

## Corrections exactes (fiche à 9)

### 18 « La petite planche » : 9

**Défaut : moment de la réplique.** Dans la scène, le coach vient d'annoncer la planche et personne n'est encore au sol : « Petite, d'accord » est une réponse donnée debout, et « Je la fais très près du sol » annonce ce que tu vas faire. L'exercice te fait descendre à quelques centimètres du sol avant même la première phrase (« Dis « Petite, d'accord » depuis le bas ») : tu as déjà exécuté ce que tu annonces, et la seconde phrase perd son effet d'annonce. La référence règle ce cas dans l'autre sens : janvier 16 (« Le service au gymnase »), « Dis « On ne compte pas ? » d'un ton ravi, puis « Alors je sers » en lançant l'objet en l'air », où le geste suit la phrase qui l'annonce (c'est la correction v7 de janvier 16, qui faisait rater les services avant la phrase).

`exercice` : « Mets-toi à genoux, puis descends doucement jusqu'à quelques centimètres du sol. Dis « Petite, d'accord » depuis le bas, puis ajoute la suite d'une voix tranquille, le menton presque posé par terre. »
→ « Dis « Petite, d'accord » encore debout, puis descends doucement jusqu'à quelques centimètres du sol. Ajoute la suite d'une voix tranquille, le menton presque posé par terre. »

(Un seul champ ; `reponse` et `onTeDit` intacts ; pas de « comme » ajouté ; pas d'énumération en trois temps ; geste faisable seul.)

## Suggestions (préférences de style, ne retirent aucun point)

1. **14, `situation` / `accroche`** : « tu rentres de ta course » peut se lire « course à pied » ou « commission ». Le sens n'est pas faux, mais « de ton footing » ou « de tes courses » lèverait l'hésitation.
2. **12, `accroche` / `situation`** : l'accroche dit que ton ou ta partenaire « te regarde », la situation qu'il ou elle « contemple » les carrés. Les deux se succèdent sans contradiction ; on peut ajouter « puis se tourne vers toi » à la situation pour coller à l'accroche.
3. **23, `pourquoi`** : il ne nomme pas le lien qui fait tenir la chute (on serre les dents la nuit sous la tension, et « serrer les dents » veut aussi dire encaisser). Le lecteur le comprend seul ; le dire rendrait le `pourquoi` aussi explicite que janvier 13.
4. **intro** : « on pose une pièce près de ta poêle » ; dans la fiche 02, la pièce est posée « près de ta main libre ». Écart de résumé, sans incidence.
5. **08, `onTeDit`** (champ intouchable, simple signal) : avec une ordonnance, un pharmacien renverrait plutôt vers le médecin que vers lui-même. Plausible tel quel ; à garder en tête pour un prochain carnet.
6. **02 et janvier 30** : deux scènes de crêpe à la poêle à trois jours d'écart dans la lecture continue (dernière fiche de janvier, deuxième de février). Réplique et geste distincts, donc pas une quasi-copie ; à surveiller si mars rouvre la cuisine.
7. **16 et 23** : la réorganisation revient deux fois (dans des `reponse` verrouillées). Le `pourquoi` de 23 l'assume (« les deux grands événements de ta vie au travail ») ; rien à corriger.

## Sources des vérifications externes

- Soldes d'hiver 2027 : [economie.gouv.fr](https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/les-dates-des-soldes-dhiver-en-2027), [entreprendre.service-public.gouv.fr](https://entreprendre.service-public.gouv.fr/actualites/A17952)
- Vacances d'hiver 2027 : [onisep.fr](https://www.onisep.fr/vacances-scolaires-2026-2027), [icalendrier.fr](https://icalendrier.fr/vacances/hiver)
- Chandeleur, pièce dans la main gauche : [letribunaldunet.fr](https://www.letribunaldunet.fr/insolite/pourquoi-crepes-chandeleur-piece-or-origine.html), [info-lux.com](https://www.info-lux.com/chandeleur-traditions-crepes/themes/cuisine/)
- Coucher du soleil Paris, 10 février 2027 : [calendrier-365.fr](https://www.calendrier-365.fr/calendrier/2027/f%C3%A9vrier.html)
