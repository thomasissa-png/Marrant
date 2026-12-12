# Recette locale, chantiers 1 et 2 du plan conversion (12/12/2026)

Commit testé : `d48e0687` (branche `claude/ouverture-session-nzwj0w`, poussé, **non déployé**). Recette @qa sur une préversion LOCALE.
Rien n'a été écrit en production : seules des lectures GET de pages publiques de deviens-marrant.fr (comparaison et inventaire).

## Verdict

- **Chantier 1 (rangées « suite du thème », module « autres thèmes ») : GO.** Tout est conforme, aucun défaut.
- **Chantier 2 (bloc lettre unique) : NO-GO en l'état, uniquement pour 2 arbitrages P1** (pas un défaut de code : le code fait ce que dit son commentaire). Il faut accepter ou corriger P1-1 et P1-2 avant le déploiement. Une fois les deux arbitrés, GO : hauteurs, position, états, API, preuve en base, mesure et masquage Premium sont tous conformes.
- Aucun P0. Zéro erreur console, zéro tiret cadratin, rien n'est sorti du poste (aucune requête hors 127.0.0.1 ou localhost, liste des bloquées vide).

## 1. Environnement (modèle : job `e2e-local` de `tests.yml`)

| Élément | Valeur |
|---|---|
| Base | Postgres 16 local (127.0.0.1:55432, base `marrant_e2e`), données dans le scratchpad, `prisma db push` + `scripts/seed.sh` (80 vannes, 38 conseils, 89 vidéos, 3 parcours) |
| Build et serveur | `next build` puis `node .next/standalone/server.js` sur 127.0.0.1:5300, lancés sous `env -i` |
| Environnement du serveur (vérifié par `/proc/<pid>/environ`) | `PATH HOME CI DATABASE_URL NEXTAUTH_URL NEXTAUTH_SECRET RESEND_API_KEY RESEND_BASE_URL STRIPE_PREMIUM_PRICE_ID STRIPE_PREMIUM_ANNUAL_PRICE_ID E2E_BASE_URL E2E_DATABASE_URL E2E_FAUX_RESEND_PORT PORT HOSTNAME NODE_ENV`, toutes factices (proxy et CA au build seulement, pour Google Fonts) |
| E-mails | Faux Resend local 127.0.0.1:5301 : 6 e-mails de confirmation reçus, aucun ne part ailleurs |
| Umami | Script absent en local (`NEXT_PUBLIC_UMAMI_WEBSITE_ID` non posée). Les événements sont relevés par un faux `window.umami.track` (même méthode que `mesure-mur-lettre-focus-s27.spec.ts`), rien n'est envoyé |
| Navigateur | Chromium (Playwright 1.63, `chromium.launch()` sans options), `deviceScaleFactor` 1, 390x844, 768x1024, 1280x800. Toute requête hors 127.0.0.1 ou localhost est interceptée et refusée |
| Article CATALOGUE local | `mot-de-depart-collegue-drole`, article CATALOGUE **réel de la production** (catégorie lue dans le JSON-LD `articleSection`). Son Markdown n'est pas dans le dépôt : il a été reconstitué depuis les sections `data-blog-section` du HTML public (GET), 6 H2, 12 701 caractères. Ajout : `blagues-halloween-soiree-deguisee`, reconstitué de la même façon, pour le contrôle P1-1 |
| Arrêt | `trap EXIT` sur le lanceur, puis `pg_ctl stop`. Contrôle final : aucun processus `next-server`, `standalone/server.js`, `postgres` ni faux Resend, aucun port 5300, 5301 ou 55432 en écoute |

Incident d'environnement (sans effet sur les résultats) : à 12:35, Postgres s'est arrêté seul parce que les droits de `/tmp/claude-0` ont été remis à 700 par l'hôte. Il a été relancé sur les mêmes données via un montage `--bind` du dossier du scratchpad, sans perte : 3 inscrits retrouvés.

Toutes les validations ci-dessous sont **[LIVE]** (navigateur ou API réels sur le serveur local, sortie observée), sauf mention **[STATIQUE]**.

## 2. Recette

### 2.1 Chantier 1, article `phrases-droles-conversations`

