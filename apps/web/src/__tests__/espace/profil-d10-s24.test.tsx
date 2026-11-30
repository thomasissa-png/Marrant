/**
 * Lot D10 (s24) : « Mon profil » (réglages), pages d'abonnement, textes en ligne retouchés (plan §3 « Lot D10 »,
 * §6 lignes T1 à T13). Interrupteur simulé ouvert ou fermé ici (jamais le code livré, qui reste fermé).
 * Lignes Jest du plan : ancres de `/profil` fermé ET ouvert ; résiliation et rétractation à 1 clic, libellés du
 * pied de page inchangés ; E1, E1b, E2 inchangés (hachage) ; E0 inchangé hors la ligne des bonus ; zéro tiret
 * cadratin et zéro émoji dans les textes touchés ; confidentialité et CGU : phrases de @legal mot pour mot, plus
 * aucune phrase « la question n'est pas gardée » ouvert ; textes NON touchés du §6 identiques (hachage).
 */
import { createHash } from "crypto";
import { readFileSync } from "fs";
import { join } from "path";
import { TextEncoder } from "util";
import { render, screen, waitFor } from "@testing-library/react";

jest.mock("@/config/espace-client", () => ({
  ...jest.requireActual("@/config/espace-client"),
  get ESPACE_CLIENT_PUBLIE() {
    return (globalThis as { __D10_OUVERT__?: boolean }).__D10_OUVERT__ ?? false;
  },
}));
jest.mock("next-auth/react", () => ({ useSession: jest.fn() }));
jest.mock("@/stores/user-store", () => ({ useUserStore: jest.fn() }));
jest.mock("@/hooks/use-subscription-summary", () => ({
  useSubscriptionSummary: () => ({ summary: { status: "ACTIVE", hasPortal: true, hasStripeSubscription: true, cancelAtPeriodEnd: false, formule: "monthly", priceCents: 199, currentPeriodEnd: "2026-12-09T09:00:00.000Z" }, openPortal: jest.fn(), portalLoading: null }),
}));
jest.mock("@/app/(dashboard)/profil/rappel-parcours-toggle", () => ({ RappelParcoursToggle: () => <section id="rappel-parcours">rappel</section> }));
jest.mock("@/components/lettre/lettre-hebdo-reglage", () => ({ LettreHebdoReglage: () => null }));
jest.mock("@/components/espace/cap-profil", () => ({ CapProfil: () => <div>cap</div> }));
const lireAccesEspace = jest.fn();
jest.mock("@/lib/espace/garde", () => ({ lireAccesEspace: () => lireAccesEspace() }));

import { ProfilDashboard } from "@/components/profil/profil-dashboard";
import { Footer } from "@/components/layout/footer";
import { emailBienvenuePremium, emailConfirmationAbonnement, texteStripeSubmit, LIBELLE_RENONCER_CONTRAT } from "@/config/textes/paiement";
import { emailOnboardingE1, emailOnboardingE1b, emailOnboardingE2 } from "@/config/textes/onboarding-premium";
import { ANCIEN_ABONNE, CGU_QUESTION_EQUIPE_ESPACE, LIGNE_BONUS_OFFRE, PHRASE_RETROUVER_CGU, PROFIL_LIGNE_QUESTIONS, PUCE_BONUS_E0 } from "@/config/textes/espace-textes-en-ligne";
import { CGU_QUESTION_EQUIPE, CONSERVATION_QUESTION_EQUIPE } from "@/config/textes/question-equipe-s22";
import { CONFIDENTIALITE_ESPACE } from "@/config/textes/espace-confidentialite";
import { TEXTES_ABONNEMENT } from "@/config/textes/compte";
import { QUESTION_EQUIPE_UI } from "@/config/textes/question-equipe-s22";
import { ABONNEMENT_HAUT, PHRASE_OBJET_CONNECTE } from "@/config/textes/abonnement-vente";
import { lignesDepuisComptes, lignesAncienAbonne } from "@/lib/espace/ancien-abonne";
import { enonceAffiche } from "@/lib/espace/enonce-mission";
import missions from "@/data/espace/missions.json";
import CguPage from "@/app/(dashboard)/cgu/page";
import ConfidentialitePage from "@/app/(dashboard)/confidentialite/page";
import { frTypo } from "@/lib/fr-typo";

