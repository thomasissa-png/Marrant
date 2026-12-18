/**
 * Offre à 1,99 € placée tôt (18/12/2026, spec docs/ux/offre-tot-articles-v3-2026-12-18.md) :
 * l'encart du milieu porte l'offre sur les seuls articles de OFFRE_TOT_SLUGS (accroches relues),
 * quand la fiche offerte du mois a un `apercu`. Tous les autres articles gardent l'encart actuel, à l'identique.
 */
import fs from "fs";
import path from "path";
import { render } from "@testing-library/react";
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
// `citation-drole` est un article en base : contenu de substitution à 5 H2 (le placement de l'encart, lui, est réel).
jest.mock("@/lib/prisma", () => {
  const phrase = "Une phrase de section assez longue pour peser dans le calcul du placement. ";
  const contenu = ["Intro.", ...[1, 2, 3, 4, 5].map((i) => `## Section ${i}\n\n${phrase.repeat(4)}`)].join("\n\n");
  const enBase = {
    slug: "citation-drole",
    title: "Citations drôles",
    metaTitle: null,
    metaDescription: null,
    excerpt: "Extrait.",
    content: contenu,
    category: "REPARTIE",
    readingTime: 5,
    isPublished: true,
    publishedAt: new Date("2026-01-01T00:00:00Z"),
    createdAt: new Date("2026-01-01T00:00:00Z"),
    updatedAt: new Date("2026-01-01T00:00:00Z"),
  };
  return {
    prisma: {
      blogArticle: {
        findMany: jest.fn().mockResolvedValue([]),
        findUnique: jest.fn(({ where }: { where: { slug: string } }) => Promise.resolve(where.slug === enBase.slug ? enBase : null)),
      },
    },
  };
});

// Carnet de janvier 2027 réel (fiche offerte 2027-01-06 avec `apercu`), daté du 05/01/2027.
// `offreActive` à false : aucun aperçu, donc le rendu d'avant la fonctionnalité (encart DemoVanne).
const mockEtat = { offreActive: true };
jest.mock("@/lib/carnet", () => {
  const actual = jest.requireActual<typeof import("@/lib/carnet")>("@/lib/carnet");
  const lire = (f: string): unknown =>
    JSON.parse(jest.requireActual<typeof import("fs")>("fs").readFileSync(jest.requireActual<typeof import("path")>("path").join(__dirname, "..", "..", "data", "carnet", f), "utf8"));
  const carnets = actual.parseCarnets(["2026-12.json", "2027-01.json"].map(lire));
  const LE_5_JANVIER = new Date("2027-01-05T10:00:00Z");
  return {
    ...actual,
    getCarnetDemo: () => actual.getCarnetDemo(carnets, LE_5_JANVIER),
    getCarnetApercu: () => (mockEtat.offreActive ? actual.getCarnetApercu(carnets, LE_5_JANVIER) : null),
  };
});

import BlogArticlePage from "@/app/(dashboard)/blog/[slug]/page";
import { offreTotPour } from "@/components/blog/offre-tot";
import { OFFRE_TOT, OFFRE_TOT_ACCROCHE_MAX, OFFRE_TOT_SLUGS } from "@/config/textes/offre-tot";
import { REASSURANCE_UNIQUE } from "@/config/textes/offre";
import { CARNET_APERCU_FIN, CARNET_APERCU_MAX, ficheOfferte, getCarnetApercu as getCarnetApercuMock, parseCarnets } from "@/lib/carnet";
import { normalise } from "../helpers/texte-normalise";
import { envNeutre } from "../helpers/env-neutre";

envNeutre("STRIPE_PREMIUM_ANNUAL_PRICE_ID", "NEXTAUTH_URL");

const DATA = path.join(__dirname, "..", "..", "data", "carnet");
const APERCU_JANVIER =
  "Ton père sur l’escabeau pour décrocher l’étoile du sapin : « Tu me tiens l’escabeau, hein ? Je te fais confiance. » Tu réponds quoi ?";
const APERCU_DECEMBRE =
  "Sur le trottoir, un ami pas vu depuis des mois te serre l’épaule en repartant : « On se voit avant les fêtes, hein ? » Tu réponds quoi ?";
const ACCROCHES = {
  "repondre-moqueries-avec-humour": "Tout ouvrir et t’entraîner à répondre quand on te chambre",
  "exercices-developper-humour": "Tout ouvrir et t’entraîner à faire rire pour de vrai",
  "citation-drole": "Tout ouvrir et t’entraîner à trouver tes propres répliques",
} as const;

async function rendre(slug: string, offreActive: boolean) {
  mockEtat.offreActive = offreActive;
  return render(await BlogArticlePage({ params: { slug } }));
}

afterEach(() => {
  mockEtat.offreActive = true;
});

