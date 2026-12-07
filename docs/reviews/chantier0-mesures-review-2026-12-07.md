# Revue à l'aveugle : chantier 0 « mesures » (commit fc25b2bf) - 2026-12-07

Relecteur : @reviewer, indépendant. Diagnostic posé sur le code avant toute lecture de `REPLIT_ACTIONS.md` (lu ensuite, seulement pour confronter ses affirmations).
Périmètre : `mur-vu` à la visibilité, nouvel événement `lettre-focus`, non-régression des autres événements.

**Limite de méthode (à connaître)** : pas de shell dans cette session, donc pas de `git show fc25b2bf`. La branche locale pointe bien sur `fc25b2bf` (`.git/refs/heads/claude/ouverture-session-nzwj0w`). La revue porte sur l'état après commit, recoupé avec le bundle compilé (`.next/static/chunks/app/(dashboard)/parcours/[slug]/page-*.js`, déjà construit avec `ref` sur les murs) et avec les tests plus anciens qui ciblent les mêmes attributs. Le diff ligne à ligne n'a PAS été mesuré par moi (règle P0 s11) : à faire par la session principale avant la mise en ligne (`git show fc25b2bf -- apps/web/src/components`).

## Verdict

**GO avec réserves. Note : 8/10.**

Aucun bloquant. Le code est juste, sobre, calqué sur le motif existant (`use-vu-mesure.ts`), sans changement visible repérable, avec des tests qui échouent vraiment sur l'ancien comportement et un e2e réel. Réserves : la rupture de série de `mur-vu` n'est signalée que dans `REPLIT_ACTIONS.md`, pas dans les rapports hebdo qui affichent le chiffre ; « une fois par page » est en réalité « une fois par montage » sur les parcours ; quelques trous de tests et de doc.

## Constats

### Bloquant

Aucun.

### Majeur

**M1. Rupture de série invisible là où on lit le chiffre.** La baisse attendue de `mur-vu` est écrite dans `REPLIT_ACTIONS.md:6` seulement. Les rapports automatiques gardent leurs libellés : `apps/web/src/lib/analytics/weekly-funnel.ts:216` et `:258` (« Murs Premium vus (mur-vu) »), `apps/web/src/lib/analytics/weekly-parcours.ts:224` (« Murs vus (mur-vu, tous types) »). La revue du samedi comparera S49 à S48 sans le savoir. La rupture joue aussi dans l'autre sens : avant, un `mur-vu` émis au montage pouvait se perdre si le script Umami (chargé en `defer`) n'était pas encore là (`lib/umami.ts:65`, appel sans effet) ; à la visibilité, le traceur est presque toujours chargé. La série change donc de nature, elle ne fait pas que baisser. Correction proposée (@data-analyst puis @fullstack) : date de bascule notée dans le libellé ou en note des deux rapports pendant 4 semaines, et dans le journal de mesure.

### Mineur

**m1. « Une fois par page » vaut « une fois par montage » sur les parcours.** `use-mur-vu.ts:28` (ref `envoye` par instance). `LockedStepPreview` est monté à chaque dépliage d'étape (`parcours-step-card.tsx:375-378`) et `ValidationWall` à chaque réouverture de l'étape 1 (`parcours-step-card.tsx:688-696`) : replier puis rouvrir renvoie `mur-vu`. Comportement identique à l'ancien (pas une régression), mais `REPLIT_ACTIONS.md:5` assimile « par montage » à « par affichage de page », ce qui est faux pour les parcours. Sur les listes, l'équivalence tient (le mur ne se démonte pas en régime limité, ni pagination ni filtres).

**m2. Pas de nouvelle tentative si la cible manque.** `use-mur-vu.ts:38-39` : si `actif` est vrai mais l'élément absent au moment de l'effet, rien n'est observé jusqu'au prochain changement de `actif` ou `cle`. Aujourd'hui sans effet, car la condition du hook recopie exactement celle du rendu (`conseils-list.tsx:106` et `:332`, `vannes-list.tsx:152` et `:416`, `videos-grid.tsx:143` et `:357`). Couplage fragile : une condition modifiée d'un seul côté éteindrait la mesure en silence. Suggestion : test qui lie les deux conditions, ou cible passée par ref.

