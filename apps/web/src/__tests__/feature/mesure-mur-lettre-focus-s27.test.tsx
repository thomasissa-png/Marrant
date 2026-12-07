/**
 * s27 (plan conversion du 07/12, chantier 0) : mesure seulement, aucun changement visible.
 * - `mur-vu` part quand le mur est RÉELLEMENT à l'écran (IntersectionObserver, 50 %), une seule fois,
 *   plus au montage de la liste (le mur des listes est sous 10 cartes, environ 3 000 px plus bas) ;
 * - `lettre-focus` part au premier focus du champ e-mail, une seule fois par bloc, sans l'adresse ;
 * - `lettre-vu`, `blog-lettre-vu`, `lettre-envoi`, `blog-lettre-envoi`, `lettre-echec` inchangés.
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { useMurVu } from "@/components/premium/use-mur-vu";
import { MurListe } from "@/components/premium/mur-liste";
import { LockedStepPreview, ValidationWall } from "@/components/parcours/step-blocks";
import { LettreInscription } from "@/components/lettre/lettre-inscription";
import { TEXTES_LETTRE } from "@/config/textes/lettre-s21";
import { NBSP } from "@/lib/fr-typo";
import type { Step } from "@/components/parcours/parcours-types";
import { installerFauxObservateur, observes, retirerFauxObservateur, voir, voirTout } from "../helpers/faux-observateur";

jest.mock("@/config/lettre", () => ({
  ...jest.requireActual("@/config/lettre"),
  LETTRE_INSCRIPTIONS_OUVERTES: true,
}));
jest.mock("next-auth/react", () => ({
  useSession: () => ({ data: null, status: "unauthenticated" }),
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/",
}));

const track = jest.fn();
const appels = (nom: string) => track.mock.calls.filter(([n]) => n === nom);
const LABEL = TEXTES_LETTRE.formulaire.label.split(NBSP).join(" ");

beforeEach(() => {
  track.mockClear();
  window.sessionStorage.clear();
  window.localStorage.clear();
  (window as unknown as { umami: { track: jest.Mock } }).umami = { track };
  installerFauxObservateur();
});
afterEach(() => retirerFauxObservateur());

function ListeAvecMur({ visible }: { visible: boolean }) {
  useMurVu(visible, "conseils");
  return visible ? <MurListe liste="conseils" /> : null;
}

const STEP = {
  id: "s2",
  order: 2,
  dayNumber: 2,
  tip: { id: "t2", title: "Titre", content: "", category: "", difficulty: "", example: "", exercise: "" },
  moduleDetail: "Ce que l'étape apprend.",
} as Step;

describe("REGRESSION: mur-vu à la visibilité, plus au montage (s27 chantier 0)", () => {
  // REGRESSION: mur-vu partait au montage de la liste, même mur jamais vu (3 000 px plus bas).
  it("mur de liste hors écran : aucun mur-vu ; visible à 50 % : un seul, mêmes propriétés", () => {
    const { container, rerender } = render(<ListeAvecMur visible />);
    const mur = container.querySelector('[data-mur-liste="conseils"]')!;
    expect(appels("mur-vu")).toHaveLength(0);
    voir(mur, 0);
    voir(mur, 0.25);
    expect(appels("mur-vu")).toHaveLength(0);
    voir(mur, 0.5);
    voir(mur, 1);
    rerender(<ListeAvecMur visible />);
    voirTout(1);
    expect(appels("mur-vu")).toEqual([["mur-vu", { type: "conseils", src: "conseils" }]]);
  });

  // REGRESSION: mur pas encore rendu (liste non limitée) : rien n'est observé, rien n'est envoyé.
  it("mur non rendu : rien n'est observé", () => {
    render(<ListeAvecMur visible={false} />);
    expect(observes).toHaveLength(0);
    voirTout(1);
    expect(appels("mur-vu")).toHaveLength(0);
  });

  // REGRESSION: sans IntersectionObserver, plus d'envoi « à l'aveugle » au montage.
  it("sans IntersectionObserver : aucun mur-vu", () => {
    retirerFauxObservateur();
    render(<ListeAvecMur visible />);
    expect(appels("mur-vu")).toHaveLength(0);
  });

  // REGRESSION: mur de grande hauteur (plus de deux écrans) : compte dès qu'il couvre la moitié de l'écran.
  it("mur plus haut que l'écran : compte dès qu'il couvre la moitié de la hauteur d'écran", () => {
    const { container } = render(<ListeAvecMur visible />);
    const mur = container.querySelector('[data-mur-liste="conseils"]')!;
    const { rappel } = observes.find((o) => o.element === mur)!;
    const demiEcran = window.innerHeight * 0.5;
    rappel([{ isIntersecting: true, intersectionRatio: 0.3, intersectionRect: { height: demiEcran } as DOMRectReadOnly }]);
    expect(appels("mur-vu")).toHaveLength(1);
  });

  it("aperçu d'étape verrouillée : mur-vu à l'écran seulement, une fois, avec l'étape", () => {
    const { container } = render(<LockedStepPreview step={STEP} slug="machine-a-cafe" />);
    expect(appels("mur-vu")).toHaveLength(0);
    voir(container.firstElementChild!, 1);
    voir(container.firstElementChild!, 1);
    expect(appels("mur-vu")).toEqual([["mur-vu", { type: "parcours-etape", src: "machine-a-cafe", etape: 2 }]]);
  });

  it("mur de fin d'étape 1 : variante courte puis mur complet, le nouveau bloc est observé, un seul envoi", () => {
    const { container, rerender } = render(<ValidationWall slug="confiance" href="/abonnement" quizPending />);
    expect(appels("mur-vu")).toHaveLength(0);
    rerender(<ValidationWall slug="confiance" href="/abonnement" />);
    const complet = container.querySelector("[data-fin-etape-1]")!;
    expect(observes.some((o) => o.element === complet && !o.observateur.deconnecte)).toBe(true);
    voir(complet, 0.1);
    expect(appels("mur-vu")).toHaveLength(0);
    voir(complet, 0.6);
    voirTout(1);
    expect(appels("mur-vu")).toEqual([["mur-vu", { type: "parcours-validation", src: "confiance", etape: 1 }]]);
  });
});

describe("REGRESSION: lettre-focus, une fois par bloc (s27 chantier 0)", () => {
  // REGRESSION: rien ne séparait « jamais commencé » de « commencé puis abandonné ».
  it("article : un seul lettre-focus après plusieurs focus, emplacement + slug + position, jamais l'adresse", () => {
    render(<LettreInscription emplacement="article" slug="blagues" positionBlog="milieu" />);
    const champ = screen.getByLabelText(LABEL);
    fireEvent.focus(champ);
    fireEvent.change(champ, { target: { value: "alex@exemple.fr" } });
    fireEvent.blur(champ);
    fireEvent.focus(champ);
    fireEvent.focus(champ);
    expect(appels("lettre-focus")).toEqual([["lettre-focus", { emplacement: "article", slug: "blagues", position: "milieu" }]]);
    expect(JSON.stringify(track.mock.calls)).not.toContain("exemple.fr");
  });

  it("deux blocs sur la même page : un lettre-focus par bloc", () => {
    render(
      <>
        <LettreInscription emplacement="article" slug="blagues" positionBlog="milieu" />
        <LettreInscription emplacement="article" slug="blagues" positionBlog="fin" />
      </>,
    );
    const champs = screen.getAllByLabelText(LABEL);
    champs.forEach((c) => {
      fireEvent.focus(c);
      fireEvent.focus(c);
    });
    expect(appels("lettre-focus").map(([, d]) => d)).toEqual([
      { emplacement: "article", slug: "blagues", position: "milieu" },
      { emplacement: "article", slug: "blagues", position: "fin" },
    ]);
  });

  it("page /lettre et quiz : emplacement seul (pas de slug ni de position, pas de profil)", () => {
    render(<LettreInscription emplacement="page" titreId="t" />);
    fireEvent.focus(screen.getByLabelText(LABEL));
    expect(appels("lettre-focus")).toEqual([["lettre-focus", { emplacement: "page" }]]);
    track.mockClear();
    render(<LettreInscription emplacement="quiz" profil="taquin" />);
    fireEvent.focus(screen.getAllByLabelText(LABEL)[1]);
    expect(appels("lettre-focus")).toEqual([["lettre-focus", { emplacement: "quiz" }]]);
  });

  it("parcours (ligne repliée) : le dépliage donne le focus au champ, un seul lettre-focus", () => {
    render(<LettreInscription emplacement="parcours" slug="confiance" repliee="Recevoir la lettre" />);
    expect(appels("lettre-focus")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Recevoir la lettre" }));
    fireEvent.focus(screen.getByLabelText(LABEL));
    expect(appels("lettre-focus")).toEqual([["lettre-focus", { emplacement: "parcours", slug: "confiance" }]]);
  });

  // REGRESSION: les événements existants de la lettre ne changent pas.
  it("lettre-vu, blog-lettre-vu, lettre-echec, lettre-envoi, blog-lettre-envoi inchangés", () => {
    const fetchMock = jest.fn(() => new Promise(() => {}));
    (global as unknown as { fetch: unknown }).fetch = fetchMock;
    const { container } = render(<LettreInscription emplacement="article" slug="blagues" positionBlog="fin" />);
    voir(container.querySelector("section")!, 0.6);
    expect(appels("lettre-vu")).toEqual([["lettre-vu", { emplacement: "article", slug: "blagues", position: "fin" }]]);
    expect(appels("blog-lettre-vu")).toEqual([["blog-lettre-vu", { slug: "blagues", position: "fin" }]]);
    const champ = screen.getByLabelText(LABEL);
    fireEvent.submit(champ.closest("form")!);
    expect(appels("lettre-echec")).toEqual([["lettre-echec", { emplacement: "article", raison: "email" }]]);
    fireEvent.change(champ, { target: { value: "alex@exemple.fr" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.submit(champ.closest("form")!);
    expect(appels("lettre-envoi")).toEqual([["lettre-envoi", { emplacement: "article", slug: "blagues", position: "fin" }]]);
    expect(appels("blog-lettre-envoi")).toEqual([["blog-lettre-envoi", { slug: "blagues", position: "fin" }]]);
  });
});
