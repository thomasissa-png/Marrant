import { randomBytes } from "node:crypto";
import type { Page } from "@playwright/test";
import { buildVideoSlug } from "@/lib/catalogue-slug";
import { test, expect, localSeulement, requete, creerCompte, connecter, type PlanCompte } from "../support/base-locale";

/**
 * s27 (30/11, recos suivies par Thomas) : sur /videos, la vidéo du jour est en tête dès le HTML du serveur, et les
 * cartes ne changent plus d'ordre après l'affichage. Avant : HTML = les 12 plus récentes, puis `/api/videos` au
 * montage remontait la vidéo du jour en tête (toutes les cartes décalées d'un rang, ~100 ms après l'affichage).
 *
 * Lecteur connecté : sa liste est dans le HTML, aucune relecture au montage. Visiteur : la liste gratuite (3 vidéos)
 * est toujours chargée au montage (règle freemium) ; ses cartes sont les premières du HTML, dans le même ordre.
 */
const MDP = "E2e-videos-ordre-s27";
const LIEN_FICHE = "h3 a[href^='/videos/']";

/** Fiches des cartes du HTML servi, dans l'ordre, lues avant toute exécution du JS. */
function fichesDuHtml(html: string): string[] {
  return [...html.matchAll(/<h3[^>]*>\s*<a\s[^>]*href="(\/videos\/[^"]+)"/g)].map((m) => m[1]);
}

/** Fiche de la vidéo du jour de la base locale (créée par le seed pour aujourd'hui). Lien complet : les identifiants
 * du seed, créés en rafale, partagent souvent leurs 10 premiers caractères. */
async function ficheDuJour(): Promise<string> {
  const lignes = await requete<{ id: string; title: string }>(
    `SELECT v.id, v.title FROM "DailyContent" d JOIN "Video" v ON v.id = d."videoId"
     WHERE d.date = (now() AT TIME ZONE 'UTC')::date AND v."isActive"`,
  );
  expect(lignes[0], "vidéo du jour absente de la base locale (seed)").toBeTruthy();
  return `/videos/${buildVideoSlug(lignes[0]!)}`;
}

async function ouvrirEtSuivre(page: Page) {
  const relectures: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/api/videos?")) relectures.push(r.url());
  });
  const reponse = await page.goto("/videos");
  const html = (await reponse?.text()) ?? "";
  return { relectures, html, serveur: fichesDuHtml(html) };
}

async function fichesAffichees(page: Page): Promise<string[]> {
  return page.locator(LIEN_FICHE).evaluateAll((liens) => liens.map((a) => a.getAttribute("href") ?? ""));
}

test.describe("/videos : vidéo du jour en tête dès le HTML, ordre stable après affichage @s27", () => {
  localSeulement();
  test.use({ viewport: { width: 390, height: 844 } });

  for (const plan of ["PREMIUM", "FREE"] as PlanCompte[]) {
    test(`compte ${plan} : liste du HTML gardée telle quelle, aucune relecture au montage`, async ({ page }) => {
      // REGRESSION: /videos, liste du serveur réordonnée au montage par /api/videos (vidéo du jour remontée après
      // l'affichage) ; fixé le 30/11/2026 (s27) : liste du lecteur connecté dans le HTML, sans rechargement.
      const email = `e2e-s27-videos-${randomBytes(4).toString("hex")}@example.com`;
      await creerCompte(email, MDP, plan);
      await connecter(page, email, MDP);
      try {
        const duJour = await ficheDuJour();
        const { relectures, serveur } = await ouvrirEtSuivre(page);
        expect(serveur.length).toBeGreaterThan(0);
        expect(serveur[0]).toBe(duJour);
        if (plan === "FREE") expect(serveur).toHaveLength(3);
        await expect(page.locator(LIEN_FICHE).first()).toHaveAttribute("href", serveur[0]);
        await page.waitForLoadState("networkidle");
        await page.waitForTimeout(500);
        expect(await fichesAffichees(page)).toEqual(serveur);
        expect(relectures).toEqual([]);
      } finally {
        await requete(`DELETE FROM "User" WHERE email = $1`, [email]);
      }
    });
  }

  test("visiteur : vidéo du jour en tête du HTML, cartes gardées dans le même ordre après le montage", async ({ page }) => {
    // REGRESSION: /videos visiteur, vidéo du jour remontée en tête au montage (toutes les cartes décalées) ; fixé le
    // 30/11/2026 (s27) : elle est en tête dès le HTML.
    const duJour = await ficheDuJour();
    const { relectures, html, serveur } = await ouvrirEtSuivre(page);
    expect(serveur[0]).toBe(duJour);
    // Ce que lisent les moteurs : 12 fiches au moins (13 si la vidéo du jour vient d'une autre page) et la pagination.
    expect(serveur.length).toBeGreaterThanOrEqual(12);
    expect(html).toContain('href="/videos?page=2"');
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);
    expect(relectures.length).toBeGreaterThan(0);
    const affichees = await fichesAffichees(page);
    expect(affichees.length).toBeGreaterThan(0);
    // Aucune carte déplacée : la liste gratuite est le début de la liste du HTML, dans le même ordre.
    expect(affichees).toEqual(serveur.slice(0, affichees.length));
  });
});