// jsdom n'expose pas TextEncoder, requis par le rendu serveur de React (même patron que le test d'inertie).
Object.assign(globalThis, { TextEncoder });
const { renderToStaticMarkup } = jest.requireActual<typeof import("react-dom/server")>("react-dom/server");
const etat = globalThis as { __D10_OUVERT__?: boolean };
const { useSession } = jest.requireMock("next-auth/react") as { useSession: jest.Mock };
const { useUserStore } = jest.requireMock("@/stores/user-store") as { useUserStore: jest.Mock };
const SRC = join(__dirname, "..", "..");
const RACINE = join(SRC, "..", "..", "..");
const sha = (t: string) => createHash("sha256").update(t).digest("hex");
const html = (t: string) => frTypo(t).replace(/'/g, "&#x27;");

const USER = { id: "u1", name: "Jean", email: "j@test.fr", plan: "PREMIUM", level: "FARCEUR", xp: 750, streak: 5, lastActiveAt: null, stats: { jokesRead: 42, tipsCompleted: 15, videosWatched: 0, totalFavorites: 10, pathsCompleted: 1 } };

beforeEach(() => {
  etat.__D10_OUVERT__ = false;
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ parcours: [] }) }) as unknown as typeof fetch;
  useSession.mockReturnValue({ status: "authenticated" });
  useUserStore.mockReturnValue({ user: USER, isLoading: false, fetchUser: jest.fn(async () => undefined) });
});

describe.each([["fermé", false], ["ouvert", true]])("« Mon profil », interrupteur %s", (_nom, ouvert) => {
  beforeEach(() => {
    etat.__D10_OUVERT__ = ouvert;
  });

  it("ancres `#abonnement` et `#rappel-parcours` présentes ; résiliation et rétractation à 1 clic", () => {
    const { container } = render(<ProfilDashboard />);
    expect(container.querySelector("#abonnement")).not.toBeNull();
    expect(container.querySelector("#rappel-parcours")).not.toBeNull();
    // s27 : page de résiliation maison ouverte, la carte mène à /resiliation (lien, plus le portail).
    expect(screen.getByRole("link", { name: TEXTES_ABONNEMENT.resilier })).toHaveAttribute("href", "/resiliation");
    expect(screen.getByRole("link", { name: LIBELLE_RENONCER_CONTRAT })).toHaveAttribute("href", "/retractation");
  });

  it(ouvert ? "T8 : ligne de lien vers « Mes questions » à la place de l'encadré" : "T8 : encadré « Ta question à l'équipe » d'aujourd'hui", () => {
    render(<ProfilDashboard />);
    if (ouvert) {
      expect(screen.getByRole("link", { name: PROFIL_LIGNE_QUESTIONS.lien })).toHaveAttribute("href", "/mon-espace/questions");
      expect(screen.queryByRole("button", { name: QUESTION_EQUIPE_UI.bouton })).toBeNull();
      expect(screen.getByTestId("profil-ligne-mes-questions").textContent).toBe(frTypo(`${PROFIL_LIGNE_QUESTIONS.avant}${PROFIL_LIGNE_QUESTIONS.lien}${PROFIL_LIGNE_QUESTIONS.apres}`));
      expect(PROFIL_LIGNE_QUESTIONS.avant + PROFIL_LIGNE_QUESTIONS.lien + PROFIL_LIGNE_QUESTIONS.apres).toBe("Ta question à l'équipe : écris-la dans Mes questions.");
    } else {
      expect(screen.queryByTestId("profil-ligne-mes-questions")).toBeNull();
    }
  });

  it("pied de page : libellés de résiliation et de rétractation inchangés", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: LIBELLE_RENONCER_CONTRAT })).toHaveAttribute("href", "/retractation");
    expect(screen.getByRole("link", { name: TEXTES_ABONNEMENT.resilier })).toBeInTheDocument();
    expect([LIBELLE_RENONCER_CONTRAT, TEXTES_ABONNEMENT.resilier]).toEqual(["Renoncer au contrat ici", "Résilier ton contrat"]);
  });
});

