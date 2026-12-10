/**
 * Carnets relus (s27, 10/12) : CI rouge le 10/12 sur un commit docs seul. `FICHES_CARNET_RELUES` ne
 * contenait qu'octobre et novembre : en décembre, `carnetEnRetard` était vrai (aucune fiche relue du mois),
 * la rafale ne servait une situation nouvelle qu'un jour sur deux et aucune carte du carnet de décembre.
 * Les jours impairs, un compte neuf n'avait aucune carte. Décembre et janvier 2027 sont validés : ils
 * comptent comme relus. Garde-fou : tout carnet déposé dans `data/carnet/` doit être dans la liste.
 */
import fs from "fs";
import path from "path";
import situationPoele from "@/lib/espace/fixtures/situation-coloc-la-poele.json";
import { ficheSchema, type Fiche } from "@/lib/espace/fiches-schema";
import { cartesDesSituations, composerRafale, type CarteRafale, type EntreeRafale } from "@/lib/espace/rafale";
import { FICHES_CARNET_RELUES, carnetEnRetard, cartesCarnetRafale } from "@/lib/espace/carnet-cartes";
import { parseCarnets } from "@/lib/carnet";

const DATA = path.join(__dirname, "..", "..", "data", "carnet");
const FICHIERS = fs.readdirSync(DATA).filter((f) => /^\d{4}-\d{2}\.json$/.test(f)).sort();
const lire = (fichier: string): unknown => JSON.parse(fs.readFileSync(path.join(DATA, fichier), "utf8"));
const carnets = parseCarnets(FICHIERS.map(lire));

type Situation = Extract<Fiche, { type: "situation" }>;
const poele = ficheSchema.parse(situationPoele) as Situation;

const LE_10_DECEMBRE = new Date("2026-12-10T10:00:00Z");
const LE_15_JANVIER = new Date("2027-01-15T10:00:00Z");
const JOUR = 86_400_000;

describe("garde-fou : chaque carnet déposé est dans FICHES_CARNET_RELUES", () => {
  it("les carnets du dépôt passent tous le schéma (aucun écarté en silence)", () => {
    expect(FICHIERS.length).toBeGreaterThanOrEqual(4);
    expect(carnets.map((c) => `${c.mois}.json`)).toEqual(FICHIERS);
  });

  it.each(FICHIERS)("%s : toutes ses fiches sont relues", (fichier) => {
    const carnet = parseCarnets([lire(fichier)])[0];
    const manquantes = carnet.fiches.map((f) => f.id).filter((id) => !FICHES_CARNET_RELUES.has(id));
    if (manquantes.length > 0) {
      throw new Error(
        `Carnet ${carnet.mois} : ${manquantes.length} fiche(s) sur ${carnet.fiches.length} absente(s) de FICHES_CARNET_RELUES ` +
          `(${manquantes.join(", ")}). Une fois le carnet validé, ajouter jours("${carnet.mois}", ${carnet.fiches.length}) ` +
          `à FICHES_CARNET_RELUES dans apps/web/src/lib/espace/carnet-cartes.ts. Sinon, le mois venu, aucune de ses cartes ` +
          `n'entre dans la rafale et carnetEnRetard passe à vrai (une situation nouvelle un jour sur deux, CI rouge du 10/12/2026).`,
      );
    }
  });

  it("ids des fiches au format AAAA-MM-JJ du mois du carnet", () => {
    for (const c of carnets) expect(c.fiches.every((f) => new RegExp(`^${c.mois}-\\d\\d$`).test(f.id))).toBe(true);
  });
});

describe("carnet à jour avec les données réelles", () => {
  it("10/12/2026 : décembre publié et relu, pas en retard ; ses 30 cartes entrent dans la rafale", () => {
    expect(carnetEnRetard(undefined, carnets, LE_10_DECEMBRE)).toBe(false);
    const ids = cartesCarnetRafale(undefined, carnets, LE_10_DECEMBRE).map((c) => c.id);
    expect(ids.filter((id) => id.startsWith("carnet-2026-12-"))).toHaveLength(30);
    // Janvier, masqué jusqu'au 01/01, n'entre pas encore.
    expect(ids.some((id) => id.startsWith("carnet-2027-01-"))).toBe(false);
  });

  it("15/01/2027 : janvier publié et relu, pas en retard ; ses 30 cartes entrent dans la rafale", () => {
    expect(carnetEnRetard(undefined, carnets, LE_15_JANVIER)).toBe(false);
    const ids = cartesCarnetRafale(undefined, carnets, LE_15_JANVIER).map((c) => c.id);
    expect(ids.filter((id) => id.startsWith("carnet-2027-01-"))).toHaveLength(30);
  });

  it("témoin : avec l'ancienne liste (octobre et novembre seuls), décembre est « en retard »", () => {
    const anciennes = new Set([...FICHES_CARNET_RELUES].filter((id) => id < "2026-12"));
    expect(carnetEnRetard(anciennes, carnets, LE_10_DECEMBRE)).toBe(true);
  });
});

describe("rafale d'un compte sans suivi, carnet à jour", () => {
  function entree(maintenant: Date, catalogue: CarteRafale[]): EntreeRafale {
    return {
      catalogue,
      entrees: ["coloc-la-poele"],
      suivis: [],
      reponsesDuJour: [],
      debutAbonnement: new Date(maintenant.getTime() - JOUR),
      nbOui: 0,
      aisePlaire: false,
      rencontreServie: false,
      carnetEnRetard: carnetEnRetard(undefined, carnets, maintenant),
      maintenant,
    };
  }

  it("10/12/2026 (jour impair) : une carte nouvelle servie", () => {
    const jourNumero = Math.floor(Date.parse("2026-12-10T00:00:00Z") / JOUR);
    expect(jourNumero % 2).toBe(1);
    const catalogue = [...cartesDesSituations([poele]), ...cartesCarnetRafale(undefined, carnets, LE_10_DECEMBRE)];
    const r = composerRafale(entree(LE_10_DECEMBRE, catalogue));
    expect(r.fini).toBe(false);
    expect(r.cartes.filter((c) => c.nouvelle)).toHaveLength(1);
  });

  it("15/01/2027 et le lendemain : une carte nouvelle chaque jour", () => {
    for (const m of [LE_15_JANVIER, new Date(LE_15_JANVIER.getTime() + JOUR)]) {
      const catalogue = [...cartesDesSituations([poele]), ...cartesCarnetRafale(undefined, carnets, m)];
      expect(composerRafale(entree(m, catalogue)).cartes.filter((c) => c.nouvelle)).toHaveLength(1);
    }
  });
});
