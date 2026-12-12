/**
 * Plan conversion, chantiers 1 et 2 (12/12/2026, spec `docs/ux/conversion-chantiers-1-2-2026-12-12.md`,
 * critique @design, textes relus à l'aveugle). Rien en ligne sans le go de Thomas.
 *  - Chantier 1 : rangées « suite du thème » sur `phrases-droles-conversations` seulement ; module « autres
 *    thèmes » des pages thème.
 *  - Chantier 2 : un seul bloc lettre vers 55 % sur les articles CATALOGUE hors deux grands articles.
 *  - Intouchables SEO (P0 s11) des articles touchés : empreinte figée.
 */
import { createHash } from "crypto";
import { act, fireEvent, render, screen, within } from "@testing-library/react";

jest.mock("@/config/lettre", () => ({
  ...jest.requireActual("@/config/lettre"),
  LETTRE_INSCRIPTIONS_OUVERTES: true,
}));

let mockSession: { data: unknown; status: string } = { data: null, status: "unauthenticated" };
jest.mock("next-auth/react", () => ({
  useSession: () => mockSession,
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock("next/navigation", () => ({
  notFound: jest.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  redirect: jest.fn(),
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/blog",
}));

jest.mock("@/lib/prisma", () => ({
  prisma: {
    blogArticle: { findMany: jest.fn().mockResolvedValue([]), findUnique: jest.fn().mockResolvedValue(null) },
    newsletterIssue: { findFirst: jest.fn().mockResolvedValue(null) },
  },
}));

// Date figée pour l'extrait (le numéro 2 est le dernier parti au 12/12/2026) : le test ne dépend pas du jour.
jest.mock("@/lib/lettre/extrait", () => {
  const actual = jest.requireActual("@/lib/lettre/extrait");
  return { ...actual, extraitDernierNumero: () => actual.extraitDernierNumero(new Date("2026-12-12T10:00:00Z")) };
});

const mockThemePage = jest.fn();
jest.mock("@/lib/catalogue-pages", () => ({
  ...jest.requireActual("@/lib/catalogue-pages"),
  getThemeJokesPage: (...args: unknown[]) => mockThemePage(...args),
}));

import BlogArticlePage from "@/app/(dashboard)/blog/[slug]/page";
import VannesThemePage from "@/app/(dashboard)/vannes/theme/[slug]/page";
import { BlogArticleView } from "@/components/blog/blog-article-view";
import { linkZone } from "@/components/blog/blog-article-tracking";
import { renderMarkdownSections } from "@/components/ui/markdown-renderer";
import { LETTRE_BLOC_UNIQUE_EXCLUS, lettreBlocUniqueSurArticle } from "@/config/lettre";
import { SUITE_THEME_PAR_ARTICLE, autresThemes, suiteTheme } from "@/config/suite-theme";
import {
  AUTRES_THEMES_ETIQUETTE,
  LETTRE_BLOC_UNIQUE,
  LETTRE_EXTRAITS,
  LETTRE_LIGNE_SOUS_BOUTON,
  SUITE_THEME_T1,
  SUITE_THEME_T2,
} from "@/config/textes/conversion-chantiers-1-2";
import { getArticleBySlug } from "@/lib/blog-articles";
import { placerLettreUnique, type EncartPlacement } from "@/lib/blog-encarts";
import type * as ExtraitModule from "@/lib/lettre/extrait";

// Version réelle (le module est figé au 12/12 pour le rendu, plus haut).
const { extraitDernierNumero } = jest.requireActual<typeof ExtraitModule>("@/lib/lettre/extrait");

const PHRASES = "phrases-droles-conversations";
const BLAGUES = "meilleures-blagues-droles-2026";
const normal = (t: string) => t.replace(/⁠/g, "").replace(/[  ]/g, " ").replace(/‑/g, "-");

const track = jest.fn();
type Entry = { isIntersecting: boolean; intersectionRatio: number; target: Element };
let observes: { cb: (entries: Entry[]) => void; el: Element }[] = [];
const rendreVisible = (el: Element) =>
  observes.filter((o) => o.el === el).forEach((o) => o.cb([{ isIntersecting: true, intersectionRatio: 1, target: el }]));

beforeEach(() => {
  mockSession = { data: null, status: "unauthenticated" };
  track.mockClear();
  mockThemePage.mockReset();
  window.localStorage.clear();
  (window as unknown as { umami: { track: jest.Mock } }).umami = { track };
  observes = [];
  (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class {
    cb: (entries: Entry[]) => void;
    constructor(cb: (entries: Entry[]) => void) {
      this.cb = cb;
    }
    observe(el: Element) {
      observes.push({ cb: this.cb, el });
    }
    unobserve() {}
    disconnect() {}
  };
});

describe("textes : aucun tiret cadratin, UTF-8 réel, longueurs", () => {
  it("T1, T2, T3, bloc lettre, ligne sous le bouton, extraits", () => {
    const tous = [
      ...Object.values(SUITE_THEME_T1).flatMap((t) => Object.values(t)),
      ...Object.values(SUITE_THEME_T2),
      AUTRES_THEMES_ETIQUETTE,
      LETTRE_BLOC_UNIQUE.titre,
      LETTRE_BLOC_UNIQUE.accroche,
      LETTRE_LIGNE_SOUS_BOUTON,
      ...LETTRE_EXTRAITS.flatMap((e) => [e.introduction, e.replique]),
    ];
    for (const t of tous) {
      expect(t).not.toMatch(/—|\\u/);
      expect(t).not.toMatch(/gratuit/i);
    }
    for (const t of Object.values(SUITE_THEME_T1[PHRASES])) expect(t.length).toBeLessThanOrEqual(28);
    expect(SUITE_THEME_T1[PHRASES]).toEqual({
      "phrases-droles-pour-la-machine-a-cafe-le-stand-up-du-bureau": "Pour lundi matin",
      "phrases-droles-pour-les-soirees": "Avant de sonner",
      "phrases-droles-pour-un-date": "En cas de blanc",
      "phrases-droles-pour-se-reconstruire-socialement": "Après l’hibernation",
    });
    expect(LETTRE_LIGNE_SOUS_BOUTON).toBe("Une lettre par mois, tu arrêtes quand tu veux.");
  });
});

describe("chantier 1 : rangées « suite du thème »", () => {
  it("table : phrases-droles seulement (meilleures-blagues pas avant le 23/12), 4 thèmes existants", () => {
    expect(Object.keys(SUITE_THEME_PAR_ARTICLE)).toEqual([PHRASES]);
    expect(Object.values(SUITE_THEME_PAR_ARTICLE[PHRASES])).toEqual(["boulot", "soirees", "dating", "autoderision"]);
    expect(suiteTheme(BLAGUES, "quelles-blagues-sortir-en-soiree")).toBeNull();
    expect(suiteTheme(PHRASES, "ancre-disparue")).toBeNull();
    expect(suiteTheme(PHRASES, null)).toBeNull();
  });

  it("phrases-droles : 4 rangées, texte, lien, nom accessible, avant le filet de fin de section", async () => {
    const { container } = render(await BlogArticlePage({ params: { slug: PHRASES } }));
    const rangees = Array.from(container.querySelectorAll<HTMLAnchorElement>("[data-blog-suite]"));
    expect(rangees.map((r) => [r.dataset.blogSuite, r.getAttribute("href")])).toEqual([
      ["phrases-droles-pour-la-machine-a-cafe-le-stand-up-du-bureau", "/vannes/theme/boulot"],
      ["phrases-droles-pour-les-soirees", "/vannes/theme/soirees"],
      ["phrases-droles-pour-un-date", "/vannes/theme/dating"],
      ["phrases-droles-pour-se-reconstruire-socialement", "/vannes/theme/autoderision"],
    ]);
    const attendus = [
      "Pour lundi matin D’autres blagues de boulot",
      "Avant de sonner D’autres blagues de soirée",
      "En cas de blanc D’autres blagues de dating",
      "Après l’hibernation D’autres blagues d’autodérision",
    ];
    for (const nom of attendus) expect(screen.getByRole("link", { name: nom })).toBeInTheDocument();
    for (const r of rangees) {
      // Section juste avant, filet juste après ; pas un encart (aucune mesure d'appel).
      expect(r.previousElementSibling?.hasAttribute("data-blog-section")).toBe(true);
      expect(r.nextElementSibling?.firstElementChild?.tagName).toBe("HR");
      expect(r.hasAttribute("data-blog-cta")).toBe(false);
      expect(r.className).toContain("border-border");
      expect(r.className).not.toContain("border-input");
      expect(r.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    }
    expect(rangees[0].className).toContain("mt-8");
    expect(rangees[1].className).toContain("mt-6");
    // Aucune rangée dans l'intro (sous la ligne de flottaison).
    const premiereSection = container.querySelector("[data-blog-section]")!;
    expect(premiereSection.querySelector("h2")).toBeNull();
    expect(premiereSection.nextElementSibling?.hasAttribute("data-blog-suite")).toBe(false);
  });

  it("autres articles (dont meilleures-blagues) : aucune rangée", async () => {
    for (const slug of [BLAGUES, "comment-avoir-de-la-repartie"]) {
      const { container, unmount } = render(await BlogArticlePage({ params: { slug } }));
      expect(container.querySelector("[data-blog-suite]")).toBeNull();
      unmount();
    }
  });

  it("mesure : zone « suite-theme », section = ancre du H2", () => {
    document.body.innerHTML = `<div data-blog-body><div data-blog-section><h2 id="x">X</h2><p><a id="l" href="/vannes/theme/soirees">l</a></p></div><a id="r" data-blog-suite="x" href="/vannes/theme/soirees"><span>r</span></a></div>`;
    expect(linkZone(document.getElementById("r") as HTMLAnchorElement)).toEqual({ zone: "suite-theme", section: "x" });
    expect(linkZone(document.getElementById("l") as HTMLAnchorElement)).toEqual({ zone: "section", section: "x" });
    document.body.innerHTML = "";
  });
});

describe("intouchables SEO de phrases-droles-conversations (P0 s11)", () => {
  const article = getArticleBySlug(PHRASES)!;

  it("empreinte figée : slug, title, extrait, métas, contenu Markdown, FAQ, dates, catégorie", () => {
    const empreinte = createHash("sha256")
      .update(
        JSON.stringify([
          article.slug,
          article.title,
          article.excerpt,
          article.metaTitle ?? null,
          article.metaDescription ?? null,
          article.content,
          article.faqs ?? [],
          article.date,
          article.updatedAt ?? null,
          article.category,
        ]),
      )
      .digest("hex");
    expect(empreinte).toBe(EMPREINTE_PHRASES);
  });

  it("rendu : H1, H2, liens et texte du corps identiques, seules les 4 rangées s'ajoutent", async () => {
    const { container } = render(await BlogArticlePage({ params: { slug: PHRASES } }));
    expect(normal(screen.getByRole("heading", { level: 1 }).textContent ?? "")).toBe(normal(article.title));
    const corps = container.querySelector("[data-blog-body]")!.cloneNode(true) as HTMLElement;
    const ajouts = corps.querySelectorAll("[data-blog-suite], [data-lettre], [data-demo-vanne]");
    expect(corps.querySelectorAll("[data-blog-suite]")).toHaveLength(4);
    ajouts.forEach((el) => el.remove());
    const reference = document.createElement("div");
    reference.innerHTML = renderMarkdownSections(article.content).map((s) => s.html).join("");
    expect(Array.from(corps.querySelectorAll("h2")).map((h) => `${h.id}|${h.textContent}`)).toEqual(
      Array.from(reference.querySelectorAll("h2")).map((h) => `${h.id}|${h.textContent}`),
    );
    expect(Array.from(corps.querySelectorAll("a")).map((a) => a.getAttribute("href"))).toEqual(
      Array.from(reference.querySelectorAll("a")).map((a) => a.getAttribute("href")),
    );
    expect(normal(corps.textContent ?? "").replace(/\s+/g, " ")).toBe(normal(reference.textContent ?? "").replace(/\s+/g, " "));
  });
});

describe("chantier 2 : règle des articles concernés", () => {
  it("CATALOGUE hors deux grands articles ; autres catégories non", () => {
    expect(LETTRE_BLOC_UNIQUE_EXCLUS).toEqual([BLAGUES, PHRASES]);
    expect(lettreBlocUniqueSurArticle("blagues-halloween-soiree-deguisee", "CATALOGUE")).toBe(true);
    expect(lettreBlocUniqueSurArticle(BLAGUES, "CATALOGUE")).toBe(false);
    expect(lettreBlocUniqueSurArticle(PHRASES, "CATALOGUE")).toBe(false);
    for (const c of ["CONTEXTE", "GUIDE", "REPARTIE", "", null, undefined]) expect(lettreBlocUniqueSurArticle("x", c)).toBe(false);
  });
});

describe("chantier 2 : placement vers 55 %", () => {
  const sections = (poids: number[]) => poids.map((weight, i) => ({ heading: i === 0 ? null : `S${i}`, weight }));
  const encart = (apresIndex: number): EncartPlacement => ({ apresIndex, position: "milieu-1", parcours: "repartie" });

  it("fin de section la plus proche de 55 %, dans la fenêtre 45 à 65 %", () => {
    // Fins de section : 10, 30, 47, 57, 70, 100 % : 3 (57 %) plutôt que 2 (47 %) ; 4 (70 %) hors fenêtre.
    expect(placerLettreUnique(sections([10, 20, 17, 10, 13, 30]), []).lettreApres).toBe(3);
  });

  it("hors fenêtre ou moins de 3 H2 : pas de bloc, encarts intacts", () => {
    expect(placerLettreUnique(sections([10, 80, 5, 5]), [encart(1)])).toEqual({ lettreApres: null, encarts: [encart(1)] });
    expect(placerLettreUnique(sections([10, 50, 40]), [])).toEqual({ lettreApres: null, encarts: [] });
  });

  it("préférence pour une section sans rangée « suite »", () => {
    // Fins : 10, 30, 54, 62, 90, 100 % ; la 2 (la plus proche) porte une rangée, la 3 reste dans la fenêtre.
    expect(placerLettreUnique(sections([10, 20, 24, 8, 28, 10]), [], new Set([2])).lettreApres).toBe(3);
  });

  it("une section complète au moins entre la lettre et l'encart", () => {
    // Fins : 10, 30, 50, 56, 64, 100 % : 3 (56 %) est le meilleur, l'encart en 2 le gêne, 4 (64 %) est libre.
    const s = sections([10, 20, 20, 6, 8, 36]);
    expect(placerLettreUnique(s, [encart(2)])).toEqual({ lettreApres: 4, encarts: [encart(2)] });
  });

  it("aucun candidat à distance : la lettre garde le meilleur, l'encart s'écarte (jamais deux appels d'affilée)", () => {
    // Fins : 10, 30, 50, 58, 100 % : candidats 3 (58 %) puis 2 (50 %), tous deux collés à l'encart en 2.
    const s = sections([10, 20, 20, 8, 42]);
    const { lettreApres, encarts } = placerLettreUnique(s, [encart(2)]);
    expect(lettreApres).toBe(3);
    expect(encarts).toEqual([encart(1)]);
  });
});

describe("chantier 2 : extrait du dernier numéro envoyé", () => {
  it("12/12/2026 : numéro 2 ; 20/11/2026 : numéro 1 (secours) ; avant le n°1 : rien", () => {
    expect(extraitDernierNumero(new Date("2026-12-12T10:00:00Z"))?.numero).toBe(2);
    expect(extraitDernierNumero(new Date("2026-11-20T10:00:00Z"))).toEqual(LETTRE_EXTRAITS[0]);
    expect(LETTRE_EXTRAITS[0].introduction).toBe("Dans le dernier numéro, en soirée, on te lance : « Alors, t'as perdu ta langue ? »");
    expect(extraitDernierNumero(new Date("2026-10-01T10:00:00Z"))).toBeNull();
  });

  it("dernier numéro parti sans extrait validé, ou réplique absente du corps : pas d'extrait (jamais inventé)", () => {
    const stock = [
      { numero: 1, envoiPrevu: "2026-11-05T08:00:00+01:00", corps: "« Réplique un. »" },
      { numero: 2, envoiPrevu: "2026-12-03T08:00:00+01:00", corps: "« Autre chose. »" },
    ];
    const extraits = [
      { numero: 1, introduction: "Intro un :", replique: "Réplique un." },
      { numero: 2, introduction: "Intro deux :", replique: "Réplique deux." },
    ];
    const now = new Date("2026-12-12T10:00:00Z");
    expect(extraitDernierNumero(now, stock, extraits)).toBeNull();
    expect(extraitDernierNumero(now, stock, extraits.slice(0, 1))).toBeNull();
    expect(extraitDernierNumero(new Date("2026-11-20T10:00:00Z"), stock, extraits)?.numero).toBe(1);
  });

  it("les répliques figurent mot pour mot dans numeros.json", () => {
    for (const e of LETTRE_EXTRAITS) {
      const date = e.numero === 1 ? "2026-11-20T10:00:00Z" : "2026-12-12T10:00:00Z";
      expect(extraitDernierNumero(new Date(date))).toEqual(e);
    }
  });
});

const CONTENU_CATALOGUE = ["Intro.", "## A", "x".repeat(100), "## B", "x".repeat(100), "## C", "x".repeat(150), "## D", "x".repeat(150), "## E", "x".repeat(200)].join("\n\n");
const nav = { cluster: undefined, nextArticle: null, prevArticle: null, relatedArticles: [] };
const articleCatalogue = (slug: string) => ({
  slug,
  title: "Blagues d'Halloween",
  excerpt: "Vannes",
  content: CONTENU_CATALOGUE,
  date: "2026-10-05",
  readingTime: "4 min",
  category: "CATALOGUE",
});

describe("chantier 2 : bloc unique rendu", () => {
  it("article CATALOGUE en base : un seul bloc, structure, textes, sans case, offre en contour, rien en bas", () => {
    const { container } = render(<BlogArticleView article={articleCatalogue("blagues-halloween-soiree-deguisee")} navigation={nav} />);
    const blocs = container.querySelectorAll<HTMLElement>("[data-lettre]");
    expect(blocs).toHaveLength(1);
    const bloc = blocs[0];
    expect(bloc.dataset.blogLettrePosition).toBe("milieu");
    expect(bloc.dataset.lettreVariante).toBe("extrait-v2");
    expect(bloc.hasAttribute("data-masque-abonne")).toBe(true);
    expect(bloc.querySelector("[data-blog-cta], [data-blog-cta-position]")).toBeNull();
    // Dans le corps, après une section H2.
    expect(container.querySelector("[data-blog-body]")!.contains(bloc)).toBe(true);
    const texte = normal(bloc.textContent ?? "");
    for (const t of [LETTRE_BLOC_UNIQUE.titre, LETTRE_BLOC_UNIQUE.accroche, LETTRE_EXTRAITS[1].introduction, LETTRE_EXTRAITS[1].replique, LETTRE_LIGNE_SOUS_BOUTON]) {
      expect(texte).toContain(normal(t));
    }
    expect(bloc.querySelector("figure figcaption")).not.toBeNull();
    expect(bloc.querySelector('input[type="checkbox"]')).toBeNull();
    expect(bloc.querySelector('input[name="formule"]')?.getAttribute("value")).toBe("ligne");
    expect(within(bloc).getByRole("link", { name: "Confidentialité" }).getAttribute("href")).toBe("/confidentialite#lettre");
    expect(within(bloc).getByRole("button", { name: "Envoie-moi la lettre" }).className).toMatch(/border/);
    expect(texte).not.toMatch(/gratuit|—/i);
    // Plus de lettre de fin ni de lettre du bas ; l'offre payante reste en contour.
    const payant = container.querySelector<HTMLAnchorElement>('[data-blog-cta="abonnement"]');
    if (payant) expect(payant.className).toMatch(/bg-transparent/);
  });

  it("mesure : variante extrait-v2 sur lettre-vu et blog-lettre-vu ; envoi en formule ligne", async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true }) });
    (global as unknown as { fetch: jest.Mock }).fetch = fetchMock;
    const { container } = render(<BlogArticleView article={articleCatalogue("blagues-halloween-soiree-deguisee")} navigation={nav} />);
    act(() => rendreVisible(container.querySelector("[data-lettre]")!));
    const slug = "blagues-halloween-soiree-deguisee";
    expect(track).toHaveBeenCalledWith("lettre-vu", { emplacement: "article", slug, position: "milieu", variante: "extrait-v2" });
    expect(track).toHaveBeenCalledWith("blog-lettre-vu", { slug, position: "milieu", variante: "extrait-v2" });
    const champ = screen.getByLabelText("Ton adresse e-mail");
    fireEvent.change(champ, { target: { value: "pas-une-adresse" } });
    fireEvent.submit(champ.closest("form")!);
    expect(track).toHaveBeenCalledWith("lettre-echec", { emplacement: "article", raison: "email-local" });
    fireEvent.change(champ, { target: { value: "yanis@exemple.fr" } });
    await act(async () => {
      fireEvent.submit(champ.closest("form")!);
    });
    expect(track).toHaveBeenCalledWith("lettre-envoi", { emplacement: "article", slug, position: "milieu", variante: "extrait-v2" });
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ email: "yanis@exemple.fr", consent: true, formule: "ligne", slug });
  });

  it("Premium connecté : aucun bloc", () => {
    mockSession = { data: { user: { email: "p@x.fr", plan: "PREMIUM" } }, status: "authenticated" };
    const { container } = render(<BlogArticleView article={articleCatalogue("x-catalogue")} navigation={nav} />);
    expect(container.querySelector("[data-lettre]")).toBeNull();
  });

  it("deux grands articles et autres catégories : dispositif inchangé (pas de bloc unique)", async () => {
    for (const slug of [BLAGUES, PHRASES]) {
      const { container, unmount } = render(await BlogArticlePage({ params: { slug } }));
      expect(Array.from(container.querySelectorAll<HTMLElement>("[data-lettre]")).map((b) => b.dataset.blogLettrePosition)).toEqual(["milieu", "fin"]);
      expect(container.querySelector("[data-lettre-variante]")).toBeNull();
      unmount();
    }
    const { container } = render(await BlogArticlePage({ params: { slug: "comment-faire-rire-une-fille" } }));
    const blocs = container.querySelectorAll<HTMLElement>("[data-lettre]");
    expect(blocs).toHaveLength(1);
    expect(blocs[0].hasAttribute("data-blog-lettre-position")).toBe(false);
    expect(container.querySelector("[data-lettre-variante]")).toBeNull();
  });
});

