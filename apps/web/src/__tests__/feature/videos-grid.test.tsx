import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { VideosGrid } from "@/components/videos/videos-grid";
import { lie, sansGluon } from "../helpers/texte-normalise";

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: mockPush }),
}));

jest.mock("next-auth/react", () => ({
  useSession: () => ({ status: "unauthenticated" }),
}));

jest.mock("@/stores/favorites-store", () => ({
  useFavoritesStore: () => ({
    isFavorite: () => false,
    addFavorite: jest.fn(),
    removeFavorite: jest.fn(),
    getFavoriteId: () => null,
  }),
}));

const mockVideos = [
  {
    id: "v1",
    youtubeId: "abc123",
    title: "Stand-up hilarant",
    channelName: "ComedyFR",
    duration: "PT12M30S",
    category: "TIMING",
    difficulty: "DEBUTANT",
    description: "Une vidéo super drôle",
    technique: "Callback",
    learnings: ["Observer le timing des pauses", "Utiliser le callback en fin de set"],
    exercise: "Regarde la vidéo et note chaque pause de plus de 2 secondes. Essaie de reproduire ce timing dans une anecdote.",
  },
  {
    id: "v2",
    youtubeId: "def456",
    title: "Masterclass humour",
    channelName: "HumorPro",
    duration: "PT1H5M",
    category: "STORYTELLING",
    difficulty: "EXPERT",
    description: "Technique avancée",
    technique: "Rule of Three",
    learnings: [],
    exercise: null,
  },
];

describe("VideosGrid", () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        videos: mockVideos,
        pagination: { page: 1, limit: 12, total: 2, totalPages: 1 },
      }),
    });
  });

  it("renders difficulty filter", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByRole("tablist", { name: "Niveaux de difficulté" })).toBeInTheDocument();
    });
    expect(screen.getByRole("tab", { name: "Tous" })).toBeInTheDocument();
  });

  it("fetches and displays videos", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByText(lie("Stand-up hilarant"))).toBeInTheDocument();
      expect(screen.getByText("Masterclass humour")).toBeInTheDocument();
    });
  });

  it("s21 : titre cliquable vers la fiche, un seul lien de fiche par carte, sans « Page dédiée »", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByText(lie("Stand-up hilarant"))).toBeInTheDocument();
    });
    const titre = screen.getByRole("link", { name: lie("Stand-up hilarant") });
    expect(titre.closest("h3")).not.toBeNull();
    expect(titre.getAttribute("href")).toMatch(/^\/videos\/./);
    const fiches = screen.getAllByRole("link").filter((a) => /^\/videos\/./.test(a.getAttribute("href") ?? ""));
    expect(fiches.map((a) => sansGluon(a.textContent ?? ""))).toEqual(["Stand-up hilarant", "Masterclass humour"]);
    expect(screen.queryByText(/Page dédiée/)).not.toBeInTheDocument();
    titre.focus();
    expect(titre).toHaveFocus();
  });

  it("displays channel names", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByText("ComedyFR")).toBeInTheDocument();
      expect(screen.getByText("HumorPro")).toBeInTheDocument();
    });
  });

  it("shows category and technique badges", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      // "Timing" appears as both a filter tab and a badge on the card
      expect(screen.getAllByText("Timing").length).toBeGreaterThanOrEqual(2);
      expect(screen.getByText("Callback")).toBeInTheDocument();
    });
  });

  it("shows YouTube thumbnail with play button", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      const playButton = screen.getByLabelText("Lire la vidéo : Stand-up hilarant");
      expect(playButton).toBeInTheDocument();
    });
  });

  it("loads iframe on play click", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByLabelText("Lire la vidéo : Stand-up hilarant")).toBeInTheDocument();
    });
    await userEvent.click(screen.getByLabelText("Lire la vidéo : Stand-up hilarant"));
    const iframe = screen.getByTitle("Stand-up hilarant");
    expect(iframe).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/abc123?autoplay=1");
    expect(iframe).toHaveAttribute("allowFullScreen");
  });

  it("shows error state on failure", async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error("fail"));
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByText("Les vidéos ont pris un jour de congé.")).toBeInTheDocument();
    });
  });

  it("shows empty state when no videos", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ videos: [], pagination: { page: 1, limit: 12, total: 0, totalPages: 0 } }),
    });
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByText("Pas de vidéo ici… même les humoristes font des pauses")).toBeInTheDocument();
    });
  });

  it("displays learnings and exercise when available", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByText("Ce que tu vas apprendre")).toBeInTheDocument();
      expect(screen.getByText("Observer le timing des pauses")).toBeInTheDocument();
      expect(screen.getByText("Utiliser le callback en fin de set")).toBeInTheDocument();
      expect(screen.getByText("Exercice pratique")).toBeInTheDocument();
    });
  });

  it("filters by difficulty", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByText(lie("Stand-up hilarant"))).toBeInTheDocument();
    });
    await userEvent.click(screen.getByRole("tab", { name: "Expert" }));
    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("difficulty=EXPERT"));
  });

  it("renders category filter tabs", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByRole("tablist", { name: "Catégories de vidéos" })).toBeInTheDocument();
    });
    expect(screen.getByRole("tab", { name: "Toutes" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Timing" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Répartie" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Storytelling" })).toBeInTheDocument();
  });

  it("filters by category", async () => {
    render(<VideosGrid />);
    await waitFor(() => {
      expect(screen.getByText(lie("Stand-up hilarant"))).toBeInTheDocument();
    });
    await userEvent.click(screen.getByRole("tab", { name: "Répartie" }));
    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("category=REPARTIE"));
  });

  // REGRESSION: s27 (30/11), cartes de /videos réordonnées après l'affichage (vidéo du jour remontée par /api/videos
  // au montage). Lecteur connecté : la liste lue par le serveur pour sa session est gardée telle quelle, sans
  // rechargement ; un filtre recharge comme avant.
  describe("liste du lecteur connecté rendue par le serveur (s27)", () => {
    const listeLecteur = {
      videos: [mockVideos[1], mockVideos[0]],
      pagination: { page: 1, limit: 12, total: 2, totalPages: 1 },
      limited: false,
      totalReal: 2,
    };
    const titres = () => screen.getAllByRole("heading", { level: 3 }).map((el) => el.textContent);

    it("aucun appel à /api/videos au montage, ordre du serveur gardé", async () => {
      render(<VideosGrid listeLecteur={listeLecteur} initialPage={1} />);
      expect(titres()).toEqual(["Masterclass humour", expect.stringContaining("Stand")]);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 50));
      });
      expect(global.fetch).not.toHaveBeenCalled();
      expect(titres()).toEqual(["Masterclass humour", expect.stringContaining("Stand")]);
    });

    it("un filtre de niveau recharge la liste par l'API", async () => {
      render(<VideosGrid listeLecteur={listeLecteur} initialPage={1} />);
      await userEvent.click(screen.getByRole("tab", { name: "Expert" }));
      await waitFor(() => expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("difficulty=EXPERT")));
    });

    it("visiteur (sans liste du lecteur) : liste gratuite chargée au montage, comme avant", async () => {
      const initialData = { items: mockVideos, page: 1, limit: 12, total: 2, totalPages: 1 };
      render(<VideosGrid initialData={initialData} initialPage={1} />);
      await waitFor(() => expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("/api/videos?page=1")));
    });
  });
});
