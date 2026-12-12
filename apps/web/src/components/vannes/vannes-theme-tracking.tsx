"use client";

import { useEffect } from "react";
import { trackUmami } from "@/lib/umami";

/**
 * Chantier 1 (12/12, spec §5.2) : mesure des pages thème, sans rien rendre (écoute déléguée sur le document,
 * aucun conteneur ajouté à la page).
 *  - `theme-suite-clic` {theme, cible} : lien marqué `data-theme-suite` (module « autres thèmes » : slug du
 *    thème cible ; « Voir toutes les vannes » : `vannes`) ;
 *  - `theme-fiche-clic` {theme} : carte marquée `data-theme-fiche` (ouverture d'une fiche).
 */
export function VannesThemeTracking({ theme }: { theme: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const cible = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-theme-suite], [data-theme-fiche]") : null;
      if (!cible) return;
      if (cible.dataset.themeSuite !== undefined) {
        trackUmami("theme-suite-clic", { theme, cible: cible.dataset.themeSuite });
      } else {
        trackUmami("theme-fiche-clic", { theme });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [theme]);
  return null;
}
