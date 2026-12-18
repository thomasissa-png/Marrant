/**
 * Carnet de janvier 2027 (s27, 07/12) : déposé avant le 20/12, donc sans alerte du contenu mensuel.
 * Le fichier embarqué est la copie exacte de la version validée à l'aveugle
 * (`docs/copy/carnet-2027-01/fiches-v12.json`, 30 fiches à 10/10). Il reste caché jusqu'au
 * 01/01/2027 00:00 heure de Paris : décembre reste le carnet courant d'ici là.
 * 18/12 : v13 = v12 + le seul champ `apercu` de la fiche offerte (offre placée tôt, fiches-v13-changements.md).
 */
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { CARNET_ACCROCHE_MAX, getCarnetExtrait, getCurrentCarnet, listCarnetMonths, parseCarnets } from "@/lib/carnet";
import { diagnostiquer } from "@/lib/contenu-mensuel";

const DATA = path.join(__dirname, "..", "..", "data", "carnet");
const SOURCE = path.join(__dirname, "..", "..", "..", "..", "..", "docs", "copy", "carnet-2027-01", "fiches-v13.json");

const lire = (fichier: string): unknown => JSON.parse(fs.readFileSync(path.join(DATA, fichier), "utf8"));
const sha256 = (f: string) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");

const carnets = parseCarnets(["2026-10.json", "2026-11.json", "2026-12.json", "2027-01.json"].map(lire));
const janvier = carnets.find((c) => c.mois === "2027-01")!;
const moisPresents = carnets.map((c) => c.mois);

describe("fichier 2027-01.json", () => {
  it("octets identiques à la version validée (docs/copy/carnet-2027-01/fiches-v13.json)", () => {
    expect(sha256(path.join(DATA, "2027-01.json"))).toBe(sha256(SOURCE));
    expect(sha256(path.join(DATA, "2027-01.json"))).toBe("1cb5dff58922e92d999660c8bd9c31e8fe7ec3e0055384755720fc360ccabb59");
  });

  it("passe le schéma : 30 fiches, une seule offerte (2027-01-06), accroches présentes et courtes", () => {
    expect(parseCarnets([lire("2027-01.json")])).toHaveLength(1);
    expect(janvier.fiches).toHaveLength(30);
    expect(new Set(janvier.fiches.map((f) => f.id)).size).toBe(30);
    expect(janvier.fiches.filter((f) => f.offerte === true).map((f) => f.id)).toEqual(["2027-01-06"]);
    for (const f of janvier.fiches) {
      expect(f.accroche).toBeTruthy();
      expect(f.accroche!.length).toBeLessThanOrEqual(CARNET_ACCROCHE_MAX);
    }
  });

  it("caché jusqu'au 31/12 23:59:59 Paris, courant le 01/01 00:00 avec la fiche offerte 2027-01-06", () => {
    const avant = new Date("2026-12-31T22:59:59Z");
    const minuit = new Date("2026-12-31T23:00:00Z");
    expect(getCurrentCarnet(carnets, avant)?.mois).toBe("2026-12");
    expect(listCarnetMonths(carnets, avant)).not.toContain("2027-01");
    expect(getCurrentCarnet(carnets, minuit)?.mois).toBe("2027-01");
    expect(getCarnetExtrait(carnets, minuit)?.fiche.id).toBe("2027-01-06");
    expect(getCarnetExtrait(carnets, minuit)?.totalFiches).toBe(30);
  });
});

describe("garde-fou du contenu mensuel avec janvier déposé", () => {
  it("ok du 07/12 au 31/12, y compris à partir du 20/12 (plus d'alerte prochain-manquant)", () => {
    expect(diagnostiquer(moisPresents, new Date("2026-12-07T08:00:00Z"))).toMatchObject({ etat: "ok", alerte: null });
    expect(diagnostiquer(moisPresents, new Date("2026-12-20T08:00:00Z"))).toMatchObject({ etat: "ok", alerte: null });
    expect(diagnostiquer(moisPresents, new Date("2026-12-31T22:59:59Z"))).toMatchObject({ etat: "ok", alerte: null });
  });
});
