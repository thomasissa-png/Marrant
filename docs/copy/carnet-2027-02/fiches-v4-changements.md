# Changements v3 vers v4 : carnet de février 2027

Source : `fiches-v3.json`, corrigé selon `controle-v3-justesse.md` (J) et `controle-v3-ia.md` (IA). Les 30 `reponse`, l'intro et tous les champs non listés ci-dessous sont identiques à la v3. À repasser en relecture à l'aveugle avant mise en ligne (règle d'or s18).

## Fiches modifiées (23)

| Fiche | Champs changés | Source |
|---|---|---|
| 02 | pourquoi, exercice | IA |
| 03 | accroche | IA |
| 04 | pourquoi, exercice | pourquoi : fusion J + IA ; exercice : IA |
| 05 | exercice | IA |
| 06 | pourquoi | IA |
| 07 | pourquoi | IA |
| 08 | pourquoi, exercice | pourquoi : IA ; exercice : fusion J + IA |
| 09 | titre, pourquoi, exercice | IA |
| 10 | pourquoi, exercice | IA |
| 11 | pourquoi, exercice | pourquoi : J ; exercice : IA |
| 15 | pourquoi | IA |
| 16 | titre, pourquoi | IA |
| 17 | titre | IA |
| 19 | pourquoi | IA |
| 20 | pourquoi | IA |
| 21 | situation | IA |
| 23 | pourquoi | IA |
| 24 | situation | IA |
| 25 | pourquoi | fusion J + IA |
| 26 | titre | IA |
| 28 | titre | IA |
| 29 | titre, accroche, pourquoi | IA |
| 30 | titre, exercice | IA |

(23 fiches, 34 champs : les 33 corrections IA, plus le `pourquoi` de 11 qui ne vient que de la justesse. Les 4 corrections de justesse sont toutes couvertes : 04, 08, 25 par fusion, 11 seule.)

## Détail des fusions et arbitrages

- **04 pourquoi (fusion)** : J exige de ne plus affirmer « il faut dépenser bien davantage » (faux dès 50 % de remise). L'IA proposait « une somme bien plus grosse sortie du compte », qui répète la même erreur et ouvre sur « Pour », gabarit déjà utilisé en janvier. v4 : « Trois cents euros d'économie aux soldes commencent par une dépense : il faut d'abord payer pour économiser. » Vrai quelle que soit la remise, « économie » reste identifiable, pas de guillemets d'ouverture, pas de « Pour ».
- **08 pourquoi** : forme IA (« le matin et le soir » sans guillemets). Pas d'accord sur « tu ».
- **08 exercice (fusion)** : J proposait « comme si la toux avait tout entendu », l'IA supprimait la tournure (« en bon élève »). v4 suit l'IA : plus de « comme si », plus de « d'un ton », donc plus d'écho avec 13 et aucun accord sur « tu ».
- **11 pourquoi** : J (« d'avoir mis ton nom du bon côté »), plus d'accord sur « tu ». 11 exercice : IA (retire « un air » et « lâche »).
- **25 pourquoi (fusion)** : J (« quand ton sommeil aura pris fin », lève l'accord et l'ambiguïté de « elle ») et IA (ouverture sans guillemets, « au moment de la question »). Le mot « dérange » reste présent.
- **Arbitrage mot détourné / guillemets** : les 12 pourquoi à corriger (02, 04, 06, 07, 08, 09, 15, 16, 19, 20, 25, 29) n'ouvrent plus sur un mot entre guillemets, mais le mot détourné reste lisible : « toute l'année » devient « un an de chance », « cadeau » repris en « s'offrir », « transpire », « matin et soir » repris tels quels, « vacances », « dérange », « personne », « retrouvés », « trois chutes », « dix minutes de retard ». Les 9 ouvertures par mot cité conservées sont celles où le mot est le pivot : 01, 03, 11, 12, 13, 17, 18, 24, 26.
- **Titres** : 09 « Les enfants de ta sœur », 16 « La confidence », 17 « La voiture chargée », 26 « Le sac de placage », 28 « Le loyer du 1er », 29 « Neuf heures dix », 30 « La cape nouée ». Chacun nomme la situation, jamais la réplique, comme dans janvier (« Le relevé ouvert », « Trois marches », « La poêle de la bénévole »).
- **Vérifications faites sur v4** : zéro tiret cadratin ou demi-cadratin, zéro « devient », 30 `reponse` identiques à v3, aucun accord sur « tu » ou « te » dans les champs modifiés, partenaire neutre inchangé, « d'un ton » en exercice sur 6 fiches (19, 21, 22, 24, 26, 28), « l'air / un air » en exercice sur 1 fiche (27), « lâche » sur 1 fiche (25), « comme si » en exercice sur 2 fiches (13, 28), plus d'écho « t'entendre ».

## Corrections non appliquées

| Élément | Raison |
|---|---|
| 03 `reponse` « Je suis cultivé comme mon balcon » (accord au masculin, signalé hors note par J) | `reponse` verrouillée. Décision à Thomas (au féminin, la lectrice dirait « cultivée »). |
| Aucune des 33 corrections IA ni des 4 de justesse n'est écartée | Trois sont adaptées dans la forme (04 pourquoi, 08 exercice, 25 pourquoi, voir ci-dessus) pour satisfaire les deux rapports à la fois. |

## Point d'attention hors texte (pour @fullstack)

Février 2027 compte 28 jours, et les fiches portent les identifiants `2027-02-29` et `2027-02-30` : si un composant lit l'`id` comme une date (`new Date(id)`, tri, affichage du jour), il obtiendra une date invalide ou un jour de mars. Signalé par le contrôle IA, non traité ici.
