"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import {
  LETTRE_ABANDON_MS,
  LETTRE_ATTENTE_LONGUE_MS,
  LETTRE_DRAPEAU_JOURS,
  LETTRE_RENVOI_SECONDES,
  LETTRE_STORAGE_KEY,
  type LettreEmplacement,
  type LettreFormule,
} from "@/config/lettre";
import { trackUmami } from "@/lib/umami";

/** Seuil de visibilité de `lettre-vu` (même règle que `blog-cta-vu`, CTA_VU_RATIO). */
export const LETTRE_VU_RATIO = 0.5;

export type LettreEtat = "formulaire" | "envoi" | "succes" | "drapeau";
export type LettreErreur = "email" | "case" | "reseau" | "limite" | null;

/** Propriétés Umami : emplacement + slug (article) ou profil (quiz). Aucune donnée personnelle. */
export type LettreMesure = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Inscription en attente de confirmation dans ce navigateur (drapeau de moins de 7 jours). */
export function drapeauLettreActif(): boolean {
  try {
    const brut = window.localStorage.getItem(LETTRE_STORAGE_KEY);
    const date = brut ? Date.parse(brut) : NaN;
    return Number.isFinite(date) && Date.now() - date < LETTRE_DRAPEAU_JOURS * 24 * 3600 * 1000;
  } catch {
    return false;
  }
}

/**
 * Adresse confirmée (QA s21 m1/m2) : le drapeau « en attente » n'a plus lieu
 * d'être, le formulaire ne doit plus dire « il reste à confirmer ».
 */
export function effacerDrapeauLettre() {
  try {
    window.localStorage.removeItem(LETTRE_STORAGE_KEY);
  } catch {
    // Stockage indisponible : rien à effacer.
  }
}

function poserDrapeau() {
  try {
    window.localStorage.setItem(LETTRE_STORAGE_KEY, new Date().toISOString());
  } catch {
    // Stockage indisponible (navigation privée) : pas de drapeau, rien de grave.
  }
}

/**
 * `lettre-vu` une fois par emplacement et par vue de page, visible à 50 % ou plus.
 * s27 : `mesureBlog` (articles « blagues », `lettreEnPremierSurArticle`) envoie AUSSI
 * `blog-lettre-vu` {slug, position}, à comparer avec `blog-cta-vu` de l'encart payant.
 */
export function useLettreVu(ref: RefObject<HTMLElement>, actif: boolean, mesure: LettreMesure, mesureBlog?: LettreMesure) {
  const envoye = useRef(false);
  const mesureRef = useRef(mesure);
  mesureRef.current = mesure;
  const mesureBlogRef = useRef(mesureBlog);
  mesureBlogRef.current = mesureBlog;
  useEffect(() => {
    const el = ref.current;
    if (!actif || !el || envoye.current || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting && e.intersectionRatio >= LETTRE_VU_RATIO) && !envoye.current) {
          envoye.current = true;
          trackUmami("lettre-vu", mesureRef.current);
          if (mesureBlogRef.current) trackUmami("blog-lettre-vu", mesureBlogRef.current);
          obs.disconnect();
        }
      },
      { threshold: LETTRE_VU_RATIO },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, actif]);
}

/**
 * s27 (plan conversion, chantier 0) : `lettre-focus` au premier focus du champ e-mail, une seule fois par bloc
 * et par vue de page (le bloc reste monté entre formulaire, envoi et succès). Sépare « jamais commencé » de
 * « commencé puis abandonné » entre `lettre-vu` et `lettre-envoi`. Propriétés : `emplacement`, et `slug` /
 * `position` quand le bloc les a (mêmes valeurs que `lettre-vu`). Jamais l'adresse ni le contenu du champ.
 */
export function useLettreFocus(emplacement: LettreEmplacement, slug?: string, position?: string): () => void {
  const envoye = useRef(false);
  return useCallback(() => {
    if (envoye.current) return;
    envoye.current = true;
    trackUmami("lettre-focus", { emplacement, ...(slug ? { slug } : {}), ...(position ? { position } : {}) });
  }, [emplacement, slug, position]);
}

