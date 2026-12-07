/**
 * @jest-environment node
 *
 * Garde-fou du contenu mensuel (s27, 07/12/2026) : carnet (et lettre du mois).
 * Horloge figée (dates explicites, heure de Paris) :
 *  - mois en cours présent : rien ; absent : alerte A immédiate (point du matin) ;
 *  - mois suivant absent : rien avant le 20, alerte B le 20 et le 21, alerte A dès le 22 ;
 *  - planificateur : une fois par jour de Paris, verrou relâché si l'alerte n'est pas enregistrée.
 */
import {
  CLES_CONTENU_MENSUEL,
  CONTENU_CARNET,
  CONTENU_LETTRE_MENSUELLE,
  controlerContenusMensuels,
  diagnostiquer,
  moisSuivant,
} from "@/lib/contenu-mensuel";
import { classerAlerte } from "@/lib/admin-alerts";
import { periodesLettreValides } from "@/lib/lettre/numeros";

type Alerte = { cle: string; sujet: string; html: string; now?: Date };

function alerteur() {
  const alertes: Alerte[] = [];
  const alerter = jest.fn(async (a: Alerte) => (alertes.push(a), true));
  return { alertes, alerter };
}

const carnet = (moisPresents: string[]) => [{ contenu: CONTENU_CARNET, moisPresents }];

describe("diagnostic du contenu mensuel", () => {
  it("mois suivant calculé, passage d'année compris", () => {
    expect(moisSuivant("2026-12")).toBe("2027-01");
    expect(moisSuivant("2026-09")).toBe("2026-10");
  });

  it("mois en cours et suivant présents : ok, aucune alerte, le 25 compris", async () => {
    const { alerter } = alerteur();
    const res = await controlerContenusMensuels(new Date("2026-11-25T08:00:00Z"), carnet(["2026-11", "2026-12"]), alerter);
    expect(res[0].diagnostic).toMatchObject({ etat: "ok", alerte: null });
    expect(alerter).not.toHaveBeenCalled();
  });

  // REGRESSION: carnet de décembre manquant le 01/12/2026 non détecté (6 jours d'offre incomplète).
  it("01/12/2026, carnet de décembre absent : alerte A immédiate, fichier et conséquence nommés", async () => {
    const { alertes, alerter } = alerteur();
    const res = await controlerContenusMensuels(new Date("2026-12-01T03:00:00Z"), carnet(["2026-10", "2026-11"]), alerter);
    expect(res[0].diagnostic).toMatchObject({ etat: "manquant", moisCourant: "2026-12", alerte: { mois: "2026-12", classe: "A" } });
    expect(alertes).toHaveLength(1);
    expect(alertes[0].cle).toBe(`${CLES_CONTENU_MENSUEL.manquant}-carnet`);
    expect(classerAlerte(alertes[0].cle).classe).toBe("A");
    expect(alertes[0].sujet).toContain("décembre 2026");
    expect(alertes[0].html).toContain("apps/web/src/data/carnet/2026-12.json");
    expect(alertes[0].sujet).toContain("la page d'abonnement et les articles montrent une offre incomplète depuis le 1er");
  });

  it("heure de Paris : le 30/11 à 23 h 30 UTC, on est déjà le 1er décembre", () => {
    expect(diagnostiquer(["2026-11"], new Date("2026-11-30T23:30:00Z")).etat).toBe("manquant");
    expect(diagnostiquer(["2026-11"], new Date("2026-11-30T22:30:00Z")).etat).toBe("prochain-manquant");
  });

  it("mois suivant absent : rien le 19, alerte B le 20 et le 21, alerte A dès le 22", async () => {
    const jours: Array<[string, "B" | "A" | null]> = [
      ["2026-11-19T12:00:00Z", null],
      ["2026-11-20T12:00:00Z", "B"],
      ["2026-11-21T12:00:00Z", "B"],
      ["2026-11-22T12:00:00Z", "A"],
      ["2026-11-30T12:00:00Z", "A"],
    ];
    for (const [iso, classe] of jours) {
      const { alertes, alerter } = alerteur();
      await controlerContenusMensuels(new Date(iso), carnet(["2026-11"]), alerter);
      if (!classe) {
        expect(alertes).toHaveLength(0);
        expect(diagnostiquer(["2026-11"], new Date(iso)).etat).toBe("ok");
        continue;
      }
      expect(alertes).toHaveLength(1);
      expect(classerAlerte(alertes[0].cle).classe).toBe(classe);
      expect(alertes[0].html).toContain("apps/web/src/data/carnet/2026-12.json");
      expect(alertes[0].sujet).toContain("offre incomplète dès le 1er");
    }
  });

  it("carnet de janvier attendu à partir du 20/12 (passage d'année)", () => {
    expect(diagnostiquer(["2026-12"], new Date("2026-12-20T12:00:00Z"))).toMatchObject({
      etat: "prochain-manquant",
      alerte: { mois: "2027-01", classe: "B" },
    });
  });

  it("lettre du mois : clé distincte du carnet ; seuls les numéros VALIDE et conformes comptent", async () => {
    const { alertes, alerter } = alerteur();
    await controlerContenusMensuels(
      new Date("2027-04-22T08:00:00Z"),
      [...carnet(["2027-04", "2027-05"]), { contenu: CONTENU_LETTRE_MENSUELLE, moisPresents: ["2027-04"] }],
      alerter,
    );
    expect(alertes.map((a) => a.cle)).toEqual([`${CLES_CONTENU_MENSUEL.manquant}-lettre-mensuelle`]);
    expect(alertes[0].html).toContain("numeros.json");
    expect(periodesLettreValides([{ periode: "2027-05", statut: "VALIDE" }])).toEqual([]);
    expect(periodesLettreValides()).toEqual(expect.arrayContaining(["2026-12", "2027-01"]));
  });
});

