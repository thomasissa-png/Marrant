# Direction visuelle « Archives détournées » (27/12/2026 : piste validée par Thomas, « on peut partir là-dessus » ; version dosée à valider)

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
3. Couleurs : noir et blanc, le violet **dans les ombres seulement**, visages presque neutres (rampe de `monter_archive.py`, la même pour tous les films). Le violet franc est réservé au mot dit, au nom de la technique, au filet et au « d ». Retour de Thomas : « un chouïa trop violet ».
4. Repères fixes : bande noire en haut (640 px), signature, texte noir sur bandeau blanc calé par le bas juste au-dessus du filet violet. **Le texte ne mord jamais sur l'image et ne rapetisse pas** : 112 à 150 px, deux lignes à 134 px.
   - Première image : un visage ou un objet étrange, jamais un plan large. Le décor vient ensuite, sur le mot qui le nomme.
   - Dernière image : un visage, pas un plan large.
   - Silence : un seul plan, poussée très lente, personne ne parle à l'image. La chute se joue par un geste (le père reprend une bouchée).
5. Voix, bruitage et musique inchangés (`modele-au-micro.md`, `direction-visuelle.md`). Son d'origine coupé.
6. Ne jamais faire dire à une personne réelle connue ce qu'elle n'a pas dit : acteurs anonymes de films éducatifs ou publicitaires, aucune célébrité, aucun visage retouché. Aucune moquerie visant un enfant.

## Droits
- Source : fonds Prelinger, archive.org, licence « domaine public » indiquée sur la fiche de chaque film. Relever le titre, l'année et l'adresse dans la fiche de montage (`video/fiches/`).
- Avis : `docs/legal/droits-films-archive-2026-12-27.md`. Aucun renouvellement américain trouvé pour les deux films ; **la question française reste ouverte**. Pas de visage d'enfant reconnaissable, pas de logo.

## Fabrication
`python3 video/scripts/monter_archive.py video/fiches/archive-<id>.json`, puis `npx remotion render src/index.ts ArchiveNoel out/noel.mp4`. Environ 2 minutes par vidéo une fois les plans choisis.

## Jury du 27/12 (profils simulés sur images fixes, pas de vrais spectateurs ; son non jugé)
- Premier tour, trois dosages de violet : sur 5 classements complets, le plus fort est dernier 3 fois et jamais premier (le discret gagne 3 fois, le moyen 2 fois) ; le bon dosage est entre le discret et le moyen.
- Second tour à l'aveugle, trois autres profils : nouvelle version 6,3 et 6,7 contre 5,0 et 5,3 pour l'ancienne ; violet « juste » 6 fois sur 6, contre « trop » 6 fois sur 6.
- Contrôle exigeant : 6,6 contre 6,1, défaut bloquant = texte rapetissé, corrigé ensuite (non rejugé).
- Point laissé à Thomas : l'explication d'Alexa (« l'autodérision. Une machine rend son verdict. ») jugée peu claire par plusieurs avis. Texte validé, non modifié.
