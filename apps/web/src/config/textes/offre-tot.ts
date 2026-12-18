/**
 * Offre à 1,99 € placée tôt dans les articles (encart du milieu transformé), test du 18/12/2026.
 *
 * Spec : `docs/ux/offre-tot-articles-v3-2026-12-18.md` (@design 10/10). Décision de Thomas du 18/12
 * (`docs/founder-preferences.md`, ligne du 18/12) : étalons validés, mise en ligne dès que prêt.
 * Textes : `docs/copy/etalons-offre-tot-2026-12-18.md` puis `docs/copy/textes-offre-tot-2026-12-18.md`
 * (textes finaux). Apostrophe typographique, tutoiement, zéro tiret cadratin.
 *
 * Règle : un article de la liste qui n'a pas encore d'accroche relue garde l'encart actuel
 * (`DemoVanne`), jamais de bloc offre sans texte relu.
 */
import { libelleToutOuvrir } from "@/config/textes/cta-articles-accueil";

/** Seuls articles concernés par le test (ciblage par liste explicite, spec v2 §7). */
export const OFFRE_TOT_SLUGS = [
  "repondre-moqueries-avec-humour",
  "exercices-developper-humour",
  "citation-drole",
] as const;

export type OffreTotSlug = (typeof OFFRE_TOT_SLUGS)[number];

export function estSlugOffreTot(slug: string): slug is OffreTotSlug {
  return (OFFRE_TOT_SLUGS as readonly string[]).includes(slug);
}

export const OFFRE_TOT = {
  /** Ligne 1 : étiquette (20 caractères au plus). */
  etiquette: "Le carnet du mois",
  /** Ligne 3 : bouton plein, porte générique « Tout ouvrir · 1,99 €/mois » (prix lu dans config/premium). */
  bouton: libelleToutOuvrir(),
  /** Ligne 5 : lien vers la fiche offerte en entier (30 caractères au plus). */
  lien: "Voir la réplique et l’exercice",
  /** Ligne 2 : accroche par article (60 caractères au plus, 2 lignes à 360 px). */
  accroches: {
    "repondre-moqueries-avec-humour": "Tout ouvrir et t’entraîner à répondre quand on te chambre",
    // Relus à l'aveugle (deux relectures concordantes), docs/copy/textes-offre-tot-2026-12-18.md, « Textes finaux ».
    "exercices-developper-humour": "Tout ouvrir et t’entraîner à faire rire pour de vrai",
    "citation-drole": "Tout ouvrir et t’entraîner à trouver tes propres répliques",
  } satisfies Record<OffreTotSlug, string | undefined> as Readonly<Record<OffreTotSlug, string | undefined>>,
} as const;

/** Limite prudente de l'accroche (spec v3 §2, ligne 2), en attendant la limite fixée au rendu. */
export const OFFRE_TOT_ACCROCHE_MAX = 60;
