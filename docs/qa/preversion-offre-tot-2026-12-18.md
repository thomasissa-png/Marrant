# Préversion : offre « Tout ouvrir · 1,99 €/mois » placée tôt (18/12/2026)

@infrastructure, 18/12/2026 (08:10-08:28 UTC). **Préversion seulement : 0 % du trafic, rien basculé.** La bascule exige le go explicite de Thomas sur cette préversion.

## Version

| | |
|---|---|
| Préversion | `https://d6a33e1b-marrant.thomas-issa.workers.dev` |
| Version envoyée | `d6a33e1b-4f21-47e9-9bd3-da18d9363509` (build `3eac2f13`) |
| En ligne (N-1) | `4c05ef7c-4ca5-4072-9f2d-31f0246f9caa` (build `789cde20`, 100 % depuis le 12/12 13:32:04 UTC) |
| Après envoi | `wrangler deployments status` : toujours `4c05ef7c…` à 100 % |

## Contrôles avant build

- Dépôt : branche `claude/ouverture-session-nzwj0w`, HEAD = `3eac2f13`, `git status` propre (avant et après).
- CI run 50254252230 sur `3eac2f13` : `lint`, `test`, `e2e-local (ferme)`, `e2e-local (ouvert)` = `success` (en cours au moment de l'envoi, verte à 08:28).
- Diff `apps/` de `789cde20` (en ligne) à `3eac2f13` : 9 fichiers, tous sous `apps/web/src/` : `components/blog/offre-tot.tsx` (nouveau), `components/blog/blog-article-body.tsx`, `config/textes/offre-tot.ts` (nouveau), `lib/carnet.ts` (`getCarnetApercu`), `data/carnet/2026-12.json` et `2027-01.json` (un champ `apercu` sur la fiche offerte), 3 tests. `prisma/`, `package.json`, verrous, `wrangler.jsonc`, `.github` inchangés ; 0 `process.env` ajouté ; 0 tiret cadratin ajouté.

## Build et envoi (procédure du 12/12, runbook `docs/infra/lancement-s26-runbook.md` §2)

- Export `git archive 3eac2f13` hors dépôt (`/root/preversion-offre-tot/export`), `node_modules` par `cp -al` (0 lien symbolique), `.prisma` en copie réelle ; seul lien de l'export : `prisma/schema.prisma` (suivi).
- `rm -rf .open-next` puis `npm run build:cf` sous `env -i` (base factice, variables de build de production reprises du shell : `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `INDEXNOW_KEY`, `RESEND_API_KEY`, `NEXTAUTH_URL`) : **BUILD OK**, 172 pages. Aucun secret de la session retrouvé dans `.open-next` (5 valeurs cherchées, 0 fichier).
- `npx opennextjs-cloudflare upload` sous `env -i` (jeton `CLOUDFLARE_API_TOKEN`, compte, chaîne Hyperdrive factice) : exit 0.
- Non fait (interdit) : `wrangler versions deploy`, `wrangler deploy`, `opennextjs-cloudflare deploy`, routes, DNS, variables, secrets, base, Stripe.

## Contrôles de la préversion (lecture seule : GET uniquement, aucun compte, aucune inscription, aucun POST)

| Page | Préversion | Bloc offre-tot | Production |
|---|---|---|---|
| `/api/health` | 200, `ok`, base `up`, `checks.content.carnet` `ok` | | 200, `ok`, base `up` |
| `/blog/repondre-moqueries-avec-humour` | 200 | 1 (`data-offre-tot`, remplace `cta-milieu`) | 200, 0 bloc |
| `/blog/exercices-developper-humour` | 200 | 1 (remplace `cta-milieu`) | 200, 0 bloc |
| `/blog/citation-drole` | 200 | 1 (remplace `cta-milieu`) | 200, 0 bloc |
| `/blog/meilleures-blagues-droles-2026` | 200 | 0 | 200, 0 bloc |
| `/blog/phrases-droles-conversations` | 200 | 0 | 200, 0 bloc |

- **Contenu du bloc** (3 articles) : « Le carnet du mois », accroche propre à l'article (textes finaux de `config/textes/offre-tot.ts`), bouton « Tout ouvrir · 1,99 €/mois » vers `/abonnement?src=blog-offre-tot-<slug>`, « Premier paiement remboursable sous 14 jours. Résiliable depuis ton profil. », aperçu de décembre (« Sur le trottoir, un ami pas vu depuis des mois… Tu réponds quoi ? »), lien « Voir la réplique et l'exercice » vers `/carnet?src=blog-offre-tot-fiche-<slug>#fiche-2026-12-01`. Mesure : `data-blog-cta-position="offre-tot"`, `data-blog-cta-parcours="repartie"`, `data-blog-cta-fiche="2026-12-01"`, `data-blog-cta="abonnement"` et `"demo-fiche"`. 0 tiret cadratin.
- Cibles des liens sur la préversion : `/abonnement?src=…` 200 ; `/carnet?src=…` 200 avec l'ancre `id="fiche-2026-12-01"` présente.
- Préversion comparée à la production : title, canonical, robots, H1, nombre de H2 et de JSON-LD identiques sur les 5 articles ; texte visible hors encart du milieu identique sur les 3 articles ciblés ; texte visible complet identique sur les 2 autres. 0 tiret cadratin sur les 10 pages.
- Carnet de janvier : l'aperçu de janvier (« Ton père sur l'escabeau… ») absent des 10 pages (préversion et production).
- Chromium headless (Playwright, 390 et 1280 px, Umami bloqué) sur les 5 articles de la préversion : **0 erreur JS, 0 POST** ; bloc visible sur les 3 articles ciblés (hauteur 380 px à 390, 328 px à 1280), absent des 2 autres.

## Bascule (NON exécutée : uniquement sur go explicite de Thomas)

```bash
cd /home/user/Marrant/apps/web && npx wrangler versions deploy d6a33e1b-4f21-47e9-9bd3-da18d9363509@100% -y --message "s28 offre placee tot 3 articles 3eac2f13"
```
Puis `npx wrangler deployments status` (attendu : `d6a33e1b…` à 100 %) et les mêmes contrôles sur `https://deviens-marrant.fr`, à consigner dans `REPLIT_ACTIONS.md`.

## Retour arrière vers N-1

```bash
cd /home/user/Marrant/apps/web && npx wrangler rollback 4c05ef7c-4ca5-4072-9f2d-31f0246f9caa
```
Aucune migration, aucune variable, aucune écriture en base : le retour arrière ne concerne que le code.

## Points d'attention

- Le bloc lit le carnet du mois en cours : à partir du 01/01, l'aperçu de janvier remplacera celui de décembre (fiche offerte `2027-01`, champ `apercu` déjà relu dans le JSON). Pages ISR : bascule à la revalidation suivante.
- L'envoi a aussi rempli le cache incrémental R2 (`marrant-next-cache`) pour ce build : clés propres au build, sans effet sur la version servie.
- Export de build conservé hors dépôt : `/root/preversion-offre-tot/` (journaux `build.log`, `upload.log`) ; à supprimer après bascule ou abandon.

## Préversion 2 (18/12/2026, 08:38-08:46 UTC) : accroche en 18/28 sous 400 px

@infrastructure. **Préversion seulement : 0 % du trafic, rien basculé.** Remplace la préversion 1 pour la bascule ; la bascule exige le go explicite de Thomas.

| | |
|---|---|
| Préversion | `https://6c9d0821-marrant.thomas-issa.workers.dev` |
| Version envoyée | `6c9d0821-bf44-4cd6-a065-8b0ddfe7f9e5` (build `46f5bb26` = HEAD de la branche au moment du build) |
| En ligne (N-1) | `4c05ef7c-4ca5-4072-9f2d-31f0246f9caa` (build `789cde20`), inchangée |
| Avant et après envoi | `wrangler deployments status` : `4c05ef7c…` à 100 % |

- Diff `apps/` de `3eac2f13` (préversion 1) à `46f5bb26` : 2 fichiers, `components/blog/offre-tot.tsx` (1 ligne : `max-[399px]:text-lg` sur l'accroche) et son test. `git status` du dépôt propre avant et après.
- Procédure identique à la préversion 1 : `git archive 46f5bb26` vers `/root/preversion-offre-tot-2/export`, `node_modules` par `cp -al` (seuls liens symboliques : `.bin`, relatifs), `.prisma` en copie réelle ; `npm run build:cf` sous `env -i` (mêmes 5 variables de build, base factice) : **BUILD OK**, 172 pages ; 0 secret de la session dans `.open-next` (6 valeurs cherchées) ; `npx opennextjs-cloudflare upload` sous `env -i` : exit 0.
- Non fait (interdit) : `wrangler versions deploy`, `wrangler deploy`, `opennextjs-cloudflare deploy`, routes, DNS, variables, secrets, base, Stripe.

### Contrôles (GET uniquement)

| Page | Préversion 2 | Bloc offre-tot | Classe `max-[399px]:text-lg` | Production |
|---|---|---|---|---|
| `/api/health` | 200, `ok`, base `up`, `content.carnet` `ok` | | | 200, `ok`, base `up` |
| `/blog/repondre-moqueries-avec-humour` | 200 | 1 (remplace `cta-milieu`) | sur le `<p>` de l'accroche | 200, 0 bloc |
| `/blog/exercices-developper-humour` | 200 | 1 (remplace `cta-milieu`) | sur le `<p>` de l'accroche | 200, 0 bloc |
| `/blog/citation-drole` | 200 | 1 (remplace `cta-milieu`) | sur le `<p>` de l'accroche | 200, 0 bloc |
| `/blog/meilleures-blagues-droles-2026` | 200 | 0 (`cta-milieu` gardé) | absente | 200, 0 bloc |
| `/blog/phrases-droles-conversations` | 200 | 0 (`cta-milieu` gardé) | absente | 200, 0 bloc |

- Texte visible identique à la préversion 1 sur les 5 articles (0 ligne de différence) : seule la classe change. 0 tiret cadratin sur les 10 pages.

### Bascule (NON exécutée : uniquement sur go explicite de Thomas)

```bash
cd /home/user/Marrant/apps/web && npx wrangler versions deploy 6c9d0821-bf44-4cd6-a065-8b0ddfe7f9e5@100% -y --message "s28 offre placee tot 3 articles 46f5bb26"
```
Puis `npx wrangler deployments status` (attendu : `6c9d0821…` à 100 %) et les mêmes contrôles sur `https://deviens-marrant.fr`, à consigner dans `REPLIT_ACTIONS.md`. La commande de bascule de la préversion 1 (`d6a33e1b…`) est caduque.

### Retour arrière vers N-1

```bash
cd /home/user/Marrant/apps/web && npx wrangler rollback 4c05ef7c-4ca5-4072-9f2d-31f0246f9caa
```
Aucune migration, aucune variable, aucune écriture en base.

### Copies de build

- Supprimée : `/root/preversion-offre-tot/` (préversion 1, plus utile ; la version `d6a33e1b…` reste sur Cloudflare à 0 %, sans effet).
- Gardée jusqu'à la bascule ou l'abandon : `/root/preversion-offre-tot-2/` (export, `build.log`, `upload.log`).
