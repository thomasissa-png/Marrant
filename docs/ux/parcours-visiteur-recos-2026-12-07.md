# Parcours visiteur : audit UX des 4 points de rupture et recommandations (07/12/2026)

Auteur : @ux. Sources : `docs/data/parcours-visiteur-2026-12-07.md` (Umami, 09/11 au 06/12), code (`apps/web/src`), captures existantes. Aucun texte final écrit (les contenus sont des briefs pour @copywriter), aucun code, rien commité ni en ligne.

## 0. Limites de ce rendu (à lire d'abord)

- **Captures Chromium non réalisées** : cette session n'avait pas d'outil d'exécution (pas de shell), donc impossible de lancer le navigateur à 390 et 1280 px. `docs/captures/parcours-2026-12-07/` n'existe pas. J'ai audité sur le code et sur des captures déjà en dépôt : article blagues à 390 et 1280 (`docs/captures/s27-lettre-blog/`, 25/11, la version actuelle du bloc lettre) et accueil visiteur à 375 et 1280 (`docs/captures/s25/entete-tour-1/`, 17/11, antérieure à la DA du 20/11 : à reprendre). **Aucune capture du mur /vannes n'existe en visiteur** : le constat du point 4 vient du code seul. Les 8 prises à refaire sont listées en §11.
- Volumes minuscules (1 190 visites en 4 semaines). Une inscription sur 164 vues donne un taux compris entre 0,02 % et 3,4 % (intervalle à 95 %) : aucune de ces cibles ne se prouve par test A/B, seulement par avant/après sur 4 semaines.
- Le bloc lettre au milieu des articles « blagues » n'existe que depuis le 25/11 (mise en ligne 10:52 UTC) : `blog-lettre-vu` = 164 couvre 12 jours sur 28, pas 4 semaines.

## 1. Classement par impact attendu

| Rang | Reco | Point | Impact attendu [HYPOTHÈSE] | Effort |
|---|---|---|---|---|
| R0 | Corriger la mesure avant tout (mur-vu, trafic interne, fenêtre lettre) | tous | Aucun gain direct, évite de piloter sur des chiffres faux | Faible |
| R1 | Carte de sortie « la suite de ce thème » à la fin de chaque bloc de blagues | 1 | Passage à une 2e page de ~11 % à ~16 % des lecteurs des deux articles, soit environ +30 à +40 pages vues secondaires par 4 semaines | Faible à moyen |
| R2 | Lettre : plus tard dans l'article, plus légère, avec une preuve | 2 | 0,6 % vers 2 à 3 % : +3 à +5 inscrits par 4 semaines | Moyen |
| R3 | Accueil : la vanne du jour visible dès le premier écran | 4 | Clics sortants de 9 % vers ~15 % des visites réelles (hors contrôles internes) | Moyen |
| R4 | Mur /vannes : montrer ce qu'il y a derrière, et dire autre chose que « encore des vannes » | 3 | De 1 à 3 à 5 passages vers /abonnement par 4 semaines, après correction de la mesure | Moyen |

Lecture honnête : même si tout marche, l'effet direct sur l'abonnement reste de l'ordre de 1 à 3 abonnés par mois à ce trafic. Le vrai gain de R1 à R3 est de créer une 2e page vue et un moyen de revenir (lettre, vanne du jour). C'est ce qui manque aujourd'hui : aucun chemin fréquent ne passe par une 2e page.

## 2. R0, prérequis de mesure

