import { render, screen, waitFor } from "@testing-library/react";
import { FIN_ETAPE_1 } from "@/config/textes/cta-pages";
import userEvent from "@testing-library/user-event";
import { ParcoursDetail } from "@/components/parcours/parcours-detail";
import { useUserStore } from "@/stores/user-store";
import { avecOuSansGluon, courbe, lie } from "../helpers/texte-normalise";
import { installerFauxObservateur, retirerFauxObservateur, voirTout } from "../helpers/faux-observateur";

// Mock progress bar
jest.mock("@/components/ui/progress-bar", () => ({
  ProgressBar: (props: Record<string, unknown>) => (
    <div data-testid="progress-bar" data-value={props.value} data-max={props.max} data-label={props.label} />
  ),
}));

const mockPush = jest.fn();

jest.mock("next-auth/react", () => ({
  useSession: () => ({ data: null, status: "unauthenticated" }),
  signIn: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush, refresh: jest.fn() }),
}));

const mockTrack = jest.fn();
jest.mock("@/lib/umami", () => ({ trackUmami: (...args: unknown[]) => mockTrack(...args) }));
// s24 mesure (lot 0) : signal « étape 2+ réellement affichée » (définition §5.2).
const mockSignal = jest.fn();
jest.mock("@/lib/mesure/signal-acces", () => ({ signalerAcces: (...args: unknown[]) => mockSignal(...args) }));

// Build a mock API response based on the enriched seed structure
const mockPathData = {
  path: {
    id: "seed-machine-a-cafe",
    title: "Parcours Machine à Café",
    description: "Tu veux avoir des anecdotes",
    slug: "machine-a-cafe",
    duration: "3 semaines",
    difficulty: "DEBUTANT",
    icon: "☕",
    nextParcours: "repartie",
    nextParcoursReason: "Tu maîtrises les vannes. Passe à la répartie.",
    personaTagline: "Idéal si tu travailles en équipe",
    testimonial: "« Avant je restais muette à la machine à café. »",
    steps: [
      {
        id: "step-1",
        order: 1,
        dayNumber: 3,
        tip: {
          id: "tip-1",
          title: "Vannes courtes",
          content: "Apprends les one-liners.",
          category: "GENERAL",
          difficulty: "DEBUTANT",
          example: "Mon patron m'a dit...",
          exercise: "DÉFI : Mémorise 3 vannes",
        },
        moduleTitle: "Vannes courtes et mémorisables",
        moduleDetail: "Apprends à retenir et placer des one-liners.",
        moduleFormat: "Conseil technique + vannes à pratiquer + vidéo + quiz",
        moduleXp: 50,
        why: "Le terrain de jeu de Sophie : la pause café.",
        free: true,
        jokeIds: [7, 83, 41],
        videos: [
          {
            youtubeId: "GKJKPlf6EqA",
            artist: "Paul Séré",
            title: "Les relations amoureuses",
            why: "One-liners enchaînés.",
          },
        ],
        quiz: [
          {
            question: "Quelle est la clé d'une bonne vanne ?",
            options: [
              "La longueur du setup",
              "La surprise de la chute",
              "Parler fort",
              "Rire soi-même",
            ],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "step-2",
        order: 2,
        dayNumber: 10,
        tip: {
          id: "tip-2",
          title: "Timing",
          content: "Le timing social.",
          category: "TIMING",
          difficulty: "DEBUTANT",
          example: "",
          exercise: "",
        },
        moduleTitle: "L'art du timing social",
        moduleDetail: "Quand placer ta blague.",
        moduleFormat: "Conseil technique + vidéo d'analyse + quiz",
        moduleXp: 75,
        why: "Sophie sait quoi dire mais pas QUAND.",
        free: false,
        jokeIds: [75, 172],
        videos: [],
        quiz: [],
      },
    ],
  },
  userProgress: null,
};

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => mockPathData,
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  (global.fetch as jest.Mock).mockRestore?.();
  retirerFauxObservateur();
});

