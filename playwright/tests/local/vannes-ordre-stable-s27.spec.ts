import { randomBytes } from "node:crypto";
import { test, expect, localSeulement, requete, creerCompte, connecter } from "../support/base-locale";

/**
 * s27 (30/11, go de Thomas « Et go pour ta mise en ligne ») : sur /vannes, les cartes ne changent plus d'ordre après
 * l'affichage pour un lecteur connecté. Diagnostic : `docs/qa/d1-favoris-instable-s27.md`.
 *
 * Condition reproduite (celle de la CI) : cache de la liste publique rempli, PUIS une vanne plus récente insérée en
 * base. Avant la correction, le HTML venait du cache (sans la nouvelle vanne) et `/api/jokes` au montage remplaçait
 * la liste ~100 ms après l'affichage : la 1re carte changeait, l'étoile touchée visait une autre vanne.
 */
const MDP = "E2e-ordre-stable-s27";
const CARTE = ".cursor-pointer";
const FICHE = "Voir la fiche de cette vanne";

test.describe("/vannes : ordre des cartes stable après affichage @s27", () => {
  localSeulement();
  test.use({ viewport: { width: 390, height: 844 } });

  test("abonné, vanne ajoutée après la mise en cache : 1re carte inchangée, l'étoile ajoute la vanne de sa carte", async ({ page }) => {
    // REGRESSION: /vannes, liste du serveur remplacée au montage par /api/jokes (cartes réordonnées ~100 ms après
    // l'affichage, toucher rapide sur une autre vanne) ; fixé le 30/11/2026 (s27) : le lecteur connecté reçoit sa
    // liste dans le HTML, sans rechargement au montage.
    const email = `e2e-s27-ordre-${randomBytes(4).toString("hex")}@example.com`;
    const id = `e2eord${randomBytes(6).toString("hex")}`;
    await creerCompte(email, MDP, "PREMIUM");
    await connecter(page, email, MDP);
    try {
      // 1. Cache de la liste publique rempli (HTML de /vannes servi une fois).
      expect((await page.request.get("/vannes")).ok()).toBe(true);
      // 2. Vanne plus récente que toutes les autres, insérée après la mise en cache.
      await requete(
        `INSERT INTO "Joke" (id, content, punchline, category, "maturityLevel", type, "isActive", "createdAt", "updatedAt")
         SELECT $1, $2, punchline, category, "maturityLevel", type, true, now(), now()
         FROM "Joke" WHERE "isActive" ORDER BY "createdAt" DESC LIMIT 1`,
        [id, `Vanne ${id} ajoutée après la mise en cache de la liste, plus récente que toutes les autres.`],
      );

      // 3. Rechargement : aucune relecture de la liste au montage.
      const relectures: string[] = [];
      page.on("request", (r) => {
        if (r.url().includes("/api/jokes?")) relectures.push(r.url());
      });
      const reponse = await page.goto("/vannes");
      const html = (await reponse?.text()) ?? "";
      // 1re flèche « Voir la fiche » du HTML servi (ordre des attributs libre), lue avant toute exécution du JS.
      const balise = html.match(new RegExp(`<a\\s[^>]*aria-label="${FICHE}"[^>]*>`))?.[0] ?? "";
      const ficheServeur = balise.match(/href="(\/vannes\/[^"]+)"/)?.[1];
      // HTML du serveur : la vanne ajoutée est déjà là, en tête (la plus récente de son groupe ouvre l'alternance).
      expect(ficheServeur).toMatch(new RegExp(`-${id.slice(0, 10)}$`));

      const premiere = page.locator(CARTE).filter({ has: page.getByRole("link", { name: FICHE }) }).first();
      await expect(premiere.getByRole("link", { name: FICHE })).toHaveAttribute("href", ficheServeur!);
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(500);
      await expect(premiere.getByRole("link", { name: FICHE })).toHaveAttribute("href", ficheServeur!);
      expect(relectures).toEqual([]);

      // 4. L'étoile de la 1re carte ajoute la vanne de cette carte.
      const ajout = page.waitForResponse((r) => r.url().endsWith("/api/favorites") && r.request().method() === "POST");
      await premiere.getByRole("button", { name: "Ajouter aux favoris" }).click();
      const envoi = await ajout;
      expect(envoi.ok()).toBe(true);
      expect(envoi.request().postDataJSON()).toMatchObject({ contentType: "JOKE", contentId: id });
      await expect(premiere.getByRole("button", { name: "Retirer des favoris" })).toBeVisible();
      await expect(premiere.getByRole("link", { name: FICHE })).toHaveAttribute("href", ficheServeur!);
      const favoris = await requete<{ jokeId: string }>(
        `SELECT f."jokeId" FROM "UserFavorite" f JOIN "User" u ON u.id = f."userId" WHERE u.email = $1`,
        [email],
      );
      expect(favoris.map((f) => f.jokeId)).toEqual([id]);
    } finally {
      // Compte supprimé (favori compris, cascade). La vanne ajoutée reste en base jetable, comme celles des tâches de
      // démarrage : la retirer pendant qu'un autre test en parallèle l'affiche en tête ferait échouer ce test.
      await requete(`DELETE FROM "User" WHERE email = $1`, [email]);
    }
  });
});
