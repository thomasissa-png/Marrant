# Conversion C (réparer /carnet) et chemin de paiement, 20/12/2026

Auteur : @ux. Décision de Thomas du 20/12 (`docs/founder-preferences.md`, non re-questionnable) : l'abonnement coûte 1,99 €/mois, il ne demande pas de réflexion ; deux leviers, (1) montrer l'intérêt au bon moment, (2) raccourcir le chemin entre « je vois l'intérêt » et « j'ai payé ». Contraintes inchangées : pas de baisse de prix, pas de compte gratuit, pas de pop-up, un changement par page et par fenêtre de 4 semaines, textes finaux par étalons validés, go avant mise en ligne. Aucun texte final n'est écrit ici : les libellés entre guillemets sont soit déjà en ligne (cités tels quels), soit des intentions à passer par étalons.

## 0. Limites de cette livraison (à lire d'abord)

- **Captures de production : NON FAITES.** Cette session n'avait aucun accès shell (lecture, écriture, recherche seulement) : impossible de lancer Playwright. Le dossier `docs/captures/conversion-c-carnet-2026-12-20/` n'existe donc pas. Le script prêt à lancer est en §2.1 (GET seulement, 390/768/1280, Umami bloqué).
- Constat visuel : j'ai relu deux captures du dépôt, **locales et de novembre, pas la production du 20/12** : `docs/captures/s26/encarts-favoris-carnet-tour-3/carnet/visiteur-carnet-375.png` et `visiteur-carnet-1280.png` (même composant `CarnetVisiteur` qu'aujourd'hui, fiche offerte de novembre). La structure de §2.2 est confirmée par le code actuel (`components/espace/carnet/carnet-ouvert.tsx`). Fiche de décembre (`2026-12-01`, « On se voit avant les fêtes, hein ? ») à voir sur capture réelle.
- Écart à lever par la capture : le brief cite sur /carnet le lien « 1,99 € par mois : voir l'offre Premium ». Dans le code actuel, le bouton du haut est `TEXTES_APERCU.offre.bouton` (« Premium · 1,99 €/mois » sur la capture de novembre) et celui de fin de fiche `CARNET_PAYWALL.bouton` (« Ouvrir tout le carnet · 1,99 €/mois »).
- Données : relevé Umami (06 semaines, 2 107 visites) et Stripe live (lecture seule) du 20/12 fournis par la session, fichiers `scratchpad/conv/umami-releve.txt` et `stripe-releve.txt`. Petits volumes : tout chiffre ci-dessous est un ordre de grandeur, pas une preuve statistique.

## 1. Chemin de paiement aujourd'hui (visiteur non connecté)

Sources : `abonnement/page.tsx`, `premium/abonnement-view.tsx`, `bouton-achat-abonnement.tsx`, `(auth)/register/page.tsx`, `lib/checkout-apres-inscription.ts`, `hooks/use-abonnement-checkout.ts`, `api/stripe/checkout/route.ts`, `lib/stripe.ts`.

**Constat de code : `POST /api/stripe/checkout` répond 401 « Authentification requise » sans session NextAuth** (route.ts l. 52 à 57). Un compte (e-mail + mot de passe, ou Google) est créé AVANT de payer ; `createCheckoutSession(userId, email, …)` pose `metadata.userId`.

### 1.1 Compte exact depuis un article (`src=blog-offre-tot-<slug>` ou header)