describe("ParcoursDetail — enriched content", () => {
  it("renders loading skeleton then shows parcours title", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Parcours Machine à Café");
    });
  });

  it("shows personaTagline and testimonial", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText(/Idéal si tu travailles en équipe/)).toBeInTheDocument();
      expect(screen.getByText(/muette à la machine à café/)).toBeInTheDocument();
    });
  });

  it("shows XP from seed (not hardcoded +20)", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText("+50 XP")).toBeInTheDocument();
      expect(screen.getByText("+75 XP")).toBeInTheDocument();
    });
  });

  it("visiteur : l'offre des étapes 2+ remplace la barre (s17 QA-13)", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText("Étape 1 gratuite, la suite avec Premium")).toBeInTheDocument();
    });
  });

  it("shows moduleTitle instead of tip.title in step header", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText("Vannes courtes et mémorisables")).toBeInTheDocument();
      expect(screen.getByText("L’art du timing social")).toBeInTheDocument();
    });
  });

  it("shows Lecture libre badge on free steps", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText("Lecture libre")).toBeInTheDocument();
    });
  });

  it("shows breadcrumb navigation", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText("Parcours")).toBeInTheDocument();
      expect(screen.getByText("Accueil")).toBeInTheDocument();
    });
  });

  it("auto-expands first incomplete step and shows rich content", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);

    // Step 1 should auto-expand (first incomplete step)
    await waitFor(() => {
      expect(screen.getByText("Pourquoi cette étape ?")).toBeInTheDocument();
    });
    expect(screen.getByText(/terrain de jeu de Sophie/)).toBeInTheDocument();
    expect(screen.getByText("Ce que tu vas apprendre")).toBeInTheDocument();
    expect(screen.getByText(new RegExp(lie("retenir et placer des one-liners")))).toBeInTheDocument();
    expect(screen.getByText(/Format :/)).toBeInTheDocument();
    expect(screen.getByText("Le conseil")).toBeInTheDocument();
    expect(screen.getByText("Exemple concret")).toBeInTheDocument();
    expect(screen.getByText("Exercice pratique")).toBeInTheDocument();
  });

  it("visiteur : nombre de vannes de l'étape, sans lien générique vers /vannes (s17 D4)", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);

    // Step 1 auto-expands
    await waitFor(() => {
      expect(screen.getByText("Vannes à pratiquer")).toBeInTheDocument();
    });
    expect(screen.getByText(/^3 vannes dans cette étape\.$/)).toBeInTheDocument();
    expect(screen.queryByText(avecOuSansGluon("Découvre-les dans le catalogue"))).not.toBeInTheDocument();
  });

  it("shows video cards with thumbnails", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);

    // Step 1 auto-expands
    await waitFor(() => {
      expect(screen.getByText("Pour aller plus loin, facultatif")).toBeInTheDocument();
    });
    expect(screen.getByText("Paul Séré")).toBeInTheDocument();
    expect(screen.getByText("Les relations amoureuses")).toBeInTheDocument();
    expect(screen.getByText(lie("One-liners enchaînés."))).toBeInTheDocument();
  });

  it("shows quiz and allows answering", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);

    // Step 1 auto-expands
    await waitFor(() => {
      expect(screen.getByText("Petit quiz pour t’entraîner")).toBeInTheDocument();
    });
    expect(screen.getByText("Quiz 1/1")).toBeInTheDocument();
    expect(screen.getByText(courbe("Quelle est la clé d’une bonne vanne ?"))).toBeInTheDocument();

    // Answer correctly
    await userEvent.click(screen.getByText("La surprise de la chute"));

    // Should show result feedback
    expect(screen.getByText("Voir le résultat")).toBeInTheDocument();
    await userEvent.click(screen.getByText("Voir le résultat"));

    expect(screen.getByText("Sans faute." /* étalon 3.2 B, visiteur */)).toBeInTheDocument();
    // s17 tour 1 (UXV-1-04) : plus de « Continuer » pour le visiteur, un bouton discret pour recommencer.
    expect(screen.getByText("Refaire le quiz")).toBeInTheDocument();
    sessionStorage.clear();
  });

  it("shows cross-recommendation to next parcours", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText(/Jette un œil au parcours suivant/)).toBeInTheDocument();
    });
  });

  it("D1 s17 : visiteur, l'étape 2 est marquée « Fait partie de Premium » et s'ouvre sur l'aperçu", async () => {
    installerFauxObservateur();
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText("L’art du timing social")).toBeInTheDocument();
    });
    expect(screen.queryByText("Fait partie de Premium")).toBeNull(); // concision v5 : badge retiré
    expect(screen.queryByText(/Termine l'étape 1 pour débloquer/)).not.toBeInTheDocument();
    const header = screen.getByRole("button", { name: /Étape 2 : L’art du timing social/ });
    await userEvent.click(header);
    expect(screen.getByText(/^Tout ouvrir\s·/)).toBeInTheDocument();
    // s27 (chantier 0) : `mur-vu` quand l'aperçu est à l'écran, plus au montage.
    expect(mockTrack).not.toHaveBeenCalledWith("mur-vu", expect.anything());
    voirTout();
    retirerFauxObservateur();
    expect(mockTrack).toHaveBeenCalledWith("mur-vu", { type: "parcours-etape", src: "machine-a-cafe", etape: 2 });
  });

  it("shows error state on fetch failure", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      json: async () => ({}),
    });

    render(<ParcoursDetail slug="nonexistent" />);
    await waitFor(() => {
      expect(screen.getByText(/ne veut pas se charger/)).toBeInTheDocument();
    });
    expect(screen.getByText("Voir tous les parcours")).toBeInTheDocument();
  });

  it("visiteur : pas de barre de progression (elle ne peut pas bouger, s17 QA-13)", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await screen.findByText("Pourquoi cette étape ?");
    expect(screen.queryByTestId("progress-bar")).not.toBeInTheDocument();
  });
});

