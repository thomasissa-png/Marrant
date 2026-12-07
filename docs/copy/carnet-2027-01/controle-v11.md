# Contrôle à l'aveugle v11 : carnet 2027-01 (11 fiches)

Référence de niveau : `apps/web/src/data/carnet/2026-12.json` (10/10).
Périmètre : 2027-01-01, 06, 07, 10, 11, 13, 17, 18, 22, 26, 27. Aucune version antérieure ni aucun rapport de contrôle lus.

## Verdict : NO-GO (une seule fiche à corriger : 2027-01-18)

Après application des deux corrections de la fiche 18 ci-dessous : GO pour les 11 fiches.

Vérifications transverses (Grep sur tout le fichier) : aucun tiret cadratin, aucun demi-cadratin, aucune occurrence de « devient ». Calendrier 2027 contrôlé : le 1er janvier 2027 est un vendredi, et aucune fiche du périmètre n'associe une date à un mauvais jour (les jours cités dans les scènes, « un mardi » au 17 et « un samedi » au 26, ne sont pas présentés comme le jour de la fiche, comme dans la référence de décembre).

## Notes par fiche

| Fiche | Note | Constat |
|---|---|---|
| 2027-01-01 Les vœux au réveil | 10/10 | La scène (encore au lit, voix pâteuse) porte la réplique en deux moitiés ; le `pourquoi` explique et la dernière phrase prolonge la logique, ce n'est pas un commentaire. |
| 2027-01-06 Trois marches | 10/10 | Le retournement selle/escabeau est clair ; « Enfant, c'est toi qui demandais » est neutre ; l'exercice suit le geste de la réplique. |
| 2027-01-07 Viser plus haut | 10/10 | La flèche affichée à l'écran sert de lien au double sens ; tous les champs sont cohérents. |
| 2027-01-10 Le billet de vingt | 10/10 | « Il n'a pas passé Noël » est bien éclairé par le ton de deuil ; le `siTendu` est utile. |
| 2027-01-11 La couronne de la salle de pause | 10/10 | La métaphore couronne/poste sans entretien tient d'un bout à l'autre. |
| 2027-01-13 Le tableau des congés | 10/10 | La logique comique est assumée comme telle ; il n'y a aucune affirmation de calendrier. |
| 2027-01-17 Le dessert repoussé | 10/10 | Le second souffle personnifié est cohérent entre `pourquoi` et exercice. |
| 2027-01-18 La dent contre la fève | 8/10 | Le champ `onTeDit` attribue un genre à « tu » ; le `pourquoi` contredit la chronologie de la scène (voir corrections). |
| 2027-01-22 Le dossier de l'année | 10/10 | Le recul pris au sens physique est bien exploité ; le tutoiement de la manager est cohérent avec le `siTendu`. |
| 2027-01-26 Avant de souffler | 10/10 | Le « bref » est dans `reponse` (champ verrouillé) ; ailleurs, la formulation est neutre (« Tu promets de faire court »). |
| 2027-01-27 Des yeux de martyr | 10/10 | L'ancienneté du malade est cohérente avec « depuis jeudi » ; l'exercice est neutre (« voix enrhumée et résignée »). |

## Corrections exactes

### 2027-01-18, correction 1 (genre de « tu »)

- Champ : `onTeDit`
- Avant : `La fève est dans ta part ! Allez, choisis ta reine.`
- Après : `La fève est dans ta part ! Allez, choisis ton roi ou ta reine.`
- Raison : « choisis ta reine » fait de « tu » le roi, donc un homme. Avec la formule complète, qui est aussi la formule d'usage, `reponse` (verrouillée) fonctionne mieux : entre roi et reine, tu prends « ma reine » parce que « la part » est féminine.

### 2027-01-18, correction 2 (cohérence scène/pourquoi)

- Champ : `pourquoi`
- Avant : `Couronne à peine posée, tu désignes la part suivante : la galette passe avant la cour.`
- Après : `À peine la fève trouvée, tu désignes la part suivante : la galette passe avant la cour.`
- Raison : la scène s'arrête au moment où tu viens de croquer sur la fève. Aucune couronne n'a encore été posée, alors que le `pourquoi` la présente comme déjà sur ta tête.

Aucune autre modification. Rien n'a été commité.
