import Link from "next/link";
import { chipClass } from "@/components/ui/chip";
import { autresThemes } from "@/config/suite-theme";
import { AUTRES_THEMES_ETIQUETTE } from "@/config/textes/conversion-chantiers-1-2";
import { getVannesTheme, vannesThemePath } from "@/lib/vannes-themes";

/**
 * Chantier 1 (12/12, spec §3.6 A corrigée par la critique @design §3) : en bas d'une page thème, trois autres
 * thèmes en pastilles (`chipClass`, même forme que `VannesThemeNav`), liste curatée (`autresThemes`), sans
 * titre H2/H3 (aucune structure indexée en plus). Ne dépend d'aucune donnée : affiché même si la liste est
 * vide ou la base indisponible. `data-theme-suite` : mesure `theme-suite-clic` (VannesThemeTracking).
 */
export function AutresThemes({ courant }: { courant: string }) {
  const themes = autresThemes(courant).flatMap((slug) => {
    const theme = getVannesTheme(slug);
    return theme ? [theme] : [];
  });
  if (themes.length === 0) return null;
  return (
    <div className="mt-8">
      <p className="mb-3 text-sm font-medium text-text-secondary">{AUTRES_THEMES_ETIQUETTE}</p>
      <nav aria-label="Autres thèmes de vannes">
        <ul className="flex flex-wrap gap-2">
          {themes.map((theme) => (
            <li key={theme.slug}>
              <Link href={vannesThemePath(theme.slug)} data-theme-suite={theme.slug} className={chipClass("idle")}>
                {theme.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