describe("ciblage", () => {
  it("liste explicite de 3 slugs ; textes relus mot pour mot, apostrophe typographique", () => {
    expect([...OFFRE_TOT_SLUGS]).toEqual(["repondre-moqueries-avec-humour", "exercices-developper-humour", "citation-drole"]);
    expect(OFFRE_TOT.accroches).toEqual(ACCROCHES);
    for (const a of Object.values(OFFRE_TOT.accroches)) {
      expect(a!.length).toBeLessThanOrEqual(OFFRE_TOT_ACCROCHE_MAX);
      expect(a).not.toContain("'");
    }
    expect(OFFRE_TOT.etiquette).toBe("Le carnet du mois");
    expect(OFFRE_TOT.lien).toBe("Voir la réplique et l’exercice");
    expect(OFFRE_TOT.lien.length).toBeLessThanOrEqual(30);
    expect(OFFRE_TOT.etiquette.length).toBeLessThanOrEqual(20);
  });

  it("offreTotPour : rien hors liste, rien sans aperçu", () => {
    const apercu = getCarnetApercuMock()!;
    expect(apercu).toEqual({ mois: "2027-01", ficheId: "2027-01-06", apercu: APERCU_JANVIER });
    expect(offreTotPour("meilleures-blagues-droles-2026", apercu)).toBeNull();
    expect(offreTotPour("phrases-droles-conversations", apercu)).toBeNull();
    expect(offreTotPour("citation-drole", null)).toBeNull();
    expect(offreTotPour("repondre-moqueries-avec-humour", null)).toBeNull();
    expect(offreTotPour("repondre-moqueries-avec-humour", apercu)?.slug).toBe("repondre-moqueries-avec-humour");
  });
});

describe.each(OFFRE_TOT_SLUGS.map((slug) => [slug]))("%s : l'encart du milieu porte l'offre", (slug) => {
  it("5 lignes dans l'ordre, liens et mesure, marges, aucun titre, plus de DemoVanne", async () => {
    const { container } = await rendre(slug, true);
    expect(container.querySelector("[data-demo-vanne]")).toBeNull();
    const blocs = container.querySelectorAll<HTMLElement>("[data-blog-body] [data-offre-tot]");
    expect(blocs).toHaveLength(1);
    const bloc = blocs[0];
    expect(bloc.tagName).toBe("ASIDE");
    expect(bloc.dataset.blogCtaPosition).toBe("offre-tot");
    expect(bloc.dataset.blogCtaFiche).toBe("2027-01-06");
    // Spec v3 §1 : `mt-16 mb-8` sur le seul emplacement de repondre-moqueries, `my-8` ailleurs.
    if (slug === "repondre-moqueries-avec-humour") {
      expect(bloc.className).toContain("mt-16");
      expect(bloc.className).toContain("mb-8");
      expect(bloc.className).not.toContain("my-8");
    } else {
      expect(bloc.className).toContain("my-8");
      expect(bloc.className).not.toContain("mt-16");
    }
    expect(bloc.querySelector("h1, h2, h3, h4")).toBeNull();
    const etiquette = document.getElementById(bloc.getAttribute("aria-labelledby")!)!;
    expect(normalise(etiquette.textContent ?? "")).toBe("Le carnet du mois");

    const textes = [...bloc.querySelectorAll("p, a")].map((el) => normalise(el.textContent ?? ""));
    expect(textes).toEqual([
      "Le carnet du mois",
      ACCROCHES[slug],
      normalise(OFFRE_TOT.bouton),
      REASSURANCE_UNIQUE,
      APERCU_JANVIER,
      "Voir la réplique et l’exercice",
    ]);
    // Notation @design du 18/12 : accroche en 18/28 sous 400 px (2 lignes à 360 px), 20/28 au-dessus.
    const accroche = [...bloc.querySelectorAll("p")][1];
    expect(accroche.className).toContain("text-xl");
    expect(accroche.className).toContain("max-[399px]:text-lg");
    expect(accroche.className).toContain("leading-7");

    const bouton = bloc.querySelector<HTMLAnchorElement>('[data-blog-cta="abonnement"]')!;
    expect(bouton.getAttribute("href")).toBe(`/abonnement?src=blog-offre-tot-${slug}`);
    expect(bouton.className).toContain("bg-accent-secondary-hover");
    expect(bouton.className).not.toContain("bg-accent-primary");
    const lien = bloc.querySelector<HTMLAnchorElement>('[data-blog-cta="demo-fiche"]')!;
    expect(lien.getAttribute("href")).toBe(`/carnet?src=blog-offre-tot-fiche-${slug}#fiche-2027-01-06`);
    expect(bloc.querySelectorAll("a")).toHaveLength(2);
  });

  it("corps de l'article et bloc de fin identiques au rendu sans offre (seul l'encart change)", async () => {
    const sections = (c: HTMLElement) => [...c.querySelectorAll("[data-blog-section]")].map((s) => s.innerHTML);
    const fin = (c: HTMLElement) => c.querySelector("[data-blog-bloc-fin]")!.outerHTML;
    const avec = await rendre(slug, true);
    const corpsAvec = sections(avec.container);
    const finAvec = fin(avec.container);
    const titreAvec = avec.container.querySelector("h1")!.outerHTML;
    avec.unmount();
    const sans = await rendre(slug, false);
    expect(sans.container.querySelector("[data-offre-tot]")).toBeNull();
    expect(sans.container.querySelector("[data-demo-vanne]")).not.toBeNull();
    expect(sections(sans.container)).toEqual(corpsAvec);
    expect(fin(sans.container)).toBe(finAvec);
    expect(sans.container.querySelector("h1")!.outerHTML).toBe(titreAvec);
  });
});

