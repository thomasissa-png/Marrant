import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Reassurance } from "@/components/ui/reassurance";
import { MasquePourPremium } from "@/components/blog/masque-pour-premium";
import { BOUTON_PRIX_UNE_LIGNE } from "@/components/layout/gabarit";
import { estSlugOffreTot, OFFRE_TOT, type OffreTotSlug } from "@/config/textes/offre-tot";
import { buildAbonnementUrl } from "@/lib/premium-return";
import { frTypo } from "@/lib/fr-typo";
import { cn } from "@/lib/utils";
import type { CarnetApercu } from "@/lib/carnet";
import type { ParcoursSlug } from "@/lib/entrees-parcours";

/** Position de mesure (`blog-cta-vu`, `blog-cta-clic`) : distincte de `milieu-1` et de `fin`. */
export const OFFRE_TOT_POSITION = "offre-tot";

/**
 * Spec v3 §1 : 64 px entre le CLEF de fin de « Technique 2 » et le bloc, sur ce seul emplacement
 * (`mt-16`, `mb-8` conservé). Ailleurs : `my-8`.
 */
const MARGES: Partial<Record<OffreTotSlug, string>> = {
  "repondre-moqueries-avec-humour": "mt-16 mb-8",
};

export interface OffreTotChoix {
  slug: OffreTotSlug;
  accroche: string;
  apercu: CarnetApercu;
}

/**
 * L'article porte-t-il l'offre placée tôt ? Oui seulement s'il est dans `OFFRE_TOT_SLUGS`, que son
 * accroche relue existe et que la fiche offerte du mois a un aperçu conforme. Sinon null : l'article
 * garde l'encart actuel (`DemoVanne`), à l'identique.
 */
export function offreTotPour(slug: string, apercu: CarnetApercu | null): OffreTotChoix | null {
  if (!estSlugOffreTot(slug) || !apercu) return null;
  const accroche = OFFRE_TOT.accroches[slug]?.trim();
  return accroche ? { slug, accroche, apercu } : null;
}

interface OffreTotProps {
  slug: OffreTotSlug;
  /** Accroche relue de l'article (`OFFRE_TOT.accroches`), jamais vide. */
  accroche: string;
  apercu: CarnetApercu;
  /** Parcours de la section (mesure, comme l'encart `DemoVanne`). */
  parcours: ParcoursSlug;
}

/**
 * Offre à 1,99 € placée tôt (spec `docs/ux/offre-tot-articles-v3-2026-12-18.md`) : l'encart du
 * milieu transformé, à la place de `DemoVanne`, sur les 3 articles de `OFFRE_TOT_SLUGS`. Une carte
 * dans le flux, aucun titre (h2, h3), 5 lignes : étiquette, accroche, bouton plein (+ réassurance
 * existante), aperçu rédigé de la fiche offerte (jamais coupé), lien vers cette fiche.
 * Rendu serveur ; masqué pour un abonné Premium (`MasquePourPremium`, sans vide).
 *
 * Matière de la spec (§3), pas `BLOC_APPEL` : choix délibéré pour se distinguer des CLEF.
 * Bouton : variante `primary` existante (#7C3AED, 5,70:1), jamais `bg-accent-primary` (4,23:1).
 *
 * Mesure : `data-blog-cta-position="offre-tot"` (blog-cta-vu, blog-cta-clic) ; bouton
 * `data-blog-cta="abonnement"` vers /abonnement?src=blog-offre-tot-<slug> ; lien
 * `data-blog-cta="demo-fiche"` vers /carnet?src=blog-offre-tot-fiche-<slug>#fiche-<id>.
 */
export function OffreTot({ slug, accroche, apercu, parcours }: OffreTotProps) {
  const etiquetteId = `offre-tot-${slug}`;
  return (
    <MasquePourPremium>
      <aside
        aria-labelledby={etiquetteId}
        data-blog-zone="offre-tot"
        data-blog-cta-position={OFFRE_TOT_POSITION}
        data-blog-cta-parcours={parcours}
        data-blog-cta-fiche={apercu.ficheId}
        data-offre-tot={slug}
        className={cn(
          "relative rounded-2xl border-2 border-accent-primary bg-background-card p-4 shadow-lg shadow-accent-primary/10 md:p-6",
          MARGES[slug] ?? "my-8",
        )}
      >
        <p id={etiquetteId} className="text-sm leading-5 font-medium text-text-secondary">
          {frTypo(OFFRE_TOT.etiquette)}
        </p>
        <p className="mt-2 text-xl max-[399px]:text-lg leading-7 font-semibold text-text-primary">{frTypo(accroche)}</p>
        <div className="mt-4">
          <Link
            href={buildAbonnementUrl(null, "monthly", `blog-offre-tot-${slug}`)}
            data-blog-cta="abonnement"
            className={cn(
              buttonVariants({ variant: "primary", size: "lg" }),
              BOUTON_PRIX_UNE_LIGNE,
              "w-full text-base font-semibold",
            )}
          >
            {frTypo(OFFRE_TOT.bouton)}
          </Link>
          <Reassurance />
        </div>
        <p className="mt-4 border-t border-border pt-4 text-sm leading-5 text-text-secondary">{frTypo(apercu.apercu)}</p>
        <Link
          href={`/carnet?src=blog-offre-tot-fiche-${slug}#fiche-${apercu.ficheId}`}
          data-blog-cta="demo-fiche"
          className="mt-3 flex min-h-11 items-center justify-center rounded-sm text-center text-sm leading-5 text-accent-link underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {frTypo(OFFRE_TOT.lien)}
        </Link>
      </aside>
    </MasquePourPremium>
  );
}