**m3. Seuil : mur de plus de 4 hauteurs d'écran jamais compté.** `use-mur-vu.ts:18` (seuils 0 / 0,25 / 0,5...) et `:47`. Au-delà de 4 écrans de haut, le ratio ne franchit plus 0,25 et le rappel ne repart pas pendant le défilement. Cas théorique avec les murs actuels (quelques centaines de pixels), même en paysage mobile. Le seuil de 50 % sans durée minimale est cohérent avec `blog-cta-vu` (`blog-article-tracking.tsx:85`) et `lettre-vu`, mais diffère de `useVuMesure` (1 s, `use-vu-mesure.ts:8`) : un défilement rapide compte. Choix défendable, à écrire dans le plan de mesure.

**m4. Ce que `lettre-focus` mesure varie selon l'emplacement.** (a) Parcours : le dépliage donne le focus au champ (`lettre-inscription.tsx:150-155`), donc `lettre-focus` = clic sur la ligne repliée, pas une intention de saisie (assumé dans le test `mesure-mur-lettre-focus-s27.test.tsx:163-169` et dans `REPLIT_ACTIONS.md:5`). (b) Partout : le focus programmatique après une erreur « email » (`lettre-inscription.tsx:145`) déclenche aussi l'événement ; si le premier geste est un clic direct sur le bouton, `lettre-focus` suit `lettre-echec`. (c) Quiz : pas de `profil` (`use-lettre-inscription.ts:97`) alors que `lettre-vu` l'a (`lettre-inscription.tsx:111`) : impossible de segmenter le passage vu vers focus par profil. Le commentaire `use-lettre-inscription.ts:90` (« mêmes valeurs que lettre-vu ») est donc inexact. À trancher par @data-analyst.

**m5. Tests : trous et hygiène.**
- Aucun test de démontage (déconnexion de l'observateur, pas d'envoi après démontage) ni de StrictMode, alors que l'aide `faux-observateur.ts:14` suit `deconnecte`. Analyse du code : nettoyage correct (`use-mur-vu.ts:51` et `:57`), double effet de StrictMode sans double envoi (ref conservée, observateur recréé).
- `parcours-detail.test.tsx:254` et `:528`, `parcours-s17-lot-b.test.tsx:286` : `installerFauxObservateur()` sans `try/finally` (contrairement à `offre-s16-lot-c.test.tsx:176-192`) : un échec en cours de test laisse l'observateur simulé en place pour les suivants.
- Le test « mur non rendu » (`mesure-mur-lettre-focus-s27.test.tsx:75-80`) est marqué REGRESSION mais passe aussi sur l'ancien code. `REPLIT_ACTIONS.md:8` annonce « 11 tests, 9 échouent sur l'ancien code, le 11e passe avant et après » : il en manque un dans le compte, c'est celui-là.
- Couverture e2e (`playwright/tests/local/mesure-mur-lettre-focus-s27.spec.ts`) : listes, fin d'étape 1, /lettre, article. Pas l'aperçu d'étape verrouillée (`parcours-etape`), pas de retour arrière ni de navigation client.

**m6. Catalogue d'événements non mis à jour.** `docs/ux/lettre-inscription-s21.md:16` et le tableau §4 (vers `:162`) ne connaissent pas `lettre-focus`. Le seul endroit qui le décrit est `REPLIT_ACTIONS.md:5`.

## Vérifications passées (preuves)