describe("chantier 1 : pages thème, module « autres thèmes »", () => {
  it("liste curatée, sans le thème courant, ni couple ni gaming", () => {
    expect(autresThemes("soirees")).toEqual(["boulot", "dating", "famille"]);
    expect(autresThemes("boulot")).toEqual(["soirees", "dating", "famille"]);
    expect(autresThemes("couple")).toEqual(["soirees", "boulot", "dating"]);
    for (const t of ["boulot", "couple", "dating", "soirees", "famille", "gaming", "autoderision"]) {
      expect(autresThemes(t)).toHaveLength(3);
      expect(autresThemes(t)).not.toContain(t);
    }
  });

  it("rendu : étiquette, nav en pastilles, sans titre ; mesure des clics", async () => {
    mockThemePage.mockResolvedValue({ items: [{ id: "cmjoke00001", content: "Setup A" }], total: 1, totalPages: 1 });
    render(await VannesThemePage({ params: { slug: "soirees" }, searchParams: {} }));
    const nav = screen.getByRole("navigation", { name: "Autres thèmes de vannes" });
    expect(within(nav).getAllByRole("link").map((l) => l.getAttribute("href"))).toEqual([
      "/vannes/theme/boulot",
      "/vannes/theme/dating",
      "/vannes/theme/famille",
    ]);
    expect(within(nav).queryByRole("heading")).toBeNull();
    expect(screen.getByText(AUTRES_THEMES_ETIQUETTE).tagName).toBe("P");
    fireEvent.click(within(nav).getByRole("link", { name: "Dating" }));
    expect(track).toHaveBeenCalledWith("theme-suite-clic", { theme: "soirees", cible: "dating" });
    fireEvent.click(screen.getByRole("link", { name: "Voir toutes les vannes" }));
    expect(track).toHaveBeenCalledWith("theme-suite-clic", { theme: "soirees", cible: "vannes" });
    fireEvent.click(screen.getByText("Setup A"));
    expect(track).toHaveBeenCalledWith("theme-fiche-clic", { theme: "soirees" });
  });

  it("base indisponible : module affiché quand même", async () => {
    mockThemePage.mockResolvedValue(null);
    render(await VannesThemePage({ params: { slug: "boulot" }, searchParams: {} }));
    expect(screen.getByRole("navigation", { name: "Autres thèmes de vannes" })).toBeInTheDocument();
  });
});

/** Empreinte calculée sur HEAD 65147f7d (avant les chantiers) : tout changement des intouchables la casse. */
const EMPREINTE_PHRASES = "e5da20971c405795c12504397af66b5aa7afffaa8a2e0bf6936b173e884064c7";
