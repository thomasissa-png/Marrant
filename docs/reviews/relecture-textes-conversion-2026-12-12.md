# Relecture à l'aveugle, textes conversion chantiers 1 et 2 (12/12/2026)

Relecteur : @reviewer. Je n'ai rien écrit de ce lot et je n'ai lu aucun autre avis dessus.
Texte relu : `docs/copy/textes-conversion-chantiers-1-2-2026-12-12.md`.
Barre : étalons validés par Thomas le 12/12 (`docs/founder-preferences.md` l. 227) et `docs/copy/ton-alex.md`. Emplacements : `docs/ux/conversion-chantiers-1-2-2026-12-12.md` §6 (T1 à T9). Sections relues dans `apps/web/src/lib/blog-articles.ts` (phrases-droles-conversations l. 1209-1305, meilleures-blagues-droles-2026 l. 1413-1517). Extraits vérifiés dans `apps/web/src/data/lettre/numeros.json`.
Décision de Thomas respectée : juridique au strict minimum, aucune couche juridique réintroduite.

## Résumé exécutif

Le lot est presque au niveau. Les textes déjà validés par Thomas (boulot, titre, accroche, extrait du numéro 2) et 6 nouveaux textes passent. Quatre textes restent sous la barre et un cinquième seulement s'il sert : trois étiquettes de fin de section dans l'article « phrases drôles », la ligne sous le bouton, et l'extrait de secours du numéro 1. Pour chacun, une réécriture exacte est proposée plus bas. **Verdict global : NO-GO en l'état, GO dès que les 4 réécritures (et la 5e si le numéro 1 sert) sont intégrées et relues à l'aveugle par un autre relecteur** (je les ai écrites, je ne peux pas les valider moi-même).

## Notes par texte

Critères notés /10 : J = justesse avec la section, O = naturel à l'oral, A = ton d'Alex, C = concret, Cl = clarté de ce qu'on trouve au clic, L = longueur. Note finale = la plus basse qui compte, pas une moyenne (un texte faux à un endroit n'est pas sauvé par le reste).

### Article `meilleures-blagues-droles-2026`

| # | Texte (rendu) | J | O | A | C | Cl | L | Note | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pour la deuxième tournée : d'autres blagues de soirée. | 9 | 9 | 9 | 9 | 9 | 10 | **9** | GO |
| 2 | Pour tenir jusqu'à vendredi : d'autres blagues de boulot. | étalon | | | | | | **10** | GO |
| 3 | Si le silence s'installe : d'autres blagues de dating. | 9 | 9 | 9 | 9 | 9 | 10 | **9** | GO |
| 4 | Avant le prochain repas : d'autres blagues de famille. | 9 | 10 | 9 | 9 | 9 | 10 | **9** | GO |

1. Soirée : la section se passe « à partir de 22h », « un verre à la main », et finit sur le timing. « Deuxième tournée » joue sur les deux sens (verres et blagues) sans forcer : le lecteur vient d'épuiser la première tournée de 8. Au niveau de l'étalon.
2. Boulot : étalon validé mot pour mot, il tombe juste après la phrase sur la machine à café et colle au sous-titre « le lundi matin est un sport de combat ».
3. Dating : le H2 promet de « détendre un moment gênant » et le persona est celui qui reste muet. Le silence, c'est exactement sa peur. « S'installe » est un peu attendu, mais ça se dit à l'oral. Juste.
4. Famille : la section finit sur le père et ses couchers de soleil ; le repas est le lieu naturel de toutes ces scènes (mère, oncle, grand-mère). Simple, vrai, et encore plus juste à deux semaines des fêtes sans dater le texte.

### Article `phrases-droles-conversations`

| # | Texte (rendu) | J | O | A | C | Cl | L | Note | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| 5 | Entre deux cafés : d'autres blagues de boulot. | 6 | 8 | 8 | 8 | 9 | 10 | **6** | NO-GO |
| 6 | Pour franchir la porte : d'autres blagues de soirée. | 6 | 6 | 7 | 7 | 8 | 10 | **6** | NO-GO |
| 7 | Pour le premier rendez-vous : d'autres blagues de dating. | 8 | 8 | 8 | 8 | 9 | 10 | **8** | NO-GO |
| 8 | Après l'hibernation : d'autres blagues d'autodérision. | 10 | 9 | 9 | 9 | 9 | 10 | **9** | GO |