- **Aucun changement visible.** Balisage touché : `ref={murRef}` sur `step-blocks.tsx:45`, `:111`, `:123` et `onFocus={signalerFocus}` sur `lettre-inscription.tsx:270`. Ni `ref` ni `onFocus` ne produisent d'attribut HTML. `signalerFocus` ne pose aucun état (`use-lettre-inscription.ts:94-98`) : pas de rendu en plus, pas de `preventDefault`, focus et aria intacts. `data-mur-liste` existait déjà (`mur-liste.tsx:63`, visé par des tests s21/s25) ; `data-fin-etape-1` aussi (`parcours-s17-lot-b.test.tsx:278`, test antérieur). Aucun fichier `config/textes` dans le périmètre annoncé. Réserve : sans diff (voir limite de méthode).
- **Une émission par page et par bloc (listes).** Ref `envoye` (`use-mur-vu.ts:28`, `:42`, `:50`) puis `disconnect` (`:51`). Nouveau rendu : dépendances `[actif, cle]` (`:58`), pas de nouvel observateur. Masquer puis réafficher le mur (recherche qui vide la liste) : pas de second envoi. Navigation client ou retour arrière : nouveau montage, donc nouvel envoi, ce qui correspond bien à une nouvelle vue de page. Mur de fin d'étape 1 qui passe de la variante courte au mur complet : `cle` relance l'observation sur le nouveau bloc, un seul envoi (`step-blocks.tsx:96-97`, test `:107-118`).
- **Absence d'IntersectionObserver / rendu serveur.** `use-mur-vu.ts:37` (`typeof IntersectionObserver === "undefined"`), effets jamais exécutés côté serveur, garde `document` en `:72`. Pas de plantage, pas d'envoi (test `:83-87`).
- **Fuite mémoire.** Nettoyage `return () => observateur.disconnect()` (`:57`) ; les refs ne retiennent que des fonctions et objets de mesure.
- **Propriétés inchangées.** `{ type, src }` pour les listes (`:74`), `{ type, src, etape }` pour les parcours (`step-blocks.tsx:43`, `:97`), vérifié par `toEqual` exact (`mesure-mur-lettre-focus-s27.test.tsx:71`, `:104`, `:117`). Fenêtre Premium inchangée (`premium-modal.tsx:82`).
- **Confidentialité.** `lettre-focus` = `emplacement`, `slug`, `position` (`use-lettre-inscription.ts:97`) plus `origine`/`contenu` d'attribution (`umami.ts:48`, `:55-60`) : aucune donnée personnelle, l'e-mail prérempli d'un compte n'est jamais lu. Tests : `mesure-mur-lettre-focus-s27.test.tsx:132` et e2e `:110-111`. Politique (`confidentialite/page.tsx:165`) : liste d'exemples non exhaustive, « sans y associer ton nom, ton e-mail ni ton compte » : cohérent.
- **Autres événements.** `useLettreVu` et `useLettreInscription` lus en entier : `lettre-vu`, `blog-lettre-vu`, `lettre-envoi`, `blog-lettre-envoi`, `lettre-echec` intacts (`use-lettre-inscription.ts:61-84`, `:130-190`) ; test de non-régression `:172-187` et e2e `:132-134`. `lettre-confirmee` et `abonnement-vu` hors des fichiers touchés.
- **Tests non affaiblis.** `parcours-detail.test.tsx:264-268` et `:535-539`, `parcours-s17-lot-b.test.tsx:292-296`, `offre-s16-lot-c.test.tsx:174-193` : mêmes propriétés exactes, plus l'assertion d'absence avant visibilité. Ils échouent sur l'ancien comportement (émission au montage).

## Corrections prioritaires

1. M1 : bascule de `mur-vu` datée dans `weekly-funnel.ts` et `weekly-parcours.ts`, et dans le journal de mesure (@data-analyst, @fullstack).
2. m4 : décider si `lettre-focus` doit ignorer le focus programmatique et porter `profil` au quiz (@data-analyst), puis corriger le commentaire.
3. m5 et m6 : test de démontage et StrictMode, `try/finally` dans les 3 tests de parcours, `lettre-focus` ajouté au §4 de `lettre-inscription-s21.md` (@qa, @ux).

Avant la mise en ligne : mesurer le diff réel (`git show fc25b2bf --stat` et `-- apps/web/src/components`) pour confirmer que seules les 4 lignes de balisage citées ont bougé.
