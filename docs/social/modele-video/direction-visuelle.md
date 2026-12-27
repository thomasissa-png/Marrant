> **ÉCARTÉE par Thomas le 27/12** (« je vois ça fait trop fake »). Remplacée par `direction-archives.md`. Restent valables : texte noir sur bandeau blanc, zones sûres, couleurs de marque, musique.

# Direction visuelle « Les petits personnages » (27/12/2026)

Demande de Thomas : « sur chaque vidéo, avoir quelque chose que les gens s'arrêtent, regardent ». Reproches à la version au micro : statique, texte pas assez gros, « Le timing » tout en bas, zones de sécurité ignorées. Voix, montage du son et textes : **validés, on n'y touche pas**.

## L'idée
Pendant que la voix raconte, **de petits personnages en volume jouent la scène**. Corps simples (galet, gélule), pas de bouche, pas de nez : **tout passe par les yeux**, énormes. Ils fixent celui qui regarde dès l'image 0. C'est l'échange de regards qui arrête le pouce, et c'est lui qui fait rire dans les silences.
Réplicable : une troupe (moi, le père, la mère, la voisine, le manager…), un décor par vanne, un seul gag de regard.

## Règles
1. **Image 0 déjà forte** : personnages en gros plan, regard caméra, texte présent. Jamais un décor vide, jamais de fondu d'entrée.
2. **Jamais statique, jamais agité** : respiration, clignements, regards, caméra qui avance lentement. Aucune coupe, aucun effet qui annonce la chute.
3. **Le silence se joue** : c'est là qu'on regarde les yeux.
4. **Texte géant**, au centre de l'attention, mot par mot avec la voix. 2 à 4 mots à la fois, 120 à 168 px, sur une ligne dès qu'elle reste géante, **noir sur bandeau blanc**, mot dit en violet `#6D28D9` (Thomas, 27/12 : blanc sur violet « ne ressort plus »).
5. **Un mot de la chute n'apparaît jamais avant d'être dit.**
6. **Zone sûre commune TikTok et Instagram (1080 × 1920)** : tout texte et tout regard entre x 70 et x 930, y 240 et y 1470. Rien d'important dessous (légende) ni à droite (boutons).
7. **La technique** s'affiche au même endroit que le reste du texte, en grand, en blanc sur bandeau violet, quand elle est dite. Plus rien en bas d'écran.
8. Stylisé, jamais réaliste : aucune personne réelle, aucune marque, aucun logo. 

## Couleurs (Thomas, 27/12 : « je ne nous reconnais plus »)
**Noir, blanc et violets de la marque, rien d'autre**, éclairage blanc compris. `python3 video/scripts/verifier_couleurs.py` refuse toute autre teinte ; le lancer avant chaque rendu.
- **Moi, le narrateur = `#8B5CF6`, le violet du « d » du logo**, dans toutes les vidéos : c'est lui qu'on doit reconnaître.
- Les autres se distinguent par la clarté, jamais par une autre couleur : père `#6D28D9`, mère `#C4B5FD`.
- Fond presque noir, mobilier violet, accessoires noirs ou blancs. Le contraste vient des yeux blancs sur le violet.
- Signature fixe en bas à gauche de la zone sûre : le « d » et deviens-marrant.fr, comme sur nos posts.
- Rendu en `NeutralToneMapping` : le réglage par défaut délave et décale nos violets.

## Musique
- Notre motif à nous (contrebasse, balais, claquements de doigts, `video/scripts/musique.py`), **le même dans toutes les vidéos** : c'est une signature sonore, et nous en avons les droits (un compte professionnel TikTok n'a accès qu'à la bibliothèque commerciale).
- Très basse, instrumentale, environ 18 dB sous la voix, mesurée au-dessus de 300 Hz (ce qu'un téléphone restitue).
- **Elle s'éteint dans le silence d'avant la chute** et revient sous l'explication : un fond continu comblerait le temps mort que Thomas a demandé.
- Aucune preuve solide qu'une musique sous la voix augmente la durée de visionnage : à mesurer chez nous, avec et sans.

## Noël
Table de fête vue de ta place : bûche, plateau de fromage, bougies, guirlande floue au fond. Le père et la mère côte à côte, couronnes en papier, te regardent avec fierté. « Genre quoi ? » : ils se figent. Pendant « Ils ont cherché un moment », ils cherchent (yeux au plafond, l'un vers l'autre). Dans le silence, ils se consultent du regard, reviennent vers toi. « Puis rien. » : ils clignent, ensemble. Une bougie s'éteint, l'horloge bat.

## Alexa
Cuisine la nuit, lumière du frigo ou de la lune. Moi, en pyjama, tout petit derrière le plan de travail, yeux fatigués ; devant, l'enceinte (cylindre sans marque, anneau lumineux qui bat avec la voix). « Tu sais ce qu'elle fait ? » : je te prends à témoin du regard. Pendant qu'elle lit, l'anneau s'emballe, mes yeux s'agrandissent, je glisse lentement derrière le plan de travail jusqu'à ne laisser dépasser que les yeux.

## Comment c'est fait
- `video/src/troupe/` : `Histoire` (son validé, texte), `SousTitres` (découpage et zone sûre), `Perso` (le galet et ses yeux), une scène par vanne (`Noel`, `Alexa`), décors dans `decors/`.
- Instants des mots : `video/scripts/caler_mots.py` (le début de phrase vient du son, pour ne jamais dévoiler la chute).
- Rendu : `npx remotion render src/index.ts Noel out/troupe-noel.mp4 --gl=swangle --concurrency=2`, environ 6 minutes par vidéo.
- Zones de sécurité : relevées dans des guides tiers, aucune cote officielle trouvée ; à contrôler dans l'aperçu de chaque application avant la première publication.