describe("planificateur : runContenuMensuelJob", () => {
  afterEach(() => jest.resetModules());

  it("une fois par jour de Paris ; alerte non enregistrée : verrou relâché, nouvel essai", async () => {
    jest.resetModules();
    const verrous = new Set<string>();
    const releaseLock = jest.fn(async (k: string) => void verrous.delete(k));
    jest.doMock("@/lib/job-lock", () => ({
      ...jest.requireActual("@/lib/job-lock"),
      tryAcquireLock: jest.fn(async (k: string) => (verrous.has(k) ? false : (verrous.add(k), true))),
      releaseLock,
    }));
    jest.doMock("@/lib/prisma", () => ({ prisma: {} }));
    jest.doMock("@/lib/carnet", () => ({ ...jest.requireActual("@/lib/carnet"), getAllCarnets: () => [{ mois: "2026-11" }] }));
    let baseOk = false;
    const recordAdminAlert = jest.fn(async () => baseOk);
    jest.doMock("@/lib/admin-alerts", () => ({ ...jest.requireActual("@/lib/admin-alerts"), recordAdminAlert }));
    jest.spyOn(console, "log").mockImplementation();
    const { createSchedulerJobs } = await import("@/lib/scheduler/jobs");
    const jobs = createSchedulerJobs(jest.fn());

    await jobs.runContenuMensuelJob(new Date("2026-12-01T03:00:00Z"));
    expect(recordAdminAlert).toHaveBeenCalledWith(expect.objectContaining({ cle: "contenu-mensuel-manquant-carnet" }));
    expect(releaseLock).toHaveBeenCalledWith("contenu-mensuel-2026-12-01");

    baseOk = true;
    await jobs.runContenuMensuelJob(new Date("2026-12-01T03:15:00Z"));
    const appels = recordAdminAlert.mock.calls.length;
    await jobs.runContenuMensuelJob(new Date("2026-12-01T03:30:00Z"));
    expect(recordAdminAlert.mock.calls.length).toBe(appels);
    await jobs.runContenuMensuelJob(new Date("2026-12-02T03:00:00Z"));
    expect(recordAdminAlert.mock.calls.length).toBe(appels + 1);
  });
});
