# Formulaire de la lettre gratuite : fonctionne-t-il ? (QA, 07/12/2026)

Question de Thomas : le bloc lettre des articles a été vu 164 fois en 4 semaines pour 1 `lettre-envoi` et 1 `lettre-echec` (`docs/data/parcours-visiteur-2026-12-07.md`). Mission limitée : le formulaire marche-t-il techniquement ? Le texte du bloc n'est pas jugé ici (autre agent).

## Verdict

**Le formulaire fonctionne.** Aucun défaut technique trouvé qui empêche un visiteur de s'inscrire depuis un article : affichage, champ, case, bouton, validation, messages d'erreur, requête envoyée, mesure Umami, inscription en base, e-mail de confirmation et confirmation par le bouton marchent, à 390 et 1280 px, au milieu et en fin d'article.

**Correction de la donnée de départ** [LIVE, API Umami en lecture] : le seul `lettre-envoi` des 28 derniers jours vient du **quiz** (`emplacement: quiz`), pas d'un article. Sur les articles : **0 `lettre-envoi`, 0 `blog-lettre-envoi`, 1 `lettre-echec` (`raison: email`, `emplacement: article`)**, et **0 `lettre-confirmee`** sur tout le site. Personne, en 4 semaines, n'a rempli une adresse valide et coché la case dans un article. Ce n'est pas une panne : `lettre-envoi` part dans le navigateur dès que l'adresse et la case passent la vérification locale, AVANT tout appel au serveur (`use-lettre-inscription.ts` l. 128-131) ; une panne serveur, d'e-mail ou de confirmation ne peut donc pas expliquer l'absence de `lettre-envoi`. Le blocage est en amont du clic (envie de s'inscrire), donc hors technique.

## Ce que le bloc demande au visiteur

Constat factuel, sans jugement du texte :

- **1 champ** (adresse e-mail, clavier e-mail sur mobile, saisie automatique `email`) + **1 case à cocher obligatoire** (consentement, 3 phrases, 36 mots) + 1 bouton « Envoie-moi la lettre ». Pas de compte, pas de mot de passe.
- La case n'est pas pré-cochée (obligation RGPD). Sans elle : message « Coche la case, sans ça on ne peut pas t'envoyer la lettre. », focus sur la case, rien n'est envoyé.
- Taille du bloc : 358 x 428 px à 390 px (la moitié d'un écran de téléphone), 768 x 340 px à 1280 px. Case 24 x 24 px dans une étiquette cliquable de 44 px de haut, bouton 48 px de haut.
- Bouton du milieu : contour (`outline-accent`) ; bouton de fin : plein (`boutonPlein`). Deux formulaires identiques sur la même page (milieu, fin).
- Après envoi : « Regarde ta boîte mail. On t'a envoyé un e-mail. Ouvre le lien qu'il contient et touche le bouton « Confirmer mon adresse » : sans ça, tu ne reçois rien. » + aide spams + renvoi possible après 60 s + « Mauvaise adresse ? La corriger ».
- **Double opt-in en 3 gestes après le clic** : ouvrir l'e-mail, cliquer le lien, puis cliquer un **bouton** « Confirmer mon adresse » sur `/lettre/confirmer` (le lien seul ne confirme pas : choix @legal L5, contre les scanners de liens). Le lien expire après 7 jours.

## Lecture du code (parcours complet) [STATIQUE]

| Étape | Fichier | Constat |
|---|---|---|
| Affichage | `apps/web/src/components/blog/blog-article-body.tsx` l. 51, `blog-article-view.tsx` l. 143 | Bloc rendu si `LETTRE_INSCRIPTIONS_OUVERTES` (= `true`, `config/lettre.ts` l. 27) et visiteur non Premium. Catégorie CATALOGUE : milieu (après la 1re section) + fin. |
| Vérification locale | `hooks/use-lettre-inscription.ts` l. 23, 119 | Regex `^[^\s@]+@[^\s@]+\.[^\s@]+$` après `trim()` ; échec = `lettre-echec {emplacement, raison}` et rien n'est envoyé. |
| Envoi | idem l. 128-144 | `lettre-envoi` + `blog-lettre-envoi` partent AVANT le `fetch` ; POST JSON `/api/newsletter`, abandon à 15 s, message « ça traîne » à 8 s. |
| API | `app/api/newsletter/route.ts` | Ordre : interrupteur (410) → contrôle d'origine (403) → **limiteur par IP, qui écrit une ligne `JobLock`** (5/min) → zod (400 `email`/`case`) → champ piège → limiteur par adresse (silencieux) → inscription. Réponse `{ok:true}` identique quel que soit le statut de l'adresse (anti-fuite). |
| Inscription | `lib/lettre/inscription.ts` | Ligne `NewsletterSubscriber` PENDING créée, puis e-mail texte de confirmation via Resend (délai 5 s). Échec d'envoi = 500 + alerte admin `email-envoi-lettre-confirmation`. |
| Confirmation | `app/api/newsletter/confirm/[token]/route.ts`, `app/(dashboard)/lettre/confirmer/page.tsx` | GET du lien = redirection vers la page du bouton, sans effet ; seul le POST du bouton confirme → `/lettre?statut=confirmee&mesure=1` → `lettre-confirmee`. |
| Sans JavaScript | `route.ts` l. 41-48 | Le formulaire part en POST classique, réponse par redirection vers `/lettre?statut=…`. |

**Conséquence pour la requête invalide en production** : le limiteur par IP écrit (ligne `JobLock` hachée, expirant à 60 s) AVANT la validation de l'adresse. Une adresse mal formée envoyée en prod aurait donc écrit en base : **je ne l'ai pas envoyée**. À la place : requête mal formée **depuis une autre origine**, rejetée en 403 par le contrôle d'origine qui passe avant toute écriture, et la validation serveur a été mesurée en local (section suivante).


## Preuves en production [LIVE, lecture seule]

Chromium headless, `?ne-pas-compter=1`, contextes neufs, 390 px (mobile tactile) et 1280 px. **Aucune requête POST `/api/newsletter` n'a atteint le serveur** (interceptée et simulée dans le navigateur) et **aucun événement n'a été envoyé à Umami** (intercepté). Scripts : `prod-lettre.cjs` et `prod-events.cjs` du dossier temporaire de la session.

| Page | Largeur | Blocs | Champ, case, bouton visibles | Erreurs JS réelles | Réseau en erreur |
|---|---|---|---|---|---|
| /blog/meilleures-blagues-droles-2026 | 390 / 1280 | 2 (milieu, fin) | oui / oui | 0 | 0 |
| /blog/phrases-droles-conversations | 390 / 1280 | 2 (milieu, fin) | oui / oui | 0 | 0 |
| /lettre | 390 / 1280 | 1 (page) | oui / oui | 0 | 0 |

(Les seules lignes « 500 » de la console viennent de la réponse 500 que j'ai moi-même simulée.)

Sur chacun des 10 blocs :
- adresse `pas-une-adresse@` + case cochée : message « Cette adresse n'a pas l'air complète. Un exemple : toi@exemple.fr », focus sur le champ, aucun envoi ;
- adresse valide sans case : « Coche la case… », aucun envoi ;
- réponse serveur 500 simulée : message d'erreur, l'adresse reste dans le champ ;
- réponse 200 simulée : état « Regarde ta boîte mail. » ; corps envoyé conforme à ce qu'attend l'API (`{"email":…,"consent":true,"emplacement":"article","slug":"meilleures-blagues-droles-2026","site-web":""}`).

Mesure (Umami chargé, envois interceptés) sur le bloc du milieu : `lettre-vu` + `blog-lettre-vu` à l'affichage, `lettre-echec {raison: email}` sur `prenom.nom@gmail`, puis `lettre-envoi` + `blog-lettre-envoi` sur une adresse valide. **La mesure marche : un envoi depuis un article aurait été compté.**

API en production, requêtes rejetées avant toute écriture :
- POST d'une adresse mal formée depuis une autre origine → **403** `origine-refusee` (la route répond, l'interrupteur est ouvert, sinon ce serait 410) ;
- GET `/api/newsletter` → 405 ; GET `/api/newsletter/confirm/zz` (jeton impossible) → 303 vers `/lettre?statut=invalide`.

E-mail (DNS public, lecture) : DKIM `resend._domainkey` présent, SPF du sous-domaine d'envoi `send.` (Amazon SES) présent, DMARC `p=none`. Rien qui bloque l'envoi. La remise en boîte de réception réelle n'a pas été testée (interdit : aucun envoi en prod).

Captures : `docs/captures/lettre-2026-12-07/<page>-<largeur>-<position>-{1-vide,2-adresse-invalide,3-succes-simule}.png`. Relues : bloc lisible, rien de tronqué ni de chevauché, message d'erreur rouge sous le champ, état succès propre.

## Parcours complet en local [LIVE local, base jetable, faux Resend, `env -i`]

Serveur de production local (build standalone) lancé sous `env -i` avec des valeurs factices, base `marrant_e2e` recréée, faux Resend sur 127.0.0.1:5301. Spec temporaire (retirée du dépôt après passage, copie dans le dossier temporaire de la session) : **5 tests sur 5 au vert**.

| Bloc | Largeur | POST | Base | E-mail | Confirmation par le bouton |
|---|---|---|---|---|---|
| milieu | 390 | 200 en 236 ms | PENDING, source `article:meilleures-blagues-droles-2026` | reçu, sujet « Une dernière étape pour recevoir la lettre », lien `/lettre/confirmer?token=…` | `/lettre?statut=confirmee&mesure=1&emplacement=article`, CONFIRMED |
| fin | 390 | 200 en 131 ms | idem | idem | idem |
| milieu | 1280 | 200 en 99 ms | idem | idem | idem |
| fin | 1280 | 200 en 132 ms | idem | idem | idem |

Aucune erreur JS sur tout le parcours. Captures `local-*-succes.png` et `local-confirmer-*.png`.

Validation serveur (même spec) :

| Requête | Réponse | Ligne du limiteur écrite | Abonné écrit |
|---|---|---|---|
| `pas-une-adresse@` | 400 `email` | +1 | 0 |
| `prenom.nom@gmail` (sans TLD) | 400 `email` | +1 | 0 |
| `élodie@exemple.fr` (accent) | 400 `email` | +1 | 0 |
| case absente | 400 `case` | +1 | 0 |
| autre origine | 403 | 0 | 0 |
| GET | 405 | 0 | 0 |

`ps aux | grep -E "[n]ext-server|[s]tandalone/server.js"` vide en fin de passage.

## D'où peut venir `lettre-echec`

Le seul `lettre-echec` des 4 semaines porte `raison: email`, `emplacement: article`. Deux origines possibles, impossibles à départager avec Umami (même valeur) :
1. **vérification du navigateur** : adresse sans `@`, sans point après `@` (`prenom.nom@gmail`), ou avec une espace au milieu ; la personne a vu le message et n'a pas corrigé (aucun `lettre-envoi` ensuite) ;
2. **refus du serveur (400)** d'une adresse que le navigateur accepte : la règle du navigateur (`x@y.z`) est plus large que celle du serveur (zod `.email()`), par exemple un accent (`élodie@…`) ou des caractères spéciaux. Mais dans ce cas `lettre-envoi` serait parti AVANT le refus ; or le seul `lettre-envoi` vient du quiz. **C'est donc le cas 1 : saisie refusée dans le navigateur, pas un défaut du site.**

## Friction technique constatée

Aucune ne bloque une inscription. Points de friction réels, par ordre d'impact probable :
1. **Double opt-in en 3 gestes après le clic** (e-mail, lien, puis bouton sur la page). Le bouton est une protection voulue (@legal L5, scanners de liens) et marche ; il ajoute un geste. Effet nul sur les chiffres actuels (0 envoi depuis les articles), à surveiller dès qu'il y aura des envois : `lettre-confirmee` / `lettre-envoi`.
2. **Case obligatoire de 36 mots** sous le champ ; à 390 px elle occupe 5 lignes, environ un tiers de la hauteur du bloc. Le geste coûte 1 tap de plus que « adresse + bouton ». Question de forme, hors technique : à voir avec @ux / @legal.
3. **Message trompeur pour une adresse refusée par le serveur** mais acceptée par le navigateur (accent, etc.) : « pas l'air complète » alors qu'elle est complète. Rare.
4. **Deux formulaires identiques sur la même page** (milieu et fin) : pas un défaut, la mesure les distingue (`position`).

## Correctifs proposés (non appliqués)

Aucun correctif bloquant à faire : rien n'est cassé. Améliorations techniques possibles, sans urgence :
- Aligner la vérification du navigateur sur celle du serveur (même schéma zod partagé) pour que le message s'affiche avant l'envoi et colle au vrai problème. Fichiers : `apps/web/src/hooks/use-lettre-inscription.ts` l. 23, `apps/web/src/app/api/newsletter/route.ts` l. 23.
- Distinguer dans Umami le refus du navigateur et le refus du serveur (`raison: email-local` / `email-serveur`) pour ne plus avoir à déduire.
- Placer le limiteur par IP APRÈS la validation zod dans `route.ts` : une requête mal formée n'écrirait plus rien en base (et la vérification en prod deviendrait possible sans écriture). Le limiteur garde son rôle contre les robots sur les requêtes valides.
- Ajouter au dépôt un E2E permanent « parcours depuis un bloc d'article » (la spec existante `playwright/tests/local/lettre-parcours.spec.ts` ne passe que par `/lettre`) : la spec temporaire de ce contrôle peut servir de base.

**Conclusion pour Thomas** : personne ne s'inscrit parce que personne n'essaie (0 tentative valide sur 164 vues), pas parce que le formulaire casse. La réponse est du côté de l'envie (promesse, place, texte), pas de la technique.
