# Direction visuelle « Archives détournées » (27/12/2026 : direction validée par Thomas, « OK pour la direction »)

Demande : « ça fait trop fake. Peux-tu chercher une inspiration qui fonctionnerait bien dans notre cas ? »

## Références vérifiées (vues relevées sur YouTube le 27/12)
| Référence | Ce qu'on y prend | Preuve |
|---|---|---|
| Message à caractère informatif (Canal+, 1998-2000) | de vrais films d'entreprise, des voix plates qui disent des absurdités | plus de 300 sketchs ; 645 437 et 567 935 vues pour deux extraits remis en ligne |
| Casually Explained | voix monotone, dessin volontairement pauvre | environ 4,2 millions d'abonnés, jusqu'à 8 millions de vues |

Retenue : la première. La seconde demande un dessin d'auteur et resterait un « dessin animé », le reproche fait aux petits personnages.

## Le principe
Un vrai film des années 1940-1960 **joue** la vanne, notre voix la raconte. Le rire vient du décalage entre le sérieux de l'image et la phrase d'aujourd'hui. Les visages sont vrais, les silences aussi.

## Règles
1. **L'acteur doit jouer la chute** : on cherche d'abord le regard, le silence, la gêne. Pas de plan « joli » sans rapport.
2. **La chute se dit sur un visage**, plan tenu, sans coupe jusqu'à l'explication.
3. Couleurs : **vrai noir et blanc**, une pointe de violet dans les ombres, visages et blancs neutres (rampe de `monter_archive.py`, la même pour tous les films). Le violet franc est réservé au mot dit, au nom de la technique, au filet et au « d ». Retour de Thomas : « un chouïa trop violet ».
4. Repères fixes : bande noire en haut (640 px), signature, texte noir sur bandeau blanc calé par le bas juste au-dessus du filet violet. **Le texte ne mord jamais sur l'image et ne rapetisse pas** : 140 px sur une ligne, 134 sur deux, 112 au moins. L'écran qui reste pendant un silence porte la phrase entière : il doit se comprendre seul.
   - Première image : un visage qui réagit fort ou un objet étrange, serré, jamais un sourire neutre ni un plan large (Noël : le fils la main sur le visage). Le décor vient ensuite, sur le mot qui le nomme.
   - Dernière image : un visage, pas un plan large.
   - Silence : un seul plan, poussée très lente, personne ne parle à l'image. La chute tombe sur une bouche fermée : un acteur qui parle à l'écran contredit la phrase.
   - Montrer tous ceux dont on parle (« mes parents » = les deux). Après la chute, une coupe sur celui qui encaisse, puis un témoin.
   - Pas plus de 3 s sur le même cadrage, sauf le silence. Chaque coupe tombe sur un mot ou une idée.
5. Voix et bruitage inchangés (`modele-au-micro.md`). Son d'origine coupé. **Une musique différente à chaque vidéo** (demande de Thomas, 27/12) : `python3 video/scripts/musique_video.py <id> [style]`, 8 styles composés par nous donc sans droits, mélodie, tonalité et tempo propres à la vidéo, même niveau partout, style interdit s'il a servi dans les 5 dernières.
6. Ne jamais faire dire à une personne réelle connue ce qu'elle n'a pas dit : acteurs anonymes de films éducatifs ou publicitaires, aucune célébrité, aucun visage retouché. Aucune moquerie visant un enfant.

## Droits
- Source : fonds Prelinger, archive.org, licence « domaine public » indiquée sur la fiche de chaque film. Relever le titre, l'année et l'adresse dans la fiche de montage (`video/fiches/`).
- Avis : `docs/legal/droits-films-archive-2026-12-27.md`. Aucun renouvellement américain trouvé pour les deux films ; **la question française reste ouverte**. Pas de visage d'enfant reconnaissable, pas de logo.

## Fabrication
Film d'origine `.mpeg` converti une fois (commande en tête de `monter_archive.py`), jamais la copie `.mp4` d'archive.org. `python3 video/scripts/monter_archive.py video/fiches/archive-<id>.json`, `verifier_coupes.py <id>` (plan parasite), puis `npx remotion render src/index.ts ArchiveNoel out/noel.mp4`. `controler.sh <id> <rendu> <dossier>` donne la version d'envoi, les mesures et les planches de relecture. Barre : `grille-9.md`.

## Jury du 27/12 (profils simulés sur images fixes, pas de vrais spectateurs ; son non jugé)
- Premier tour, trois dosages de violet : sur 5 classements complets, le plus fort est dernier 3 fois et jamais premier (le discret gagne 3 fois, le moyen 2 fois) ; le bon dosage est entre le discret et le moyen.
- Second tour à l'aveugle, trois autres profils : nouvelle version 6,3 et 6,7 contre 5,0 et 5,3 pour l'ancienne ; violet « juste » 6 fois sur 6, contre « trop » 6 fois sur 6.
- Contrôle exigeant : 6,6 contre 6,1, défaut bloquant = texte rapetissé, corrigé ensuite (non rejugé).
- Explication d'Alexa : dernière phrase devenue « La blague, c'est moi. » (validée par Thomas le 27/12).

### Notes avec la grille à 10 critères (`grille-9.md`), deux relecteurs neufs à chaque tour
| Tour | Noël | Alexa | Ce qui a changé |
|---|---|---|---|
| 1 | 7,85 et 7,7 | 7,85 et 8,3 | |
| 2 | 8,1 et 8,1 | 7,95 et 8,3 | montage, texte régulier |
| 3 | 8,45 et 8,35 | 8,3 et 8,2 | vrai noir et blanc, bouches fermées dans les silences |
| 4, chute « Globalement. » | 8,65 et 8,35 | 8,45 et 7,8 | nouvelle chute de Noël, proposée à Thomas |
| 5 | 8,75 et 8,65 | 8,4 et 7,9 | recadrages, femme d'Alexa retirée |

Retouches faites après le tour 5, non renotées : famille à table au début de Noël, première image nette, adresse descendue dans la zone utile, règle graduée sortie du cadre, plan parasite supprimé, bouche fermée pendant tout le silence d'Alexa.

**Choix de Thomas (27/12)** : « Puis rien. » reste la chute de Noël, « Globalement. » est écartée (« ça fait bizarre », « ça parlait plus »). Les tours 4 et 5 de Noël portent donc sur une version abandonnée ; « Puis rien. » a obtenu 8,45 et 8,35 au tour 3.
**Leçon** : le montage plafonne vers 8,5. Les juges simulés avaient classé « Puis rien. » dernière (4,5 à 5,5) alors qu'elle parle à Thomas : une chute lue sur le papier ne dit pas ce que donne un silence joué. Leurs notes servent à repérer des défauts, pas à remplacer un texte validé.
**Règle** : faire départager la chute et la phrase d'explication à l'aveugle AVANT la voix et le montage ; sur les nouvelles vannes seulement ; Thomas tranche, et un texte qu'il a validé n'est plus remis au vote. Barre de sortie inchangée : 9. Aucune des deux n'y est encore.