1. **`mur-vu` ne mesure pas une vue du mur.** `useMurVu(limited && jokes.length > 0)` (`vannes-list.tsx` l. 152, `use-mur-vu.ts`) part dès que la liste s'affiche, pas quand le mur entre dans l'écran. Le mur est sous 10 cartes (environ 3 000 px à 390 px). Les 95 « vues » sont un plafond, la vraie exposition est plus basse, donc « 1 passage sur 95 » sous-estime le taux réel d'un mur réellement vu. Correction : observer le bloc `data-mur-liste` à 50 % de visibilité, comme `blog-cta-vu` (même seuil, `CTA_VU_RATIO`). À confier à @fullstack.
2. **Trafic interne.** 15 entrées sur /admin et des vérifs de mise en ligne gonflent l'accueil. Demander à @data-analyst de segmenter les 166 entrées de l'accueil par système, navigateur, pays et heure (hypothèse : les contrôles de déploiement sortent en « Linux, ordinateur », par rafales). Pour la suite : désactiver Umami sur les appareils de Thomas et des contrôles de mise en ligne via le réglage `localStorage.umami.disabled` documenté par Umami [à confirmer par @infrastructure sur l'installation Cloud].
3. **Lettre : séparer avant et après le 25/11.** `lettre-vu` article = 208, `blog-lettre-vu` = 164 : environ 44 vues avant le 25/11 (lettre seulement en bas), 164 après. Le bloc de fin du même article est vu 121 fois sur 4 semaines, la lettre de fin 19 fois sur 12 jours : ratio à réconcilier par @data-analyst avant d'en tirer une conclusion sur la profondeur.
4. **Événements manquants, minimaux** : `lettre-focus` (le champ e-mail reçoit le focus) pour voir où la personne abandonne entre « vu » et « envoi ». Un clic sur la révélation de la chute dans /vannes et sur les 3 pastilles du hero : vérifier s'ils existent déjà (je n'ai pas lu `lib/umami.ts`), sinon les ajouter.

## 3. Point 1, R1 : l'étape suivante d'un lecteur venu lire des blagues

### Constat
- Page : `/blog/meilleures-blagues-droles-2026`, 7 blocs de blagues (soirée n°1 à 8, bureau 9 à 16, date 17 à 24, famille 25 à 30, potes 31 à 38, WhatsApp 39 à 43, pépites). 442 entrées, 422 sorties : le lecteur lit puis repart. Paliers : 534 à 25 %, 306 à 50 %, 213 à 75 %, 147 à 100 % : on perd 43 % entre 25 et 50 %, puis environ 30 % par palier.
- **Ce qui marche déjà, preuve dans les données** : 63 des 84 clics sortants du blog partent de la zone « section », c'est-à-dire des phrases de fin de bloc (« Il t'en faut d'autres pour ce soir ? Elles t'attendent avec leur chute et leur décryptage : les blagues de soirée. »). Le lecteur veut « d'autres blagues du même genre », il le dit en cliquant.
- **Mais la forme est faible** (capture `blagues-milieu-mobile-390.png`) : un paragraphe de texte courant à 16 px, un seul lien souligné dans la phrase, suivi d'un filet. Ensuite, juste en dessous, le bloc lettre (carte bordée de 430 px de haut, un champ, une case de 5 lignes, un bouton) écrase visuellement ce lien au moment exact où le lecteur finit son bloc. Les 4 premiers blocs ont un lien thème (soirées, boulot, dating, famille), les blocs potes, WhatsApp et pépites n'en ont pas (lecture du code jusqu'à la blague n°43 ; à vérifier pour pépites).
- **La destination est une impasse** (`vannes/theme/[slug]/page.tsx`) : liste de liens vers des fiches, uniquement l'amorce de chaque vanne, un seul bouton « Voir toutes les vannes » en contour. Pas de mur, pas de lettre, pas d'offre, pas de retour à l'article. Le lecteur qui suit le meilleur lien du site arrive sur une page qui n'a rien à lui proposer ensuite. Le texte du lien promet « leur chute et leur décryptage », la page thème n'affiche que les amorces (chute et décryptage sont une page plus loin, dans la fiche).
- `/blog/phrases-droles-conversations` (87 entrées, 82 sorties) : même mécanique (blocs par situation, 33 phrases, chaque phrase avec son « quand la sortir »). Elle pointe déjà 3 fois vers l'article répartie (liens du 25/11). Son intention est plus proche de l'apprentissage (« quoi répondre ») : l'encart « Tu réponds quoi ? » du milieu lui va mieux qu'aux blagues.

### Hypothèses
- H1 : l'intention est « une blague à ressortir ce soir », pas « apprendre ». Toute étape suivante qui parle d'exercices, de parcours ou de mois d'entraînement est hors sujet (cohérent avec 7 % de clics sur l'encart « Voir la réplique » et 6 clics vers comment-avoir-de-la-repartie).
- H2 : la sortie naturelle est « plus de blagues du même thème », au moment où le bloc se termine.
- H3 : le lecteur ne voit pas le lien parce qu'il est noyé dans le texte et suivi d'un bloc plus lourd.