| Étape | Attendu | Obtenu | Preuve |
|---|---|---|---|
| Nombre de rangées | 4 (café, soirées, date, se reconstruire) | 4 aux 3 largeurs | `phrases-droles-conversations-{390,768,1280}-rangee-{1..4}-*.png` |
| Premier écran | aucune rangée (390x844, 768x1024, 1280x800) | 0 rangée aux 3 largeurs | mesure avant tout défilement |
| Position (haut de la rangée / corps) | ~18 / 39 / 53 / 63 % (README) | 390 : 18,7 / 38,9 / 55,7 / 66,0 % ; 1280 : 16,4 / 36,9 / 54,4 / 64,9 % | mesure en pixels |
| Hauteur, cible | ≥ 44 px, `min-h-16` | 70 px aux 3 largeurs ; largeur 358 / 720 / 768 px | `-rangee-N-zoom.png` |
| Liens | `/vannes/theme/{boulot,soirees,dating,autoderision}`, 200 | 4 liens, 4 × 200 en local | GET local |
| Nom accessible | « T1 T2 » | `link "Pour lundi matin D’autres blagues de boulot"`, `"Avant de sonner D’autres blagues de soirée"`, `"En cas de blanc D’autres blagues de dating"`, `"Après l’hibernation D’autres blagues d’autodérision"` | arbre d'accessibilité Playwright |
| Clavier | atteinte par Tab, focus visible, Entrée ouvre la page thème | 24 à 25 Tab depuis le haut ; anneau 2 px (`rgb(167,139,250)`, décalage 2 px) et libellé souligné ; Entrée vers `/vannes/theme/boulot` | `-rangee-1-focus-clavier.png` |
| Contraste | textes ≥ 4,5:1 | T1 14 px : 7,86:1 ; T2 16 px : 6,06:1 (sur `#1F1F1F`) | styles calculés |
| Espacement | `mt-8` (café), `mt-6` (autres) | 32 px (café), 24 px (autres) ; rayon 12 px | styles calculés |
| Mesure | `blog-sortie-clic` {slug, zone `suite-theme`, section = ancre, cible} | 4 clics, 4 événements exacts (zone `suite-theme`, ancre du H2, chemin du thème), aussi au clavier | faux traceur |
| Machine à café et ancienne lettre « milieu » | lettre « milieu » de l'ancien dispositif juste après la section | présente, 428 / 356 / 340 px, case présente (dispositif du 25/11 conservé sur cet article, conforme à `LETTRE_BLOC_UNIQUE_EXCLUS`) | `-machine-a-cafe-et-lettre-milieu.png`, `-lettre-milieu-zoom.png` |
| Intouchables contre la production | title, H1, H2, FAQ, liens, texte inchangés | identiques : 10 H2, 5 questions FAQ (JSON-LD), 14 liens du corps, 9 sections, empreinte du texte des sections `242b5b2239e87d84` des deux côtés. Seul écart : les 4 rangées | GET production + rendu local sans JS, même extraction |
| Lettres et encarts | inchangés (article exclu du chantier 2) | `milieu` + `fin`, encarts `milieu-1` + `fin`, comme en production | idem |

### 2.2 Chantier 1, page `/vannes/theme/soirees`

| Étape | Attendu | Obtenu | Preuve |
|---|---|---|---|
| Module | étiquette sans H2/H3, `nav aria-label="Autres thèmes de vannes"`, 3 pastilles | « Pour changer de sujet » (9,27:1), 0 H2/H3, Boulot & Collègues, Dating, Famille | `vannes-theme-soirees-{390,768,1280}-autres-themes.png`, `-zoom.png` |
| Liens | 200 | `/vannes/theme/boulot`, `/dating`, `/famille` : 3 × 200 | GET local |
| Cibles | ≥ 44 px ; « Voir toutes les vannes » `min-h-11` | pastilles 44 px, bouton 44 px aux 3 largeurs | mesure |
| Alignement | bord gauche du module = bord des cartes | 16 / 24 / 32 px des deux côtés | mesure |
| Contraste | ≥ 4,5:1 | pastilles 14 px : 6,85:1 | styles calculés |
| Clavier | focus visible | 34 à 35 Tab ; anneau 2 px `rgb(139,92,246)` | `-pastille-focus-clavier.png` |
| Mesure | `theme-fiche-clic` {theme}, `theme-suite-clic` {theme, cible} | `theme-fiche-clic {theme: soirees}`, `theme-suite-clic {theme: soirees, cible: boulot}`, `{…, cible: vannes}` | faux traceur |

### 2.3 Chantier 2, article CATALOGUE `mot-de-depart-collegue-drole`