describe("abonné Premium connecté", () => {
  it("ni offre ni vide : le bloc n'est pas rendu", async () => {
    (useSession as jest.Mock).mockReturnValue({ data: { user: { plan: "PREMIUM" } }, status: "authenticated" });
    // Bloc de fin abonné : `useParcoursAReprendre` interroge /api/user/progress.
    const fetchAvant = global.fetch;
    global.fetch = jest.fn(() => Promise.resolve({ ok: false } as Response));
    try {
      const { container } = await rendre("repondre-moqueries-avec-humour", true);
      expect(container.querySelector("[data-offre-tot]")).toBeNull();
      expect(container.querySelector("[data-demo-vanne]")).toBeNull();
    } finally {
      global.fetch = fetchAvant;
      (useSession as jest.Mock).mockReturnValue({ data: null, status: "unauthenticated" });
    }
  });
});

describe("articles non ciblés : encart actuel à l'identique", () => {
  it.each(["meilleures-blagues-droles-2026", "phrases-droles-conversations", "comment-devenir-drole"])("%s : même HTML avec ou sans aperçu au carnet, encart DemoVanne", async (slug) => {
    const avec = await rendre(slug, true);
    const htmlAvec = avec.container.innerHTML;
    expect(avec.container.querySelector("[data-offre-tot]")).toBeNull();
    expect(avec.container.querySelector("[data-blog-body] [data-demo-vanne]")).not.toBeNull();
    avec.unmount();
    const sans = await rendre(slug, false);
    expect(sans.container.innerHTML).toBe(htmlAvec);
  });
});

describe("champ `apercu` des fiches du carnet", () => {
  const fichiers = fs.readdirSync(DATA).filter((f) => /^\d{4}-\d{2}\.json$/.test(f));
  const carnets = parseCarnets(fichiers.map((f) => JSON.parse(fs.readFileSync(path.join(DATA, f), "utf8"))));

  it("tous les fichiers passent le schéma", () => {
    expect(carnets).toHaveLength(fichiers.length);
  });

  it("fiche offerte avec aperçu : terminé par « Tu réponds quoi ? », 140 caractères au plus ; jamais sur une autre fiche", () => {
    for (const carnet of carnets) {
      const offerte = ficheOfferte(carnet);
      for (const fiche of carnet.fiches) if (fiche !== offerte) expect(fiche.apercu).toBeUndefined();
      if (offerte.apercu === undefined) continue;
      expect(offerte.apercu.endsWith(CARNET_APERCU_FIN)).toBe(true);
      expect(offerte.apercu.length).toBeLessThanOrEqual(CARNET_APERCU_MAX);
    }
  });

  it("décembre 2026 et janvier 2027 : aperçus relus, mot pour mot", () => {
    expect(ficheOfferte(carnets.find((c) => c.mois === "2027-01")!).apercu).toBe(APERCU_JANVIER);
    expect(ficheOfferte(carnets.find((c) => c.mois === "2026-12")!).apercu).toBe(APERCU_DECEMBRE);
  });

  it("getCarnetApercu : aperçu du mois de Paris, null sans aperçu ou si non conforme", () => {
    const actual = jest.requireActual<typeof import("@/lib/carnet")>("@/lib/carnet");
    expect(actual.getCarnetApercu(carnets, new Date("2026-12-18T10:00:00Z"))).toEqual({
      mois: "2026-12",
      ficheId: "2026-12-01",
      apercu: APERCU_DECEMBRE,
    });
    const novembre = carnets.filter((c) => c.mois === "2026-11");
    expect(actual.getCarnetApercu(novembre, new Date("2026-11-18T10:00:00Z"))).toBeNull();
    const janvier = carnets.find((c) => c.mois === "2027-01")!;
    const trop = { ...janvier, fiches: janvier.fiches.map((f) => (f.offerte ? { ...f, apercu: `${"x".repeat(140)} ?` } : f)) };
    expect(actual.getCarnetApercu([trop], new Date("2027-01-05T10:00:00Z"))).toBeNull();
    const sansQuestion = { ...janvier, fiches: janvier.fiches.map((f) => (f.offerte ? { ...f, apercu: "Ton père sur l'escabeau." } : f)) };
    expect(actual.getCarnetApercu([sansQuestion], new Date("2027-01-05T10:00:00Z"))).toBeNull();
  });
});