### Recommandation R1
- **Où** : à la fin de chaque bloc de blagues, à la place de la phrase-lien actuelle (même position, aucun bloc ajouté). Même pattern sur `phrases-droles-conversations` à la fin de chaque situation dont un thème existe.
- **Forme** : une rangée cliquable pleine largeur (cible d'au moins 56 px de haut, 44 px minimum WCAG 2.2), contour neutre `border-border`, pas d'aplat violet (règle « un seul aplat par écran »). Gauche : nom du thème en gras. Dessous : une ligne de promesse. Droite : flèche (même `FLECHE_CARTE_PASTILLE` que les cartes vannes). Toute la rangée est un seul lien (une seule cible tactile). Sur mobile (<768 px) : pleine largeur de colonne, texte sur 2 lignes maximum. À 1280 px : largeur de la colonne de lecture (`max-w-3xl`), pas de colonnes.
- **Contenu attendu** (brief pour @copywriter, relecture à l'aveugle avant mise en ligne, règle d'or s18) : le thème nommé comme dans le menu (« Soirées & Apéro », « Boulot & Collègues », « Dating », « Famille »), une promesse de **suite du même genre** (plus de vannes, avec la chute), jamais un mot d'apprentissage, d'exercice, de parcours ni de prix. Pas de tiret cadratin.
- **Blocs sans thème** (potes, WhatsApp, pépites) : même rangée vers `/vannes` (« toutes les vannes, rangées par situation ») ; le dernier bloc vers `/blague-du-jour` (5 clics aujourd'hui) avec l'idée de revenir demain.
- **Destination** : améliorer la page thème d'une brique minimale sous la liste (pas de refonte, SEO intact) : une rangée « Toutes les vannes » (déjà là, en contour) plus un seul bloc d'offre identique au mur de /vannes (voir R4) pour que la page cesse d'être une impasse. Les amorces restent des liens vers les fiches.
- **Avant** : fin de bloc = phrase avec un lien souligné, immédiatement suivie du bloc lettre. **Après** : fin de bloc = rangée thème cliquable, la lettre n'est plus collée au premier bloc (voir R2).
- **Ce qu'on ne touche pas** : le bloc de fin d'article (offre en contour, « La vanne dans ta bouche... », lien étape 1) et l'encart « Voir la réplique » (21 clics, tous au milieu) : leurs textes sont validés et la demande est déjà bien ordonnée.
- **Profondeur** : la rangée du bloc 1 est vue par les 534 lecteurs du palier 25 %, celle du bloc 3 ou 4 par les 213 à 306 du palier 50 à 75 %. C'est volontairement répété : chaque bloc terminé est une occasion de sortir, pas un seul appel plus bas.
- **Impact [HYPOTHÈSE]** : clics « section » de 63 à ~95 sur 4 semaines (+50 %), soit pour les deux articles un taux de 2e page de ~11 % à ~16 %. Raisonnement : le lien texte actuel convertit déjà ; un objet 3 à 4 fois plus grand, visible dans chaque bloc, doit au moins faire mieux sur mobile (588 visites mobiles sur 1 190).
- **Mesure** : poser `data-blog-zone="sortie-section"` sur la rangée : `blog-sortie-clic` enregistre alors `zone=sortie-section` et `cible` (le thème) sans nouvel événement ; ajouter `section` si possible. Lecture : `blog-sortie-clic` par zone, rapporté aux entrées de l'article (442 et 87) ; suivre ensuite `abonnement-vu` et `mur-vu` sur /vannes (la suite du parcours). Seuil de lecture : 4 semaines glissantes, baseline = 63 clics « section » sur 4 semaines (avant).

## 4. Point 2, R2 : le bloc lettre dans les articles

### Constat (capture `blagues-milieu-mobile-390.png` et `blagues-fin-mobile-390.png`)
- **Place** : juste après le premier bloc de blagues (≈ 25 % de lecture), avant que le lecteur ait vu l'essentiel. Hauteur ≈ 430 px à 390 px, environ la moitié d'un écran, au poids visuel du bloc d'offre (carte bordée, bouton plein violet en bas d'article). Le même formulaire est répété en bas, au-dessus de l'offre.
- **Promesse** : « Une situation, trois répliques, chaque mois / Gratuite, par e-mail, avec un exercice. » Aucune preuve de ce que contient une lettre ; « chaque mois » est une récompense à 30 jours pour quelqu'un qui est là pour une blague tout de suite.
- **Effort** : champ e-mail, **case obligatoire avec un consentement de 4 phrases (5 lignes à 390 px)**, bouton, puis un e-mail à ouvrir et un second bouton « Confirmer mon adresse » dans une autre application. Soit 4 gestes et un changement d'application pour obtenir une chose mensuelle. La mention légale sous le bouton ajoute 3 lignes.
- **Freins observés** : le bloc ressemble à un formulaire d'administration (libellés « Ton adresse e-mail », placeholder, case) au milieu d'une lecture de divertissement. 145 vues au milieu, 1 inscription, 1 échec.

### Hypothèses
- H1 : on demande une adresse e-mail trop tôt, avant que le lecteur ait reçu assez de valeur (il n'a lu que 8 blagues sur 43).
- H2 : la promesse est abstraite, sans exemple, donc invérifiable.
- H3 : l'effort (case de 5 lignes, double confirmation) pèse trop pour un bénéfice mensuel.
- H4 : le formulaire placé en tête du premier bloc coupe la lecture et appelle un scroll réflexe.

### Recommandation R2 (la décision de Thomas du 25/11 « lettre d'abord » est conservée : on la déplace et on l'allège, on ne la retire pas)
1. **Une seule lettre au fil du texte**, après le bloc qui tombe le plus près de 55 à 60 % du texte (blagues : après « Les vannes en famille », n°30 ; palier 50 à 75 % : 213 à 306 lecteurs), jamais au même endroit que l'encart « Voir la réplique » ni collée à une rangée de sortie. Le bloc du bas (fin) reste, pour ceux qui lisent jusqu'au bout. `placerLettreEnPremier` devient un placement par poids de texte (cible 0,55) ; l'encart démonstration revient à sa section imposée (après soirée) ou reste en section 2.
2. **Forme compacte** : un titre d'une ligne, **champ e-mail et bouton sur une même ligne dès 640 px** (1280 px : ≈ 460 px de haut en moins de 160), empilés sur mobile. Hauteur cible ≤ 280 px à 390 px (contre 430). Bouton en contour (pas de second plein à côté de l'offre) sauf en position fin où il est déjà plein.
3. **Une preuve plutôt qu'un slogan** : montrer en une ligne la situation du dernier numéro envoyé (la page `/lettre` a déjà « À quoi ça ressemble : le dernier numéro »). Brief @copywriter : situation concrète à gauche de la promesse, trois répliques annoncées, sans mot d'apprentissage ; promesse vraie (une lettre par mois).
4. **Effort** : levier principal, retirer l'étape de la case. Question à poser à @legal avec la plus faible friction possible (Thomas : « stop au juridique excessif ») : un bouton qui dit clairement l'acte (« Envoie-moi la lettre ») plus une phrase de consentement de 2 lignes juste au-dessus, suffit-il comme acte positif, la double confirmation par e-mail restant en place ? Sinon : garder la case, raccourcir sa phrase à 2 lignes (nouvelle `LETTRE_CONSENT_VERSION`, ancien texte archivé comme prévu). Aucune modification sans cette réponse.
5. **Retour d'état** : après envoi, le message « Regarde ta boîte mail » existe déjà (`LettreSucces`) : garder, ajouter un rappel visible du bouton à toucher dans l'e-mail. Ne pas toucher.
- **Avant** : carte de 430 px au premier quart de l'article, 4 gestes. **Après** : carte de ≤ 280 px au 55 % du texte avec une preuve, 2 gestes si @legal valide (3 sinon).
- **Impact [HYPOTHÈSE]** : taux de 0,6 % vers 2 à 3 % sur ~250 vues par 4 semaines (la lettre au milieu est un peu moins vue plus bas), soit +3 à +5 inscrits par 4 semaines, un canal propriétaire pour revenir. Si l'intervalle d'incertitude (§0) est pris au sérieux, ce chiffre est un ordre de grandeur, pas une promesse.
- **Mesure** : `blog-lettre-vu` et `blog-lettre-envoi` {slug, position}, `lettre-echec`, plus le nouvel événement `lettre-focus` pour séparer « jamais commencé » et « commencé puis abandonné ». Cible : `lettre-envoi / blog-lettre-vu` ≥ 2 % sur 4 semaines ; lire séparément milieu et fin. Verdict à 4 semaines après la mise en ligne (pas de conclusion avant ~400 vues).

## 5. Point 4, R3 : le haut de l'accueil (91 % repartent sans cliquer)

### Constat (captures `s25/entete-tour-1/visiteur-accueil-375.png` et `-1280.png`, à refaire avec la DA du 20/11)
- À 375 px, premier écran : titre en 2 lignes, phrase d'intro, preuve « 1 500+ inscrits », bouton plein « Apprends à répondre à une pique, gratuit », « Sans compte. », puis **3 pastilles empilées sur 3 lignes** (≈ 150 px). « Ton contenu du jour » commence à ~690 px : la vanne du jour n'apparaît pas dans le premier écran.
- À 1280 px : le hero occupe 560 px, le titre « Ton contenu du jour » est à 725 px, les cartes à 780 px, l'amorce de la vanne à ~860 px. Sur un portable de 720 px de haut, **aucune vanne n'est visible sans défiler**.
- La promesse du premier écran est entièrement « apprendre » (titre validé, bouton vers l'étape 1 de Répartie). Il n'y a rien à essayer en 5 secondes. Le contenu du jour est en plus **chargé après l'affichage** (`/api/daily` côté navigateur, avec squelette), donc absent du HTML initial.
- 37 % des visites du site arrivent sur l'article blagues : l'audience est d'abord venue pour des blagues. [HYPOTHÈSE] une partie des visiteurs de l'accueil a la même intention et trouve un discours d'apprentissage avant la moindre vanne.
- Les 15 entrées /admin et les contrôles de mise en ligne gonflent l'accueil (§2).

### Hypothèses
- H1 : une partie des 151 sorties est interne ; à chiffrer avant de juger l'accueil (R0).
- H2 : le visiteur d'intention « blague » ne trouve pas de blague au premier écran et ne se reconnaît pas dans « personne rit ».
- H3 : une action sans effort (voir une chute) manque entre la lecture et le bouton vers un parcours.
- H4 : les 3 pastilles empilées mangent l'écran et dupliquent le bouton.

### Recommandation R3 (titre et libellé du bouton inchangés : décisions de Thomas du 18/10 et du 25/10 ; ordre des pastilles inchangé)
1. **Remonter la vanne du jour dans le premier écran sur mobile** : réduire la respiration verticale du hero (haut et bas de section, pas le texte) et passer les 3 pastilles sur **une seule rangée défilante** (le composant `RangeeDefilante` existe), pour libérer ≈ 110 px. Cible : à 390 × 844, l'amorce de la vanne et son bouton « Révéler la chute » visibles sans défiler. À 1280 × 720 : la carte de la vanne du jour débute avant le pli (réduire le `md:py-20` du hero).
2. **Pas de nouveau bloc** : on ne rajoute rien, on remonte l'existant et on le rend lisible tout de suite. La vanne se révèle en place (c'est déjà le geste de la carte), sans quitter la page.
3. **Rendre la vanne du jour disponible dans le HTML initial** (rendu serveur ou donnée passée par la page) pour supprimer le squelette sur le seul élément qu'on veut montrer. À confier à @fullstack après avis @infrastructure sur le cache (la page est ISR à 5 min).
4. **Après révélation** : la ligne qui suit la chute doit proposer la suite naturelle, pas un parcours : « une autre » (pas de nouvelle donnée) ou le lien vers la vanne du jour de /blague-du-jour. Brief @copywriter, pas de texte final ici.
- **Avant** : écran 1 = promesse + bouton + 3 pastilles empilées, vanne sous le pli, chargée après coup. **Après** : écran 1 = promesse + bouton + une rangée de pastilles + la première vanne jouable.
- **Impact [HYPOTHÈSE]** : sur les visites réelles de l'accueil (hors contrôles, après R0), clics sortants de ~9 % à ~15 %. Raisonnement : l'action à effort nul (révéler une chute) est la seule que le premier écran n'offre pas ; une partie des 91 % est interne, donc le gain doit être lu sur le chiffre corrigé, pas sur 166.
- **Mesure** : entrées et sorties de `/` après exclusion du trafic interne ; clic sur la révélation de la chute (à créer si absent) ; clics sur `data-accueil-cta="etape-1"` et sur les pastilles ; `blog-sortie-clic` n'est pas concerné. Cible : ≥ 15 % de visites avec une interaction (clic ou révélation), mesurées sur 4 semaines propres.

## 6. Point 3, R4 : le mur Premium sur /vannes

### Constat (code, aucune capture visiteur du mur disponible)
- Le visiteur voit 10 vannes (amorce visible, chute en 1 geste, décryptage « Pourquoi ça marche » et « À toi de jouer » inclus), puis, sous la dernière carte, un seul bloc (`mur-liste.tsx`) : ligne « Les 10 vannes gratuites, c'est fait. », titre « Encore des vannes à ressortir », bouton **en contour** « Ouvrir la suite des vannes · 1,99 €/mois » (le plein est réservé à l'en-tête, règle « un seul aplat »), réassurance 14 jours, lien « Tester l'étape 1 de Répartie, gratuite ». La carte floutée a été retirée (« se lisait comme un chargement bloqué »). À 1280 px : texte à gauche, bouton à droite. Mobile : bloc empilé en pied de page.
- On demande de **payer et de créer un compte** (page /abonnement, puis paiement) pour obtenir « la suite » : **plus de la même chose** que le visiteur vient d'avoir gratuitement, avec en plus son décryptage. Le mur ne dit ni combien il en reste, ni à quoi ressemble la suite, ni ce que Premium fait de différent (parcours, exercices, répliques).
- Pourquoi le visiteur ne va pas à l'abonnement (hypothèses) : (a) il a obtenu ce qu'il voulait ; (b) « la suite des vannes » n'est pas un besoin, d'autres blagues existent partout ; (c) l'offre présente le produit comme un stock, alors que sa valeur vendue ailleurs est l'apprentissage ; (d) le bouton d'offre est en contour, sous 3 000 px de cartes, loin de l'en-tête plein ; (e) la mesure surestime l'exposition (R0).
- Rappel : la liste de 10 vannes gratuites sur au moins 5 catégories et la sélection gratuite du mur sont des choix de Thomas (14/11) : **non remis en cause**. Les autres murs (validation de parcours 26 vues, conseils 17, vidéos 13, étape de parcours 8) ont probablement le même défaut : hors périmètre ici.

