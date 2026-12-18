# Carnet de janvier 2027 : fiches-v13 (18/12/2026)

Copie octet pour octet de `fiches-v12.json` (30 fiches à 10/10, v12 non modifiée), plus **une seule ligne** : le champ `apercu` de la fiche offerte `2027-01-06` « Trois marches ».

- Texte : « Ton père sur l’escabeau pour décrocher l’étoile du sapin : « Tu me tiens l’escabeau, hein ? Je te fais confiance. » Tu réponds quoi ? » (133 caractères, apostrophe typographique demandée par la session principale le 18/12).
- Origine : étalon C de `docs/copy/etalons-offre-tot-2026-12-18.md`, validé par Thomas le 18/12 (`docs/founder-preferences.md`, ligne du 18/12).
- Usage : aperçu de l'offre placée tôt dans 3 articles (spec `docs/ux/offre-tot-articles-v3-2026-12-18.md` §2).
- Aucun autre champ touché : `diff fiches-v12.json fiches-v13.json` = 1 ligne ajoutée.
- Fichier embarqué : `apps/web/src/data/carnet/2027-01.json` = copie exacte de v13 (test d'empreinte `carnet-janvier-2027-s27.test.ts`). `FICHES_CARNET_RELUES` inchangé (mêmes 30 identifiants).
