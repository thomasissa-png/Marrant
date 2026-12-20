# Diagnostic OAuth Google, « State cookie was missing » (20/12/2026)

> @infrastructure, 20/12/2026 (~08:00 UTC). **Lecture seule** : aucun déploiement, aucune écriture en base, aucun réglage Cloudflare, Google, Stripe ou DNS, aucun commit. Aucune clé, URL de base, adresse IP complète ni valeur de cookie reproduite.

## 1. Alerte reçue

Point du matin du 20/12 : « Connexion Google en échec (OAUTH_CALLBACK_ERROR) (2 fois, dernière le 2026-12-19 11:35 UTC). Code : OAUTH_CALLBACK_ERROR provider=google OAuthCallbackError: State cookie was missing. »

## 2. Source de l'alerte

- `apps/web/src/lib/auth.ts`, `logger.error` de NextAuth : tout code contenant `OAUTH` appelle `recordAuthFailureAlert(code, detail)`.
- `apps/web/src/lib/admin-alerts.ts` : enregistrement dans `CeoMemory` (namespace `admin_alert`, clé `auth-connexion-google`, préfixe `auth-` = classe A, donc point du matin). Une ligne par jour de Paris, `occurrences` incrémenté.
- **Champs disponibles** : code, détail (message d'erreur), première et dernière date, nombre. **Ni hôte, ni URL, ni user agent, ni IP** : le logger NextAuth ne reçoit pas la requête. Le contexte se trouve ailleurs : Workers Logs (URL, version, rayId) et analytique HTTP de la zone (IP, pays, user agent, requête).

## 3. Les 2 événements

Sources : Workers Observability (jeton `CLOUDFLARE_DM_TOKEN`) et GraphQL `httpRequestsAdaptive` de la zone, recoupés par rayId.

| Heure (UTC) | Hôte | Version | Requête | Client |
|---|---|---|---|---|
| 19/12 11:27:26 | `deviens-marrant.fr` (apex, production) | `4c05ef7c` (prod avant la bascule de 14:08) | `GET /api/auth/callback/google` **sans aucun paramètre** | 34.96.x.x, « US », UA Firefox 138 macOS |
| 19/12 11:35:29 | `deviens-marrant.fr` | `4c05ef7c` | `GET /api/auth/callback/google` **sans aucun paramètre** | 34.96.x.x (autre adresse), « DE », UA Chrome macOS |

Ce qui entoure chaque appel (mêmes adresses, 5 à 10 secondes, ~150 requêtes) :
- sondes de fichiers sensibles : `/.env`, `/.git/config`, `/config.json`, `/config.js`, `/env.js`, `/runtime-config.js`, `/api/env`, `/api/config`, cartes source `*.js.map` (toutes en 404) ;
- `GET` en rafale sur des routes d'API extraites des bundles JS, y compris des routes POST seulement (`/api/stripe/checkout`, `/api/newsletter`, `/api/espace/humour-noir`… en 405) ;
- `GET /api/auth/signin/google` puis `GET /api/auth/callback/google` **dans la même seconde**, et `GET /api/auth/callback/credentials` (500).

Lecture : c'est un **outil automatisé de reconnaissance** (scanner), pas une personne.
- Un vrai retour de Google porte toujours `?code=…&state=…` (ou `?error=…` si la personne annule). Les deux appels n'avaient aucun paramètre.
- `GET /api/auth/signin/google` ne lance pas la connexion dans NextAuth v4 (il renvoie vers `/login`, seul le `POST` pose le cookie `state`). Aucun aller vers Google n'a eu lieu : zéro seconde entre « signin » et « callback ».
- Ce n'est pas l'accès de nos sessions : la sortie réseau de la session Claude apparaît en 160.79.x.x avec l'UA `curl` (contrôlé ce matin sur nos propres requêtes). Aucune requête des deux adresses 34.96.x.x sur les 30 jours précédents : une seule journée de trafic, le 19/12 (151 et 152 requêtes). Origine non identifiée (plage d'hébergeur cloud ; si Thomas a lancé un audit de site en ligne vers 12:27 et 12:35 heure de Paris, c'est lui).
- **Pas un aperçu** : les deux appels sont sur l'apex, version de production. Aucune erreur NextAuth sur un hôte `workers.dev` ou d'aperçu depuis le 12/12 (Workers Logs, tous scripts).

**Historique** :
- Workers Logs (12/12 → 20/12, rétention lue) : les seules erreurs `OAUTH_*` sont ces deux-là. Autres erreurs NextAuth : 9 `CLIENT_FETCH_ERROR` sur `/api/auth/_log` (13, 15, 16/12), côté navigateur, sans code `OAUTH`, donc hors alerte.
- Zone, 30 jours (20/11 → 20/12, compté jour par jour) : `/api/auth/signin/google` et `/api/auth/callback/google` n'ont été appelés que le 19/12 par le scanner (2 + 2). **Aucune tentative de connexion Google d'un visiteur en 30 jours** (aucun `POST /api/auth/signin/google`, aucun retour avec `code`). Donc aucun visiteur bloqué, mais aussi aucune connexion Google réussie observable sur la période.
- Base Marrant : non lue (voir §8, la variable de la session ne pointe pas vers la base Marrant).

## 4. Configuration

| Point | Constat | Verdict |
|---|---|---|
| Version NextAuth | `next-auth` 4.24 (`^4.24.11`), stratégie JWT, Google avec `checks: ["pkce", "state"]` (défaut du fournisseur) | OK |
| `NEXTAUTH_URL` | Présent dans les secrets du Worker `marrant` (nom lu, pas la valeur). `/api/auth/providers` renvoie `callbackUrl = https://deviens-marrant.fr/api/auth/callback/google`, donc l'hôte est l'apex en https. Même hôte dans la variable de la session | OK |
| `AUTH_URL` / `AUTH_TRUST_HOST` / `VERCEL` | Absents (34 secrets, aucun de ces noms). En v4, l'origine vient donc de `NEXTAUTH_URL`, jamais de l'en-tête Host | OK pour la prod (voir conséquence aperçus ci-dessous) |
| Cookies | Aucun réglage `cookies` dans `authOptions` : défauts v4. Observés : `__Secure-next-auth.state` et `__Secure-next-auth.pkce.code_verifier` (Max-Age 900, Path=/, HttpOnly, Secure, SameSite=Lax, **sans Domain**, donc liés à l'apex), `__Host-next-auth.csrf-token`, `__Secure-next-auth.callback-url` | OK : Lax suffit pour le retour de Google (navigation GET de premier niveau) |
| URL de rappel côté Google | L'URL d'autorisation générée par le site porte `redirect_uri = https://deviens-marrant.fr/api/auth/callback/google` ; Google répond 302 vers son écran de choix de compte, sans `redirect_uri_mismatch` ni `invalid_client` | OK (client reconnu, URL de rappel déclarée) |
| www → apex | `https://www…/`, `/login` et `/api/auth/callback/google` : 301 vers l'apex en gardant le chemin et la requête (`?x=1&y=2` conservés). `http://` → `https://` en 301 | OK : tout le parcours se fait sur l'apex, le cookie `state` ne peut pas se perdre entre www et apex |

**Conséquence sur les aperçus** (vraie, mais pas la cause du 19/12) : sur un hôte `workers.dev` ou une URL de version non promue, le cookie `state` serait posé sur l'hôte d'aperçu, alors que Google renvoie toujours vers l'apex (`NEXTAUTH_URL`). Le retour arriverait sur la production **avec** `code` et `state` mais sans cookie : même message d'erreur, même alerte. La connexion Google ne peut donc jamais fonctionner sur un aperçu ; ne pas la tester là. Signature distinctive : retour avec `code` et `state`, alors que les deux événements du 19/12 n'en avaient aucun.

## 5. Tests en lecture seule (20/12, ~08:00 UTC)

- `GET /api/auth/providers` : 200, URLs sur l'apex.
- `GET /api/auth/signin` et `GET /api/auth/signin/google` : 302 vers `/login?callbackUrl=…` (comportement v4 attendu).
- `GET /api/auth/csrf` : 200, cookies `__Host-` et `__Secure-` conformes.
- Début de parcours sans compte : `POST /api/auth/signin/google` (jeton CSRF, aucun effet en base) puis `GET` de l'URL Google renvoyée, sans aucune connexion. Cookies `state` et `pkce` posés, Google accepte la demande. Jarre de cookies supprimée aussitôt.
- Non testable sans compte : l'échange du code contre le jeton (secret client) et la création ou la liaison du compte.

## 6. Verdict

**Bruit, pas un problème visiteur.** Cause : un scanner automatisé externe a appelé directement `GET /api/auth/callback/google` sans paramètre sur la production ; NextAuth vérifie le cookie `state` en premier, il manquait, d'où l'erreur et l'alerte de classe A. Niveau de preuve : **fort** (URL sans `code` ni `state`, zéro seconde sans passage par Google, sondes `/.env` et `/.git/config` dans la même rafale, adresses jamais vues avant, aucune erreur sur un aperçu).

**Piste « nos tests sur un aperçu » : écartée.** Les deux appels sont sur l'apex, version de prod, depuis des adresses qui ne sont pas celles de la session.

**Réserve** : aucune connexion Google réelle n'a eu lieu en 30 jours. La configuration est bonne jusqu'à l'écran de Google, mais rien ne prouve que l'échange du code fonctionne encore. Un test réel (1 minute, sur `https://deviens-marrant.fr/login`, jamais sur un aperçu) le confirmerait.

## 7. Correctif proposé (non appliqué) et réglage de l'alerte

**Aucun correctif fonctionnel n'est nécessaire.** Proposé seulement pour couper le bruit : un appel au rappel Google **sans `code` ni `error`** n'est jamais un retour de Google. Il est renvoyé vers `/login?error=OAuthCallback` (la même page d'arrivée qu'aujourd'hui) sans passer par NextAuth, donc sans erreur journalisée ni alerte A. Les vrais retours (avec `code`, ou `error=access_denied` si la personne annule) passent comme avant, y compris le cas « aperçu » du §4, qui reste alerté.

`apps/web/src/lib/auth.ts` (le fichier de route ne peut exporter que les méthodes HTTP) :
```diff
+/**
+ * Appel du rappel Google sans `code` ni `error` : ce n'est pas un retour de Google (robot,
+ * scanner, lien tapé à la main). Diagnostic OAuth du 20/12/2026.
+ */
+export function estRappelGoogleSansRetour(segments: string[] | undefined, params: URLSearchParams): boolean {
+  return segments?.[0] === "callback" && segments?.[1] === "google" && !params.has("code") && !params.has("error");
+}
```
`apps/web/src/app/api/auth/[...nextauth]/route.ts` :
```diff
-import type { NextRequest } from "next/server";
+import { NextResponse, type NextRequest } from "next/server";
 import NextAuth from "next-auth";
-import { authOptions } from "@/lib/auth";
+import { authOptions, estRappelGoogleSansRetour } from "@/lib/auth";
@@
+async function GET(req: NextRequest, ctx: Contexte) {
+  if (estRappelGoogleSansRetour(ctx.params.nextauth, req.nextUrl.searchParams)) {
+    console.warn("[Auth] Rappel Google sans code ni erreur ignoré (pas un retour de Google)");
+    return NextResponse.redirect(new URL("/login?error=OAuthCallback", req.url), 302);
+  }
+  return handler(req, ctx);
+}
+
-export { handler as GET, POST };
+export { GET, POST };
```
Test à ajouter (`apps/web/src/__tests__/auth/`) : `callback/google` sans paramètre → vrai ; avec `code` et `state` → faux ; avec `error=access_denied` → faux ; `callback/credentials` → faux. Pré-commit habituel (`tsc -p tsconfig.build.json`, lint, build, Jest) puis `REPLIT_ACTIONS.md`.

**Faut-il ignorer les hôtes d'aperçu dans l'alerte ?** Non. Avec `NEXTAUTH_URL` fixé sur l'apex, le rappel arrive toujours sur l'apex : un filtre par hôte n'aurait rien filtré le 19/12, et il masquerait le cas « parcours lancé depuis un aperçu », qui mérite d'être vu. Le bon critère est l'absence de `code` (correctif ci-dessus). Option à trancher par Thomas, non incluse : une annulation sur l'écran Google (`error=access_denied`) produit aussi une alerte A (`OAUTH_CALLBACK_HANDLER_ERROR`) alors que c'est un choix de la personne ; elle pourrait passer en classe B.

## 8. Points d'attention pour la session

- **`NEON_DATABASE_URL` de cette session ne pointe pas vers la base Marrant** : la base atteinte n'a aucune des tables Marrant (seules des tables d'un autre projet ; lecture du catalogue seulement, en transaction `READ ONLY`). Ne lancer aucun script Marrant (et surtout aucune écriture) avec cette variable avant vérification. Le runbook s26 la donnait comme l'hôte de l'Hyperdrive de prod : ce n'est plus vrai.
- **`ADMIN_PASSWORD` de la session ne correspond pas à la prod** : `GET /api/admin/alertes?apercu=1` répond 401. La lecture quotidienne des alertes B par la session ne peut pas marcher avec cette valeur.
- Méthode réutilisable pour une prochaine alerte OAuth : Workers Observability (filtre `message` contient `[NextAuth][Error]`, fenêtres de 2 jours, sinon 504) pour l'URL et la version, puis GraphQL `httpRequestsAdaptive` de la zone pour l'IP, le pays et l'UA (jeton `CLOUDFLARE_DM_TOKEN`). Ne jamais recopier la requête d'un vrai retour Google (elle contient le code).

---
**Handoff → @orchestrator (session principale)**
- Fichier produit : `docs/marrant/diagnostic-oauth-2026-12-20.md`
- Décisions prises : aucune (lecture seule). Verdict : bruit d'un scanner externe sur la prod, pas un aperçu, aucun visiteur touché.
- Points d'attention : aucune connexion Google réelle en 30 jours (test réel conseillé) ; `NEON_DATABASE_URL` et `ADMIN_PASSWORD` de la session ne sont pas ceux de Marrant.
- **Actions infra requises** : aucune obligatoire. Optionnel : correctif §7 (déploiement Cloudflare habituel) ; Thomas : un test de connexion Google réel sur l'apex, et corriger les deux variables de la session.
---
