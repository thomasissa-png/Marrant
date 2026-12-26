# Vidéos des posts : gabarit de départ Remotion

> **Contenu** : fabriqué selon `systeme-projet.md` § 3, règle 45 (« Fabriquer un contenu »).

Socle : vidéo Remotion v1.1 du 2026-12-16

> Les vidéos des posts sont créées par Claude, dans les sessions Claude, avec Remotion (outil qui fabrique une vidéo à partir de code). Ce dossier est le gabarit de départ, copié une fois dans le dépôt de pilotage de chaque projet. Essai réussi le 2026-12-16 (1080 × 1920).

## Mise en place sur un projet (une fois)

1. Copier ce dossier dans le dépôt de pilotage du projet, sous `video/`.
2. Dans `video/` : `npm install`, puis `npm run essai`. Une vidéo `out/essai.mp4` doit sortir. C'est l'essai du prérequis (`configuration-projet.md` § 3, « Vidéos »).
3. Ajouter l'installation au script de démarrage de l'environnement Claude du projet, pour que chaque session l'ait déjà : `if [ -d <dépôt>/video ]; then (cd <dépôt>/video && npm install); fi`.
4. Régler couleurs, polices et formats d'après `01. Identité` et les gabarits de ChatGPT (`brief-design.md` § 8).

## Usage chaque semaine

- Une composition par format de vidéo du projet (dans `src/`). Les textes et visuels viennent du post validé et des bibliothèques de visuels du Drive. Règles de contenu : RS-04 et règles communes 7 et 8 de `reseaux/modeles.md`.
- `npm run apercu` sort une image de contrôle ; la vidéo est regardée en entier avant d'être déposée.
- La vidéo est jugée selon `systeme-projet.md` § 3, règle 45, puis elle est déposée dans le Drive avec le post, statut « validé ». L'agent Réseaux la publie telle quelle.
- `node_modules/` et `out/` ne sont jamais enregistrés dans le dépôt.

## À savoir

- La version de Remotion est fixée dans `package.json` (4.0.550). On la monte volontairement, avec un nouvel essai, jamais par hasard.
- Remotion est gratuit pour un particulier, une association ou une société de trois salariés au plus (licence Remotion vérifiée le 2026-12-16) ; au-delà, licence payante. Claude le vérifie pour chaque société cliente avant la mise en service ; licence payante : ligne « pour Thomas » du Fil, pas de vidéo Remotion avant sa réponse.
