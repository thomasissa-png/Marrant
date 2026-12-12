# Étalons candidats, conversion chantiers 1 et 2 (12/12/2026)

Pour calibrage avec Thomas (P0 s8). Aucun texte n'est validé : ce sont des candidats. Après choix, brief @copywriter, relecture à l'aveugle (P0 s18), puis @legal pour l'étalon 4.
Sources : `docs/copy/ton-alex.md`, `docs/copy/charte-refonte-copy-s11.md`, `docs/marrant/plan-conversion-2026-12.md`, `docs/qa/lettre-formulaire-2026-12-07.md`, captures `docs/captures/conversion-existant-2026-12-07/`, code `apps/web/src/lib/blog-articles.ts`, `apps/web/src/config/textes/lettre-s21.ts`, `apps/web/src/config/textes/cta-articles-accueil.ts`, `apps/web/src/data/lettre/numeros.json`.
Comptes de mots : liens inclus, titre + accroche additionnés pour l'étalon 2.

## À savoir avant de choisir (constat sur l'existant)

- **Le chantier 1 existe déjà en partie.** Dans `meilleures-blagues-droles-2026` (`blog-articles.ts` l. 1433, 1463, 1487, 1507), 4 sections sur 7 finissent déjà par une ligne vers `/vannes/theme/...` (soirées, boulot, dating, famille). Les sections « Les vannes entre potes », « WhatsApp / réseaux » et « Les pépites inclassables » n'en ont pas (pépites : liste de 7 thèmes). Il n'existe pas de page thème « potes » ni « WhatsApp » : thèmes existants = boulot, couple, dating, soirées, famille, gaming, autodérision. Le chantier consiste donc à réécrire ces 4 lignes (et à en poser là où un thème existe), pas à partir de zéro. À confirmer avec Thomas : sont-elles assez « visibles » dans la capture (`blagues_1280_fin-section-02-...png` : simple paragraphe gris, lien violet souligné) ?
- Le bloc lettre actuel a déjà un titre et une phrase courts (12 mots). Le gain visé se joue sur l'envie (concret) et sur la case (36 mots), pas sur la longueur du titre.

---

## Étalon 1. Ligne de fin de section (≤ 12 mots)

Exemple réel : section **« Quelles blagues au bureau ? (le lundi matin est un sport de combat) »**, qui mène à `/vannes/theme/boulot`.

**Texte actuel** (9 mots + lien) : « De quoi tenir jusqu'à vendredi à la machine à café : les blagues de boulot. »

| | Proposition | Mots | Pourquoi |
|---|---|---|---|
| **A (recommandée)** | Pour tenir jusqu'à vendredi : d'autres blagues de boulot. | 9 | Garde l'image qui marche déjà (le vendredi), enlève le détour par la machine à café, dit clairement ce qu'on trouve (d'autres blagues, donc même plaisir). « D'autres » plutôt que « toutes » : pas de promesse que la page thème ne tient pas (mur après 10 vannes). |
| B | Le lundi n'est pas fini : d'autres blagues de boulot. | 10 | Reprend le sous-titre de la section, donc la ligne se lit comme la chute de la section. Plus drôle, mais plus dur à décliner sur les autres sections. |
| C | Encore des blagues de boulot, avec leur chute expliquée. | 9 | Annonce le bénéfice propre au site (le décryptage). Plus informatif, moins vivant. |

Formule à décliner (variante A) : « [Moment où on en a besoin] : d'autres blagues de [thème]. »
- Soirée : « Pour la suite de la soirée : d'autres blagues de soirée. » (répétitif, à retravailler)
- Date : « Pour le prochain date, ou le prochain blanc : d'autres blagues de dating. » (12 mots, l'actuelle est déjà bonne, à garder presque telle quelle)
- Famille : « Avant le prochain repas de famille : d'autres blagues de famille. » (11 mots)

---

## Étalon 2. Titre + accroche du bloc lettre compact (≤ 25 mots)

**Texte actuel** (12 mots) : titre « Une situation, trois répliques, chaque mois » ; accroche « Gratuite, par e-mail, avec un exercice. » (la mention « Gratuit, sans compte. » sous le bouton reste, hors décompte.)

