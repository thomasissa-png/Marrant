# Modèle proposé : LES TROIS COUPS (26/12/2026, en attente du choix de Thomas)

> **Écarté par Thomas le 26/12** (« beaucoup trop téléphoné »). Remplacé par `modele-au-micro.md`. Gardé pour mémoire.

**En une phrase** : au théâtre, trois coups annoncent le lever de rideau ; chez nous, trois coups annoncent la chute.

D'où il vient : le blanc avant la chute (`concept-creatif.md`), plus notre seule faiblesse mesurée (4 à 5 s regardées sur 10 sur Instagram, `ce-qui-marche.md`).

## La règle, la même partout
1. L'installation, entière dès la première image.
2. Trois coups : trois points de lumière, 1,2 s.
3. La chute, d'un bloc.
4. La technique, en court.

La coupe est le « / » du catalogue : les 125 vannes l'ont, une fois chacune (contrôlé par script). Personne ne choisit rien.

| Réseau | Déclinaison |
|---|---|
| TikTok, Reels | la vidéo : trois lampes de rampe s'allument, la chute tombe |
| Carrousel Instagram | image 1 : installation et trois lampes allumées ; image 2 : la chute ; image 3 : la technique. **Trois images au lieu de deux : accord de Thomas nécessaire** (règle du 26/11) |
| X, LinkedIn | installation, une ligne « · · · », la chute, la technique. **Signe ajouté entre les deux phrases : accord de Thomas nécessaire** (règle « au caractère près ») |

## Deux façons de le jouer en vidéo
- **La scène** (`Scene`) : micro, projecteur, trois lampes. Un seul décor pour toutes les vannes, le texte suffit. Vérifié sur deux vannes sans toucher au code.
- **L'objet** (`Objet`) : l'objet de la vanne joue les trois coups. Plus frappant, mais un objet à dessiner par vanne.

Recommandation : la scène tous les jours ; l'objet une fois par semaine, sur la vanne la plus forte.

## Ce que le modèle impose au choix des vannes
Temps avant la chute, estimé à 15 signes par seconde [HYPOTHÈSE de débit] plus 1,5 s : 16 vannes sur 125 sous 5 s, 49 sous 6 s, 87 sous 7 s. Les courtes vont en vidéo, les longues (Robert : environ 10 s) en texte et en images.

## Test qui peut nous donner tort
Même vanne, ancien habillage et nouveau, sur 8 à 10 vannes. On compare la durée moyenne regardée. Moins de 10 points d'écart : la forme n'est pas le levier, on travaille la portée du compte.
Attention : le test 1 en cours (niveau des vannes, 1er au 14/01) suppose que l'habillage ne change pas. Les deux ne peuvent pas tourner en même temps sur TikTok.

## Limites connues
- Forme copiable. Ce qui ne se copie pas : les vannes et la régularité.
- Rien ne prouve encore que l'image nous freine : elle n'a jamais varié.
- Ce que Grok peut fabriquer avec ce moteur n'est pas vérifié. Repli : le décor lui est livré en images, il ne pose que le texte.

## Essai avec voix et musique (26/12, demande de Thomas : « Il manque la musique et le son qui est lu »)
- **La voix mène** : chaque mot s'allume quand il est dit, les coups tombent dans son silence, les mots de la chute n'apparaissent qu'en étant prononcés. La chute d'Alexa arrive à 3,6 s au lieu de 4,4 s.
- **Musique** : contrebasse, balais, claquements de doigts, fabriquée par `video/scripts/musique.py`, libre de droits. Elle s'arrête net au premier coup et répond après la chute.
- **Voix d'essai** : synthèse, modèle sous licence Apache 2.0, aucune personne imitée. Prononciation contrôlée par transcription, seule et sous la musique : texte exact.
- **`video/scripts/preparer_voix.py` accepte n'importe quelle prise**, y compris une vraie voix enregistrée au téléphone.
- **À trancher avant toute publication** : TikTok impose une étiquette sur une voix de synthèse réaliste, et la règle de Thomas est « jamais de mention IA » (`founder-preferences`, 05/10 ; grille G13 et V6). Une voix humaine lève le conflit. La voix de synthèse sert donc de maquette tant que Thomas n'a pas choisi.
