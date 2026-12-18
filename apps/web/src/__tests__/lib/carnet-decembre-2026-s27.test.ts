/**
 * Carnet de décembre 2026 (s27, 07/12) : déposé avec 6 jours de retard (offre incomplète sur
 * /abonnement et dans les articles depuis le 01/12). Le fichier embarqué est la copie exacte de la
 * version validée à l'aveugle (`docs/copy/carnet-2026-12/fiches-v8.json`, 30 fiches à 10/10), passe
 * le schéma, et le garde-fou du contenu mensuel (`contenu-mensuel.ts`) repasse à `ok`.
 * 18/12 : v9 = v8 + le seul champ `apercu` de la fiche offerte (offre placée tôt, fiches-v9-changements.md).
 */
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { CARNET_ACCROCHE_MAX, getCarnetExtrait, getCurrentCarnet, parseCarnets } from "@/lib/carnet";
import { diagnostiquer } from "@/lib/contenu-mensuel";

const DATA = path.join(__dirname, "..", "..", "data", "carnet");
const SOURCE = path.join(__dirname, "..", "..", "..", "..", "..", "docs", "copy", "carnet-2026-12", "fiches-v9.json");

const lire = (fichier: string): unknown => JSON.parse(fs.readFileSync(path.join(DATA, fichier), "utf8"));
const sha256 = (f: string) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");

const carnets = parseCarnets(["2026-10.json", "2026-11.json", "2026-12.json"].map(lire));
const decembre = carnets.find((c) => c.mois === "2026-12")!;
const moisPresents = carnets.map((c) => c.mois);

describe("fichier 2026-12.json", () => {
  it("octets identiques à la version validée (docs/copy/carnet-2026-12/fiches-v9.json)", () => {
    expect(sha256(path.join(DATA, "2026-12.json"))).toBe(sha256(SOURCE));
    expect(sha256(path.join(DATA, "2026-12.json"))).toBe("6c82cbb89fa8cfb7cd772eefe39bb5882b955f9416a392d0e3d4072937f46e73");
  });

  it("passe le schéma : 30 fiches, une seule offerte (2026-12-01), accroches présentes et courtes", () => {
    expect(parseCarnets([lire("2026-12.json")])).toHaveLength(1);
    expect(decembre.fiches).toHaveLength(30);
    expect(new Set(decembre.fiches.map((f) => f.id)).size).toBe(30);
    expect(decembre.fiches.filter((f) => f.offerte === true).map((f) => f.id)).toEqual(["2026-12-01"]);
    for (const f of decembre.fiches) {
      expect(f.accroche).toBeTruthy();
      expect(f.accroche!.length).toBeLessThanOrEqual(CARNET_ACCROCHE_MAX);
    }
  });

  it("01/12 00:00 Paris : décembre courant, fiche offerte 2026-12-01 dans l'extrait", () => {
    const minuit = new Date("2026-11-30T23:00:00Z");
    expect(getCurrentCarnet(carnets, new Date("2026-11-30T22:59:59Z"))?.mois).toBe("2026-11");
    expect(getCurrentCarnet(carnets, minuit)?.mois).toBe("2026-12");
    expect(getCarnetExtrait(carnets, minuit)?.fiche.id).toBe("2026-12-01");
    expect(getCarnetExtrait(carnets, minuit)?.totalFiches).toBe(30);
  });
});

describe("garde-fou du contenu mensuel avec décembre déposé", () => {
  it("ok du 07/12 au 19/12 (heure de Paris)", () => {
    expect(diagnostiquer(moisPresents, new Date("2026-12-07T08:00:00Z"))).toMatchObject({ etat: "ok", alerte: null });
    expect(diagnostiquer(moisPresents, new Date("2026-12-19T22:59:59Z"))).toMatchObject({ etat: "ok", alerte: null });
  });

  it("à partir du 20/12, janvier 2027 absent : prochain-manquant (B le 20 et le 21, A dès le 22), attendu", () => {
    expect(diagnostiquer(moisPresents, new Date("2026-12-19T23:00:00Z"))).toMatchObject({
      etat: "prochain-manquant",
      alerte: { mois: "2027-01", classe: "B" },
    });
    expect(diagnostiquer(moisPresents, new Date("2026-12-22T08:00:00Z"))).toMatchObject({
      etat: "prochain-manquant",
      alerte: { mois: "2027-01", classe: "A" },
    });
  });
});