| Étape | Attendu | Obtenu | Preuve |
|---|---|---|---|
| Nombre de blocs lettre | 1, dans le corps, aucune case | 1 bloc (`milieu`, `extrait-v2`, `data-masque-abonne`), 0 case dans le bloc et dans `main`, plus de lettre « fin » | `mot-de-depart-collegue-drole-{390,768,1280}-pleine-page.png` |
| Hauteur à 390 | ≤ 380 px | **371,6 px** | `-390-lettre-initial.png` |
| Hauteur à 768 | ~230 px | **227,6 px** (2 colonnes 323 + 323 px) | `-768-lettre-initial.png` |
| Hauteur à 1280 | ~230 px | **211,6 px** (2 colonnes 347 + 347 px) | `-1280-lettre-initial.png` |
| Position (haut du bloc / corps) | 50 à 62 % | 51,9 / 51,2 / 52,0 % ; fin de la section 3 sur 6 (54,0 % du poids de texte) | `-lettre-contexte.png` |
| Encart | au moins une section complète entre lettre et encart | encart `milieu-1` après la section 1 (21,5 / 20,5 / 20,7 %), deux sections d'écart. **Voir P1-2** | `-encart-1-contexte.png` |
| Extrait | dernier numéro envoyé (n° 2) | « Dans le dernier numéro, un pull tricoté main, une réponse joueuse : / « Tu as vu grand. Je vais grandir pour lui. » » | `-lettre-initial.png` |
| Ligne sous le bouton | texte validé + Confidentialité | « Une lettre par mois, tu arrêtes quand tu veux. Confidentialité » | idem |
| Contrastes | ≥ 4,5:1 | titre 16,48 ; accroche 7,86 ; légende 12 px 7,86 ; extrait 7,86 ; mention 12 px 5,86 ; lien Confidentialité 5,86 ; bordure du champ `#707070` sur `#1A1A1A` | styles calculés |
| Champ et bouton | 48 px | 48 px et 48 px | mesure |
| Clavier | champ, bouton, Confidentialité, focus visible | ordre champ > bouton (contour 2 px + anneau violet) > Confidentialité (contour 2 px) | `-lettre-focus-bouton.png` |
| Adresse invalide | message, focus au champ, saisie conservée | « ! Cette adresse n’a pas l’air complète. Un exemple : toi@exemple.fr », `role=alert`, focus au champ, `aria-invalid=true`, valeur conservée | `-lettre-erreur-adresse.png` |
| Envoi d'une adresse factice | « Regarde ta boîte mail », pas de saut | état succès affiché, `minHeight` figé (372 / 228 / 212 px). **Le bloc grandit (voir P2-1)** | `-lettre-succes.png` |
| Corps envoyé | `formule: "ligne"` | `{"email":"recette-390@exemple.test","consent":true,"emplacement":"article","slug":"mot-de-depart-collegue-drole","formule":"ligne","site-web":""}`, réponse 200 `{"ok":true}` | requête interceptée |
| Preuve en base locale | `lettre-mensuelle-v4-ligne` | `consentText = "lettre-mensuelle-v4-ligne : Une lettre par mois, tu arrêtes quand tu veux."`, `source = article:mot-de-depart-collegue-drole`, `PENDING` (3 adresses, une par largeur) | `SELECT` local |
| Mesure | `lettre-vu`, `blog-lettre-vu`, `lettre-focus`, `lettre-envoi`, `blog-lettre-envoi` | rien avant le défilement ; puis `lettre-vu` et `lettre-envoi` {emplacement article, slug, position milieu, variante extrait-v2} ; `blog-lettre-vu` et `blog-lettre-envoi` {slug, position milieu, variante extrait-v2} ; `lettre-focus` {emplacement, slug, position} (inchangé, sans variante, conforme §5.1) ; `lettre-echec {raison: email-local}` sur l'adresse invalide | faux traceur |
| Compte gratuit | bloc affiché, adresse pré-remplie | 1 bloc, champ = `recette-gratuit@exemple.test` | `-390-lettre-compte-gratuit.png` |
| Premium, après hydratation | bloc absent | 0 bloc, `data-indice-lecteur="abonne"`, cookie `dm_lecteur` | `-390-premium-pleine-page.png` |
| Premium, avant hydratation (`data-masque-abonne`) | masqué d'emblée | scripts Next bloqués, script d'indice en ligne conservé : bloc présent dans le HTML, `display: none`. Visiteur dans les mêmes conditions : `display: block` | test dédié |

### 2.4 API locale `POST /api/newsletter`

| Cas | Attendu | Obtenu |
|---|---|---|
| `formule: "ligne"` | 200, preuve v4 | 200, `lettre-mensuelle-v4-ligne : …` en base |
| `formule: "inconnue"` | 400 | 400 `{"code":"email"}` (voir P2-2) |
| `formule: "case"` | 400 | 400 `{"code":"email"}` |
| sans `formule` (ancien flux) | 200, preuve v3 inchangée | 200, `lettre-mensuelle-v3 : Oui, je veux recevoir…` |
| adresse invalide | 400 | 400 `{"code":"email"}` |
| sans `consent` | 400 | 400 `{"code":"case"}` |
| formulaire sans JavaScript (`application/x-www-form-urlencoded`, `formule=ligne`) | redirection, preuve v4 | 303 vers `/lettre?statut=verifie`, preuve v4 en base |
| `GET` | refus | 405 |

### 2.5 `meilleures-blagues-droles-2026` contre la production

Rendu local (sans JS) et HTML de production (GET), même extraction : title, description, canonical, H1, 10 H2, 5 questions FAQ, 33 liens du corps, 9 sections. **Aucun écart.** L'empreinte du texte des sections est la même des deux côtés (`1b4aef3c7644fd1b`), avec lettres `milieu` + `fin` et encarts `milieu-1` + `fin` comme en production. Zéro tiret cadratin, zéro erreur console. Capture : `meilleures-blagues-droles-2026-390-pleine-page.png`.

### 2.6 Transverse

| Contrôle | Obtenu |
|---|---|
| Erreurs console (visiteur, 3 largeurs, 4 pages) | 0. Seule exception : des « Failed to load resource » au premier passage connecté, dus à mon propre filtre réseau (après la connexion, la redirection passait par `localhost:5300`, que le filtre bloquait). Filtre corrigé, second passage Premium à 0 |
| Tirets cadratins dans le texte affiché | 0 sur les 4 pages, aux 3 largeurs |
| Requêtes hors poste | 0 (liste des requêtes bloquées vide pour tous les passages visiteurs) |

## 3. Défauts et arbitrages

