import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SUITE_THEME_ESPACE_LARGE, type SuiteTheme } from "@/config/suite-theme";
import { frPonctuation } from "@/lib/fr-typo";
import { cn } from "@/lib/utils";

/**
 * Chantier 1 (12/12) : rangée « suite du thème » en fin de section d'article. Une seule forme à toutes les
 * largeurs (critique §2) : étiquette (T1) au-dessus, libellé du thème (T2) dessous, chevron décoratif.
 * Rangée entière = un seul lien ; nom accessible = « T1 T2 » (texte visible, WCAG 2.5.3).
 * Bordure `border-border` (comme les cartes, pas celle des champs), jamais de violet ni de `data-blog-cta*` :
 * ce n'est pas un encart. `data-blog-suite` : zone `suite-theme` de `blog-sortie-clic` (linkZone).
 * Rendu serveur, identique pour visiteur, compte gratuit et Premium.
 */
export function SuiteThemeLigne({ suite }: { suite: SuiteTheme }) {
  return (
    <Link
      href={suite.href}
      data-blog-suite={suite.ancre}
      className={cn(
        SUITE_THEME_ESPACE_LARGE.has(suite.ancre) ? "mt-8" : "mt-6",
        "group flex min-h-16 w-full items-center justify-between gap-3 rounded-lg border border-border bg-background-card px-4 py-3 no-underline transition-colors duration-150 hover:border-border-hover hover:bg-background-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-background-elevated motion-reduce:transition-none",
      )}
    >
      <span className="flex flex-col">
        <span className="text-sm leading-5 text-text-secondary">{frPonctuation(suite.t1)}</span>{" "}
        <span className="text-base font-semibold leading-6 text-accent-link group-hover:underline group-focus-visible:underline">
          {frPonctuation(suite.t2)}
        </span>
      </span>
      <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-accent-link" />
    </Link>
  );
}