5. **Machine à café, NO-GO.** La section se termine (l. 1231) par « Reste à savoir quoi dire **entre deux vannes** : notre guide [...] ». La rangée arrive juste dessous avec « **Entre deux cafés** : [...] » : même tournure, même deux-points, deux lignes de suite. À l'oral, ça sonne comme un écho involontaire, et le lecteur le remarque précisément parce que c'est le dernier texte qu'il vient de lire.
   **Réécriture : T1 = « Pour lundi matin »** (3 mots, 16 caractères). Rendu : « Pour lundi matin : d'autres blagues de boulot. » (7 mots). Pourquoi : deux phrases de la section sont explicitement pour le lundi (« Fonctionne encore mieux un lundi », « Classique du lundi matin »), c'est le moment où on en a besoin, ça reste vrai quel que soit le jour de lecture (le prochain lundi), et aucun T1 de l'autre article n'est repris (« Pour tenir jusqu'à vendredi » reste distinct).
6. **Soirées, NO-GO.** « Franchir la porte » ne s'appuie que sur la phrase 7 (l'arrivée), alors que les 6 autres phrases servent pendant la soirée. Surtout, « franchir » est un mot écrit et un peu coach (« franchir le pas ») : personne ne dit « pour franchir la porte » à un pote. Il peut aussi se lire « pour sortir ».
   **Réécriture : T1 = « Avant de sonner »** (3 mots, 15 caractères). Rendu : « Avant de sonner : d'autres blagues de soirée. » (7 mots). Pourquoi : garde l'idée juste du copywriter (le trac du timide à l'arrivée, phrase 7 et son « demi-tour dans l'ascenseur ») mais avec un geste concret et oral ; c'est le vrai moment où on lit ce genre de page (dans le métro, devant la porte) ; ça vaut pour toute la liste, qu'on prépare avant d'entrer.
7. **Date, NO-GO à 8.** Clair mais générique, et le registre se cogne : « rendez-vous » (soutenu) puis « dating » dans la même phrase, alors que la section dit « un date », « le date » (H2, phrases 14 et 17). Le persona dit « date », pas « rendez-vous ».
   **Réécriture : T1 = « Pour ton premier date »** (4 mots, 21 caractères). Rendu : « Pour ton premier date : d'autres blagues de dating. » (8 mots). Pourquoi : reprend le mot de la section (heuristique H2 de la spec UX : vocabulaire du persona), le tutoiement réchauffe, « premier » colle à la phrase 14 (« Dans les 5 premières minutes »). Masculin conforme à l'usage de l'article (« un date »).