Inventaire préalable **[LIVE, GET production en lecture seule]** : 51 articles au sitemap, dont 11 en `CATALOGUE` (`articleSection`). Hors les deux exclus, le chantier 2 touche donc **9 articles** dès sa mise en ligne : `blagues-de-couple-drole`, `blagues-de-gamer-jeux-video`, `blagues-halloween-soiree-deguisee`, `blagues-sur-l-ia-assistants-vocaux`, `message-anniversaire-drole-par-situation`, `mot-de-depart-collegue-drole`, `premier-message-drole-appli-de-rencontre`, `refuser-une-invitation-avec-humour`, `voeux-drole-nouvelle-annee`. Cette liste répond au [À VÉRIFIER] du §4.2 de la spec UX. À noter pour @ux : `comment-faire-rire-ses-amis` et `creer-ses-propres-blagues` (§4.6) renvoient 404 en production, et `citation-drole` est en `CONTEXTE`.

Placement simulé sur ces 9 articles **[STATIQUE : algorithme `placerLettreUnique` et `placementAuto` rejoué en Python sur le poids de texte des sections reconstituées depuis le HTML public ; vérifié [LIVE] sur les 2 articles chargés en local]** :

| Article | H2 | Encart aujourd'hui (auto) | Bloc lettre | Encart après chantier 2 |
|---|---|---|---|---|
| blagues-de-couple-drole | 6 | s2 (43,1 %) | s3 (61,6 %) | s1 (28,9 %) |
| blagues-de-gamer-jeux-video | 6 | s2 (46,4 %) | s3 (58,1 %) | s1 (29,7 %) |
| message-anniversaire-drole-par-situation | 6 | s2 (42,1 %) | s3 (56,0 %) | s1 (25,1 %) |
| mot-de-depart-collegue-drole **[LIVE]** | 6 | s2 (39,6 %) | s3 (54,0 %) | s1 (24,0 %, mesuré 21,5 % en pixels à 390) |
| premier-message-drole-appli-de-rencontre | 6 | s2 (44,7 %) | s3 (64,7 %) | s1 (30,4 %) |
| refuser-une-invitation-avec-humour | 6 | s2 (39,4 %) | s3 (54,9 %) | s1 (27,4 %) |
| voeux-drole-nouvelle-annee | 7 | s2 (31,3 %) | s3 (51,8 %) | **s1 (12,8 %)** |
| blagues-halloween-soiree-deguisee **[LIVE]** | 4 | s1 (66,9 %) | **aucun** | s1 |
| blagues-sur-l-ia-assistants-vocaux | 3 | s1 (75,3 %) | **aucun** | s1 |

### P1-1 : deux articles CATALOGUE perdent toute inscription à la lettre

- **Constat** : sur `blagues-halloween-soiree-deguisee` et `blagues-sur-l-ia-assistants-vocaux`, la première section (la liste de blagues) porte à elle seule 67 à 75 % du texte. Aucune fin de H2 ne tombe dans la fenêtre 45-65 %, donc `lettreApres = null`. Comme `blocUnique` retire aussi la lettre du bas et celle au-dessus du bloc payant, la page n'a **plus aucun bloc lettre**.
- **Preuve [LIVE]** : article halloween chargé en local en `CATALOGUE` : 0 `data-lettre` dans le HTML (encarts `milieu-1` et `fin` présents). En production aujourd'hui : 2 blocs (`milieu` et `fin`).
- **Pourquoi c'est un arbitrage** : la spec §4.3 point 2 prévoit « hors fenêtre : pas de bloc, sans repli », mais en pensant aux « articles à moins de 3 H2 ». Ici, les articles ont 3 et 4 H2. Le code suit la lettre de la spec, pas son intention. « Un seul bloc » (décision de Thomas) devient « zéro bloc » sur 2 pages sur 9.
- **Correctifs proposés** (à choisir par Thomas ou @ux) : (a) hors fenêtre, prendre la fin de H2 la plus proche de 55 % hors fenêtre, en gardant l'écart avec l'encart ; (b) hors fenêtre, garder la lettre du bas (`LettreInscription` après « À lire ensuite ») : condition `!blocUnique || lettreApres === null` dans `blog-article-view.tsx`, ce qui demande de remonter `lettreApres` du corps ; (c) accepter zéro bloc sur ces 2 pages saisonnières et le noter dans la revue du samedi.

### P1-2 : l'encart d'appel remonte d'une section sur les 7 autres articles