describe("ParcoursDetail — completed parcours CTA", () => {
  it("shows end-of-parcours CTA when all steps completed", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        ...mockPathData,
        userProgress: {
          completedSteps: [1, 2],
          currentStep: 2,
          completedAt: "2026-03-18T00:00:00Z",
        },
      }),
    });

    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "PREMIUM" } },
      status: "authenticated",
    });

    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => {
      expect(screen.getByText(/^Parcours .+ terminé$/)).toBeInTheDocument();
      expect(screen.getByText("Passer au parcours Répartie")).toBeInTheDocument();
      expect(screen.getByText(/Passe à la répartie/)).toBeInTheDocument();
    });
  });
});

describe("ParcoursDetail — seed fallback", () => {
  it("shows fallback message instead of complete button when path is seed-based", async () => {
    const seedFallbackData = {
      path: {
        ...mockPathData.path,
        id: "seed-machine-a-cafe",
        steps: mockPathData.path.steps.map((s, i) => ({
          ...s,
          id: `seed-step-${i + 1}`,
        })),
      },
      userProgress: null,
    };

    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => seedFallbackData,
    });

    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "PREMIUM" } },
      status: "authenticated",
    });

    render(<ParcoursDetail slug="machine-a-cafe" />);

    // Step 1 auto-expands
    await waitFor(() => {
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Parcours Machine à Café");
    });

    // Should NOT show "Valider cette étape" button
    await waitFor(() => {
      expect(screen.getByText(/suivi de ta progression arrive bientôt/)).toBeInTheDocument();
    });
    expect(screen.queryByText("Valider cette étape")).not.toBeInTheDocument();
  });
});