| # | Écran | Action | Clic | Champs |
|---|---|---|---|---|
| 1 | Article | clic sur le bouton de l'encart | 1 | 0 |
| 2 | /abonnement (page de vente longue : accroche, offre, tableau, extrait du carnet, FAQ) | clic « S'abonner · 1,99 €/mois » (lien vers /register) | 2 | 0 |
| 3 | /register, « Ton compte, puis le paiement » | e-mail + mot de passe (8 caractères min.), clic « Créer mon compte et passer au paiement » (ou Google, 1.3) | 3 | 2 |
| 3b | invisible | `POST /api/auth/register`, `signIn`, `POST /api/stripe/checkout`, redirection (« On t'emmène au paiement… ») | 0 | 0 |
| 4 | Stripe Checkout | e-mail déjà rempli ; carte (numéro, date, CVC), nom, pays ; clic « S'abonner » | 4 | 5 |
| 5 | /abonnement/success | vérification, puis bouton vers la destination | (5) | 0 |

**Jusqu'au paiement : 4 écrans (3 du site + Stripe), 4 clics, 7 champs.** La confirmation arrive sur un 5e écran. Case CGU Stripe en plus si `STRIPE_CHECKOUT_CGU_CONSENT=true` [À VÉRIFIER].

### 1.2 Depuis /carnet, /vannes, compte existant

- **/carnet** (bouton du haut ou de fin de fiche) : /carnet → /abonnement → /register → Stripe : 4 écrans, 4 clics, 7 champs. **Depuis un article via /carnet : 5 écrans, 5 clics** (le détour par la démo ajoute un écran). Le lien est `buildAbonnementUrl("/carnet", "monthly", src)`.
- **/vannes (mur)** : mur → /abonnement → /register → Stripe, 4 écrans, 4 clics, 7 champs. Fenêtres Premium non auditées ici.
- **E-mail déjà inscrit** : /register répond 409, puis /login, retour /abonnement `auto=1`, Stripe : +2 écrans, +2 clics, mot de passe à retrouver.
- **Compte connecté sans abonnement** : /abonnement → Stripe (le bouton appelle l'API) : 1 écran du site + Stripe.

### 1.3 Variante Google

Clic Google (3) → écran Google (choix du compte) → retour /abonnement `auto=1` (attente) → Stripe : 5 écrans dont 2 de passage, **0 champ de compte** si une session Google est ouverte. Désactivé dans les navigateurs intégrés (Instagram, TikTok…).

### 1.4 Ce que disent les données réelles (relevé du 20/12)

- Abonnements réels récents : **26/11 (FR)** /abonnement `src=header` depuis /blog → clic → /register → Stripe → succès en **2 min** ; **13/12 (BE)** /conseils/lironie-bienveillante → /abonnement → clic → /register → checkout → succès en **6 min** (vue et clic dans la même minute). **14/11 (CA, mobile, annuel 16,99 €)** : compte créé, Checkout ouvert, abandon (session Stripe expirée).
- Entonnoir mesuré, 6 semaines : /abonnement **31 vues** (17 via le header, 7 sans `src`, 1 à 2 par entrée de mur ou d'article) ; clics d'achat visiteur **4 personnes** (14/11, 22/11, 26/11, 13/12) ; 3 inscriptions réussies sur 4 clics ; 3 Checkout ouverts ; 2 paiements. Les clics 6 et 7 de `abonnement-clic` sont les déclenchements automatiques après /register (même personne).
- **Lecture : le compte avant le paiement est bien sur le chemin, mais il ne bloque pas aujourd'hui** (3 personnes sur 4 qui cliquent créent leur compte, 2 sur 3 paient ; la seule perte observée est à Stripe, en annuel, sur mobile). **Quand l'intention est là, la personne paie vite. Le goulot est en amont : très peu de gens arrivent sur /abonnement (31 sur 2 107 visites, 1,5 %), presque aucun depuis un article** (2 depuis /blog/meilleures-blagues-droles-2026, 1 depuis /blog/repondre-moqueries-avec-humour). Ce que Thomas veut (« montrer l'intérêt ») est donc le levier principal ; le raccourcissement du chemin est un second levier, à valeur non démontrée à ce volume (n = 4).
- Le bouton d'en-tête génère à lui seul 17 des 31 vues de /abonnement et la vente du 26/11 : il fonctionne comme « porte d'entrée » permanente. C'est un actif à ne pas casser et un modèle (court, visible partout, toujours le même).
- Note pour @growth hors périmètre : 3 des 5 abonnés à 1,99 € depuis le 24/10 ont résilié après le premier mois (Stripe). Voir l'intérêt avant d'acheter ne suffit pas, il faut aussi qu'il se confirme dans le mois (première semaine).

### 1.5 « Payer d'abord, compte ensuite » : décision à prendre avec les chiffres ci-dessus

Principe : « S'abonner » ouvre Stripe Checkout directement ; Stripe collecte l'e-mail (carte, ou Apple Pay / Google Pay / Link en un geste) ; le compte est créé ou relié APRÈS le paiement, la personne est connectée automatiquement au retour. Chemin cible depuis un article : 2 à 3 écrans, 2 à 3 clics, 5 champs de carte (0 avec un portefeuille mobile), contre 4, 4 et 7 aujourd'hui.

Ce que cela implique côté code (rien n'est écrit) :

1. **Route de session invité** (par ex. `POST /api/stripe/checkout-invite`) sans `getServerSession`, avec `refuserSiAutreSite`, **limitation par IP** (le compteur `checkout-user` est par utilisateur : ouverture au « card testing » sinon). `createCheckoutSession` accepte `userId` absent : pas de `metadata.userId`, e-mail collecté par Stripe (`customer_creation: "always"`).
2. **Anti-double abonnement par e-mail** : `BLOCKING_DB_STATUSES` et `assertNoStripeSubscription` raisonnent par `userId` ; au webhook, si l'e-mail a déjà un abonnement actif, rembourser ou rattacher sans second prélèvement (règle s16).
3. **Webhook `checkout.session.completed`** : lire `customer_details.email`, trouver ou créer l'`User` (sans mot de passe), créer l'abonnement, **idempotent** (webhook et page de retour peuvent arriver dans les deux ordres). Rattachement à un compte Google de même e-mail à vérifier dans `lib/auth` [À VÉRIFIER].
4. **Connexion automatique au retour** : `/abonnement/success` et `verify-session` exigent aujourd'hui une session (401 sinon). Route de « réclamation » : `session_id` + cookie à usage unique posé à la création (preuve du même navigateur), puis session NextAuth (provider dédié ou JWT signé).
5. **Mot de passe plus tard** : e-mail de bienvenue avec lien de connexion (réutiliser « mot de passe oublié » ; provider e-mail NextAuth absent de la pile [À VÉRIFIER]).
6. **À reprendre** : favori ajouté après paiement, `returnTo`, e-mails d'accueil J0/J5/J12/J21, lettre d'office des abonnés, mesure (`abonnement-clic`, `checkout-ouvert`, `abonnement-reussi` gardent `src` ; `inscription-reussie` disparaît de ce chemin : le remplacer par un événement « compte créé après paiement »).
7. **CGU** : portées par `custom_text.submit` (`texteStripeSubmit` existe), juridique au minimum (choix du 12/12).
8. **Tests** : mode test Stripe seulement, faux Stripe e2e existant ; cas e-mail neuf, existant sans abonnement, déjà abonné, retour avant webhook, webhook avant retour, retour dans un autre navigateur.

Risques : e-mail mal saisi chez Stripe (compte à la mauvaise adresse, support), card testing sans compte, e-mail d'un tiers rattaché à son compte.

**Recommandation chemin :**
- **Ne pas lancer « payer d'abord » avant d'avoir levé le goulot amont** (§2) : à 4 clics d'achat en 6 semaines, la différence ne serait pas mesurable, et c'est le chantier le plus risqué (argent, comptes, double prélèvement). Le garder comme chantier suivant, à ouvrir si, après 4 semaines de C, au moins 8 personnes arrivent sur /abonnement par semaine et que moins de 60 % passent /register (lecture dans la revue du samedi).
- **Gains sans risque à faire valoir dans C** : (a) la page /abonnement tient le premier écran (bouton visible sans défiler, déjà vérifié par les tests s21) ; (b) l'écran Stripe : vérifier dans le tableau de bord que Apple Pay / Google Pay / Link s'affichent pour la carte (`payment_method_types: ["card"]` les autorise si activés) [À VÉRIFIER, action Thomas/E]. (c) L'abandon du 14/11 est en annuel mobile : l'annuel n'est pas un levier d'impulsion, il peut rester secondaire (pas de changement ici).
- Garder /abonnement comme étape après /carnet : les deux acheteurs ont cliqué dans la minute qui suit l'arrivée, la page ne freine pas ceux qui ont l'intention. Sauter /abonnement (carnet → /register direct, -1 écran) reste une option à tester dans une fenêtre ultérieure (changement séparé sur /carnet).

## 2. Réparer /carnet (C)

### 2.1 Captures à faire (script prêt, GET seulement, aucun compte, aucun formulaire)

À lancer par @qa ou la session avec shell, depuis un dossier hors `apps/web` (Chromium de Playwright déjà installé). Umami bloqué, aucune requête autre que GET.

```js
// capture-carnet.mjs  (node capture-carnet.mjs)
import { chromium } from "playwright";
const sorties = "docs/captures/conversion-c-carnet-2026-12-20";
const pages = [
  ["carnet-arrivee-ancre", "https://deviens-marrant.fr/carnet?src=blog-demo-milieu-1#fiche-2026-12-01"],
  ["carnet", "https://deviens-marrant.fr/carnet"],
  ["carnet-2026-12", "https://deviens-marrant.fr/carnet/2026-12"],
];
const largeurs = [390, 768, 1280];
const nav = await chromium.launch();
for (const w of largeurs) {
  const ctx = await nav.newContext({ viewport: { width: w, height: 844 } });
  await ctx.route(/umami/, (r) => r.abort());
  for (const [nom, url] of pages) {
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: "networkidle" });
    await p.screenshot({ path: `${sorties}/${nom}-${w}-premier-ecran.png` });
    await p.screenshot({ path: `${sorties}/${nom}-${w}-page-entiere.png`, fullPage: true });
    await p.close();
  }
  await ctx.close();
}
await nav.close();
```

À relever sur les captures : texte exact des deux boutons, position de l'offre dans le premier écran après arrivée par l'ancre `#fiche-2026-12-01`, hauteur entre « À toi de jouer » et le bouton de fin, fiche offerte de décembre.

### 2.2 Ce que voit la personne qui clique « voir la réplique et l'exercice » (code actuel + captures de novembre)

Lien d'origine : `/carnet?src=blog-demo-milieu-1#fiche-<id>` (encart historique) ou `?src=blog-offre-tot-fiche-<slug>#fiche-2026-12-01` (3 articles, depuis le 19/12). Ordre à l'écran, `CarnetVisiteur` :

- **Sous 1024 px (mobile et tablette)** : en-tête (« Carnet de décembre 2026, 30 situations », titre, intro) ; **carte d'offre** (bouton plein, garantie, « Connexion ») ; carte « Au programme » (3 titres verrouillés + « Et 26 autres répliques ») ; **la fiche offerte** (situation, « On te dit », « Tu réponds », « Pourquoi ça marche », « Si ça se tend », « À toi de jouer ») ; **carte de fin** (« Ça, c'était la réplique offerte. Il en reste 29. », « Un nouveau carnet arrive chaque mois. », bouton plein, garantie).
- **Dès 1024 px** : fiche à gauche (8 colonnes), « Au programme » collant à droite (4 colonnes), carte d'offre en haut à droite, carte de fin centrée sous la fiche (max 28 rem). À 1280 × 900, la carte de fin n'est pas dans le premier écran (capture de novembre : fiche de 540 px, carte de fin à y ≈ 990).
- **L'ancre `#fiche-…` fait atterrir directement sur la fiche** (`scroll-mt-24`) : sur mobile, la carte d'offre et la liste verrouillée sont au-dessus, hors de vue. La première offre vue est celle de fin de fiche, après environ 1,5 écran de lecture.

Ce que la mesure dit (06 semaines) : **41 vues de /carnet?src=blog-demo-milieu-1 (36 visites), 0 vers /abonnement**. Pages d'origine : /blog/repondre-moqueries-avec-humour 6, exercices-developper-humour 5, comment-avoir-de-la-repartie 4, meilleures-blagues 3, phrases-droles 3, comment-devenir-drole 3. Pages suivantes : **21 sur 36 retournent vers un article (58 %)**, 9 quittent le site, 5 rechargent /carnet. L'hypothèse « le `src` d'article masque le passage » est écartée : aucune ligne `abonnement-vu` n'a de `src=blog-demo-*`. Le zéro est réel. Aucun clic /carnet → offre sur 6 semaines pour 35 clics de démo (`blog-cta-clic`).

### 2.3 Diagnostic (hypothèses à confirmer sur capture, pas de certitude à ce volume)

1. **La fiche offerte satisfait la curiosité.** La question de l'encart (« Tu réponds quoi ? ») reçoit sa réponse complète, avec le pourquoi, le plan B et l'exercice. Après la lecture, rien ne crée une nouvelle envie : la carte de fin dit ce qui reste (« Il en reste 29 ») et le rythme du site (« Un nouveau carnet arrive chaque mois »), pas ce que la personne gagne à la situation suivante. [HYPOTHÈSE principale]
2. **Les teasers sont loin du bouton.** Les 3 titres verrouillés (titre + pastille « quotidien », aucune scène) sont, sur mobile, AU-DESSUS de la fiche, donc hors de vue quand le bouton de fin apparaît ; sur ordinateur, ils sont à droite mais sans scène non plus. L'envie de la suivante n'est jamais montrée à côté de l'offre.
3. **Le bouton de fin est neutre** (« Ouvrir tout le carnet · 1,99 €/mois ») : il dit un objet, pas un geste qu'on veut faire (voir la suite de la scène). Le prix est très bas et correctement visible : ce n'est pas le prix qui retient.
4. **Le retour à l'article est le geste naturel** (58 %), la page n'offre aucune sortie plus attirante que le bouton « retour » : pas de fiche suivante pour le visiteur, pied de page seulement.
5. À confirmer sur capture : position du premier bouton après l'ancre sur 390 px, et hauteur entre « À toi de jouer » et le bouton de fin.

### 2.4 Variantes (aucun texte final, étalons à calibrer avec Thomas avant brief @copywriter, P0 s8)

**Variante A, recommandée : la suivante coupée juste avant la réponse.** La carte de fin (même emplacement, juste après « À toi de jouer ») montre la situation 2 : son titre et la réplique reçue (« On te dit », en clair), puis, à la place de « Tu réponds », un emplacement fermé de même forme (bulle violette, cadenas, aucun flou du vrai texte). Le bouton plein nomme le geste (voir la réponse) avec le prix ; garantie dessous ; la liste des titres suivants reste en dessous. Même principe que le mur de /vannes du chantier 3 du plan (11e amorce à chute masquée). Ce qui est montré : la question de la suivante ; ce qui est retenu : sa réplique, son pourquoi, son exercice.
- **Mobile 390 px** : bloc en une colonne, ordre titre court, bulle « On te dit », emplacement fermé, bouton pleine largeur (44 px de haut au moins), garantie ; hauteur visée sous 640 px pour tenir dans un écran de 844 px sans défiler. **768 px et 1280 px** : carte centrée de 28 rem comme aujourd'hui (un seul bouton plein à l'écran, règle s26 C3 : celui du haut passe en contour comme déjà prévu par `BOUTON_OFFRE_FIN` seulement pour la carte de fin ; à revérifier).
- **Interaction** : l'emplacement fermé n'est pas cliquable seul ; clic sur le bouton = /abonnement avec `returnTo=/carnet` et le `src` d'arrivée inchangé (même chemin qu'aujourd'hui). Focus clavier, lecteur d'écran : « réponse réservée à Premium ».
- **Code** : `carnetViewForPlan` expose pour le visiteur, en plus des titres, le champ `onTeDit` d'UNE fiche d'amorce choisie, jamais `reponse`, `pourquoi`, `siTendu` ni `exercice` (contrat actuel : rien d'autre dans le HTML) ; test qui échoue si un mot de la réponse de l'amorce est dans le HTML ou le JS client. **Choix de la fiche d'amorce dans un fichier de configuration (mois → id de fiche), pas dans le JSON du carnet** (le JSON de décembre est protégé par une empreinte validée, `carnet-decembre-2026-s27.test.ts`). Prévoir l'amorce de janvier 2027 AVANT le 01/01 (bascule automatique à minuit Paris), sinon repli sur la carte de fin actuelle ; garde-fou Jest « chaque carnet a son amorce » comme `carnet-relues-s27`. Le choix des fiches d'amorce est éditorial : la fiche doit être au niveau des étalons (relecture à l'aveugle, règle d'or s18).
- Mesure : événements `carnet-fin-vue` (visible à 50 %, même seuil que `mur-vu`) et `carnet-fin-clic` [À VÉRIFIER : aucun événement propre à /carnet trouvé dans le code lu].

**Variante B, plus légère : on ne change que ce que la carte dit.** Même carte de fin, même position, mais le titre et le bouton parlent de ce que la personne obtient (la situation suivante, une par jour) au lieu de « il en reste 29 » et « ouvrir tout le carnet ». Aucune donnée nouvelle, aucun risque de fuite de contenu, textes seuls (`CARNET_PAYWALL`). Effet attendu plus faible que A : elle ne montre pas l'envie, elle la décrit. À garder comme libellé de bouton dans A, ou comme repli si A est refusée.

**Variante C : barre d'achat fixe en bas d'écran sur mobile** (composant `BarreAchatMobile` de /abonnement) dès que « Tu réponds » est passé. Offre visible en permanence pendant la lecture, sans recouvrement du contenu. **À arbitrer par Thomas : est-ce un pop-up ?** Elle n'est pas modale, mais elle est collante (il a exclu les pop-up). Elle crée deux aplats violets à l'écran avec la carte de fin (règle s26 C3 « un seul aplat violet par écran »). Non retenue d'office.

**Écartée : retirer l'exercice ou la réponse du gratuit.** L'encart de l'article promet « Voir la réplique et l'exercice » : retirer l'un des deux casserait la promesse et ce qui marche (règle du 29/09 : on ne supprime pas ce qui marche).

**Recommandation : A (avec le libellé de bouton de B), un seul changement sur /carnet.** Le bouton garde la même destination (/abonnement) et les mêmes `src`/`returnTo`. Appliquer à `/carnet` et `/carnet/2026-12` (même composant `CarnetVisiteur`, `[mois]/page.tsx` non relu [À VÉRIFIER]). Après lecture à 4 semaines, tester séparément le saut direct vers /register (§1.5).

## 3. Calendrier par page (un seul changement par page et par fenêtre de 4 semaines)

Sources : `REPLIT_ACTIONS.md` (entrées du 30/11 au 19/12), `docs/founder-preferences.md`, `docs/marrant/plan-conversion-2026-12.md`. Date libre = dernier changement visible + 28 jours. A = vendre « toutes les vannes du thème » (@growth), B = promesse de la lettre adaptée à la page (@growth), C = fiche de fin du carnet (ci-dessus).

| Page | Dernier changement (source) | Libre pour A ou B (ou C) à partir du |
|---|---|---|
| `/blog/repondre-moqueries-avec-humour` | 19/12 14:08 UTC, offre placée tôt (en plus : phrase SEO du 12/12 ; bloc lettre du 12/12 si l'article est CATALOGUE [À VÉRIFIER]) | **16/01/2027** (lecture à 14 jours le 02/01, à 28 jours le 16/01) |
| `/blog/exercices-developper-humour` | 19/12, offre placée tôt | **16/01/2027** |
| `/blog/citation-drole` | 19/12, offre placée tôt | **16/01/2027** |
| `/blog/phrases-droles-conversations` | 12/12, chantier 1 (4 rangées « suite du thème ») | **09/01/2027** |
| `/blog/meilleures-blagues-droles-2026` (632 visites, 5 vers /abonnement) | aucun changement de conversion (2 blocs lettre d'avant, texte inchangé le 12/12) ; gel SEO jusqu'au 23/12 | **23/12/2026**, A OU B (pas les deux avant le 20/01/2027) |
| Autres articles CATALOGUE (bloc lettre unique du 12/12 : ex. `voeux-drole-nouvelle-annee`, `blagues-sur-l-ia-assistants-vocaux`, `mot-de-depart-collegue-drole`) | 12/12, chantier 2 | **09/01/2027** (extension de l'offre placée tôt : après le 09/01, sur décision de Thomas) |
| `autoderision-interactions`, `comment-devenir-drole`, `comment-avoir-de-la-repartie` | 12/12, phrase SEO ou métas (pas de conversion) | **09/01/2027** par prudence (lecture SEO à J+28) |
| `/vannes/theme/*` | 12/12, chantier 1 (« Pour changer de sujet ») | **09/01/2027** |
| `/vannes` (mur Premium, chantier 3 du plan) | aucune mise en ligne de conversion trouvée depuis le 30/11 (statu quo) [À CONFIRMER] | libre maintenant |
| `/` (accueil, chantier 4 du plan) | aucune mise en ligne de conversion trouvée [À CONFIRMER] | libre maintenant |
| `/videos` | 30/11, vidéo du jour en tête | **28/12/2026** |
| **`/carnet` et `/carnet/2026-12`** | mise en page : ouverture de l'espace 20/11 et corrections du 26/11 (parcours abonné, pas le visiteur) ; contenu : carnet de décembre déposé le 07/12 ; **bascule automatique de contenu vers janvier le 01/01/2027 à 00:00 Paris** | **libre maintenant** pour C ; la bascule du 01/01 est une rupture de série à noter (fiche offerte et amorce changent) |
| **`/abonnement`** | dernier changement conçu : 22/11 (allègement du tunnel et 3 retouches) ; 07/12 : retour de l'extrait du carnet (restauration, rien de nouveau) ; 01/01 : l'extrait change de fiche tout seul | libre depuis le 20/12 (strict) ou **04/01/2027** si on compte la restauration du 07/12. Aucun changement prévu dans ce lot |
| `/register` | 22/11, tunnel allégé | libre depuis le 20/12 |
| En-tête du site (bouton « Tout ouvrir », 17 vues /abonnement sur 31) | navigation v6, 20/11 | libre, **mais un changement d'en-tête compte sur TOUTES les pages** : à ne pas toucher pendant les fenêtres ouvertes ci-dessus |

Remarques : (1) /carnet reçoit aussi le trafic du lien d'aperçu des 3 articles offre-tot : pendant la lecture de ces 3 articles (jusqu'au 16/01), lire leur indicateur principal sur le bouton d'offre (`src=blog-offre-tot-<slug>`), et le chemin par le carnet à part (`src=blog-offre-tot-fiche-*`) ; (2) aucune mise en ligne sans go explicite de Thomas.

## 4. Indicateur Umami et seuil à 4 semaines, par changement

Seuils = [HYPOTHÈSE], volumes très faibles (≈ 7 vues de /carnet par semaine, ≈ 5 vues de /abonnement par semaine) : aucune conclusion statistique, lecture en nombres absolus, à 2 et 4 semaines dans la revue du samedi.

| Changement | Indicateur Umami | Référence (06 semaines) | Seuil de réussite à 4 semaines | Retour arrière |
|---|---|---|---|---|
| **C, /carnet : variante A** | passages /carnet vers /abonnement : `abonnement-vu` avec `src` de la démo (`blog-demo-milieu-1`, `carnet`, `blog-offre-tot-fiche-*`) ; vues de la fin : `carnet-fin-vue` ; clics : `carnet-fin-clic` | 0 passage pour 41 vues (36 visites) ; 58 % repartent vers un article | **au moins 4 passages** (environ 10 % des arrivées) ; secondaire : retours vers un article sous 45 % ; fort : au moins 1 `abonnement-reussi` de cette source | **0 passage avec au moins 30 `carnet-fin-vue`** : retour à la carte de fin d'avant, tester B ou C à la fenêtre suivante |
| Offre placée tôt (en cours, hors de ce lot) | `blog-cta-clic` position `offre-tot` et `abonnement-vu` `src=blog-offre-tot-<slug>` | 0 passage article vers /abonnement depuis un article sauf 3 | lecture à 14 j (02/01) et 28 j (16/01) selon REPLIT_ACTIONS | selon `4c05ef7c` |
| Chemin de paiement : « payer d'abord » (si ouvert plus tard) | rapport `abonnement-clic` (visiteur) vers `checkout-ouvert`, puis `abonnement-reussi` | 4 clics, 3 Checkout ouverts, 2 paiements | pas de baisse de `checkout-ouvert` / clic (au moins 75 %), et au moins 90 % ; paiements réussis / Checkout ouverts au moins 66 % ; 0 double prélèvement | `wrangler rollback`, comptes créés par paiement gardés |
| Volume amont (indicateur d'ensemble) | `abonnement-vu` par semaine hors en-tête | 14 sur 6 semaines (≈ 2,3 par semaine) | au moins 6 par semaine hors en-tête à fin janvier | sans objet |

Mesure à créer avant la mise en ligne de C (une ligne de code, sans effet visuel) : `carnet-fin-vue` et `carnet-fin-clic` avec `src` et `mois`.

## 5. Tests UX (flows livrés)

### 5.1 Parcours cognitif, première visite, /carnet depuis l'encart d'un article

| Étape | Sait-il quoi faire ? | Action visible ? | But et action liés ? | Retour immédiat ? |
|---|---|---|---|---|
| Arrive sur la fiche (ancre) | OUI (lire, c'est la réponse promise) | OUI | OUI | OUI |
| Fin de la fiche, que faire ensuite ? | NON : rien ne dit ce qu'il y a après | partielle (bouton de fin) | NON | n/a |
| Clic sur le bouton de fin | non motivé | OUI | NON : « ouvrir tout le carnet » ne répond à aucune question posée par la fiche | OUI (/abonnement) |

`[FRICTION H8] : à l'étape « fin de la fiche », le first-time user a obtenu tout ce qu'on lui promettait et ne voit aucune raison de continuer. Solution : variante A (montrer la question de la suivante, retenir sa réponse).`
`[FRICTION H6] : sur mobile, la liste des prochains titres est au-dessus de la fiche, hors de vue quand l'offre apparaît. Solution : la mettre dans le bloc d'offre (variante A).`

### 5.2 Audit Nielsen 10 sur le flux article, /carnet, /abonnement, /register, Stripe

| # | Heuristique | Verdict | Évidence |
|---|---|---|---|
| H1 | Visibilité de l'état | PASS | `Chargement` « On t'emmène au paiement… », page d'attente `auto=1`, retour de Stripe annulé signalé |
| H2 | Vocabulaire du persona | PASS | tutoiement, « répliques », « situations » ; « Premium » reste un mot de marque |
| H3 | Contrôle et annulation | PASS | retour de Stripe (`paiement=annule`), garantie 14 jours, lien « Connexion » |
| H4 | Cohérence | PASS | même bouton prix partout (`avecPrix`), même `src` jusqu'au paiement |
| H5 | Prévention des erreurs | PASS | doublon d'abonnement bloqué (409), `returnTo` assaini |
| H6 | Reconnaissance plutôt que rappel | FAIL | teasers éloignés du bouton sur mobile (5.1) |
| H7 | Raccourcis | FAIL (mineur) | pas de raccourci pour qui a déjà l'intention : article → /abonnement → /register ; paiement invité absent (§1.5) |
| H8 | Minimalisme | FAIL | la carte de fin n'apporte rien de nouveau à l'écran (aucune scène) ; /abonnement répète tableau et FAQ à qui a déjà l'extrait |
| H9 | Messages d'erreur | PASS | messages humains (`checkoutErrorMessage`, 409 avec lien) |
| H10 | Aide dans le flux | PASS | phrase d'objet sur /register (« Après le paiement, tout le carnet s'ouvre ») |

### 5.3 Contrôles de la variante A (à vérifier sur la préversion)

- Charge cognitive : 2 actions principales par écran (lire, ouvrir) ; un seul bouton plein.
- Temps jusqu'à la valeur : valeur = la fiche offerte, 1 écran après le clic d'article (inchangé).
- États limites : carnet du mois manquant (`CarnetAVenir`, aucun bloc), amorce absente (repli sur la carte actuelle), connexion lente (HTML serveur, aucun chargement), retour après 30 jours (nouveau mois : l'amorce du mois courant), visiteur avec JS coupé (lien normal).
- Accessibilité WCAG 2.2 AA : clavier complet, focus visible, cible 44 px, contraste du cadenas et de l'emplacement fermé (texte alternatif « réponse réservée »), ne jamais rendre le vrai texte de la réponse même flouté.

### 5.4 HEART

| Flux | Dimension | Signal | Cible | Mesure |
|---|---|---|---|---|
| /carnet (C) | Adoption | passages vers /abonnement | ≥ 4 par 4 semaines (0 aujourd'hui) | Umami `abonnement-vu` par `src` |
| /carnet (C) | Engagement | retour vers un article après la fiche | < 45 % (58 % aujourd'hui) | pages suivantes Umami |
| Paiement | Task success | `abonnement-clic` vers `abonnement-reussi` | ≥ 66 % (2 sur 4 aujourd'hui) | Umami + Stripe |
| Parcours d'achat | Happiness | CSAT ≥ 8/10 | non mesurable à ce volume | sans objet |
| Rétention | Retention | abonnés à 1,99 € encore actifs après 1 mois | > 40 % (2 sur 5 aujourd'hui) | Stripe, hors périmètre de ce lot |

## 6. Handoff

**Handoff vers @orchestrator (puis @design et @growth)**
- Fichier produit : `/home/user/Marrant/docs/ux/conversion-c-carnet-et-paiement-2026-12-20.md`. Captures non faites (pas de shell) : script en §2.1.
- Décisions : (1) variante A pour /carnet, libellé de bouton de B ; (2) « payer d'abord » reporté, à rouvrir sur un seuil d'amont (§1.5) ; (3) /carnet libre dès maintenant, 01/01 à noter comme rupture ; (4) A ou B de @growth sur meilleures-blagues dès le 23/12, 09/01 pour les pages touchées le 12/12, 16/01 pour les 3 articles offre-tot.
- Points d'attention : choix éditorial de la fiche d'amorce (relecture à l'aveugle, janvier avant le 01/01) ; ne pas exposer la réponse de l'amorce ; barre fixe mobile (variante C) à trancher par Thomas ; textes par étalons (3 à 5) avant brief ; un changement d'en-tête compte sur toutes les pages ; 3 abonnés sur 5 à 1,99 € ont résilié après le premier mois (@growth).
- À vérifier : textes réels de la production sur capture ; Apple Pay / Google Pay / Link dans Stripe ; case CGU Stripe ; `[mois]/page.tsx` ; événements propres à /carnet ; liste des articles CATALOGUE.