- **Constat** : l'encart automatique (`DemoVanne`, cible 40 %) tombe en s2 ; la seule fin de section dans la fenêtre est s3, juste après. Il n'y a pas de candidat libre, donc `placerLettreUnique` déplace l'encart vers la section la plus proche qui respecte l'écart : **s1, entre 13 et 30 % au lieu de 31 à 46 %**. Pour `voeux-drole-nouvelle-annee`, en pleine saison : 12,8 %, soit juste après la première section.
- **Preuve [LIVE]** sur `mot-de-depart-collegue-drole` : encart à 21,5 % (390), H2 n° 1 au-dessus, H2 n° 2 au-dessous ; capture `mot-de-depart-collegue-drole-390-encart-1-contexte.png`. **[STATIQUE]** pour les 6 autres (tableau ci-dessus).
- **Écart à la spec** : §4.1 prévoit « l'encart retrouve son placement automatique (~40 %) » ; §4.3 point 3 prévoit que c'est la **lettre** qui bouge en cas de conflit, pas l'encart. Ici la règle de la spec n'a pas de solution (la section précédente de s3 est celle de l'encart, la suivante est hors fenêtre), et le code a choisi en silence. Effet : on change deux choses à la fois sur 7 pages, et la position de l'encart touche le garde-fou du chantier (`blog-cta-clic`, 21 clics, ne doit pas baisser).
- **Correctifs proposés** : (a) accepter et noter la rupture de série de `blog-cta-vu` et `blog-cta-clic` dans la revue du samedi ; (b) déplacer l'encart **vers le bas** (s5, environ 85 %) plutôt que vers le haut, en préférant à distance égale ou faible la section qui suit la lettre. Décision @ux ou Thomas, puis test unitaire dans `conversion-chantiers-1-2.test.tsx`.

### P2-1 : l'état « Regarde ta boîte mail » agrandit le bloc

- **Constat [LIVE]** : `minHeight` empêche le bloc de rétrécir, mais pas de grandir. 390 : 371,6 vers 419,6 px (+48) ; 768 : 227,6 vers 287,6 px (+60) ; 1280 : 211,6 vers 287,6 px (+76). La spec §4.5 demande « aucun saut de page ». Le contenu du dessous descend, celui du dessus ne bouge pas, et le décalage suit une action de l'utilisateur, donc il n'est pas compté dans le CLS.
- **Preuve** : `mot-de-depart-collegue-drole-{390,768,1280}-lettre-succes.png` contre `-lettre-initial.png`.
- **Correctif proposé** : variante compacte de `LettreSucces` dans le bloc unique (aide « spams » repliée, renvoi et correction sur une ligne), ou accepter l'écart.

### P2-2 : une formule inconnue renvoie le code « email »

- **Constat [LIVE]** : `formule: "inconnue"` ou `"case"` donne 400 `{"code":"email"}`. Si cela arrivait (le champ est caché et figé), le navigateur afficherait « Cette adresse n’a pas l’air complète » pour une adresse valide.
- **Correctif proposé** : dans `route.ts`, quand l'erreur Zod porte sur `formule`, répondre avec un code neutre (`reseau`) ou un code dédié. Impact actuel nul.

### Observations (pas des défauts)

- `phrases-droles-conversations`, section café à 390 : la rangée et l'ancienne lettre « milieu » (bouton contour) tiennent dans le même écran (environ 580 px du haut de la rangée au bas de la lettre). C'est transitoire et prévu (cet article garde le dispositif du 25/11 jusqu'à son chantier 2).
- Bordure des rangées et des pastilles : `#2A2A2A` sur `#0D0D0D`, 1,35:1. C'est le choix documenté de la critique @design (`border-border`, pas `border-input`). La cible est identifiée par son texte (6,06:1 et 6,85:1) et le chevron, donc WCAG 1.4.11 ne s'applique pas à cette bordure.
- `lettre-focus` n'a pas de propriété `variante`. C'est conforme (§5.1, « inchangé »), mais pour la lecture par cohorte, il faudra croiser avec le slug et la date de mise en ligne.

## 4. Captures (`docs/qa/captures-conversion-2026-12-12/`, 72 PNG, nommés page-largeur-élément)

- `phrases-droles-conversations-{390,768,1280}-` : `pleine-page`, `rangee-{1..4}-<ancre>` (fin de section, rangée, filet, H2 suivant), `rangee-{1..4}-zoom`, `rangee-1-focus-clavier`, `machine-a-cafe-et-lettre-milieu`, `lettre-milieu-zoom`.
- `mot-de-depart-collegue-drole-{390,768,1280}-` : `pleine-page`, `lettre-contexte`, `lettre-initial`, `lettre-focus-bouton`, `lettre-erreur-adresse`, `lettre-succes`, `encart-1-contexte` ; plus `-390-lettre-compte-gratuit` et `-390-premium-pleine-page` (Premium : aucun bloc).
- `vannes-theme-soirees-{390,768,1280}-` : `pleine-page`, `autres-themes`, `autres-themes-zoom`, `pastille-focus-clavier`.
- `meilleures-blagues-droles-2026-390-pleine-page`.

Lecture visuelle faite (Read) sur les rangées 3 et focus (390), la section café avec la lettre milieu (390), le bloc lettre (contexte 390 et 768, initial 1280, erreur 390, succès 768), l'encart (390) et le module thèmes (390 et 1280). Aucun texte tronqué, aucun chevauchement, alignements conformes à la critique @design.

## 5. Limites

- Contenu CATALOGUE local reconstitué depuis le HTML public, pas depuis la base de production : le rendu typographique peut différer de quelques caractères, sans effet sur les mesures de structure.
- axe-core n'est pas installé dans le dépôt : les contrastes viennent des styles calculés, l'accessibilité de l'arbre Playwright.
- Chromium seul (pas de WebKit), `deviceScaleFactor` 1.
- Le client Playwright utilisé est 1.63 (global) : le 1.58 du dépôt attend un Chromium (build 1208) absent du poste.
- État « lent » (> 8 s), « déjà inscrit » et « sans extrait » non rejoués en navigateur ici (logique du hook `use-lettre-inscription` réutilisée telle quelle ; couverture Jest non vérifiée par cette recette).

## Handoff

- **@ux ou Thomas** : arbitrer P1-1 et P1-2 (correctifs proposés ci-dessus) avant le déploiement du chantier 2 ; répondre au [À VÉRIFIER] §4.2 avec la liste des 9 articles.
- **@fullstack** : après arbitrage, correctif plus test unitaire ; P2-1 et P2-2 au choix.
- Validations : [LIVE] partout sauf la simulation de placement sur 7 articles non chargés ([STATIQUE]).

## Re-recette 009d5610 (corrections P1-1, P1-2, P2-1, P2-2, notes @design R1 et M1)

Mêmes conditions qu'au §1. Nouveau build sous `env -i`, dont l'environnement a été revérifié par `/proc/<pid>/environ` (mêmes 16 clés factices). Postgres a été lancé directement sur le chemin monté (`/srv/pg-recette`, hors de `/tmp/claude-0`). Les **9 articles CATALOGUE éligibles** ont été reconstitués en local depuis leur HTML public (GET). Captures : `docs/qa/captures-conversion-2026-12-12-v2/` (62 PNG). Fin de session : aucun processus Next, Postgres ni faux Resend ; ports 5300, 5301 et 55432 fermés (vérifié par `curl`).

Correctif au rapport du §3 : la commande `ss` est absente de ce poste. Le contrôle « aucun port en écoute » du premier passage n'avait donc rien prouvé : seul le contrôle `ps` comptait. Il est refait ici avec `curl`.

### Verdict re-recette

- **Chantier 1 : GO** (R1 et M1 vérifiés).
- **Chantier 2 : NO-GO pour un seul point, P1-3 ci-dessous.** Les corrections P1-1, P2-1 et P2-2 sont conformes, et l'encart ne bouge plus sur 7 articles sur 9. En revanche, la lettre se retrouve hors de la fenêtre 45-65 % sur 6 articles sur 9, à cause d'un écart minimal compté une section de trop. Le correctif tient en une ligne.

### Mesures [LIVE]

| Contrôle | Attendu | Obtenu | Preuve |
|---|---|---|---|
| P1-1 : bloc présent sur halloween et IA | 1 bloc lettre | 1 bloc (`milieu`, `extrait-v2`) sur les deux, à 85,9 % et 82,6 % (390) | `blagues-halloween-soiree-deguisee-390-lettre-contexte.png`, `blagues-sur-l-ia-assistants-vocaux-390-lettre-contexte.png` |
| Un seul bloc sur les 9 articles | 1 | 1 sur chacun des 9, aucune lettre du bas en plus | rendu local 390 et 1280 |
| Hauteur avant / après envoi | aucun agrandissement | 390 : 371,6 / 371,6 px ; 768 : 227,6 / 227,6 ; 1280 : 211,6 / 211,6 (succès compact sur une colonne, `minHeight` figé) | `mot-de-depart-collegue-drole-{390,768,1280}-lettre-initial.png` et `-lettre-succes.png` |
| Erreur d'adresse | message, focus, saisie conservée | inchangé (390 : 415,6 px) | `-lettre-erreur-adresse.png` |
| P2-2 : formule inconnue | 400 `{code:"formule"}`, message neutre | `inconnue` et `case` : 400 `{"code":"formule"}` ; `ligne` : 200. Navigateur (réponse réelle du serveur pour une formule inconnue) : « L’envoi n’a pas abouti, et c’est de notre côté. Ce que tu as saisi reste dans le champ : réessaie dans un instant. », adresse conservée, `lettre-echec {raison: "formule"}`. Sans JavaScript : 303 vers `/lettre?statut=erreur` | `mot-de-depart-collegue-drole-390-lettre-erreur-formule.png` |
| Preuve en base | `lettre-mensuelle-v4-ligne` | présente pour les 3 envois | `SELECT` local |
| Mesure du bloc | inchangée | `lettre-vu`, `blog-lettre-vu`, `lettre-focus`, `lettre-echec`, `lettre-envoi`, `blog-lettre-envoi` identiques au premier passage | faux traceur |
| R1 : écart rangée → filet | 40 ± 2 px | **40 px** pour les 4 rangées aux 3 largeurs ; marge au-dessus 32 px (café) et 24 px (autres) | mesure DOM |
| Rangée 2 (soirées) à 390 | élément après le filet | encart `milieu-1` (« Situation offerte ce mois-ci ») | `phrases-droles-conversations-390-rangee-2-phrases-droles-pour-les-soirees.png` |
| Rangées : premier écran, liens, nom accessible | inchangés | 0 dans le premier écran ; 4 × 200 ; « T1 T2 » | `-rangee-N-zoom.png` |
| M1 : pastilles au repos | texte lisible | blanc sur `#2A2A2A`, **14,35:1**, 44 px (`VannesThemeNav` et module « autres thèmes ») | `vannes-theme-soirees-{390,768,1280}-pastilles-nav-repos-actif.png`, `-autres-themes-zoom.png` |
| État actif distinct | fond, bordure, graisse | « Soirées & Apéro » : fond et bordure `#7C3AED`, graisse 600 (repos 400), `aria-current="page"`, blanc sur violet 5,7:1 | idem |
| Module « autres thèmes » | liens 200, mesure | 3 × 200 ; `theme-suite-clic {theme: soirees, cible: boulot}` | faux traceur |
| Console, tirets cadratins, réseau | 0 | 0 tiret cadratin sur toutes les pages. 0 erreur console, sauf la ligne « 400 (Bad Request) » provoquée exprès par le test de la formule. 0 requête hors du poste | |

### Position de l'encart et de la lettre sur les 9 articles

Section = fin du H2 n° k. Production : HTML public (GET). Local : rendu du serveur local. Poids : simulation **[STATIQUE]** sur le texte des sections.

| Article | Encart prod | Encart local (% px 390) | Lettre locale (% px 390 / % poids) | Lettre si l'écart minimal était d'1 section [STATIQUE] |
|---|---|---|---|---|
| blagues-de-couple-drole | s2 | s2 (38,8 %) | s4 (72,1 % / 77,0 %) | s3 (61,6 %) |
| blagues-de-gamer-jeux-video | s2 | s2 (40,8 %) | s4 (72,1 % / 77,6 %) | s3 (58,1 %) |
| message-anniversaire-drole-par-situation | s2 | s2 (36,8 %) | s4 (64,2 % / 68,5 %) | s3 (56,0 %) |
| mot-de-depart-collegue-drole | s2 | s2 (35,1 %) | s4 (67,0 % / 71,5 %) | s3 (54,0 %) |
| premier-message-drole-appli-de-rencontre | s2 | s2 (40,5 %) | s4 (81,4 % / 85,5 %) | s3 (64,7 %) |
| refuser-une-invitation-avec-humour | s2 | s2 (35,1 %) | s4 (64,9 % / 68,8 %) | s3 (54,9 %) |
| voeux-drole-nouvelle-annee | s2 | s2 (28,3 %) | s4 (60,8 % / 65,1 %) | s3 (51,8 %) |
| blagues-halloween-soiree-deguisee | **s2** | **s1** (63,1 %) | s3 (85,9 % / 88,8 %) | s2 (76,8 %) |
| blagues-sur-l-ia-assistants-vocaux | **s2** | **s1** (68,4 %) | s2 (82,6 % / 86,6 %) | s2 (86,6 %) |

### P1-3 (nouveau, bloquant pour le chantier 2) : l'écart minimal est compté une section de trop

- **Constat** : `placerLettreUnique` donne la priorité à `ecart = |index lettre - index encart| ≥ 2`. Or un encart posé après la section 2 et une lettre posée après la section 3 ont déjà **une section complète entre eux** (la section 3), ce qui est exactement la règle de la spec §4.3 point 3 (« au moins une section complète entre les deux, jamais deux appels d'affilée »). Le code exige donc deux sections au lieu d'une.
- **Effet [LIVE]** : sur 7 articles sur 9, la lettre saute de s3 (52-65 % du poids, dans la fenêtre) à s4 : 65 à 86 % du poids, soit 61 à 81 % en pixels à 390. L'hypothèse du chantier (bloc vers 55 %) tombe sur 6 articles sur 9. La lettre est vue par moins de lecteurs (seuil du chantier : ≥ 4 inscriptions pour ~160 vues).
- **Rectificatif du premier passage** : le symptôme P1-2 (encart remonté) venait du même décompte. J'avais écrit que la règle de la spec n'avait « pas de solution ». C'est faux : avec un écart d'1 section, s3 respecte la spec, et l'encart pouvait rester en s2 sans conflit.
- **Correctif proposé** (`apps/web/src/lib/blog-encarts.ts`, `placerLettreUnique`) : compter l'écart comme « index différent », pour qu'une section complète suffise. Par exemple, remplacer `Math.min(2, ...)` et la clé `2 - ecart` par une clé `ecart >= 1 ? 0 : 1`. Il faut aussi ajuster les attentes de `conversion-chantiers-1-2.test.tsx`, puis ajouter un test de non-régression : « encart s2, lettre s3, une section entre les deux ». Résultat attendu [STATIQUE] : la lettre en s3 dans la fenêtre sur 7 articles sur 9, l'encart identique à la production sur ces 7.

### P2-3 : encart différent de la production sur halloween et IA

- **Constat** : la production place l'encart en s2, parce que l'ancien `placerLettreEnPremier` l'avait fait descendre derrière la lettre en s1. En local, il revient à sa place automatique, s1 (63 et 68 %).
- **Analyse** : c'est conforme à la spec §4.1 (« l'encart retrouve son placement automatique »), mais pas identique à la production. Il faut juste le noter dans la revue du samedi pour ces 2 pages saisonnières. Pas de correctif nécessaire.

### Observations

- Succès compact à 390 : le texte tient en environ 240 px dans un bloc figé à 372 px, soit environ 130 px vides sous « Mauvaise adresse ? La corriger ». C'est le prix du « sans saut » et c'est acceptable (`-390-lettre-succes.png`).
- Rangée 2 (soirées) à 390 : la rangée, puis le filet, puis l'encart à bouton plein tiennent dans le même écran. La mise en page est la même qu'en production avant la rangée ; c'est l'exception rangée + bloc voisins de la spec §9.

## Re-recette 789cde20 (correctif P1-3, succès centré S1)

Mêmes conditions : build neuf sous `env -i`, dont l'environnement a été revérifié par `/proc/<pid>/environ` (mêmes clés factices). Postgres a été lancé sur `/srv/pg-recette` (montage hors de `/tmp/claude-0`). Les 9 articles CATALOGUE éligibles ont été reconstitués en local. Captures : `docs/qa/captures-conversion-2026-12-12-v3/` (7 PNG). Fin de session : `ps` vide (Next, Postgres, faux Resend), ports 5300, 5301 et 55432 fermés (`curl`), montage retiré.

### Verdict final

- **Chantier 1 : GO.**
- **Chantier 2 : GO.** P1-3 est corrigé : la lettre est en s3, dans la fenêtre, sur les 7 articles où l'encart est en s2, et l'encart y est identique à la production. Chaque article a un seul bloc. L'état succès garde exactement la hauteur initiale, avec le message centré.
- Aucun défaut ouvert. P2-3 (encart en s1 sur halloween et IA, conforme à la spec §4.1) reste une note pour la revue du samedi.

### Positions [LIVE] (rendu local, % du corps en pixels, 390 / 1280)

| Article | Encart (prod) | Encart local | Lettre locale | Blocs lettre |
|---|---|---|---|---|
| blagues-de-couple-drole | s2 | s2 (38,8 / 37,2 %) | **s3 (58,3 / 57,1 %)** | 1 |
| blagues-de-gamer-jeux-video | s2 | s2 (40,8 / 37,7 %) | **s3 (55,4 / 53,9 %)** | 1 |
| message-anniversaire-drole-par-situation | s2 | s2 (36,8 / 33,7 %) | **s3 (52,9 / 51,9 %)** | 1 |
| mot-de-depart-collegue-drole | s2 | s2 (35,1 / 33,4 %) | **s3 (51,9 / 52,0 %)** | 1 |
| premier-message-drole-appli-de-rencontre | s2 | s2 (40,5 / 38,1 %) | **s3 (63,4 / 62,9 %)** | 1 |
| refuser-une-invitation-avec-humour | s2 | s2 (35,1 / 33,8 %) | **s3 (52,2 / 51,2 %)** | 1 |
| voeux-drole-nouvelle-annee | s2 | s2 (28,3 / 27,4 %) | **s3 (48,7 / 47,4 %)** | 1 |
| blagues-halloween-soiree-deguisee | s2 | s1 attendu (63,1 / 62,8 %) | s2 (75,0 / 76,0 %) | 1 |
| blagues-sur-l-ia-assistants-vocaux | s2 | s1 attendu (68,4 / 67,3 %) | s2 (82,6 / 83,3 %) | 1 |

- Sur les 7 articles où l'encart est en s2, la lettre est en s3, entre 47,4 et 63,4 % en pixels, et entre 51,8 et 64,7 % en poids de texte ([STATIQUE], §Re-recette 009d5610) : tout est dans la fenêtre 45-65 %.
- Encart et lettre sont séparés par une section complète, l'encart est identique à la production, et il n'y a pas de lettre du bas en plus.
- Halloween et IA : la première section porte 67 à 75 % du texte, donc aucune fin de H2 ne tombe dans la fenêtre. La lettre prend la fin de H2 utilisable la plus proche, comme prévu par la correction de P1-1.

### État succès [LIVE] (`mot-de-depart-collegue-drole`)

| Largeur | Hauteur avant envoi | Hauteur en succès | Espace au-dessus / au-dessous du message | Preuve |
|---|---|---|---|---|
| 390 | 371,6 px | 371,6 px | 75 / 75 px | `mot-de-depart-collegue-drole-390-lettre-initial.png`, `-390-lettre-succes.png` |
| 768 | 227,6 px | 227,6 px | 45 / 45 px | `-768-lettre-initial.png`, `-768-lettre-succes.png` |
| 1280 | 211,6 px | 211,6 px | 47 / 47 px | `-1280-lettre-initial.png`, `-1280-lettre-succes.png` |

Aucun saut de page et message centré verticalement. Ce qui n'a pas bougé : `lettre-envoi` et `blog-lettre-envoi` partent, avec zéro tiret cadratin, zéro erreur console et zéro requête hors du poste. Le bloc en contexte (état initial, 390) se voit sur `mot-de-depart-collegue-drole-390-lettre-contexte.png` : il est placé après le filet, avant le H2 « Quel mail d’adieu drôle écrire quand c’est toi qui pars ? ». Lecture visuelle faite sur les captures succès 390 et 1280 et sur le contexte 390.