describe("« Mon profil », état d'erreur (compte illisible)", () => {
  beforeEach(() => useUserStore.mockReturnValue({ user: null, isLoading: false, fetchUser: jest.fn(async () => undefined) }));

  it("ouvert : message validé et « Réessayer » ; fermé : squelette d'aujourd'hui", async () => {
    etat.__D10_OUVERT__ = true;
    const { unmount } = render(<ProfilDashboard />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Quelque chose a coincé de notre côté. Réessaie dans un instant.");
    expect(screen.getByRole("button", { name: "Réessayer" })).toBeInTheDocument();
    unmount();
    etat.__D10_OUVERT__ = false;
    const { container } = render(<ProfilDashboard />);
    await waitFor(() => expect(container.querySelectorAll(".animate-pulse").length).toBeGreaterThan(0));
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("e-mails : E1, E1b, E2 inchangés, E0 inchangé hors la ligne des bonus (T3)", () => {
  const MENSUEL = { prenom: "Yanis", interval: "month", montantCents: 199, dateSouscription: new Date("2026-11-09T09:00:00Z"), prochainRenouvellement: new Date("2026-12-09T09:00:00Z") };
  const TOUT = { carnet: true, lettre: true, question: true };
  const e1 = () => JSON.stringify([
    emailOnboardingE1({ prenom: "Yanis", finAcces: null, carnet: true, etape: null, lienArret: "https://x/arret" } as unknown as Parameters<typeof emailOnboardingE1>[0]),
    emailOnboardingE1b({ prenom: "Yanis", lienArret: "https://x/arret" }),
    emailOnboardingE2({ prenom: "Yanis", lienArret: "https://x/arret" } as unknown as Parameters<typeof emailOnboardingE2>[0]),
  ]);

  it("E1, E1b, E2 : même rendu fermé et ouvert, fichier de textes inchangé (hachage)", () => {
    const ferme = e1();
    etat.__D10_OUVERT__ = true;
    expect(e1()).toBe(ferme);
    expect(sha(readFileSync(join(SRC, "config/textes/onboarding-premium.ts"), "utf8"))).toBe(HACHAGES.onboardingPremium);
  });

  it("E0 fermé : rendu identique à la référence (hachage), bonus publiés ou non ; ouvert : la seule puce des bonus en plus, et seulement bonus publiés (D10b)", () => {
    const ferme = emailBienvenuePremium({ ...MENSUEL, ...TOUT });
    expect(sha(JSON.stringify(ferme))).toBe(HACHAGES.e0Ferme);
    expect(sha(JSON.stringify(emailBienvenuePremium({ ...MENSUEL, ...TOUT, bonus: true })))).toBe(HACHAGES.e0Ferme);
    expect(ferme.text).not.toContain(LIGNE_BONUS_OFFRE);
    etat.__D10_OUVERT__ = true;
    expect(emailBienvenuePremium({ ...MENSUEL, ...TOUT })).toEqual(ferme);
    expect(emailBienvenuePremium({ ...MENSUEL, ...TOUT, bonus: false })).toEqual(ferme);
    const ouvert = emailBienvenuePremium({ ...MENSUEL, ...TOUT, bonus: true });
    expect(ouvert.subject).toBe(ferme.subject);
    expect(ouvert.text.replace(`${PUCE_BONUS_E0}\n`, "")).toBe(ferme.text);
    expect(ouvert.text).toContain(`de la première à la dernière étape.\n${PUCE_BONUS_E0}\n- Le carnet`);
  });

  it("textes NON touchés du §6 (Stripe, e-mail de confirmation, objet de l'offre) : identiques fermé et ouvert", () => {
    const lire = () => JSON.stringify([texteStripeSubmit("monthly"), emailConfirmationAbonnement(MENSUEL), PHRASE_OBJET_CONNECTE, ABONNEMENT_HAUT]);
    const ferme = lire();
    expect(sha(ferme)).toBe(HACHAGES.paiementNonTouches);
    etat.__D10_OUVERT__ = true;
    expect(lire()).toBe(ferme);
  });

  it("fichiers des textes NON touchés du §6 : inchangés (hachage)", () => {
    const fichiers = [
      "config/textes/offre.ts",
      "config/textes/parcours-emails.ts",
      "config/textes/lettre-hebdo-s21.ts",
      "lib/faqs.ts",
      "components/layout/footer.tsx",
      "lib/llms-content.ts",
      "app/(dashboard)/a-propos/page.tsx",
      "app/(dashboard)/videos/page.tsx",
      "app/(dashboard)/parcours/(liste)/page.tsx",
    ];
    expect(Object.fromEntries(fichiers.map((f) => [f, sha(readFileSync(join(SRC, f), "utf8"))]))).toEqual(HACHAGES.fichiers);
  });
});

describe("textes touchés : zéro tiret cadratin, zéro émoji", () => {
  it.each(["config/textes/espace-textes-en-ligne.ts", "config/textes/espace-confidentialite.ts", "config/textes/paiement.ts", "app/(dashboard)/cgu/page.tsx", "lib/espace/ancien-abonne.ts"])("%s", (f) => {
    const t = readFileSync(join(SRC, f), "utf8");
    expect(t).not.toContain("—");
    expect(t).not.toMatch(/\p{Extended_Pictographic}/u);
  });
  it("valeurs proposées", () => {
    const tout = [
      LIGNE_BONUS_OFFRE,
      PUCE_BONUS_E0,
      CGU_QUESTION_EQUIPE_ESPACE,
      PROFIL_LIGNE_QUESTIONS.avant,
      PROFIL_LIGNE_QUESTIONS.apres,
      ANCIEN_ABONNE.progression(3, 2),
      ANCIEN_ABONNE.etapesSeules(3),
      ANCIEN_ABONNE.favorisSeuls(2),
      ANCIEN_ABONNE.historique,
      ANCIEN_ABONNE.questionsSeules,
      ANCIEN_ABONNE.repliquesSeules,
      ...Object.values(CONFIDENTIALITE_ESPACE).filter((v): v is string => typeof v === "string"),
    ].join("\n");
    expect(tout).not.toContain("—");
    expect(tout).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});

describe("confidentialité et CGU (T5, T6, T7) : phrases de @legal mot pour mot", () => {
  const LEGAL = readFileSync(join(RACINE, "docs/legal/espace-client-s24-phrases.md"), "utf8");
  const D9 = readFileSync(join(RACINE, "docs/legal/espace-d9-mesure-s24.md"), "utf8");
  const D4 = readFileSync(join(RACINE, "docs/legal/espace-d4-confidentialite-s24.md"), "utf8");
  // Lot D10b : phrases manquantes de @legal et réécritures des deux relectures à l'aveugle.
  const D10L = readFileSync(join(RACINE, "docs/legal/espace-d10-phrases-manquantes-s24.md"), "utf8");
  const ELON = readFileSync(join(RACINE, "docs/espace-client/relecture-textes-d10-elon.md"), "utf8");
  const REVIEWER = readFileSync(join(RACINE, "docs/espace-client/relecture-textes-d10-reviewer.md"), "utf8");
  const E = CONFIDENTIALITE_ESPACE;

  it("chaque phrase codée est dans le document de sa source (@legal ou relecture), au caractère près", () => {
    expect(D9).toContain(E.baseMesure);
    for (const t of [E.baseCaps]) expect(D4).toContain(t);
    // T6 a (@elon), T6 c (`mesure` raccourcie de @legal, durée = constante de la purge, sans point final de puce).
    expect(ELON).toContain(`« ${E.donneesCaps} »`);
    expect(D10L).toContain(`« ${E.mesure.replace("13 mois", "{durée}")}. »`);
    // T6 e et g (@reviewer).
    const dureeD4 = "La date de chaque étape validée, tes retours sur les exercices, ta réponse sur l'endroit où tu veux être plus à l'aise et la liste des caps et des bonus déjà annoncés sont gardés tant que ton compte existe, et effacés avec lui.";
    expect(D4).toContain(dureeD4);
    expect(E.dureeEtapes).toBe(dureeD4.replace("tes retours sur les exercices, ", "tes retours sur les exercices, tes répliques, "));
    expect(REVIEWER).toContain("…tes retours sur les exercices, tes répliques, ta réponse sur l'endroit…");
    expect(REVIEWER).toContain(`« Neon : ${E.neonRole} »`);
    // Phrases manquantes de @legal, mot pour mot.
    for (const t of [E.donneesReplique, E.baseReplique, E.dureeReplique, E.donneesLu, E.baseLu, E.dureeLu]) expect(D10L).toContain(`« ${t} »`);
    expect(CONFIDENTIALITE_ESPACE.conservationQuestions).toBe(
      CONSERVATION_QUESTION_EQUIPE.confidentialite.replace("Tes questions à l'équipe et nos réponses suivent leur propre durée", "Les copies par e-mail de tes questions à l'équipe et de nos réponses suivent leur propre durée"),
    );
    // T7, lot D10b : variante de @legal (phrase séparée), la 2e phrase d'aujourd'hui reste telle quelle.
    expect(LEGAL).toContain(`« ${PHRASE_RETROUVER_CGU} »`);
    expect(CGU_QUESTION_EQUIPE_ESPACE).toBe(
      CGU_QUESTION_EQUIPE.texte
        .replace("depuis ton profil pour décrire", "depuis ton espace (Mes questions) pour décrire")
        .replace("en cas de retard, on te prévient. La réponse", `en cas de retard, on te prévient. ${PHRASE_RETROUVER_CGU} La réponse`),
    );
    expect(CGU_QUESTION_EQUIPE_ESPACE).toContain("L'équipe répond par e-mail, en général sous 1 à 2 jours ouvrés, et au plus tard sous 3 jours ouvrés ; en cas de retard, on te prévient. Tu retrouves ensuite");
  });

  it("ouvert : lignes rendues, plus aucune phrase « pas gardée » ; fermé : rien de neuf", () => {
    etat.__D10_OUVERT__ = true;
    const conf = renderToStaticMarkup(<ConfidentialitePage />);
    const cgu = renderToStaticMarkup(<CguPage />);
    for (const t of [E.mesure, E.baseMesure, E.donneesCaps, E.baseCaps, E.conservationQuestions, E.neonRole, E.donneesReplique, E.baseReplique, E.donneesLu, E.baseLu, E.dureeEtapes, E.dureeReplique, E.dureeLu]) {
      expect(conf).toContain(html(t));
    }
    expect(conf).not.toMatch(/ne les garde pas|n.est pas gard/);
    expect(conf).not.toContain(html(CONSERVATION_QUESTION_EQUIPE.confidentialite));
    expect(cgu).toContain(html(CGU_QUESTION_EQUIPE_ESPACE));
    expect(cgu).not.toContain("depuis ton profil pour décrire");
    etat.__D10_OUVERT__ = false;
    const confF = renderToStaticMarkup(<ConfidentialitePage />);
    const cguF = renderToStaticMarkup(<CguPage />);
    for (const t of [E.mesure, E.donneesReplique, E.donneesLu, E.baseReplique, E.baseLu, E.dureeReplique, E.dureeLu]) expect(confF).not.toContain(html(t));
    expect(confF).not.toContain("tes questions et nos réponses)");
    expect(cguF).toContain(html(CGU_QUESTION_EQUIPE.texte));
    expect(cguF).not.toContain("ton espace (Mes questions)");
    expect(cguF).not.toContain(html(PHRASE_RETROUVER_CGU));
  });
});

describe("T11 : lignes de l'ancien abonné sur `/abonnement`", () => {
  it("chaque ligne ne dit que ce qui existe (lot D10b : partie non nulle seule, historique selon les nombres), pluriels accordés", () => {
    const l = (etapes: number, favoris: number, questions: number, repliques: number) => lignesDepuisComptes({ etapes, favoris, questions, repliques });
    expect(l(0, 0, 0, 0)).toEqual([]);
    expect(l(4, 0, 0, 0)).toEqual(["Ta progression est gardée : 4 étapes faites."]);
    expect(l(1, 0, 0, 0)).toEqual(["Ta progression est gardée : 1 étape faite."]);
    expect(l(0, 3, 0, 0)).toEqual(["Tes favoris sont gardés : 3 favoris."]);
    expect(l(0, 1, 0, 0)).toEqual(["Tes favoris sont gardés : 1 favori."]);
    expect(l(1, 1, 0, 0)).toEqual(["Tes favoris et ta progression sont gardés : 1 étape faite, 1 favori."]);
    expect(l(7, 3, 0, 2)).toEqual(["Tes favoris et ta progression sont gardés : 7 étapes faites, 3 favoris.", "Tes répliques sont gardées."]);
    expect(l(0, 0, 2, 0)).toEqual(["Ton historique de questions est gardé."]);
    expect(l(0, 0, 1, 1)).toEqual(["Ton historique de questions et tes répliques sont gardés."]);
    // Jamais un historique de questions annoncé sans question (relecture @reviewer T11 b).
    for (const r of [1, 5]) expect(l(2, 0, 0, r).join(" ")).not.toContain("questions");
  });
  it("fermé : aucune ligne, sans lire ni session ni base ; abonné actif ou compte jamais abonné : aucune ligne", async () => {
    expect(await lignesAncienAbonne(false)).toEqual([]);
    expect(lireAccesEspace).not.toHaveBeenCalled();
    lireAccesEspace.mockResolvedValueOnce({ acces: "ouvert", userId: "u1" });
    expect(await lignesAncienAbonne(true)).toEqual([]);
    lireAccesEspace.mockResolvedValueOnce({ acces: "abonnement", userId: "u1", ancienAbonne: false });
    expect(await lignesAncienAbonne(true)).toEqual([]);
  });
});

describe("missions : préfixe « DÉFI XXX : » retiré à l'affichage seulement", () => {
  const liste = missions as Array<{ id: string; enonce: string[] }>;
  it("les 107 énoncés affichés commencent sans « DÉFI », par une majuscule ; la donnée garde le préfixe", () => {
    expect(liste).toHaveLength(107);
    for (const m of liste) {
      const affiche = enonceAffiche(m.enonce);
      expect(m.enonce[0].startsWith("DÉFI ")).toBe(true);
      expect(affiche[0]).not.toMatch(/^DÉFI/);
      expect(affiche[0].charAt(0)).toBe(affiche[0].charAt(0).toLocaleUpperCase("fr-FR"));
      expect(m.enonce[0].toLowerCase()).toContain(affiche[0].slice(1, 40).toLowerCase());
      expect(affiche.slice(1)).toEqual(m.enonce.slice(1));
    }
  });
  it("un texte sans préfixe passe tel quel", () => {
    expect(enonceAffiche(["Raconte ta journée.", "DÉFI X : reste"])).toEqual(["Raconte ta journée.", "DÉFI X : reste"]);
  });
});

/** Références figées (prises sur le code d'avant D10, voir REPLIT_ACTIONS « lot D10 »). Jamais régénérées pour faire passer un test. */
const HACHAGES = {
  onboardingPremium: "201a92423e3d834eba23c044850fe19805d4cca78aab547f2fc5004e48f254b7",
  e0Ferme: "3cc6a8a2ac60cbb066f505ed3e8a8bd7debaf1006acea0f990b991655f2e531d",
  paiementNonTouches: "582b4f852898171b08cad11076913e2a5cef5893617ee26ed914bbd6336252ab",
  fichiers: {
    // s26 allègement du tunnel (décisions de Thomas du 22/11) : REASS sans « Premium : », CGU + confidentialité
    // + lettre sous le bouton de /register, puis variante « avec lien » de la garantie retirée. Changement voulu, hors §6 D10.
    "config/textes/offre.ts": "2eb6afe84fa7675d9ac777edc5d7ed20d668be81b4ec5dcdf6addc1db2f67433",
    "config/textes/parcours-emails.ts": "356fff7e47b215fd117c2b756bae1671faedae518bd7587798f08f0f700e0625",
    "config/textes/lettre-hebdo-s21.ts": "6f988c87929bd04bb96fe833b194105009488a27d40c410009b2a314558724a0",
    "lib/faqs.ts": "709913ccce713ab6fe3a3af7994b270a4286c5fe703e4b0a1e0306b2d890fb11",
    "components/layout/footer.tsx": "49483435a3a3d5ff80b2e33d17e6c22df5ceef6d2727d87f65f51ba97b94e319",
    "lib/llms-content.ts": "87842325825ebad22546170ad053336d839587eca10f73a69897f5f7c7c1af0a",
    "app/(dashboard)/a-propos/page.tsx": "f1f0d3e995f8fa076431317ca77ab440b04c3d59b0fea9653951ceb21662c5d4",
    // Navigation v6 (s25, lot A) : fil d'Ariane visible sous l'interrupteur, aucun texte du §6 touché (fermé : même rendu).
    // s27 (30/11) : hachage mis à jour (raison : vidéo du jour en tête du HTML et liste du lecteur connecté lue par le
    // serveur ; imports, une fonction de lecture et une prop seulement, aucun texte touché).
    "app/(dashboard)/videos/page.tsx": "41963c0e317d8d29f7d372cbda2cb77d3c40842eb7db0b312bd8ca7e99d61f99",
    // Lot D11c : colonne de l'abonné (`ColonneParcours`, code de mise en page seulement, aucun texte touché).
    // Navigation v6 (s25, lot A) : fil d'Ariane visible sous l'interrupteur, aucun texte touché.
    // v6 tour 1, lot 2 (point 12) : grille « Explore aussi » et cartes à filet sous l'interrupteur, aucun texte touché.
    // v6 tour 3, lot 2 (points 1 et 12) : en-tête centré, page sur la coque et colonne centrée des blocs autres que
    // la liste des cartes, sous l'interrupteur ; aucun texte touché.
    // v6 tour 5 (arbitrage 1) : « Explore aussi » et le titre de la FAQ centrés sous l'interrupteur ; aucun texte touché.
    // s26 (Parcours et Vannes) : grille 8/4 et classes de `typo.ts` sous l'interrupteur, classes seules (HTML serveur
    // ouvert identique hors attributs `class`, rendu fermé identique au caractère près) ; aucun texte touché.
    // s26 parcours connecté : hachage mis à jour (raison : en-tête, « Explore aussi », bas de page et FAQ sur 12
    // colonnes, `disposition="pleine"`, sous l'interrupteur ; classes et commentaires seulement, aucun texte touché).
    "app/(dashboard)/parcours/(liste)/page.tsx": "72cce62c2c5de2b83886f8675b2b76824550d1e05911033b98a398fb54eb76e6",
  } as Record<string, string>,
};
