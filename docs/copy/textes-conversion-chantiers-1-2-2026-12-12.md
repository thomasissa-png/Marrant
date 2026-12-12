# Textes finaux, conversion chantiers 1 et 2 (12/12/2026)

Auteur : @copywriter. Statut : textes finaux proposés, rien codé, rien commité. Ils partent en relecture à l'aveugle (règle d'or s18) avant mise en ligne ; aucune relecture @legal (décision de Thomas du 12/12, « juridique au strict minimum »).
Barre : étalons A validés par Thomas le 12/12 (`docs/copy/etalons-conversion-chantiers-1-2-2026-12-12.md`, `docs/founder-preferences.md` l. 227-228). Ton : `docs/copy/ton-alex.md`. Spec : `docs/ux/conversion-chantiers-1-2-2026-12-12.md` §6.
Contrôles faits sur chaque texte : tutoiement, zéro tiret cadratin, aucun concurrent, rien sur le prix, rien d'inventé (situations et répliques tirées de `numeros.json` et de `blog-articles.ts`), relu à voix haute. Comptes de mots : « d'autres » = 1 mot, liens inclus.
[Framework : déclencheur de besoin + promesse simple pour les lignes ; question-problème puis preuve (PAS allégé) pour la lettre] [Conscience : Solution-Aware pour les lignes (le lecteur vient de lire 8 blagues et en veut d'autres) ; Problem-Aware pour la lettre (il connaît la pique qui le laisse muet, pas la lettre)]

## 1. Chantier 1, lignes de fin de section (articles)

### 1.1 Découpage T1 / T2

La ligne se lit comme l'étalon : « [moment] : d'autres blagues de [thème]. » Elle est découpée pour la rangée de la spec.
- **T1 (étiquette)** : le moment où on en a besoin, propre à chaque section, 4 mots et 28 caractères max, **sans ponctuation finale** (le deux-points de l'étalon n'est posé que si la rangée tient sur une ligne, à 768 px et plus).
- **T2 (libellé, la partie cliquable)** : « D'autres blagues de [thème] », identique pour un même thème dans les deux articles, 48 caractères max.
- Nom accessible = « T1 T2 » (texte visible, WCAG 2.5.3). Pas de point d'exclamation, pas de prix, pas de Premium.

T2 par thème : soirees = « D'autres blagues de soirée » · boulot = « D'autres blagues de boulot » · dating = « D'autres blagues de dating » · famille = « D'autres blagues de famille » · autoderision = « D'autres blagues d'autodérision ».

### 1.2 Article `meilleures-blagues-droles-2026` (remplace les 4 phrases actuelles, pas de doublon)

| Section (H2 réel) | Page thème | Texte actuel (mots) | T1 | T2 | Rendu en une phrase (mots) |
|---|---|---|---|---|---|
| Quelles blagues sortir en soirée ? (celles qui marchent à partir de 22h) | `/vannes/theme/soirees` | « Il t'en faut d'autres pour ce soir ? Elles t'attendent avec leur chute et leur décryptage : les blagues de soirée. » (19) | Pour la deuxième tournée | D'autres blagues de soirée | Pour la deuxième tournée : d'autres blagues de soirée. (8) |
| Quelles blagues au bureau ? (le lundi matin est un sport de combat) | `/vannes/theme/boulot` | « De quoi tenir jusqu'à vendredi à la machine à café : les blagues de boulot. » (13) | Pour tenir jusqu'à vendredi | D'autres blagues de boulot | Pour tenir jusqu'à vendredi : d'autres blagues de boulot. (8) étalon validé, mot pour mot |
| Comment faire rire en date ? (détendre un moment gênant) | `/vannes/theme/dating` | « Pour le prochain date, ou pour le prochain blanc : les blagues de dating. » (13) | Si le silence s'installe | D'autres blagues de dating | Si le silence s'installe : d'autres blagues de dating. (8) |
| Les vannes en famille (niveau expert) | `/vannes/theme/famille` | « Le prochain repas de famille arrive toujours plus vite que prévu : les blagues de famille. » (15) | Avant le prochain repas | D'autres blagues de famille | Avant le prochain repas : d'autres blagues de famille. (8) |

Mapping pour @fullstack : les 4 phrases ci-dessus sont les paragraphes de `blog-articles.ts` l. 1433, 1463, 1487, 1507, à retirer du Markdown (le lien vers la page thème passe dans la rangée, même URL). Sections sans ligne : potes, WhatsApp, pépites, « Comment bien raconter » (spec §3.2).
Point SEO à mesurer au diff réel (P0 s11) : le texte d'ancre passe de « les blagues de soirée » à « D'autres blagues de soirée » (mot-clé conservé), et 4 phrases (~60 mots) disparaissent du Markdown.

### 1.3 Article `phrases-droles-conversations` (4 nouvelles lignes, aucune n'existait)

| Section (H2 réel) | Page thème | T1 | T2 | Rendu en une phrase (mots) |
|---|---|---|---|---|
| Phrases drôles pour la machine à café (le stand-up du bureau) | `/vannes/theme/boulot` | Entre deux cafés | D'autres blagues de boulot | Entre deux cafés : d'autres blagues de boulot. (7) |
| Phrases drôles pour les soirées | `/vannes/theme/soirees` | Pour franchir la porte | D'autres blagues de soirée | Pour franchir la porte : d'autres blagues de soirée. (8) |
| Phrases drôles pour un date | `/vannes/theme/dating` | Pour le premier rendez-vous | D'autres blagues de dating | Pour le premier rendez-vous : d'autres blagues de dating. (8) |
| Phrases drôles pour se reconstruire socialement | `/vannes/theme/autoderision` | Après l'hibernation | D'autres blagues d'autodérision | Après l'hibernation : d'autres blagues d'autodérision. (6) |

Pourquoi ces T1 : « franchir la porte » reprend la phrase 7 de la section (« j'ai failli pas venir ») ; « l'hibernation » reprend la phrase 20 (« 6 mois d'hibernation ») ; « entre deux cafés » est la pause du bureau sans répéter « vendredi ». Aucun T1 n'est commun aux deux articles.
Réserve honnête : T2 dit « blagues » alors que l'article parle de phrases ; la page cible est bien un catalogue de blagues, donc la promesse est tenue.

## 2. Module « autres thèmes » des pages thème

| Emplacement | Texte actuel | Texte final | Mots |
|---|---|---|---|
| T3, étiquette au-dessus des 3 rangées (simple paragraphe, pas un titre) | aucun | **Pour changer de sujet** | 4 |
| Les 3 rangées | aucun | libellé existant du thème (`VANNES_THEMES[].label` : Boulot & Collègues, Couple, Dating, Soirées & Apéro, Famille, Gaming, Autodérision), aucun texte ajouté | n/a |
| T4, indice sous les cartes | aucun | **non retenu** (décision : pas d'indice de clic) | n/a |

[Framework : déclencheur de besoin] [Conscience : Solution-Aware]. Pourquoi « Pour changer de sujet » : le lecteur a fini la liste, la phrase dit ce qu'il fait au lieu de décrire un module, et elle reste juste pour les 7 thèmes (couple et gaming ne sont pas des « situations »).

## 3. Bloc lettre unique (~55 %)

### 3.1 Titre + accroche (étalon A validé, inchangé)

| | Actuel | Final | Mots |
|---|---|---|---|
| T5 titre | Une situation, trois répliques, chaque mois (6) | **Quand on te chambre, tu réponds quoi ?** | 7 |
| Accroche | Gratuite, par e-mail, avec un exercice. (6) | **Une situation, trois répliques et un exercice, chaque mois dans ta boîte mail.** | 13 |

Total 20 mots (limite de l'étalon : 25). Écart avec la spec UX, à signaler à @fullstack et @qa : le titre fait 38 caractères (spec : 32) et l'accroche est un sous-titre (spec : « pas de sous-titre »). Il peut passer sur 2 lignes à 390 px. Levier de compensation prévu (§3.2) : l'extrait ne garde que la réplique, ce qui retire environ 2 lignes.

### 3.2 Extrait du dernier numéro (T6 introduction + T7 réplique)

**Rendu pour le numéro 2** (« Alors, il te plaît, ce pull tricoté main ? », envoi prévu le 03/12) :

> Dans le dernier numéro, un pull tricoté main, une réponse joueuse :
> « Tu as vu grand. Je vais grandir pour lui. »

- T6 = 11 mots (étalon validé, limite spec 5 mots dépassée sur décision de Thomas). T7 = 9 mots, verbatim de la section « La joueuse » de `numeros.json`.
- La situation est déjà dite par T6 : T7 ne répète pas la pique de tata (économie de hauteur, aucune chute annoncée).
- **À confirmer avant mise en ligne** : le numéro 2 est bien parti (`statut` = envoyé en base ; le JSON dit seulement VALIDE). Sinon le dernier envoyé est le numéro 1 : « Dans le dernier numéro, un « t'as perdu ta langue ? », une réponse joueuse : » puis « J'ai essayé les objets trouvés, mais ils ferment à 18 h. Je repasse lundi. » (11 + 14 mots).

**Règle de génération** (une fois par numéro, à l'approbation, relue par Thomas) :
1. Source : le `corps` approuvé du dernier numéro envoyé. Jamais d'extrait d'un brouillon.
2. Réplique (T7) : copiée mot pour mot depuis la section « La joueuse » (la sûre est fade, la risquée peut sonner comme une attaque). 16 mots max. Contrôle automatique : la chaîne doit figurer à l'identique dans `corps`, sinon on n'affiche pas d'extrait.
3. Situation : un groupe nominal de 2 à 6 mots, sans verbe conjugué, sans prénom, sans chute, concret (un objet ou une scène : « un pull tricoté main », « des bonnes résolutions »), en minuscules, sans ponctuation finale. Elle doit rendre la réplique compréhensible.
4. Gabarit fixe : « Dans le dernier numéro, {situation}, une réponse joueuse : » (12 mots max). Le mot « joueuse » ne change jamais.
5. Stockage proposé : deux champs par numéro (`extraitSituation`, `extraitReplique`) dans `numeros.json` et en base, remplis par l'IA au moment de l'approbation, validés par Thomas avec le numéro.

Prompt de génération (calibré brand voice) :
```
Tu écris l'introduction de l'extrait d'une lettre mensuelle d'humour (ton : le pote drôle, tutoiement, concret).
Entrée : le corps du numéro approuvé.
1. Repère la réplique de la section « La joueuse » (ligne entre guillemets).
2. Écris UN groupe nominal de 2 à 6 mots qui nomme la situation (objet ou scène), sans verbe, sans prénom, sans spoiler de la chute.
3. Rends : {"situation": "...", "replique": "<copie exacte>"}.
Interdits : tiret cadratin, émoji, mot inventé, toute reformulation de la réplique.
```
Tests de la règle sur les numéros stockés (affichage seulement une fois envoyés) : n°1 « un « t'as perdu ta langue ? » », n°2 « un pull tricoté main », n°3 « des bonnes résolutions » (réplique : « Tu as prévu un créneau pour le jour où tu abandonnes ? », 11 mots).

### 3.3 Bouton et ligne sous le bouton

| | Actuel | Final | Mots |
|---|---|---|---|
| Bouton | Envoie-moi la lettre (3) | **inchangé** (verbe d'action, bénéfice immédiat, validé à l'aveugle) | 3 |
| Case de consentement (T8) | « Oui, je veux recevoir la lettre de Deviens Marrant une fois par mois. Elle contient une situation, trois répliques, un exercice et une mention de Premium. Je peux me désinscrire en un clic, à tout moment. » (36) | **supprimée** (décision de Thomas) | 0 |
| Ligne sous le bouton (T9) | « Ton adresse ne sert qu'à t'envoyer la lettre. deviens-marrant SAS, l'éditeur du site, en est responsable. Détails et droits : » + lien Confidentialité (20), et « Gratuit, sans compte. » (3) | **Une lettre par mois, désinscription en un clic.** + lien **Confidentialité** | 9 |

Variante à trancher par Thomas, un mot de plus : « **Gratuite**, une fois par mois, désinscription en un clic. » + Confidentialité (10 mots). Elle garde le « gratuit » de l'ancienne réassurance, qui disparaît sinon (il n'est plus dans l'accroche). Recommandation : texte principal ci-dessus, strictement dans ta consigne ; la variante seulement si tu veux garder « gratuit » visible.
Fait à tenir : « en un clic » est déjà annoncé dans le pied des numéros (`piedNumeroCompte`) et appuyé par l'en-tête List-Unsubscribe côté code ; la page `/lettre/desinscrire` garde son bouton « Me désinscrire », inchangé.
Conséquences techniques, sans texte : le message d'erreur `erreurs.case` n'a plus de raison d'être ; `LETTRE_CONSENT_VERSION` et l'archive du texte v3 sont à traiter par @fullstack.

### 3.4 Messages d'état

| État | Texte actuel | Décision |
|---|---|---|
| Succès | « Regarde ta boîte mail. » + « On t'a envoyé un e-mail. Ouvre le lien qu'il contient et touche le bouton « Confirmer mon adresse » : sans ça, tu ne reçois rien. » + aide spams | **Inchangé.** Il dit l'étape suivante, validé à l'aveugle, rien ne le rend faux. |
| Erreur adresse | « Cette adresse n'a pas l'air complète. Un exemple : toi@exemple.fr » (11) | **Inchangé.** |
| Erreur serveur | « L'envoi n'a pas abouti, et c'est de notre côté. Ce que tu as saisi reste dans le champ : réessaie dans un instant. » (23) | **Inchangé.** |
| Erreur case | « Coche la case, sans ça on ne peut pas t'envoyer la lettre. » | **Supprimé** avec la case. |

## 4. Récapitulatif des textes (T1 à T9)

| ID | Texte final |
|---|---|
| T1 + T2 | 8 lignes, tableaux §1.2 et §1.3 |
| T3 | Pour changer de sujet |
| T4 | non retenu (pas d'indice de clic) |
| T5 | Quand on te chambre, tu réponds quoi ? |
| Accroche | Une situation, trois répliques et un exercice, chaque mois dans ta boîte mail. |
| T6 | Dans le dernier numéro, {situation}, une réponse joueuse : (n°2 : un pull tricoté main) |
| T7 | La réplique de « La joueuse » (n°2 : « Tu as vu grand. Je vais grandir pour lui. ») |
| T8 | supprimé |
| T9 | Une lettre par mois, désinscription en un clic. + Confidentialité |

## 5. Objections traitées
- « Encore une lettre qui va me spammer » : ligne sous le bouton (fréquence, désinscription en un clic).
- « Qu'est-ce que je vais recevoir ? » : extrait réel du dernier numéro, jamais inventé.
- « Je reste muet quand on me chambre » : titre posé comme la situation du lecteur.
- « Ces blagues de plus, c'est juste du remplissage ? » : T1 propre à chaque section, T2 dit exactement ce qu'on trouve.

## Handoff, @orchestrator
- Fichier : `/home/user/Marrant/docs/copy/textes-conversion-chantiers-1-2-2026-12-12.md`
- Points d'attention : écarts de longueur assumés sur T5/accroche/T6 (étalons validés) à mesurer par @qa ; n°2 à confirmer envoyé ; variante « Gratuite » à trancher par Thomas ; relecture à l'aveugle avant mise en ligne ; mot-clés SEO : « blagues de soirée/boulot/dating/famille » conservés dans les T2.
