import type { Page } from "@playwright/test";
import { test, expect, localSeulement } from "../support/base-locale";
import { TEXTES_LETTRE } from "@/config/textes/lettre-s21";

/**
 * s27 (plan conversion du 07/12, chantier 0) : mesure seulement, aucun changement visible.
 * - `mur-vu` : plus au chargement de la liste, seulement quand le mur arrive à l'écran, une fois par page
 *   (vannes, conseils, vidéos, fin d'étape 1 d'un parcours) ;
 * - `lettre-focus` : une fois par bloc, au premier focus du champ e-mail, jamais l'adresse.
 * Événements Umami relevés par un faux traceur (`window.umami.track`, le vrai ne le remplace pas).
 */
type Evenement = { nom: string; donnees: Record<string, unknown> };

async function fauxTraceur(page: Page) {
  await page.addInitScript(() => {
    const liste: Array<{ nom: string; donnees: Record<string, unknown> }> = [];
    (window as unknown as { __e2eUmami: typeof liste }).__e2eUmami = liste;
    const faux = { track: (nom: string, donnees?: Record<string, unknown>) => liste.push({ nom, donnees: donnees ?? {} }) };
    Object.defineProperty(window, "umami", { get: () => faux, set: () => undefined, configurable: true });
  });
}

const evenements = (page: Page, nom: string) =>
  page.evaluate((n) => (window as unknown as { __e2eUmami: Evenement[] }).__e2eUmami.filter((e) => e.nom === n), nom);

const enHaut = (page: Page) => page.evaluate(() => window.scrollTo(0, 0));

test.describe("Mesure : mur-vu à la visibilité, lettre-focus une fois @s27", () => {
  localSeulement();

  for (const liste of ["vannes", "conseils", "videos"] as const) {
    test(`/${liste} : mur-vu seulement quand le mur est à l'écran, une fois`, async ({ page }) => {
      await fauxTraceur(page);
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(`/${liste}`);
      await page.waitForLoadState("networkidle");
      const mur = page.locator(`[data-mur-liste="${liste}"]`);
      await expect(mur).toHaveCount(1);
      // Mur rendu mais sous les cartes : rien n'est parti.
      expect(await mur.evaluate((el) => el.getBoundingClientRect().top > window.innerHeight)).toBe(true);
      await page.waitForTimeout(500);
      expect(await evenements(page, "mur-vu")).toEqual([]);

      await mur.scrollIntoViewIfNeeded();
      await expect.poll(() => evenements(page, "mur-vu")).toHaveLength(1);
      expect((await evenements(page, "mur-vu"))[0].donnees).toEqual({ type: liste, src: liste });

      // Remonter puis redescendre : toujours un seul.
      await enHaut(page);
      await page.waitForTimeout(300);
      await mur.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      expect(await evenements(page, "mur-vu")).toHaveLength(1);
    });
  }

  test("parcours : mur de fin d'étape 1 compté à l'écran seulement ; lettre repliée, un seul lettre-focus", async ({ page }) => {
    await fauxTraceur(page);
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/parcours/repartie");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);
    const murParcours = async () => (await evenements(page, "mur-vu")).filter((e) => e.donnees.type === "parcours-validation");
    expect(await murParcours()).toEqual([]);

    // Quiz de l'étape 1 (première réponse à chaque question) : le mur complet remplace la variante courte.
    for (let i = 0; i < 10; i++) {
      const options = page.locator('[role="group"][aria-labelledby^="quiz-q-"] button');
      if ((await options.count()) === 0) break;
      await options.first().click();
      await page.getByRole("button", { name: /^(Question suivante|Voir le résultat)$/ }).click();
    }
    const fin = page.locator("[data-fin-etape-1]");
    await fin.scrollIntoViewIfNeeded();
    await expect(fin).toBeVisible();
    await expect.poll(murParcours).toHaveLength(1);
    expect((await murParcours())[0].donnees).toEqual({ type: "parcours-validation", src: "repartie", etape: 1 });

    expect(await evenements(page, "lettre-focus")).toEqual([]);
    const ligne = page.getByRole("button", { name: /^Lettre gratuite/ });
    await ligne.scrollIntoViewIfNeeded();
    await ligne.click();
    const champ = page.locator('section[data-lettre="parcours"] input[type="email"]');
    await expect(champ).toBeFocused();
    await champ.fill("e2e-focus@example.com");
    await champ.blur();
    await champ.focus();
    await expect.poll(() => evenements(page, "lettre-focus")).toHaveLength(1);
    expect((await evenements(page, "lettre-focus"))[0].donnees).toEqual({ emplacement: "parcours", slug: "repartie" });
    expect(await murParcours()).toHaveLength(1);
  });

  test("/lettre : lettre-focus une seule fois malgré plusieurs focus, jamais l'adresse", async ({ page }) => {
    await fauxTraceur(page);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/lettre");
    const champ = page.getByLabel(TEXTES_LETTRE.formulaire.label);
    await expect(champ).toBeVisible();
    await page.waitForTimeout(300);
    expect(await evenements(page, "lettre-focus")).toEqual([]);
    await champ.click();
    await champ.fill("e2e-focus@example.com");
    await page.locator("body").click({ position: { x: 5, y: 5 } });
    await champ.click();
    await champ.blur();
    await champ.focus();
    await page.waitForTimeout(300);
    const focus = await evenements(page, "lettre-focus");
    expect(focus).toEqual([{ nom: "lettre-focus", donnees: { emplacement: "page" } }]);
    const tout = await page.evaluate(() => JSON.stringify((window as unknown as { __e2eUmami: unknown }).__e2eUmami));
    expect(tout).not.toContain("e2e-focus");
  });

  test("article « blagues » : un lettre-focus par bloc (milieu, fin), avec slug et position", async ({ page }) => {
    await fauxTraceur(page);
    await page.setViewportSize({ width: 390, height: 844 });
    const slug = "meilleures-blagues-droles-2026";
    await page.goto(`/blog/${slug}`);
    for (const position of ["milieu", "fin", "milieu"]) {
      const bloc = page.locator(`section[data-blog-lettre-position="${position}"]`);
      await bloc.scrollIntoViewIfNeeded();
      const champ = bloc.getByLabel(TEXTES_LETTRE.formulaire.label);
      await champ.click();
      await champ.blur();
      await champ.focus();
    }
    await page.waitForTimeout(300);
    expect((await evenements(page, "lettre-focus")).map((e) => e.donnees)).toEqual([
      { emplacement: "article", slug, position: "milieu" },
      { emplacement: "article", slug, position: "fin" },
    ]);
    // Les événements existants restent : un lettre-vu et un blog-lettre-vu par bloc.
    expect((await evenements(page, "blog-lettre-vu")).map((e) => e.donnees.position).sort()).toEqual(["fin", "milieu"]);
    expect(await evenements(page, "lettre-vu")).toHaveLength(2);
  });
});