| | Titre + accroche | Mots | Pourquoi |
|---|---|---|---|
| **A (recommandée)** | **Quand on te chambre, tu réponds quoi ?** Une situation, trois répliques et un exercice, chaque mois dans ta boîte mail. | 7 + 13 = 20 | Ouvre sur le problème du lecteur (la répartie) au lieu de décrire le format. La question est celle de la lettre (numéro 1 : « Alors, t'as perdu ta langue ? »). L'accroche garde le contenu réel, vérifié dans les numéros. |
| B | **Tu restes muet quand on te chambre ?** Chaque mois, une situation du quotidien, trois répliques et un exercice, par e-mail. | 7 + 14 = 21 | Plus direct, ancré dans la frustration du persona (rester muet). Un peu plus risqué : peut être lu comme une pique. |
| C | **Une situation, trois répliques, chaque mois** Une pique de ta coloc ou de tata, trois réponses possibles, et laquelle choisir. | 6 + 14 = 20 | Garde le titre déjà validé à l'aveugle, et rend l'accroche concrète avec les vraies situations des numéros 1 et 2. Évolution la plus prudente. |

Rien sur le prix ni sur « gratuit » dans A et B (déjà dit sous le bouton). Aucun chiffre ni promesse de résultat.

---

## Étalon 3. Introduction de l'extrait réel (≤ 12 mots)

Extrait réel : numéro 2 (« Alors, il te plaît, ce pull tricoté main ? », envoi prévu le 03/12/2026), fichier `apps/web/src/data/lettre/numeros.json`, section « La joueuse » : « Tu as vu grand. Je vais grandir pour lui. » (à vérifier : le numéro 2 est bien parti, sinon prendre le numéro 1, « J'ai essayé les objets trouvés, mais ils ferment à 18 h. Je repasse lundi. »).

**Texte actuel** : il n'y a pas d'extrait dans le bloc des articles. Seul équivalent : le titre « À quoi ça ressemble : le dernier numéro » sur la page `/lettre` (`lettre-s21.ts`, `page.dernierNumero`).

| | Phrase d'introduction | Mots | Pourquoi |
|---|---|---|---|
| **A (recommandée)** | Dans le dernier numéro, un pull tricoté main, une réponse joueuse : | 11 | Pose la scène en une ligne, montre déjà la structure de la lettre (sûre, joueuse, risquée) et lance la réplique. Se génère depuis `numeros.json` : situation + type de réponse. |
| B | Un avant-goût du dernier numéro, face à un pull offert par tata : | 12 | Même idée, plus familière. La scène est dite avant la réplique. |
| C | Extrait du dernier numéro : | 5 | Neutre et durable (aucune réécriture à chaque numéro), mais ne donne pas la situation, donc la réplique perd son sel. |

Note d'automatisation : l'extrait change à chaque numéro. A et B demandent une phrase par numéro (champ à ajouter, à relire par Thomas) ; C fonctionne sans aucun champ.

---

## Étalon 4. Case de consentement courte (≤ 20 mots), à relire par @legal

**Texte actuel** (36 mots, `lettre-s21.ts`, `formulaire.case`, version v3) : « Oui, je veux recevoir la lettre de Deviens Marrant une fois par mois. Elle contient une situation, trois répliques, un exercice et une mention de Premium. Je peux me désinscrire en un clic, à tout moment. »

Éléments gardés dans les trois variantes : acte volontaire (« Oui, je veux »), finalité (recevoir la lettre), rythme, mention de Premium (contenu promotionnel annoncé), désinscription. La mention sous le bouton (éditeur responsable, usage de l'adresse, droits, lien Confidentialité) reste inchangée : c'est elle qui porte l'information de base.

| | Texte | Mots | Ce qui est enlevé | Pourquoi |
|---|---|---|---|---|
| **A (recommandée)** | Oui, je veux recevoir la lettre une fois par mois, avec une mention de Premium. Désinscription en un clic. | 19 | « de Deviens Marrant » (l'expéditeur est dit sous le bouton), « une situation, trois répliques, un exercice » (déjà dans le titre et l'accroche), « à tout moment » | Garde le rythme et la mention commerciale, les deux éléments qu'un lecteur ne doit pas découvrir plus tard. |
| B | Oui, je veux recevoir la lettre mensuelle de Deviens Marrant, avec une mention de Premium. Désinscription en un clic. | 19 | Mêmes coupes qu'en A sauf « de Deviens Marrant », conservé ; « une fois par mois » devient « mensuelle » | Garde le nom de l'expéditeur dans la case elle-même, plus sûr si @legal veut l'identité au plus près du consentement. |
| C | Oui, je veux recevoir la lettre du mois, avec une mention de Premium. Je peux me désinscrire en un clic. | 20 | « de Deviens Marrant », « une fois par mois » (porté par « du mois »), « à tout moment » | Phrase la plus naturelle à l'oral, garde « Je peux », mais la fréquence n'est dite qu'à travers le nom de la lettre. |

Points pour @legal :
1. Changer le texte impose une nouvelle version (v4) : `LETTRE_CONSENT_VERSION` et archivage de la v3 dans `CONSENTEMENTS_LETTRE_ARCHIVES` (`config/lettre.ts`, `lettre-s21.ts`), puis relecture à l'aveugle.
2. « Désinscription en un clic » : à vérifier, car la page de désinscription demande un bouton « Me désinscrire » après le lien de l'e-mail. Si c'est deux gestes, ajuster le mot (existe déjà dans le texte actuel).
3. Faut-il garder « à tout moment » et le nom de l'expéditeur dans la case ? Les variantes A à C répondent différemment.
4. Le vocabulaire de la lettre (« la lettre », jamais « newsletter ») est respecté.

---

## Contrôle de la barre
Tutoiement, concret, zéro tiret cadratin, zéro nom de concurrent, rien sur le prix, aucun chiffre ni témoignage inventé (les répliques et situations citées viennent de `numeros.json` et de `blog-articles.ts`).

Handoff : @orchestrator. Étapes suivantes : choix de Thomas sur les 4 étalons, avis @legal sur l'étalon 4, brief @copywriter, relecture à l'aveugle.
