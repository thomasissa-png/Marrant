/**
 * Lien d'entraînement sur meilleures-blagues (décision de Thomas du 20/12/2026, go « ok go ») :
 * accroche et bouton mot pour mot, vers l'étape 1 gratuite de Répartie avec un `src` dédié (liste
 * blanche de `parcours-ouvert`), en fin de liste soirée, juste avant « Il t'en faut d'autres pour ce soir ? ».
 * Le Markdown de l'article n'est pas touché.
 */
import { render, screen } from "@testing-library/react";
import { useSession } from "next-auth/react";

jest.mock("next-auth/react", () => ({
  useSession: jest.fn(() => ({ data: null, status: "unauthenticated" })),
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock("next/navigation", () => ({
  notFound: jest.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/blog",
}));
jest.mock("@/lib/carnet", () => jest.requireActual("../helpers/carnet-octobre").mockCarnetOctobre());
jest.mock("@/lib/prisma", () => ({
  prisma: { blogArticle: { findMany: jest.fn().mockResolvedValue([]), findUnique: jest.fn().mockResolvedValue(null) } },
}));

import BlogArticlePage from "@/app/(dashboard)/blog/[slug]/page";
import { linkZone } from "@/components/blog/blog-article-tracking";
import { couperPourLienEntrainement, LIEN_ENTRAINEMENT_PAR_ARTICLE } from "@/config/lien-entrainement";
import { getArticleBySlug } from "@/lib/blog-articles";
import { normalizeParcoursSrc, PARCOURS_SRC } from "@/lib/parcours-tracking";

const SLUG = "meilleures-blagues-droles-2026";
const SRC = "blog-blagues-entrainement";
const HREF = `/parcours/repartie?src=${SRC}#etape-1`;
// Rendu typographié (frTypo : apostrophes courbes, espaces insécables) ramené au texte validé.
const norm = (t: string | null | undefined) => (t ?? "").replace(/’/g, "'").replace(/\s+/g, " ").trim();

async function renderArticle(slug: string) {
  return render(await BlogArticlePage({ params: { slug } }));
}

function encart(container: HTMLElement): HTMLElement | null {
  return container.querySelector<HTMLElement>("[data-blog-body] [data-lien-entrainement]");
}

describe("lien d'entraînement de meilleures-blagues (20/12/2026)", () => {
  beforeEach(() => {
    (useSession as jest.Mock).mockReturnValue({ data: null, status: "unauthenticated" });
    // Bloc de fin d'un abonné : progression lue par fetch (aucune en cours ici).
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ parcours: [] }) }) as unknown as typeof fetch;
  });

  it("textes validés mot pour mot, src dédié, sans tiret cadratin", () => {
    const lien = LIEN_ENTRAINEMENT_PAR_ARTICLE[SLUG];
    expect(lien.accroche).toBe("Tu as la blague. Et quand c'est toi qu'on chambre, tu fais quoi ?");
    expect(lien.bouton).toBe("Tester l'étape 1, gratuite");
    expect(lien.parcours).toBe("repartie");
    expect(lien.src).toBe(SRC);
    expect(`${lien.accroche}${lien.bouton}`).not.toContain("—");
  });

  it("le src est dans la liste blanche de parcours-ouvert (sinon compté « direct »)", () => {
    expect(PARCOURS_SRC).toContain(SRC);
    expect(normalizeParcoursSrc(SRC)).toBe(SRC);
  });

  it("encart rendu en fin de liste soirée, juste avant « Il t'en faut d'autres pour ce soir ? »", async () => {
    const { container } = await renderArticle(SLUG);
    const aside = encart(container)!;
    expect(aside).not.toBeNull();
    expect(aside.tagName).toBe("ASIDE");
    const accroche = document.getElementById(aside.getAttribute("aria-labelledby")!);
    expect(norm(accroche?.textContent)).toBe("Tu as la blague. Et quand c'est toi qu'on chambre, tu fais quoi ?");
    expect(aside).toHaveAttribute("data-blog-cta-position", "liste-soiree");
    expect(aside).toHaveAttribute("data-blog-cta-parcours", "repartie");

    const liens = aside.querySelectorAll("a");
    expect(liens).toHaveLength(1);
    expect(liens[0]).toHaveAttribute("href", HREF);
    expect(liens[0]).toHaveAttribute("data-blog-cta", "etape-1");
    expect(norm(liens[0].textContent)).toBe("Tester l'étape 1, gratuite");
    expect(screen.getAllByRole("link").filter((a) => a.getAttribute("href") === HREF)).toEqual([liens[0]]);

    // Juste avant : la fin de la liste (conseil de timing) ; juste après : le paragraphe intact.
    const avant = aside.previousElementSibling!;
    expect(avant.lastElementChild).toHaveTextContent(/^Pour améliorer ton timing en soirée/);
    const apres = aside.nextElementSibling as HTMLElement;
    expect(apres).toHaveAttribute("data-blog-section");
    expect(apres.firstElementChild?.tagName).toBe("P");
    expect(norm(apres.firstElementChild?.textContent)).toBe(
      "Il t'en faut d'autres pour ce soir ? Elles t'attendent avec leur chute et leur décryptage : les blagues de soirée.",
    );
    expect(apres.querySelector("a")).toHaveAttribute("href", "/vannes/theme/soirees");
  });

  it("le lien « les blagues de soirée » reste mesuré dans la section soirée (linkZone)", async () => {
    const { container } = await renderArticle(SLUG);
    const lien = container.querySelector<HTMLAnchorElement>('[data-blog-body] a[href="/vannes/theme/soirees"]')!;
    expect(linkZone(lien)).toEqual({ zone: "section", section: LIEN_ENTRAINEMENT_PAR_ARTICLE[SLUG].ancre });
  });

  it("Markdown de l'article inchangé : le texte de l'encart n'est pas dans le contenu", () => {
    const contenu = getArticleBySlug(SLUG)!.content;
    expect(contenu).not.toContain("chambre, tu fais quoi");
    expect(contenu).toContain("Il t'en faut d'autres pour ce soir ?");
  });

  it("masqué pour un abonné Premium connecté", async () => {
    (useSession as jest.Mock).mockReturnValue({ data: { user: { plan: "PREMIUM" } }, status: "authenticated" });
    const { container } = await renderArticle(SLUG);
    expect(encart(container)).toBeNull();
  });

  it("aucun encart sur un autre article ; paragraphe repère absent : pas de coupe", async () => {
    const { container } = await renderArticle("comment-devenir-drole");
    expect(encart(container)).toBeNull();
    const ancre = LIEN_ENTRAINEMENT_PAR_ARTICLE[SLUG].ancre;
    expect(couperPourLienEntrainement(SLUG, ancre, "<p>Autre texte.</p>")).toBeNull();
    expect(couperPourLienEntrainement(SLUG, "autre-ancre", "<p>Il t’en faut d’autres pour ce soir ?</p>")).toBeNull();
  });
});
