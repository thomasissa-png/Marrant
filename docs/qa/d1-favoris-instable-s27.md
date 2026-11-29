# D1 favoris instable en CI (s27) : diagnostic

Test : `playwright/tests/local/corrections-abonne-s27.spec.ts`, « D1 : étoile pleine après rechargement, retrait sans 409 ».
Historique : instable le 26/11 et le 29/11 au matin (passé à la relance), rouge aux deux essais sur le run 46238005196 (commit 571eddf2). En local, seul : 4/4.
Matériel : trace.zip de l'essai initial et de `-retry1`, dézippés et lus en JSON (`0-trace.network`, `0-trace.trace`, snapshots DOM incrémentaux reconstitués).

## Verdict : 3, isolation du test (pas de défaut produit sur l'étoile)

L'étoile est liée à la bonne vanne. Le test lit le texte de la 1re carte sur le HTML du serveur, puis la liste est remplacée côté client avant le clic. Le clic tombe alors sur une autre carte, en 1re position après le remplacement (« valise »). Après rechargement, le test cherche l'étoile pleine sur « Mon père », qui n'a jamais été mise en favori.

## Preuves (trace CI, identiques sur les deux essais)

| Étape | Essai 1 | Retry 1 |
|---|---|---|
| HTML servi par `GET /vannes` (snapshot complet après goto) | 1re carte « Mon père m'a demandé ce que c'était un meme » (`cmx1ipo6j0`), aucune carte « valise » | identique |
| `innerText` de la 1re carte (lu par le test) | « Famille / Mon père m'a demandé ce que c'était un « meme ». » | identique |
| `GET /api/jokes?page=1&limit=12` (client, 07:31:22.962) | ordre `cs19jkboulot10` (valise, créée à 07:30:22.365), `cs18jkstory5v4`, `cs18jkstory5v2`, puis `cmx1ipo6j0` (Mon père, créée à 07:28:44) | identique |
| Snapshot DOM au clic (`input@call@2052` / `input@call@29`) | la cible du clic (`__playwright_target__`) est dans la carte « Boulot & Collègues / Pour ta valise de départ… » | identique |
| Journal du clic | « element is not stable » ×3 : la liste vient d'être remplacée, les cartes rejouent `animate-stagger-in` | identique |
| Corps du `POST /api/favorites` (201) | `{"contentType":"JOKE","contentId":"cs19jkboulot10"}` | identique |
| `GET /api/favorites` après rechargement | 1 favori : `cs19jkboulot10` | identique |

Réponse à la question 1 : c'est la vanne « valise » (`cs19jkboulot10`) qui a été ajoutée, et c'est bien la carte « valise » qui a reçu le clic. Le cas 2 (clic sur « Mon père » qui enregistre « valise ») est exclu par le snapshot du clic. Le code est cohérent : `key={joke.id}` et `<FavoriteButton contentId={joke.id}>` dans `apps/web/src/components/vannes/vannes-list.tsx`.

## Mécanisme

1. `/vannes` rend la liste du serveur depuis `unstable_cache` (`apps/web/src/lib/catalogue-pages.ts`, revalidate 3600 s), remplie avant 07:30:22.
2. À 07:30:22, les tâches de démarrage (synchronisation des parcours boulot et storytelling, `lib/parcours-boulot-sync.ts`, `lib/parcours-storytelling-sync.ts`) insèrent des vannes plus récentes (`cs18jkstor…`, `cs19jkboul…`). Le cache, lui, n'est pas invalidé.
3. `VannesList` appelle toujours `/api/jokes` au montage (`fetchJokes` dans un `useEffect`) et remplace `initialData` par la réponse, qui n'est pas en cache et qui trie `createdAt desc` : les nouvelles vannes passent en tête.
4. Le test lit le texte (sur le HTML du serveur), puis re-résout `getByRole("button", { name: "Ajouter aux favoris" }).first()` au clic (après remplacement). Ces deux lectures visent deux cartes différentes.

En local, la liste du serveur et la réponse de l'API sont identiques (les tâches de démarrage ont fini avant que le cache soit rempli), d'où 4/4.

## Observation produit (signalée, non corrigée)

Le même décalage touche un vrai lecteur : quand le cache de la liste est plus ancien que la base, les cartes changent d'ordre environ 100 ms après l'affichage, et un toucher rapide peut viser une autre vanne que celle qu'on lisait. Ce n'est pas un défaut de liaison de l'étoile. C'est un décalage visuel (décalage de mise en page) entre la liste du serveur et celle du client. Sujet pour @fullstack : invalider le cache de la liste quand une tâche insère des vannes, ou garder `initialData` quand la page et les filtres sont ceux du serveur.

## Correction du test (appliquée, test seulement, sans commit)

Fichier : `playwright/tests/local/corrections-abonne-s27.spec.ts`, test D1 (annoté `// REGRESSION:`).

- Avant de lire quoi que ce soit, on attend la réponse de `GET /api/jokes?…` (la liste du client, définitive), au chargement comme au rechargement.
- La carte est désignée par le lien de sa fiche (`a[href="/vannes/<slug>"]`, lien « Voir la fiche de cette vanne »), plus par sa position ni par un extrait de texte. `toHaveCount(1)` garantit une seule carte.
- Le clic vise l'étoile de cette carte (`memeCarte.getByRole("button", { name: "Ajouter aux favoris" })`), et plus la 1re étoile de la page.
- Nouvelle assertion avant le rechargement : la même carte affiche « Retirer des favoris ». Si l'étoile enregistrait une autre vanne que celle de sa carte (cas 2), le test échouerait ici ou après le rechargement.
- Reste inchangé : retrait sans 409, 0 favori en base, aucune réponse ≥ 400 sur `/api/favorites`.

Limite connue : si plus de 12 vannes plus récentes étaient insérées entre le clic et le rechargement, la carte sortirait de la page 1. C'est hors de portée des tâches de démarrage actuelles (3 vannes).

## Résultat local [LIVE] (29/11, build de production standalone, base jetable, variables factices, `env -i`)

Script : `e2e-d1.sh` décliné en trois passes sur un même serveur (`scratchpad/qa-scripts/e2e-d1-preuve.sh`), 2 workers, sans relance.

| Passe | Condition | Test | Résultat |
|---|---|---|---|
| A | normale (liste du serveur = API) | nouveau D1 ×4 | 4/4 PASS |
| B | condition CI reproduite : `/vannes` appelé (cache rempli), puis une vanne plus récente insérée en base. Le HTML du serveur ne la contient pas, l'API si | ancien D1 (HEAD) ×2 | 1 FAIL sur 2, même symptôme qu'en CI (« Retirer des favoris » attendu sur la carte lue, introuvable) |
| C | même condition CI | nouveau D1 ×4 | 4/4 PASS |

- La passe B reproduit l'échec en local pour la première fois (1 sur 2 : c'est une course, comme en CI où le test était instable avant d'être rouge).
- La passe C montre que la correction tient dans la condition qui faisait échouer le test.
- `npx tsc -p ../../playwright/tsconfig.json` (commande de la CI) : 0 erreur [STATIQUE].
- Après l'exécution : aucun `next-server` ni `standalone/server.js` actif ; le fichier temporaire de l'ancien test et ses résultats ont été supprimés.
- Pas de commit, pas de push. Clôture réelle : CI GitHub verte sur le prochain commit qui inclut ce test.