/**
 * `ignorerDrapeau` : `/lettre?statut=invalide|erreur` (QA s21 m1). Le bandeau
 * renvoie vers « le formulaire de cette page » : il doit être là, même si une
 * inscription en attente est mémorisée dans ce navigateur.
 */
export function useLettreInscription(
  emplacement: LettreEmplacement,
  slug: string | undefined,
  mesure: LettreMesure,
  ignorerDrapeau = false,
  /** s27 : article « blagues », `blog-lettre-envoi` {slug, position} en plus de `lettre-envoi`. */
  mesureBlog?: LettreMesure,
  /**
   * Chantier 2 (12/12) : bloc sans case (`ligne`). Envoyé au serveur (preuve = ligne sous le bouton) ;
   * `lettre-echec` y distingue `email-local` (vérification du navigateur) et `email-serveur` (spec §5.2).
   */
  formule?: LettreFormule,
) {
  const [etat, setEtat] = useState<LettreEtat>("formulaire");
  const [erreur, setErreur] = useState<LettreErreur>(null);
  const [lente, setLente] = useState(false);
  const [attente, setAttente] = useState(0);
  const enCours = useRef(false);

  useEffect(() => {
    if (!ignorerDrapeau && drapeauLettreActif()) setEtat("drapeau");
  }, [ignorerDrapeau]);

  useEffect(() => {
    if (attente <= 0) return;
    const t = window.setTimeout(() => setAttente((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [attente]);

  const envoyer = useCallback(
    async (email: string, consent: boolean, siteWeb: string, renvoi = false): Promise<LettreErreur> => {
      if (enCours.current) return null;
      const propre = email.trim();
      const local: LettreErreur = !EMAIL_RE.test(propre) ? "email" : !consent ? "case" : null;
      if (local) {
        setErreur(local);
        trackUmami("lettre-echec", { emplacement, raison: formule && local === "email" ? "email-local" : local });
        return local;
      }
      enCours.current = true;
      setErreur(null);
      // Renvoi : on reste sur « Regarde ta boîte mail » (pas de retour au formulaire).
      if (!renvoi) {
        setEtat("envoi");
        trackUmami("lettre-envoi", mesure);
        if (mesureBlog) trackUmami("blog-lettre-envoi", mesureBlog);
      }
      const controleur = new AbortController();
      const lenteT = window.setTimeout(() => setLente(true), LETTRE_ATTENTE_LONGUE_MS);
      const abandonT = window.setTimeout(() => controleur.abort(), LETTRE_ABANDON_MS);
      let resultat: LettreErreur = "reseau";
      let raison = "reseau";
      try {
        const res = await fetch("/api/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: propre,
            consent: true,
            emplacement,
            ...(slug ? { slug } : {}),
            ...(formule ? { formule } : {}),
            "site-web": siteWeb,
          }),
          signal: controleur.signal,
        });
        if (res.ok) {
          resultat = null;
        } else if (res.status === 429) {
          resultat = raison = "limite";
        } else if (res.status === 400) {
          const corps = (await res.json().catch(() => ({}))) as { code?: string };
          // Code `formule` (12/12) : défaut de notre côté, message neutre « l'envoi n'a pas abouti ».
          resultat = corps.code === "case" ? "case" : corps.code === "formule" ? "reseau" : "email";
          raison = corps.code === "formule" ? "formule" : formule && resultat === "email" ? "email-serveur" : resultat;
        } else if (res.status === 410) {
          raison = "ferme";
        }
      } catch {
        resultat = "reseau";
      } finally {
        window.clearTimeout(lenteT);
        window.clearTimeout(abandonT);
        setLente(false);
        enCours.current = false;
      }
      if (resultat === null) {
        poserDrapeau();
        setAttente(LETTRE_RENVOI_SECONDES);
        setEtat("succes");
      } else {
        setErreur(resultat);
        setEtat(renvoi ? "succes" : "formulaire");
        trackUmami("lettre-echec", { emplacement, raison });
      }
      return resultat;
    },
    [emplacement, slug, mesure, mesureBlog, formule],
  );

  return { etat, setEtat, erreur, setErreur, lente, attente, envoyer };
}