describe("ParcoursDetail — quiz gate", () => {
  it("requires quiz completion before step can be validated", async () => {
    sessionStorage.clear();
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "PREMIUM" } },
      status: "authenticated",
    });

    // Use a non-seed path ID so complete button shows
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        path: {
          ...mockPathData.path,
          id: "db-path-123",
        },
        userProgress: { completedSteps: [], currentStep: 0, completedAt: null },
      }),
    });

    render(<ParcoursDetail slug="machine-a-cafe" />);

    // Step 1 auto-expands, quiz is shown, button should be disabled
    await waitFor(() => {
      expect(screen.getByText("Petit quiz avant de valider")).toBeInTheDocument();
    });

    // The button should say "Termine le quiz"
    expect(screen.getByText("Termine le quiz pour valider cette étape")).toBeInTheDocument();
    expect(screen.queryByText("Valider cette étape")).not.toBeInTheDocument();

    // Complete the quiz
    await userEvent.click(screen.getByText("La surprise de la chute"));
    await userEvent.click(screen.getByText("Voir le résultat"));
    // s27 D3 (test changé, raison : `docs/qa/parcours-abonne-s27.md`, plus de « Continuer » en contour) : quiz compté à la
    // fin, « Valider cette étape » actif tout de suite sous le résultat.
    expect(screen.queryByText("Continuer")).not.toBeInTheDocument();
    expect(screen.queryByText("Termine le quiz pour valider cette étape")).not.toBeInTheDocument();

    // Now the complete button should appear
    await waitFor(() => {
      expect(screen.getByText("Valider cette étape")).toBeInTheDocument();
    });
  });
});

describe("ParcoursDetail — tunnel s15", () => {
  it("anonyme : étape 1 lisible, valider = Premium ; s21 concision : plein direct vers /register, retour au paiement puis au parcours", async () => {
    render(<ParcoursDetail slug="machine-a-cafe" />);
    // s21 B14 : sans quiz dans l'étape, la fin d'étape 1 (phrase du tour 4 et un seul plein).
    expect(await screen.findByText(courbe(FIN_ETAPE_1.phrase))).toBeInTheDocument();
    const link = screen.getByRole("link", { name: FIN_ETAPE_1.bouton });
    // Même tunnel que les autres boutons d'achat : /register?callbackUrl=/abonnement?…&src=…
    const url = new URL(link.getAttribute("href")!, "https://deviens-marrant.fr");
    expect(url.pathname).toBe("/register");
    expect(url.searchParams.get("src")).toBe("parcours-etape");
    expect(url.searchParams.get("callbackUrl")).toBe("/abonnement?returnTo=%2Fparcours%2Fmachine-a-cafe");
    // Concision v5 : la source n'est portée qu'une fois, par /register.
    expect(link.getAttribute("href")!.match(/parcours-etape/g)).toHaveLength(1);
    expect(screen.queryByText(/compte gratuit/i)).not.toBeInTheDocument();
  });

  it("compte non abonné (ex-compte gratuit) : pas de bouton Valider, même lien vers Premium", async () => {
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "FREE" } },
      status: "authenticated",
    });
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ path: { ...mockPathData.path, id: "db-path-123" }, userProgress: null }),
    });
    render(<ParcoursDetail slug="machine-a-cafe" />);
    expect(await screen.findByText(courbe(FIN_ETAPE_1.phrase))).toBeInTheDocument();
    expect(screen.queryByText("Valider cette étape")).not.toBeInTheDocument();
    expect(screen.queryByText("Termine le quiz pour valider cette étape")).not.toBeInTheDocument();
    // s21 concision : compte déjà créé, le plein mène à /abonnement (pas de nouvelle inscription).
    expect(screen.getByRole("link", { name: FIN_ETAPE_1.bouton })).toHaveAttribute(
      "href",
      "/abonnement?returnTo=%2Fparcours%2Fmachine-a-cafe&src=parcours-etape",
    );
  });

  it("étape validée : événement parcours-etape {parcours, etape}", async () => {
    mockTrack.mockClear();
    sessionStorage.clear(); // quiz déjà réussi par un test précédent (mémorisé par parcours)
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "PREMIUM" } },
      status: "authenticated",
    });
    const pathPayload = {
      path: { ...mockPathData.path, id: "db-path-123" },
      userProgress: { completedSteps: [], currentStep: 0, completedAt: null },
    };
    (global.fetch as jest.Mock).mockImplementation(async (_url: string, init?: RequestInit) =>
      init?.method === "POST"
        ? { ok: true, json: async () => ({ progress: { completedSteps: [1], currentStep: 1, completedAt: null }, xpGained: 0 }) }
        : { ok: true, json: async () => pathPayload },
    );

    render(<ParcoursDetail slug="machine-a-cafe" />);
    await screen.findByText("Petit quiz avant de valider");
    await userEvent.click(screen.getByText("La surprise de la chute"));
    await userEvent.click(screen.getByText("Voir le résultat"));
    // s27 D3 : plus de « Continuer », « Valider cette étape » directement.
    await userEvent.click(await screen.findByText("Valider cette étape"));

    await waitFor(() =>
      expect(mockTrack).toHaveBeenCalledWith(
        "parcours-etape",
        expect.objectContaining({ parcours: "machine-a-cafe", etape: 1, etapes: 2, termine: "non" }),
      ),
    );
  });
});

