# Direction visuelle « Archives détournées » (27/12/2026, à valider par Thomas)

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
3. Couleurs : teinte noir, violets, blanc (`monter_archive.py`), la même pour tous les films.
4. Zone noire en haut : signature, puis texte noir sur bandeau blanc ; le film dessous, visages au-dessus de y 1470.
5. Voix, bruitage et musique inchangés (`modele-au-micro.md`, `direction-visuelle.md`). Son d'origine coupé.
6. Ne jamais faire dire à une personne réelle connue ce qu'elle n'a pas dit : acteurs anonymes de films éducatifs ou publicitaires, aucune célébrité, aucun visage retouché. Aucune moquerie visant un enfant.

## Droits
- Source : fonds Prelinger, archive.org, licence « domaine public » indiquée sur la fiche de chaque film. Relever le titre, l'année et l'adresse dans la fiche de montage (`video/fiches/`).
- **À faire vérifier par @legal avant publication** : le domaine public américain ne vaut pas automatiquement en France.

## Fabrication
`python3 video/scripts/monter_archive.py video/fiches/archive-<id>.json`, puis `npx remotion render src/index.ts ArchiveNoel out/noel.mp4`. Environ 2 minutes par vidéo une fois les plans choisis.