### Recommandation R4
1. **Montrer le contenu juste derrière le mur, sans retirer ni déplacer la sélection gratuite** : au-dessus du bouton, une ligne de volume (nombre de vannes restantes, dynamique, lue depuis `totalReal`, jamais en dur) et **une 11e amorce réelle, chute masquée par une ligne de texte** (« Chute réservée »), pas une carte floutée (écartée à juste titre). Le visiteur voit la suite concrète, il ne devine rien.
2. **Changer ce qu'on promet** : le titre actuel redit la valeur déjà obtenue. Brief @copywriter : passer de « plus de vannes » à ce que Premium ajoute et que le visiteur a pu goûter dans les 10 cartes (le décryptage, « À toi de jouer », les parcours), en une phrase, sans exercice listé ni chiffre autre que le prix et le volume. Relecture à l'aveugle obligatoire.
3. **Bouton plein au mur** : le bloc reste en pied de liste (la sélection gratuite de 10 ne bouge pas), mais le bouton d'offre passe du contour au plein à cet endroit. Il est le seul appel de la zone et l'en-tête collant porte lui aussi un plein : à vérifier en capture que les deux ne sont pas visibles ensemble (règle « un seul aplat violet par écran » du 14/11, à arbitrer par @design si ce n'est pas le cas). Validation @design et @ux à 9/10 (barre du 15/11) avant tout rendu. Pas de rangée collante en bas d'écran.
4. **Lien gratuit en tête** : garder « Tester l'étape 1 de Répartie, gratuite » comme second geste, sous le bouton, avec le même poids de texte qu'aujourd'hui. C'est le geste d'apprentissage qui ne demande ni carte ni compte.
5. **Page thème (impasse)** : réutiliser ce même bloc sous la liste des pages `/vannes/theme/<slug>` (voir R1).
- **Avant** : 10 cartes, puis un bloc de texte et un bouton en contour qui redisent « encore des vannes ». **Après** : 10 cartes, puis un volume chiffré, une amorce réelle de la suite, un message sur ce que Premium ajoute, un bouton plein, le lien gratuit.
- **Impact [HYPOTHÈSE]** : de 1 à 3 à 5 passages vers /abonnement par 4 semaines (taux de ~1 % à ~3 % des visiteurs qui voient réellement le mur), puis la suite du tunnel inchangée (19 vues, 5 clics, 1 abonnement aujourd'hui). Faible en valeur, c'est l'entonnoir qui est étroit, pas le mur seul.
- **Mesure** : `mur-vu` corrigé (R0), `abonnement-vu` {src=mur-vannes}, `abonnement-clic`, `checkout-ouvert`, et pour le lien gratuit l'ouverture de l'étape 1 avec `src=mur-vannes`. Cible : `abonnement-vu(mur-vannes) / mur-vu corrigé` ≥ 3 % sur 4 semaines.

## 7. Audit heuristique Nielsen 10 (parcours actuel, 4 points)

| Heuristique | Article blagues | Lettre | Accueil | Mur /vannes |
|---|---|---|---|---|
| H1 Visibilité de l'état | PASS (sommaire, paliers) | FAIL : pas de repère de ce qui est demandé et de ce qui suit (double confirmation annoncée seulement après) | FAIL : contenu du jour chargé après coup, squelette | FAIL : le visiteur ne sait pas combien de vannes restent |
| H2 Vocabulaire du persona | PASS (« blagues », « soirée ») | FAIL : « situation, trois répliques, exercice » parle apprentissage à un lecteur de blagues | FAIL : « répondre à une pique » à un visiteur venu rire | FAIL : « suite des vannes » = stock, pas bénéfice |
| H3 Contrôle et annulation | PASS | PASS (X, lien « Mauvaise adresse ? ») | PASS | PASS |
| H4 Cohérence | FAIL : lien de fin de bloc différent d'un bloc à l'autre (4 oui, 3 non) | PASS | PASS | FAIL : le bouton du mur est en contour alors que « Premium » est plein dans l'en-tête |
| H5 Prévention d'erreurs | PASS | PASS (messages clairs, saisie gardée) | PASS | PASS |
| H6 Reconnaissance | FAIL : le lien utile ressemble à du texte courant | PASS | PASS | FAIL : la suite n'est pas montrée |
| H7 Raccourcis experts | PASS (ancres) | PASS (e-mail du compte pré-rempli) | PASS (recherche) | PASS |
| H8 Minimalisme | PASS | FAIL : 5 lignes de consentement + 3 de mention au milieu d'une lecture | FAIL : 3 pastilles empilées + intro + preuve avant la vanne | PASS |
| H9 Erreurs humaines | PASS | PASS (`E.reseau` garde la saisie) | PASS | PASS |
| H10 Aide dans le flow | PASS | FAIL : aucun exemple de lettre à l'endroit du formulaire | PASS | FAIL : rien n'explique ce que Premium ajoute au geste qu'on vient de faire |

## 8. Cognitive walkthrough, lecteur de blagues, première visite, mobile 390 px

| Étape | Sait quoi faire ? | Action visible ? | But et action liés ? | Feedback ? |
|---|---|---|---|---|
| Arrive de Google sur l'article, lit la soirée | OUI | OUI | OUI | OUI |
| Fin du bloc soirée : veut « d'autres » | OUI | NON : lien noyé dans un paragraphe, bloc lettre plus voyant juste dessous | NON | n/a |
| Voit la lettre | NON : promesse abstraite | OUI | NON : « chaque mois » ne répond pas à « une blague maintenant » | NON (pas d'exemple) |
| Suit « les blagues de soirée » | OUI | OUI | OUI | PARTIEL : liste d'amorces, la chute est une page plus loin |
| Page thème, fin de liste | NON : seul « Voir toutes les vannes » | OUI | NON | impasse |
| /vannes, arrive au mur | OUI | PARTIEL : bouton en contour, 3 000 px plus bas | NON : « suite » = plus de la même chose | n/a |

`[FRICTION H1] : à l'étape « voit la lettre », le first-time user ne comprend pas ce que « une situation, trois répliques » lui apporte ni à quoi ça ressemble. Solution : une preuve d'un vrai numéro à cet endroit (R2).`
`[FRICTION H6] : à l'étape « fin du bloc », le lien utile ressemble à du texte. Solution : rangée thème cliquable (R1).`
`[FRICTION H4] : à l'étape « page thème », aucune suite n'est proposée. Solution : même bloc que le mur sous la liste (R1 et R4).`
`[FRICTION H2] : à l'accueil, le visiteur d'intention « blague » ne voit pas de blague. Solution : vanne jouable dans le premier écran (R3).`

## 9. Tests UX, edge cases, accessibilité

| Test | Critère | Résultat pour les 4 recos |
|---|---|---|
| Charge cognitive | ≤ 3 actions principales par écran | R1 : 1 rangée par fin de bloc ; au 2e et 4e bloc, rangée + encart ou lettre = 2. OK. R2 : lettre sans autre appel collé. R4 : bouton plein + lien gratuit = 2 |
| Time-to-value | premier résultat concret ≤ 3 étapes | Article, rangée, fiche de vanne = 3 pour lire une chute. Accueil : 1 geste (révéler) |
| États vides et erreurs | vide, erreur, chargement, connexion lente, retour après 30 jours | Page thème sans vanne : message existant. Vanne du jour absente : rangée masquée, jamais de trou. Lettre : drapeau « il reste à confirmer » inchangé, saisie gardée en cas d'erreur. Connexion lente : `lente` existant |
| Abonné Premium | pas d'offre, pas de lettre | Rangées R1 conservées (utile à tous), lettre et offre masquées comme aujourd'hui |
| JavaScript lent ou absent | contenu du jour | R3 point 3 : la vanne dans le HTML initial |
| WCAG 2.2 AA | clavier, focus, 44 px, contrastes | Rangée R1 : un seul lien, focus visible, cible ≥ 56 px, gris texte ≥ 4,5:1 (jeu de gris existant) ; champ et bouton de la lettre à ≥ 44 px ; case conservée à 24 px avec cible de 44 px |

## 10. Métriques HEART

| Flow | Dimension | Signal Umami existant | Cible | Mesure |
|---|---|---|---|---|
| Article, 2e page | Engagement | `blog-sortie-clic` / entrées de l'article | 16 % (11 % avant) | 4 semaines avant/après |
| Lettre | Adoption | `lettre-envoi / blog-lettre-vu` par position | ≥ 2 % | idem, `lettre-focus` à ajouter |
| Accueil | Engagement | interactions / entrées hors trafic interne | ≥ 15 % | segmentation @data-analyst |
| Mur /vannes | Task success | `abonnement-vu(mur-vannes) / mur-vu corrigé` | ≥ 3 % | idem |

## 11. À décider ou à faire valider

- **Thomas** : déplacer la lettre des articles « blagues » vers ~55 % du texte et l'alléger (modifie le placement de sa décision du 25/11, sans la retirer) ; remplacer les liens-phrases de fin de bloc par une rangée cliquable.
- **@legal (minimal)** : acte de consentement de la lettre (R2.4).
- **@copywriter** : briefs R1 (rangée thème), R2 (preuve), R3 (suite après la chute), R4 (promesse du mur), tous à relire à l'aveugle.
- **@design** : rangée R1, lettre compacte, hero resserré, bouton plein du mur ; barre 9/10 design ET ux avant montrer (P0 du 15/11), retouches minimales de l'existant.
- **@fullstack** : `mur-vu` par visibilité, `lettre-focus`, vanne du jour dans le HTML, zone `sortie-section`, placement de la lettre par poids.
- **@data-analyst** : segmentation du trafic interne, réconciliation `lettre-vu` / `blog-lettre-vu`, lecture des clics sur la révélation et les pastilles.
- **@qa / session** : 8 captures à refaire en visiteur (lecture seule) dans `docs/captures/parcours-2026-12-07/` : article blagues et phrases à 390 et 1280 (fin d'un bloc, lettre, fin d'article), page thème soirées, /vannes jusqu'au mur, accueil premier écran.

## 12. Contraintes de Thomas respectées

10 vannes gratuites sur au moins 5 catégories et sélection gratuite du mur : intactes. Titre et bouton du haut de l'accueil, « 1 500+ », prix, textes validés du bloc de fin : intacts. Aucune mention de concurrent. Aucun tiret cadratin dans les textes proposés. Aucun texte final écrit : seulement des briefs pour la relecture à l'aveugle (règle d'or s18).