8. Autodérision : callback sur la phrase 20 (« 6 mois d'hibernation »), deux phrases plus haut. C'est une technique comique enseignée sur le site, la vanne est celle de la section, pas aux dépens du lecteur. Isolé, « l'hibernation » serait opaque, mais en place il est limpide. Meilleur T1 du lot.

### Libellés T2 (5 thèmes)

D'autres blagues de soirée / de boulot / de dating / de famille / d'autodérision : **9, GO**. Ils disent ce qu'on trouve au clic et gardent les mots-clés d'ancre. « Blagues » pour un article de « phrases » : la page cible est bien un catalogue de blagues, la promesse est tenue.
**Point typo pour @fullstack (bloquant au rendu, pas au texte) :** à 768 px et plus, la rangée s'affiche « T1 : T2 » sur une ligne. T2 est stocké avec une majuscule (« D'autres »). Après un deux-points, le français veut une minuscule : il faut rendre « Pour la deuxième tournée : d'autres blagues de soirée », donc stocker T2 en minuscule et ne capitaliser qu'en affichage sur 2 lignes (ou l'inverse), avec une espace insécable avant le deux-points.
Mapping : les numéros de ligne cités par le copywriter (l. 1433, 1463, 1487, 1507) sont décalés de 10 ; les vraies lignes sont 1443, 1473, 1497 et 1517. Il faut chercher par contenu, pas par numéro de ligne.

## Pages thème et bloc lettre

| # | Emplacement | Texte | Note | Verdict |
|---|---|---|---|---|
| 9 | T3 | Pour changer de sujet | **9** | GO |
| 10 | T5 + accroche | Quand on te chambre, tu réponds quoi ? / Une situation, trois répliques et un exercice, chaque mois dans ta boîte mail. | étalon, **10** | GO |
| 11 | T6 + T7, n°2 | Dans le dernier numéro, un pull tricoté main, une réponse joueuse : / « Tu as vu grand. Je vais grandir pour lui. » | étalon, **10** | GO (réplique vérifiée mot pour mot, `numeros.json` l. 20) |
| 12 | T6 + T7, n°1 (secours) | Dans le dernier numéro, un « t'as perdu ta langue ? », une réponse joueuse : | **6** | NO-GO |
| 13 | T6 + T7, n°3 (test futur) | Dans le dernier numéro, des bonnes résolutions, une réponse joueuse : / « Tu as prévu un créneau pour le jour où tu abandonnes ? » | **9** | GO, sous réserve que Thomas le valide au moment de l'approbation |
| 14 | T9 | Une lettre par mois, désinscription en un clic. + Confidentialité | **8** | NO-GO |
| 15 | T9 variante | Gratuite, une fois par mois, désinscription en un clic. | **6** | NO-GO |
| 16 | Messages d'état | inchangés | hors lot (déjà validés) | GO |

9. Ça se dit à l'oral, ça fait aussi un clin d'œil à la conversation, et ça reste juste pour les 7 thèmes. Au clic, le lecteur sait ce qu'il trouve : les noms des thèmes suivent.
12. **Secours n°1, NO-GO** (ne sert que si le n°2 n'est pas parti). « Un « t'as perdu ta langue ? » » s'enchaîne mal à l'oral (« un t'as perdu ta langue »), les guillemets sont imbriqués et le texte enfreint la règle du copywriter lui-même (groupe nominal concret, sans ponctuation finale). **Réécriture : « Dans le dernier numéro, une langue perdue en soirée, une réponse joueuse : »** (12 mots), puis « J'ai essayé les objets trouvés, mais ils ferment à 18 h. Je repasse lundi. » La « langue perdue » amène la réplique des objets trouvés sans en dévoiler la chute.
14. **T9, NO-GO à 8.** C'est clair et court, mais « désinscription en un clic » sonne comme une notice, pas comme Alex. Et ce n'est vrai qu'à moitié : le bouton de désabonnement de la messagerie fait bien un clic (en-tête List-Unsubscribe-Post vérifié), mais le lien en pied de lettre en demande deux (la page, puis le bouton « Me désinscrire », `lettre-s21.ts` l. 129). **Réécriture : « Une lettre par mois, tu arrêtes quand tu veux. »** + lien Confidentialité (9 mots). Avec le tutoiement, la phrase est vraie quel que soit le chemin et répond à l'objection « encore un truc qui va me spammer ».
15. **Variante « Gratuite », NO-GO.** Elle parle du prix, donc elle sort de la consigne « rien sur le prix ». En plus, « Gratuite » ne s'accorde avec aucun nom visible dans la ligne. Si Thomas veut garder le gratuit visible (c'est sa décision), la forme correcte est : « Une lettre gratuite par mois, tu arrêtes quand tu veux. » (10 mots).

## Contrôles transverses

- Tiret cadratin ou demi-cadratin : 0 (Grep sur le fichier). Aucun dans les réécritures.
- Concurrents nommés : aucun. Prix : seulement dans la variante 15 (NO-GO). Tutoiement : partout où une personne est visée ; les lignes sans pronom sont neutres, il n'y a aucun vouvoiement.
- Accords : « un date » au masculin, conforme à l'article. « des bonnes résolutions » est toléré parce que l'expression est figée. « Gratuite » dans la variante 15 ne s'accorde avec rien.
- Prompt de génération (interne) : il faut ajouter le demi-cadratin aux interdits. La situation générée par l'IA doit passer la validation de Thomas à chaque numéro (règle d'or).

## Textes non relus

Aucun : tous les textes du lot ont été relus.

## Verdict global

**NO-GO en l'état.** GO après intégration des réécritures 5, 6, 7 et 14 (et 12 si le numéro 2 n'est pas parti). Comme je les ai écrites moi-même, elles doivent repasser une relecture à l'aveugle par un autre relecteur avant d'être mises en ligne, puis recevoir le go de Thomas.
