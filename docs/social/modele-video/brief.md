# Brief : modèle vidéo Deviens Marrant (26/12/2026)

Demande de Thomas, 26/12 : « je ne suis pas satisfait des vidéos. Je pense qu'on peut faire beaucoup mieux visuellement […] Faire un modèle. »

## Ce qui ne va pas aujourd'hui (vu sur le rendu réel)
Un fond rayé, une phrase posée au centre, trois écrans fixes de 2,5 s, une carte. Rien ne bouge, rien ne se passe, rien ne dit « stand-up ». On lit une diapositive. La chute arrive au même rythme que le reste. Ces vidéos pourraient être celles de n'importe quel compte.

## Ce qu'on veut
Une vidéo qu'on regarde comme une petite scène, où **le temps joue** : l'installation, un vrai silence, la chute qui tombe. Une image qu'on reconnaît comme la nôtre en une seconde. Finition d'un studio de motion design : lumière, profondeur, matière, courbes d'animation soignées. Tout sauf « fait par une IA » : pas de dégradé violet générique, pas de cartes en verre, pas de particules décoratives, pas d'icônes de banque d'images, pas d'émoji.

## Contraintes fixes
- 1080 × 1920, 30 images/s, 8 à 10 s au total, H.264 + AAC.
- Vanne étalon : `ALEXA` dans `video/src/commun/types.ts`. **Aucun mot ajouté, retiré ou changé**, ni dans la vanne, ni dans la technique. Aucun autre texte lisible à l'image (une fausse liste peut être suggérée par des barres illisibles). Aucun logo, aucun lien, aucun nom de site.
- **Dès l'image 0, la phrase d'installation entière est lisible** (c'est la couverture de la vidéo). Pour donner le rythme de la parole : mots déjà là mais atténués, qui s'allument au débit d'une voix. L'atténué reste lisible (3:1 au moins).
- Zone sûre : texte entre y = 220 et y = 1480, et entre x = 90 et x = 960. Rien d'important hors de cette zone (interface de TikTok et d'Instagram).
- Texte de vanne : 84 px au moins, contraste 7:1 au moins une fois allumé. Explication de la technique : 52 px au moins.
- Un silence visible de 0,5 à 0,9 s avant la chute. La chute reste 2 s au moins à l'écran. Carte technique : 2 s environ, dans le même univers, pas une diapositive de plus.
- Charte : fond `#0D0D0D`, violet `#8B5CF6`, `#A78BFA`, `#6D28D9`, blanc. Une couleur chaude de lumière est permise. Police `POLICE` (Plus Jakarta Sans 700/800). Apostrophes et guillemets français, espaces insécables au rendu, aucun tiret long.
- Réutilisable : le composant prend une `Vanne` en entrée ; les durées se calculent d'après le nombre de mots.
- Son : fabriqué par script (numpy, `video/scripts/`), libre de droits, jamais un fichier récupéré. Discret, au service du silence puis de la chute. Crête à -3 dB au plus, moyenne vers -20 dB.
- Tout se calcule d'après `useCurrentFrame()` (jamais d'animation CSS ni de hasard non fixé).

## Piste A : « La scène » (`src/scene/`, composition `Scene`)
La salle avant le rire. Un vrai micro sur pied, seul, dans un faisceau de projecteur ; le noir autour ; de la matière (grain, fumée dans la lumière, sol de scène, bord de rideau à peine visible). Les mots s'allument comme si quelqu'un les disait. Avant la chute, la lumière se retire et ne laisse que le micro. La chute : la lumière revient d'un coup, le texte prend l'écran. La technique apparaît comme le retour de salle, lumière calmée. Ce décor sert à toutes les vannes : il doit être assez beau pour qu'on le revoie chaque jour.

## Piste B : « L'objet joue la vanne » (`src/objet/`, composition `Objet`)
Chaque vanne a un seul objet, grand, dessiné pour elle, qui joue la chute. Ici : une enceinte vocale (sans marque ni logo), sur une table, la nuit. Son anneau s'allume quand on lui parle ; elle réfléchit ; silence gêné ; puis elle répond, et la liste des recherches sort et n'en finit plus (barres illisibles), trop longue, trop vite, pendant que la chute s'affiche. L'objet a un jeu d'acteur : une hésitation, un regard. La structure (scène, lumière, texte, technique) est commune ; seul l'objet change d'une vanne à l'autre.

## Jugement
On regarde la vidéo entière et une planche d'images. Question unique : est-ce qu'on s'arrête dessus en faisant défiler, et est-ce que l'image rend la vanne plus drôle ?

## Ajout du 26/12 au soir : l'idée passe avant le décor

Thomas : « Le but n'est pas qu'on les sorte, nous, c'est qu'on trouve le bon modèle qu'on réplique partout sur les choses qui fonctionnent. » Sources : `concept-creatif.md` (le blanc avant la chute) et `ce-qui-marche.md` (on regarde 4 à 5 s sur 10).

**Le concept : LES TROIS COUPS.** Au théâtre, trois coups annoncent le lever de rideau. Ici, trois coups annoncent la chute. Même geste chaque jour, partout :
1. l'installation, entière dès la première image ;
2. trois coups (trois points de lumière, trois sons sourds), environ 1,2 s en tout ;
3. la chute, d'un bloc ;
4. la technique, 2 s environ.
Règle mécanique : la coupe est le « / » du catalogue. La chute commence avant 4,5 s pour une vanne courte, parce que nos spectateurs partent entre 4 et 5 s.
