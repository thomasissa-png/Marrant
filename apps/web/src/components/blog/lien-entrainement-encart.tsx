import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { MasquePourPremium } from "@/components/blog/masque-pour-premium";
import { BLOC_APPEL, BOUTON_BLOC_APPEL } from "@/components/layout/gabarit";
import type { LienEntrainement } from "@/config/lien-entrainement";
import { parcoursEtape1Href } from "@/lib/entrees-parcours";
import { frTypo } from "@/lib/fr-typo";
import { cn } from "@/lib/utils";

/**
 * Lien d'entraînement au fil d'un article (20/12/2026, `config/lien-entrainement.ts`) : une accroche et
 * UN bouton gratuit vers l'étape 1 d'un parcours. Même carte que les encarts du blog (`BLOC_APPEL`),
 * bouton niveau 2 (`outline-accent` : action gratuite, le plein violet reste à Premium). Masqué pour un
 * abonné Premium, comme l'encart du milieu (`MasquePourPremium`).
 *
 * Mesure : `data-blog-cta="etape-1"` + `data-blog-cta-position` / `data-blog-cta-parcours`
 * (blog-cta-vu, blog-cta-clic) ; `?src=` du lien pour `parcours-ouvert`.
 */
export function LienEntrainementEncart({ lien }: { lien: LienEntrainement }) {
  const idAccroche = `lien-entrainement-${lien.position}`;
  return (
    <MasquePourPremium>
      <aside
        aria-labelledby={idAccroche}
        data-blog-zone="entrainement"
        data-blog-cta-position={lien.position}
        data-blog-cta-parcours={lien.parcours}
        data-lien-entrainement={lien.position}
        className={cn("my-8", BLOC_APPEL)}
      >
        <p id={idAccroche} className="text-base font-semibold leading-6 text-text-primary">{frTypo(lien.accroche)}</p>
        <Link
          href={parcoursEtape1Href(lien.parcours, lien.src)}
          data-blog-cta="etape-1"
          className={cn(buttonVariants({ variant: "outline-accent", size: "lg" }), "mt-4", BOUTON_BLOC_APPEL)}
        >
          {frTypo(lien.bouton)}
        </Link>
      </aside>
    </MasquePourPremium>
  );
}