describe("ParcoursDetail — sequential unlock for authenticated users", () => {
  it("unlocks step 2 when step 1 is completed (abonné Premium)", async () => {
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "PREMIUM" } },
      status: "authenticated",
    });

    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        ...mockPathData,
        path: { ...mockPathData.path, id: "db-path-123" },
        userProgress: {
          completedSteps: [1],
          currentStep: 1,
          completedAt: null,
        },
      }),
    });

    render(<ParcoursDetail slug="machine-a-cafe" />);

    // Step 2 auto-expands (first incomplete step)
    await waitFor(() => {
      expect(screen.getByText("L’art du timing social")).toBeInTheDocument();
    });

    // Step 2 should NOT show lock message (step 1 is completed)
    expect(screen.queryByText(/Termine l'étape 1 pour débloquer/)).not.toBeInTheDocument();

    // Step 2 content should be accessible
    await waitFor(() => {
      expect(screen.getByText(/sait quoi dire mais pas QUAND/)).toBeInTheDocument();
    });
  });
});

describe("ParcoursDetail — étapes 2+ réservées aux abonnés Premium (lot M2 s14)", () => {
  const progressAfterStep1 = {
    ...mockPathData,
    path: { ...mockPathData.path, id: "db-path-123" },
    userProgress: { completedSteps: [1], currentStep: 1, completedAt: null },
  };

  afterEach(() => {
    useUserStore.setState({ user: null });
  });

  it("compte gratuit : l'étape 2 affiche le bloc d'abonnement, pas le contenu", async () => {
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "FREE" } },
      status: "authenticated",
    });
    (global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => progressAfterStep1 });

    installerFauxObservateur();
    render(<ParcoursDetail slug="machine-a-cafe" />);

    await waitFor(() => {
      expect(screen.getByText(/^Tout ouvrir\s·/)).toBeInTheDocument();
    });
    // Audit s16 (reco 17) : le mur de l'étape 2 est mesuré.
    // s27 (chantier 0) : `mur-vu` quand l'aperçu est à l'écran, plus au montage.
    expect(mockTrack).not.toHaveBeenCalledWith("mur-vu", expect.anything());
    voirTout();
    retirerFauxObservateur();
    expect(mockTrack).toHaveBeenCalledWith("mur-vu", { type: "parcours-etape", src: "machine-a-cafe", etape: 2 });
    // s17 QA-13 : pas de barre immobile pour un non-abonné.
    expect(screen.queryByTestId("progress-bar")).not.toBeInTheDocument();
    // Retour au parcours après paiement (returnTo interne, encodé), provenance « aperçu » (D1 s17).
    expect(screen.getByRole("link", { name: /^Tout ouvrir\s·/ })).toHaveAttribute(
      "href",
      "/abonnement?returnTo=%2Fparcours%2Fmachine-a-cafe&src=parcours-apercu",
    );
    // Aperçu seulement : ce qu'on apprend (D1 s17) et le format, jamais le conseil.
    expect(screen.getByText("Quand placer ta blague.")).toBeInTheDocument();
    expect(screen.queryByText("Le timing social.")).not.toBeInTheDocument();
    expect(screen.queryByText(/vannes sélectionnées pour ce module/)).not.toBeInTheDocument();
    expect(screen.queryByText("Valider cette étape")).not.toBeInTheDocument();
  });

  it("abonné : le contenu complet servi par l'API remplace l'aperçu du HTML ISR", async () => {
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "PREMIUM" } },
      status: "authenticated",
    });
    (global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => progressAfterStep1 });
    const isrPath = {
      ...progressAfterStep1.path,
      steps: progressAfterStep1.path.steps.map((st: { order: number; tip: Record<string, unknown> }) =>
        st.order === 1
          ? st
          : { ...st, moduleDetail: undefined, jokeIds: [], videos: [], quiz: [], locked: true, tip: { ...st.tip, content: "", example: "", exercise: "" } },
      ),
    };

    render(
      <ParcoursDetail
        slug="machine-a-cafe"
        initialPath={isrPath as unknown as React.ComponentProps<typeof ParcoursDetail>["initialPath"]}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("Quand placer ta blague.")).toBeInTheDocument();
    });
    expect(screen.queryByText(/^Tout ouvrir\s·/)).not.toBeInTheDocument();
  });

  it("compte gratuit : l'étape 1 reste entièrement accessible", async () => {
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "FREE" } },
      status: "authenticated",
    });
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        ...progressAfterStep1,
        userProgress: { completedSteps: [], currentStep: 0, completedAt: null },
      }),
    });

    render(<ParcoursDetail slug="machine-a-cafe" />);

    await waitFor(() => {
      expect(screen.getByText(/Le terrain de jeu de Sophie/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/^Tout ouvrir\s·/)).not.toBeInTheDocument();
  });

  it("abonné dont le jwt n'est pas encore rafraîchi : le store utilisateur suffit", async () => {
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "FREE" } },
      status: "authenticated",
    });
    useUserStore.setState({
      user: { plan: "PREMIUM" } as unknown as ReturnType<typeof useUserStore.getState>["user"],
    });
    (global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => progressAfterStep1 });

    render(<ParcoursDetail slug="machine-a-cafe" />);

    await waitFor(() => {
      expect(screen.getByText(/sait quoi dire mais pas QUAND/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/^Tout ouvrir\s·/)).not.toBeInTheDocument();
  });
});

