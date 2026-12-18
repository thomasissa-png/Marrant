# Carnet de décembre 2026 : fiches-v9 (18/12/2026)

Copie octet pour octet de `fiches-v8.json` (30 fiches à 10/10, v8 non modifiée), plus **une seule ligne** : le champ `apercu` de la fiche offerte `2026-12-01` « La promesse sur le trottoir ».

- Texte : « Sur le trottoir, un ami pas vu depuis des mois te serre l’épaule en repartant : « On se voit avant les fêtes, hein ? » Tu réponds quoi ? » (136 caractères).
- Origine : deux relectures à l'aveugle concordantes, `docs/copy/textes-offre-tot-2026-12-18.md`, section « Textes finaux ».
- Usage : aperçu de l'offre placée tôt dans 3 articles (spec `docs/ux/offre-tot-articles-v3-2026-12-18.md` §2).
- Aucun autre champ touché : `diff fiches-v8.json fiches-v9.json` = 1 ligne ajoutée.
- Fichier embarqué : `apps/web/src/data/carnet/2026-12.json` = copie exacte de v9 (test d'empreinte `carnet-decembre-2026-s27.test.ts`). `FICHES_CARNET_RELUES` inchangé (mêmes 30 identifiants).
