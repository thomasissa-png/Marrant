# Étalons : lien « de la blague à l'entraînement » (20/12/2026)

Page : `/blog/meilleures-blagues-droles-2026`. Ce sont des ÉTALONS, pas des textes finaux : Thomas en valide un ou deux avant tout brief @copywriter (P0 s8). Aucun n'est en ligne, rien n'est commité.

## Contexte retenu

- Emplacement : juste après la blague 8, fin de la première liste (section « Quelles blagues sortir en soirée ? », `apps/web/src/lib/blog-articles.ts`, contenu de l'article). Le lecteur vient de copier une blague sur mobile, il est à l'écran 3.
- Le paragraphe suivant (« Il t'en faut d'autres pour ce soir ? ... [les blagues de soirée](/vannes/theme/soirees) ») renvoie vers encore des vannes : c'est la sortie actuelle du lecteur (24 sorties vers /vannes, 17 vers les thèmes). Le nouveau lien se place AVANT lui, pas à sa place. [À DÉCIDER par Thomas]
- Une phrase d'accroche (1 ligne mobile, environ 60 caractères) + un bouton ou lien. Pas de bloc, pas de pop-up, pas de compte.
- Vocabulaire vérifié dans le code : « carnet » = le carnet du mois (situation, phrase reçue, réplique, pourquoi, sortie polie, exercice), pas un carnet personnel. Une fiche gratuite par carnet. Favoris, exercice « Écrire la mienne », parcours au-delà de l'étape 1 : Premium. Étape 1 de chaque parcours : gratuite, sans compte.
- Interdits respectés : « plus de vannes », « débloquer », « chaque jour », lettre hebdomadaire, nouvelle vanne.
- Mesure : `data-blog-cta` distinct et `src` propre aux liens payants : `blog-meilleures-blagues-droles-2026-liste` [À VALIDER @data-analyst].

## Proposition 1 : « Retrouver celle-là le jour J » (favoris)

- Accroche : « Celle que tu viens de copier, tu la retrouveras samedi ? »
- Bouton : « Garder mes vannes · 1,99 €/mois »
- Destination : `/abonnement?src=blog-meilleures-blagues-droles-2026-liste` (prix affiché dans le bouton, réassurance habituelle dessous)
- Pourquoi ça devrait marcher : le lecteur a une blague en main, la peur de l'oublier au moment de la sortir est son vrai problème, et les favoris sont l'avantage le plus net et déjà livré. Risque : paie pour garder, alors que tout est public ; à ne retenir que si Thomas assume un argument de confort.

## Proposition 2 : « Écrire la tienne » (exercice)

- Accroche : « Tu as ri ? Écris maintenant la tienne, sur ta propre soirée. »
- Bouton : « T'entraîner à écrire la tienne · 1,99 €/mois »
- Destination : `/abonnement?src=blog-meilleures-blagues-droles-2026-liste`
- Pourquoi ça devrait marcher : prolonge le rire du lecteur vers l'étape suivante (passer de lecteur à auteur) et c'est l'entraînement pur. Limite : l'exercice « Écrire la mienne » doit être vérifié non vide sur les fiches [À VÉRIFIER, `howToApply`], et le lecteur de blagues n'a pas encore vu à quoi il ressemble.

## Proposition 3 : « Oser la sortir » (étape 1 gratuite du parcours Confiance)

- Accroche : « La lire, c'est facile. La sortir devant six personnes, moins. »
- Bouton : « Tester l'étape 1, gratuite »
- Destination : `/parcours/confiance` (étape 1 gratuite, sans compte ; lien via `parcoursEtape1Href(..., "blog")` pour garder la mesure)
- Pourquoi ça devrait marcher : décrit le vrai blocage d'un lecteur de blagues (le trac, pas le manque de matériel), ne demande ni argent ni compte, et suit le seul schéma observé chez les 5 abonnés : voir un contenu d'entraînement concret AVANT de payer. Parcours cohérent avec la section soirée (groupe qui rit).

## Proposition 4 : « Et si c'est toi qu'on chambre » (pont vers la répartie, carnet)

- Accroche : « Tu as la blague. Et quand c'est toi qu'on chambre, tu fais quoi ? »
- Bouton : « Lire la fiche gratuite du carnet »
- Destination : `/carnet` (la fiche gratuite du carnet du mois, puis Premium pour la suite)
- Pourquoi ça devrait marcher : reprend le pont rire vers répartie, déjà validé (moqueries : 21 % de 2e page, 15 % de clic sur le bloc, exercices : 26 %), et la fiche gratuite montre une vraie situation avec réplique avant tout paiement. Moins directement liée à la blague lue que 1 à 3 [À TESTER].

## Proposition 5 : « La pause fait la chute » (timing, parcours Répartie)

- Accroche : « Même texte, deux conteurs : la chute tombe ou pas sur la pause. »
- Bouton : « Travailler ma pause, étape 1 gratuite »
- Destination : `/parcours/repartie` (étape 1 gratuite, sans compte)
- Pourquoi ça devrait marcher : s'appuie sur ce que l'article dit déjà juste au-dessus (le secret est la pause avant la punchline) et rend la blague lue l'objet de l'entraînement, ce que le bloc actuel ne fait pas. [À VÉRIFIER : l'étape 1 de Répartie traite bien le timing, sinon changer le libellé ou la destination.]

## Recommandation

Proposition 3, en second la 4. Elle nomme le vrai frein du lecteur de blagues (sortir la blague, pas la trouver), mène à un contenu d'entraînement concret, gratuit et sans compte, comme les 5 abonnés en ont vu avant de payer, et ne vend rien à quelqu'un qui est là pour 45 secondes. Les 1 et 2 vendent un confort ou un acte d'écriture à un lecteur qui n'a encore rien vu de l'entraînement, et prolongent le risque de résiliation de ceux qui paient pour des vannes déjà publiques.
Mesure proposée : clics `etape-1` depuis ce lien sur 4 semaines, avec le même seuil que les autres (au moins 5 % des lecteurs qui atteignent l'écran 3).
