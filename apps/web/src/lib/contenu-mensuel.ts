/**
 * Garde-fou du contenu préparé au mois (s27, 07/12/2026).
 *
 * Incident : le carnet de décembre 2026 n'a jamais été déposé ; dès le 01/12, /abonnement et
 * les articles ont montré une offre incomplète, sans aucun bruit, pendant 6 jours. Ce contrôle
 * quotidien le rend visible, AVANT le 1er si possible :
 *  - mois en cours (heure de Paris) absent ou refusé par le schéma : alerte A immédiate
 *    (`contenu-mensuel-manquant-<id>`, point du matin de Thomas) ;
 *  - à partir du 20, mois suivant absent : alerte B le 20 et le 21
 *    (`contenu-mensuel-a-preparer-<id>`, lue par la session), alerte A à partir du 22.
 *
 * Pas d'état mémorisé (contrairement au DNS) : la présence d'un mois se lit dans le build
 * déployé, `/api/health` la recalcule à chaque appel (`content.carnet`), jamais périmée.
 */
import { currentParisMonth, formatCarnetMonth } from "@/lib/carnet";

export const JOUR_PREPARATION = 20;
export const JOUR_ALERTE_A = 22;

export const CLES_CONTENU_MENSUEL = {
  /** Classe A (`CLES_ACTION_THOMAS`). */
  manquant: "contenu-mensuel-manquant",
  /** Classe B (absente de `CLES_ACTION_THOMAS`). */
  aPreparer: "contenu-mensuel-a-preparer",
} as const;

/** `prochain-manquant` n'apparaît qu'à partir du 20 (avant, c'est normal). */
export type EtatContenuMensuel = "ok" | "manquant" | "prochain-manquant";

export interface ContenuMensuel {
  id: string;
  /** « Carnet », « Lettre du mois » : début de phrase. */
  libelle: string;
  /** Ce qu'il faut déposer, chemin depuis la racine du dépôt. */
  fichier: (mois: string) => string;
  /** Conséquence visible si le mois manque (`depuis` : mois en cours, sinon « dès le 1er »). */
  consequence: (depuis: boolean) => string;
}

export const CONTENU_CARNET: ContenuMensuel = {
  id: "carnet",
  libelle: "Carnet",
  fichier: (mois) => `apps/web/src/data/carnet/${mois}.json`,
  consequence: (depuis) =>
    `la page d'abonnement et les articles montrent une offre incomplète ${depuis ? "depuis" : "dès"} le 1er`,
};

export const CONTENU_LETTRE_MENSUELLE: ContenuMensuel = {
  id: "lettre-mensuelle",
  libelle: "Lettre du mois",
  fichier: (mois) => `apps/web/src/data/lettre/numeros.json (numéro « periode »: "${mois}", statut VALIDE)`,
  consequence: (depuis) => `aucune lettre du mois ne part ${depuis ? "ce mois-ci" : "le mois prochain"}`,
};

/** « 2026-12 » → « 2027-01 ». */
export function moisSuivant(mois: string): string {
  const [a, m] = mois.split("-").map(Number);
  return m === 12 ? `${a + 1}-01` : `${a}-${String(m + 1).padStart(2, "0")}`;
}

/** Jour du mois à Paris (1-31). */
export function jourParisDuMois(now: Date): number {
  return Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", day: "numeric" }).format(now));
}

export interface Diagnostic {
  etat: EtatContenuMensuel;
  moisCourant: string;
  moisSuivant: string;
  /** Mois en défaut et classe d'alerte ; `null` : rien à signaler aujourd'hui. */
  alerte: { mois: string; classe: "A" | "B" } | null;
}

/** `moisPresents` : mois déposés ET valides au schéma (« AAAA-MM »). */
export function diagnostiquer(moisPresents: readonly string[], now: Date): Diagnostic {
  const moisCourant = currentParisMonth(now);
  const suivant = moisSuivant(moisCourant);
  const jour = jourParisDuMois(now);
  if (!moisPresents.includes(moisCourant)) {
    return { etat: "manquant", moisCourant, moisSuivant: suivant, alerte: { mois: moisCourant, classe: "A" } };
  }
  if (jour >= JOUR_PREPARATION && !moisPresents.includes(suivant)) {
    return {
      etat: "prochain-manquant",
      moisCourant,
      moisSuivant: suivant,
      alerte: { mois: suivant, classe: jour >= JOUR_ALERTE_A ? "A" : "B" },
    };
  }
  return { etat: "ok", moisCourant, moisSuivant: suivant, alerte: null };
}

export type Alerter = (a: { cle: string; sujet: string; html: string; now?: Date }) => Promise<boolean>;

/** Message d'alerte, court : quel fichier manque et ce que voit le visiteur. */
export function messageAlerte(contenu: ContenuMensuel, diag: Diagnostic): { cle: string; sujet: string; html: string } | null {
  if (!diag.alerte) return null;
  const { mois, classe } = diag.alerte;
  const courant = mois === diag.moisCourant;
  const nomMois = formatCarnetMonth(mois);
  const cle = `${classe === "A" ? CLES_CONTENU_MENSUEL.manquant : CLES_CONTENU_MENSUEL.aPreparer}-${contenu.id}`;
  const sujet = courant
    ? `${contenu.libelle} de ${nomMois} : fichier manquant, ${contenu.consequence(true)}`
    : `${contenu.libelle} de ${nomMois} : fichier pas encore déposé, ${contenu.consequence(false)}`;
  const html =
    `<p>Fichier manquant ou refusé par le schéma : ${contenu.fichier(mois)}.</p>` +
    `<p>Conséquence : ${contenu.consequence(courant)}.</p>` +
    `<p>Déposer le fichier, vérifier les tests, puis redéployer.</p>`;
  return { cle, sujet, html };
}

export interface ResultatControle {
  id: string;
  diagnostic: Diagnostic;
  /** `false` : alerte due mais non enregistrée (base illisible), à retenter. */
  enregistre: boolean;
}

/** Contrôle du jour pour chaque contenu ; alerte seulement si nécessaire. Ne lève pas si `alerter` ne lève pas. */
export async function controlerContenusMensuels(
  now: Date,
  sources: ReadonlyArray<{ contenu: ContenuMensuel; moisPresents: readonly string[] }>,
  alerter: Alerter,
): Promise<ResultatControle[]> {
  const resultats: ResultatControle[] = [];
  for (const { contenu, moisPresents } of sources) {
    const diagnostic = diagnostiquer(moisPresents, now);
    const message = messageAlerte(contenu, diagnostic);
    const enregistre = message ? await alerter({ ...message, now }) : true;
    resultats.push({ id: contenu.id, diagnostic, enregistre });
  }
  return resultats;
}
