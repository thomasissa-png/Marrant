# Contrôle à l'aveugle v11 : fiche 2027-02-18 « La petite planche »

- **Date** : 2026-12-21
- **Fichiers lus (et rien d'autre)** : `docs/copy/carnet-2027-02/fiches-v11.json` ; `apps/web/src/data/carnet/2026-12.json` ; `apps/web/src/data/carnet/2027-01.json` ; `docs/copy/ton-alex.md`
- **Champ contrôlé en priorité** : `exercice` (réécrit). La `reponse` est verrouillée et n'est pas notée.

> Exercice relu : « Dis « Petite, d'accord » encore debout, puis descends doucement jusqu'à quelques centimètres du sol. Ajoute la suite d'une voix tranquille, le menton presque posé par terre. »

## Notes

| Angle | Note | Défaut avéré absent de la référence |
|---|---|---|
| Justesse | **10/10** | aucun |
| Anti-IA | **10/10** | aucun |

## 1. Justesse, champ par champ

| Champ | Verdict | Justification |
|---|---|---|
| titre | OK | « La petite planche » reprend le mot sur lequel porte le malentendu, sans rien dévoiler. |
| accroche | OK | Coach, chronomètre et fin de séance, comme dans `situation`. Même niveau de concision que 2027-01-22 (« Ta manager a ton dossier sous les yeux, puis lève la tête »). |
| situation | OK | Fin de séance de renforcement, coach face au groupe, chronomètre en main : le « on finit par » s'enchaîne naturellement. |
| onTeDit | OK | Une phrase de coach plausible. « petite » et « une minute » portent toute l'ambiguïté exploitée par la `reponse`. |
| pourquoi | OK | Il nomme les deux lectures (courte contre basse) et la conséquence (presque à plat, la minute pèse moins). C'est bien la logique de la `reponse`. |
| siTendu | OK | Il accepte et redemande la position, sans aucune vanne. Le tutoiement du coach est le même que pour l'entraîneur en 2027-02-26. |
| exercice | OK | Voir le détail ci-dessous. |

**Détail de l'exercice**
- **Faisable seul** : on se tient debout, puis on descend au sol. Il ne faut ni accessoire ni partenaire, comme en 2026-12-09 (« Accroche-toi au dossier d'une chaise, les genoux un peu pliés »).
- **Moment du geste** : « Petite, d'accord » est dit debout, donc avant le geste. « Je la fais très près du sol » est dit une fois en bas : le corps montre ce que la phrase annonce. C'est le même schéma qu'en 2027-01-16 (« Alors je sers » en lançant l'objet).
- **Cohérence avec `pourquoi`** : « quelques centimètres du sol » et « le menton presque posé par terre » correspondent à « presque à plat ». « D'une voix tranquille » correspond à « la minute te pèse bien moins ».
- **Ton d'Alex** : phrases fluides, ni coach ni scolaire, même gabarit que la référence.
- **Accords sur « tu »** : aucun adjectif ni participe ne s'accorde avec « tu ». « posé » s'accorde avec « menton », c'est correct.
- **Tirets** : aucun tiret cadratin ou demi-cadratin dans le fichier (vérifié par Grep, 0 résultat).
- **« devient »** : 0 occurrence dans le fichier (Grep).

Remarque sans pénalité : dans la réalité, garder le corps à quelques centimètres du sol est plus dur qu'une planche normale. Mais c'est la logique comique de la `reponse` verrouillée, et le `pourquoi` la cadre bien (« presque à plat »). L'exercice n'y ajoute aucune incohérence.

## 2. Anti-IA

### Tics dans l'exercice de la fiche 18

| Tic | Fiche 18 |
|---|---|
| Ouverture sur une construction absolue | Non : l'exercice ouvre sur l'impératif « Dis ». |
| Pause « avant « X » » | 0 |
| « laisse un silence avant » | 0 |
| Consigne vide | Aucune. Chaque indication est physique (debout, descends, quelques centimètres, menton) ou a une fonction (« voix tranquille » rend la minute qui pèse moins). La référence fait pareil avec « d'un ton calme » en 2027-01-09. |
| « comme » | 0 dans toute la fiche |
| Énumération en trois temps | Aucune. Ce sont deux phrases et trois actions qui se suivent (dire, descendre, ajouter), le gabarit de 2026-12-07 (« Dis… Fais défiler… dis le reste »). Ce n'est pas une liste ternaire. |
| Longueur | Environ 173 caractères et 25 mots. Le plus long de la référence est 2026-12-02 : environ 246 caractères et 43 mots. Le 18 est nettement en dessous. |

### Comptages sur tout le mois (30 fiches de février contre le plus haut de décembre ou janvier)

| Tic compté | Février v11 | Décembre | Janvier | Plus haut de la référence | Verdict |
|---|---|---|---|---|---|
| Exercices ouverts sur une construction absolue (au sens strict) | 2 (19 « À petits pas, bras écartés… », 27 « Les yeux sur un téléphone… ») | 2 (02, 30) | 1 (29) | 2 | OK (égalité) |
| Même tic, au sens large (toute ouverture qui n'est pas un impératif) | 3 (+30 « Face à un miroir ») | 2 | 3 (+24 gérondif, +25 « Avec le sourire… ») | 3 | OK (égalité) |
| Pauses « avant « X » » | 2 (02, 08) | 1 (03) | 3 (01, 02, 04) | 3 | OK |
| « laisse un silence avant » | 0 | 0 | 0 | 0 | OK |
| « comme » hors `reponse` : fiches | 19 | 19 | 13 | 19 | OK (égalité) |
| « comme » hors `reponse` : occurrences | 25 | 25 | 16 | 25 | OK (égalité) |
| « comme » hors `reponse` et hors citations de la réplique ou du `onTeDit` | 20 occurrences, 17 fiches | 25 / 19 | 16 / 13 | 25 / 19 | OK |

Détail des « comme » de février (numéros de fiche, hors `reponse`) : 02, 05, 08 (citation « Comme d'habitude »), 09, 11, 13 (×2, pourquoi et exercice), 14, 15, 17 (×2, dont la citation « comme tes melons »), 19 (×2, pourquoi et exercice), 20, 22, 23, 24, 25, 26 (×2), 28, 29, 30 (×3 : onTeDit, pourquoi et siTendu, tous des « comme d'habitude » tirés de la scène). La fiche 18 n'en contient aucun.

Point de vigilance, pas un défaut : février atteint exactement le plus haut de décembre sur les « comme » (19 fiches, 25 occurrences). Toute réécriture future qui ajouterait un « comme » ferait passer le mois au-dessus de la référence.

## Verdict

**GO** : justesse 10/10, anti-IA 10/10. Aucune correction demandée sur la fiche 2027-02-18.