describe("ParcoursDetail — s24 mesure : étape 2+ dépliée chez un abonné = premier accès Premium", () => {
  const abonne = () =>
    jest.spyOn(require("next-auth/react"), "useSession").mockReturnValue({
      data: { user: { name: "Test", plan: "PREMIUM" } },
      status: "authenticated",
    });
  const reponse = (completedSteps: number[] | null) =>
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        ...mockPathData,
        path: { ...mockPathData.path, id: "db-path-123" },
        userProgress: completedSteps ? { completedSteps, currentStep: 1, completedAt: null } : null,
      }),
    });

  beforeEach(() => mockSignal.mockClear());

  it("abonné, étape 2 dépliée (ouverture automatique) avec son contenu : un signal etape 2", async () => {
    abonne();
    reponse([1]);
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await waitFor(() => expect(screen.getByText(/sait quoi dire mais pas QUAND/)).toBeInTheDocument());
    await waitFor(() => expect(mockSignal).toHaveBeenCalledWith({ type: "etape", parcours: "machine-a-cafe", etape: 2 }));
    expect(mockSignal).toHaveBeenCalledTimes(1);
  });

  it("abonné neuf : l'étape 1 (gratuite) est dépliée, les étapes 2+ repliées : aucun signal", async () => {
    abonne();
    reponse(null);
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await screen.findByRole("heading", { level: 1 });
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    await new Promise((r) => setTimeout(r, 50));
    expect(mockSignal).not.toHaveBeenCalled();
  });

  it("visiteur qui ouvre l'aperçu de l'étape 2 : aucun signal", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => mockPathData });
    render(<ParcoursDetail slug="machine-a-cafe" />);
    await screen.findByRole("heading", { level: 1 });
    await userEvent.click(screen.getByText("L’art du timing social"));
    expect(mockSignal).not.toHaveBeenCalled();
  });
});
