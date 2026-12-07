"use client";

import { useEffect, useRef, type RefObject } from "react";
import { trackUmami } from "@/lib/umami";

/** Murs Premium mesurés (audit parcours s16, reco 17). */
export type MurType = "vannes" | "conseils" | "videos";

/** Propriétés de `mur-vu` (inchangées) : `type`, `src`, et `etape` pour les murs de parcours. */
export type MurVuMesure = Record<string, string | number>;

/**
 * s27 (plan conversion, chantier 0) : seuil de `mur-vu`, même règle que `blog-cta-vu` et `lettre-vu`
 * (CTA_VU_RATIO) : le mur compte quand il est visible à 50 % ou plus, ou qu'il occupe au moins la moitié
 * de la hauteur d'écran (mur plus haut que deux écrans).
 */
export const MUR_VU_RATIO = 0.5;
const SEUILS = [0, 0.25, 0.5, 0.75, 1];

/**
 * s27 (chantier 0) : `mur-vu` une seule fois par montage, quand le mur entre RÉELLEMENT à l'écran
 * (IntersectionObserver), plus au montage : le mur des listes est sous 10 cartes, environ 3 000 px plus bas.
 * `cible()` rend l'élément du mur ; `cle` relance l'observation quand le bloc du mur change sans démontage.
 * N'ajoute rien au rendu ni au HTML. Sans IntersectionObserver (très anciens navigateurs, jsdom) : rien
 * n'est envoyé, comme `lettre-vu`.
 */
export function useMurVuObserve(cible: () => Element | null, actif: boolean, mesure: MurVuMesure, cle = ""): void {
  const envoye = useRef(false);
  const lireCible = useRef(cible);
  const mesureRef = useRef(mesure);
  useEffect(() => {
    lireCible.current = cible;
    mesureRef.current = mesure;
  });

  useEffect(() => {
    if (!actif || envoye.current || typeof IntersectionObserver === "undefined") return;
    const element = lireCible.current();
    if (!element) return;
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (envoye.current) return;
        const hauteurEcran = typeof window !== "undefined" ? window.innerHeight : 0;
        const vu = entrees.some(
          (e) =>
            e.isIntersecting &&
            (e.intersectionRatio >= MUR_VU_RATIO || (hauteurEcran > 0 && e.intersectionRect.height >= hauteurEcran * MUR_VU_RATIO)),
        );
        if (!vu) return;
        envoye.current = true;
        observateur.disconnect();
        trackUmami("mur-vu", mesureRef.current);
      },
      { threshold: SEUILS },
    );
    observateur.observe(element);
    return () => observateur.disconnect();
  }, [actif, cle]);
}

/** Variante par référence (murs de parcours : aperçu d'étape, fin d'étape 1). */
export function useMurVuRef(ref: RefObject<Element>, actif: boolean, mesure: MurVuMesure, cle = ""): void {
  useMurVuObserve(() => ref.current, actif, mesure, cle);
}

/**
 * Murs de liste (vannes, conseils, vidéos) : `visible` = le bloc `MurListe` est rendu ; l'événement part quand
 * ce bloc (`[data-mur-liste]`, déjà dans le HTML) est à l'écran. `src` = page du mur.
 */
export function useMurVu(visible: boolean, type: MurType): void {
  useMurVuObserve(
    () => (typeof document === "undefined" ? null : document.querySelector(`[data-mur-liste="${type}"]`)),
    visible,
    { type, src: type },
  );
}
