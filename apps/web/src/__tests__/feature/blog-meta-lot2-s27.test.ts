/**
 * @jest-environment node
 *
 * Lot SEO 2, action 3 (12/12, docs/seo/lot2-actions-6-3-2026-12-12.md §2) :
 * `metaTitle` / `metaDescription` (facultatifs) priment sur title / excerpt pour
 * <title>, meta description, og et twitter ; sans eux, repli sur title / excerpt.
 * H1 (`title`) et `excerpt` (listes, JSON-LD) restent ceux d'avant le lot.
 */
jest.mock("@/lib/prisma", () => ({
  prisma: { blogArticle: { findUnique: jest.fn().mockResolvedValue(null), findMany: jest.fn().mockResolvedValue([]) } },
}));
jest.mock("@/lib/db-retry", () => ({
  withDbRetry: <T,>(fn: () => Promise<T>) => fn(),
}));

import { generateMetadata } from "@/app/(dashboard)/blog/[slug]/page";
import { blogArticles } from "@/lib/blog-articles";
import { fitDescription, fitTitle } from "@/lib/seo-meta";

const article = (slug: string) => {
  const found = blogArticles.find((a) => a.slug === slug);
  if (!found) throw new Error(`article ${slug} absent`);
  return found;
};
const meta = (slug: string) => generateMetadata({ params: { slug } });

describe("metaTitle / metaDescription prioritaires", () => {
  it("comment-devenir-drole : title avec la marque (33 car.), description D1", async () => {
    const m = await meta("comment-devenir-drole");
    const description =
      "Comment devenir drôle sans être « né drôle » ? 5 piliers à travailler et un plan sur 30 jours, 5 à 10 minutes par jour.";
    // Chaîne simple = template du layout « %s | deviens-marrant.fr » (33 + 21 ≤ 60).
    expect(m.title).toBe("Comment devenir drôle en 30 jours");
    expect(m.description).toBe(description);
    expect(m.openGraph?.title).toBe("Comment devenir drôle en 30 jours");
    expect(m.openGraph?.description).toBe(description);
    expect(m.twitter?.title).toBe("Comment devenir drôle en 30 jours");
    expect(m.twitter?.description).toBe(description);
  });

  it("comment-avoir-de-la-repartie : title sans la marque (44 + 21 > 60), description D2", async () => {
    const m = await meta("comment-avoir-de-la-repartie");
    const description =
      "Comment avoir de la répartie sans trouver la réplique sous la douche 2h après ? 10 techniques concrètes, en soirée comme au bureau.";
    expect(m.title).toEqual({ absolute: "Comment avoir de la répartie : 10 techniques" });
    expect(m.description).toBe(description);
    expect(m.openGraph?.title).toBe("Comment avoir de la répartie : 10 techniques");
    expect(m.twitter?.description).toBe(description);
  });

  it("H1 et excerpt des 2 articles identiques à avant le lot (intouchables P0 s11)", () => {
    expect(article("comment-devenir-drole").title).toBe("Comment devenir drôle : 5 piliers et un plan sur 30 jours");
    expect(article("comment-devenir-drole").excerpt).toBe(
      "Devenir drôle, ça s'apprend, n'en déplaise à l'oncle qui répète « t'es drôle ou tu l'es pas » : les 5 piliers, ce qu'en dit la science et un plan sur 30 jours.",
    );
    expect(article("comment-avoir-de-la-repartie").title).toBe("Avoir de la répartie : 10 techniques");
    expect(article("comment-avoir-de-la-repartie").excerpt).toBe(
      "Avoir de la répartie, c'est trouver la réplique sur le moment, pas sous la douche 2h après. 10 techniques concrètes, en soirée comme au bureau.",
    );
  });

  it("seuls ces 2 articles portent des métas dédiées, sans troncature ni tiret cadratin", () => {
    const avecMeta = blogArticles.filter((a) => a.metaTitle !== undefined || a.metaDescription !== undefined);
    expect(avecMeta.map((a) => a.slug).sort()).toEqual(["comment-avoir-de-la-repartie", "comment-devenir-drole"]);
    for (const a of avecMeta) {
      expect(a.metaTitle!.length).toBeLessThanOrEqual(60);
      expect(fitDescription(a.metaDescription!)).toBe(a.metaDescription);
      expect(`${a.metaTitle}${a.metaDescription}`).not.toContain("—");
    }
  });
});

describe("repli sur title / excerpt sans métas dédiées", () => {
  it.each(["autoderision-interactions", "repondre-moqueries-avec-humour", "5-types-humour-lequel-pour-toi"])(
    "%s : title = fitTitle(H1), description = fitDescription(excerpt), og/twitter = H1",
    async (slug) => {
      const a = article(slug);
      const m = await meta(slug);
      expect(m.title).toEqual(fitTitle(a.title));
      expect(m.description).toBe(fitDescription(a.excerpt));
      expect(m.openGraph?.title).toBe(a.title);
      expect(m.twitter?.title).toBe(a.title);
    },
  );
});
