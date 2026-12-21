/**
 * Carnet de février 2027 (21/12) : déposé avant le 20/01, donc sans alerte du contenu mensuel.
 * Le fichier embarqué est la copie exacte de la version validée à l'aveugle (30/30 des deux côtés)
 * puis par Thomas le 21/12 (`docs/copy/carnet-2027-02/fiches-v11.json`). Il reste masqué jusqu'au
 * 01/02/2027 00:00 heure de Paris : janvier reste le carnet courant d'ici là, comme janvier l'a été
 * pour décembre (dépôt du 07/12, `carnet-janvier-2027-s27.test.ts`).
 * Les ids 2027-02-29 et 2027-02-30 sont des clés opaques (aucune fonction ne les lit comme une date).
 */
import crypto from "crypto";
import fs from "fs";
import path from "path";
import {
  CARNET_ACCROCHE_MAX,
  getCarnetApercu,
  getCarnetByMonth,
  getCarnetExtrait,
  getCurrentCarnet,
  listCarnetMonths,
  parseCarnets,
} from "@/lib/carnet";
import { diagnostiquer } from "@/lib/contenu-mensuel";
import { carnetEnRetard, cartesCarnetRafale } from "@/lib/espace/carnet-cartes";

const DATA = path.join(__dirname, "..", "..", "data", "carnet");
const SOURCE = path.join(__dirname, "..", "..", "..", "..", "..", "docs", "copy", "carnet-2027-02", "fiches-v11.json");
const FICHIER = path.join(DATA, "2027-02.json");

const lire = (fichier: string): unknown => JSON.parse(fs.readFileSync(path.join(DATA, fichier), "utf8"));
const sha256 = (f: string) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");

const carnets = parseCarnets(["2026-10.json", "2026-11.json", "2026-12.json", "2027-01.json", "2027-02.json"].map(lire));
const fevrier = carnets.find((c) => c.mois === "2027-02")!;
const moisPresents = carnets.map((c) => c.mois);

/** 31/01/2027 23:59:59 à Paris (UTC+1 en hiver), puis minuit pile le 01/02. */
const AVANT = new Date("2027-01-31T22:59:59Z");
const MINUIT = new Date("2027-01-31T23:00:00Z");

describe("fichier 2027-02.json", () => {
  it("octets identiques à la version validée (docs/copy/carnet-2027-02/fiches-v11.json)", () => {
    expect(sha256(FICHIER)).toBe(sha256(SOURCE));
    expect(sha256(FICHIER)).toBe("1d71e9ca7f180ffe289ae32481ef3b17a98cc830e6c67886837f98ca365ab043");
  });

  it("passe le schéma : 30 fiches, une seule offerte (2027-02-25), accroches présentes et courtes", () => {
    expect(parseCarnets([lire("2027-02.json")])).toHaveLength(1);
    expect(fevrier.titre).toBe("Carnet de février");
    expect(fevrier.fiches).toHaveLength(30);
    expect(new Set(fevrier.fiches.map((f) => f.id)).size).toBe(30);
    expect(fevrier.fiches.filter((f) => f.offerte === true).map((f) => f.id)).toEqual(["2027-02-25"]);
    for (const f of fevrier.fiches) {
      expect(f.accroche).toBeTruthy();
      expect(f.accroche!.length).toBeLessThanOrEqual(CARNET_ACCROCHE_MAX);
    }
  });

  it("zéro tiret cadratin dans tout le fichier", () => {
    expect(fs.readFileSync(FICHIER, "utf8")).not.toContain("—");
  });
});

describe("février masqué jusqu'au 01/02/2027 00:00 Paris", () => {
  it("31/01 23:59:59 Paris : janvier courant, février absent de la liste et introuvable par son mois", () => {
    expect(getCurrentCarnet(carnets, AVANT)?.mois).toBe("2027-01");
    expect(listCarnetMonths(carnets, AVANT)).not.toContain("2027-02");
    expect(getCarnetByMonth("2027-02", carnets, AVANT)).toBeNull();
    expect(getCarnetExtrait(carnets, AVANT)?.fiche.id).toBe("2027-01-06");
    expect(getCarnetApercu(carnets, AVANT)?.ficheId).toBe("2027-01-06");
    expect(cartesCarnetRafale(undefined, carnets, AVANT).some((c) => c.id.startsWith("carnet-2027-02-"))).toBe(false);
  });

  it("aujourd'hui (21/12/2026) : décembre courant, ni janvier ni février visibles", () => {
    const leDepot = new Date("2026-12-21T10:00:00Z");
    expect(getCurrentCarnet(carnets, leDepot)?.mois).toBe("2026-12");
    expect(listCarnetMonths(carnets, leDepot)).toEqual(["2026-12", "2026-11", "2026-10"]);
  });

  it("01/02 00:00 Paris : février courant avec la fiche offerte 2027-02-25 (25e sur 30) et son aperçu", () => {
    expect(getCurrentCarnet(carnets, MINUIT)?.mois).toBe("2027-02");
    expect(listCarnetMonths(carnets, MINUIT)).toEqual(["2027-02", "2027-01", "2026-12", "2026-11", "2026-10"]);
    const extrait = getCarnetExtrait(carnets, MINUIT);
    expect(extrait?.fiche.id).toBe("2027-02-25");
    expect(extrait?.totalFiches).toBe(30);
    expect(extrait?.numero).toBe(25);
    expect(getCarnetApercu(carnets, MINUIT)).toEqual({
      mois: "2027-02",
      ficheId: "2027-02-25",
      apercu: fevrier.fiches.find((f) => f.id === "2027-02-25")!.apercu,
    });
  });

  it("01/02 00:00 Paris : janvier reste accessible par son mois, avec ses 30 fiches", () => {
    expect(getCarnetByMonth("2027-01", carnets, MINUIT)?.fiches).toHaveLength(30);
  });

  it("février publié et relu : pas en retard, ses 30 cartes (29 et 30 comprises) entrent dans la rafale", () => {
    const le15 = new Date("2027-02-15T10:00:00Z");
    expect(carnetEnRetard(undefined, carnets, le15)).toBe(false);
    const ids = cartesCarnetRafale(undefined, carnets, le15).map((c) => c.id);
    expect(ids.filter((id) => id.startsWith("carnet-2027-02-"))).toHaveLength(30);
    expect(ids).toEqual(expect.arrayContaining(["carnet-2027-02-29", "carnet-2027-02-30"]));
  });
});

describe("garde-fou du contenu mensuel avec février déposé", () => {
  it("ok en janvier, y compris à partir du 20/01 (plus d'alerte prochain-manquant)", () => {
    expect(diagnostiquer(moisPresents, new Date("2027-01-05T08:00:00Z"))).toMatchObject({ etat: "ok", alerte: null });
    expect(diagnostiquer(moisPresents, new Date("2027-01-20T08:00:00Z"))).toMatchObject({ etat: "ok", alerte: null });
    expect(diagnostiquer(moisPresents, new Date("2027-01-31T22:59:59Z"))).toMatchObject({ etat: "ok", alerte: null });
  });

  it("témoin : sans février, alerte le 20/01", () => {
    const sansFevrier = moisPresents.filter((m) => m !== "2027-02");
    expect(diagnostiquer(sansFevrier, new Date("2027-01-20T08:00:00Z"))).toMatchObject({ etat: "prochain-manquant" });
  });
});
