"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { YouTubePlayer } from "@/components/ui/youtube-player";
import { trackUmami } from "@/lib/umami";
import { useMurVuRef } from "@/components/premium/use-mur-vu";
import { stripEmDashes } from "@/lib/em-dash";
import { frTypo, frTypoParcours } from "@/lib/fr-typo";
import { frenchQuizQuotes } from "@/lib/parcours-labels";
import { buildAbonnementUrl } from "@/lib/premium-return";
import { VALIDATION_ETAPE } from "@/config/textes/offre";
import { Reassurance } from "@/components/ui/reassurance";
import { LigneCompte } from "@/components/ui/ligne-compte";
import { phrasesEntieres } from "@/lib/texte-court";
import { FIN_ETAPE_1 } from "@/config/textes/cta-pages";
import { CarteEtapeSuivante } from "@/components/premium/carte-etape-suivante";
import { LIEN_L2 } from "@/components/ui/liens";
import { isParcoursSlug } from "@/lib/entrees-parcours";
import {
  APERCU_LIEN,
  LIENS_FICHES,
  RETOUR_EXERCICE,
  VANNES_ETAPE,
} from "@/config/textes/parcours";
import type { Step, VideoRef } from "@/components/parcours/parcours-types";
import { CORPS_APPEL_MOBILE } from "@/components/layout/gabarit";
import { ESPACE_CLIENT_PUBLIE } from "@/config/espace-client";

/** s26 tour 2 (P3) : contour neutre posé après `buttonVariants({ variant: "primary" })` (retire fond et texte du plein). */
const CONTOUR_NEUTRE = "border border-border-input bg-transparent text-text-primary hover:border-text-muted hover:bg-background-elevated";

/**
 * Aperçu d'une étape 2+ pour un non-abonné (D1, étalon 3.1 validé) : titre
 * (en-tête), ce qu'on y apprend, format, puis le lien `OUVRIR` (`src=parcours-apercu`).
 * Aucun contenu payant reçu.
 */
export function LockedStepPreview({ step, slug }: { step: Step; slug: string }) {
  // Mur vu (audit s16 reco 17) : une fois par aperçu ouvert. s27 (chantier 0) : quand l'aperçu est à l'écran.
  const murRef = useRef<HTMLDivElement>(null);
  useMurVuRef(murRef, true, { type: "parcours-etape", src: slug, etape: step.order });
  return (
    <div ref={murRef} className="space-y-3 rounded-lg bg-background-elevated p-4">
      {(step.moduleDetail || step.why) && (
        <div>
          {/* s17 tour 2 (DES-2-06) : label comme dans l'étape ouverte, corps limité à ≈ 70 caractères par ligne. */}
          <p className="font-display text-base font-bold text-text-primary">Ce que tu vas apprendre</p>
          {/* s19 : sauts de paragraphe rendus ; typographie française (import-boulot.md §5), tous parcours
              depuis l'iter 5 (H @design, S17 @ux). s19 (N4 @design rendu) : même corps que la scène de l'étape ouverte. */}
          <p className={ESPACE_CLIENT_PUBLIE ? "mt-1 whitespace-pre-line text-base leading-7 text-text-secondary" : "mt-1 max-w-[68ch] whitespace-pre-line text-base leading-7 text-text-secondary sm:text-[15px]"}>
            {frTypoParcours(step.moduleDetail || step.why || "")}
          </p>
        </div>
      )}
      {step.moduleFormat && <p className="text-xs text-text-muted">Format : {step.moduleFormat}</p>}
      {/* Concision v5 (textes-v5-b §8) : l'aperçu finit par le lien `OUVRIR`, rien dessous
          (la REASS ne vit que sous un plein). Un seul plein par page : celui de la fin d'étape 1. */}
      <div className="border-t border-border pt-3 text-center">
        <Link href={buildAbonnementUrl(`/parcours/${slug}`, "monthly", "parcours-apercu")} className={LIEN_L2}>
          {APERCU_LIEN}
        </Link>
      </div>
    </div>
  );
}

/**
 * Mur de fin d'étape 1 pour un non-abonné : `mur-vu` type `parcours-validation` (§5.2).
 * Concision v5 (textes-v5-b §6) : « Bien joué ! », carte « Étape 2 sur {N} », une phrase, un
 * plein (`/register` puis paiement pour un visiteur), la REASS, puis la lettre en ligne discrète
 * qui déplie son champ au clic (rien si l'interrupteur de la lettre est fermé). Quiz en cours :
 * une phrase, le plein et la REASS, sans carte ni lettre.
 */
export function ValidationWall({
  slug,
  href,
  finEtape1Href,
  quizPending = false,
  etapeSuivante = null,
}: {
  slug: string;
  /** /abonnement (compte connecté sans abonnement ; repli si `finEtape1Href` est absent). */
  href: string;
  /** Plein de fin d'étape 1 (quiz fini ou en cours) : visiteur, /register avec la source et le retour vers le paiement. Absent : `href`. */
  finEtape1Href?: string;
  /** Quiz pas encore fini : variante courte, sans carte ni lettre. */
  quizPending?: boolean;
  /** Étape 2 (aperçu public) pour la carte `CarteEtapeSuivante`. */
  etapeSuivante?: Step | null;
}) {
  // s27 (chantier 0) : `mur-vu` quand le mur de fin d'étape 1 est à l'écran (il est sous toute l'étape 1), plus au montage.
  // Clé : la variante courte (quiz en cours) cède la place au mur complet sans démontage, on observe alors le nouveau bloc.
  const murRef = useRef<HTMLDivElement>(null);
  const murCourt = quizPending || !isParcoursSlug(slug);
  useMurVuRef(murRef, true, { type: "parcours-validation", src: slug, etape: 1 }, murCourt ? "court" : "complet");
  // s26, espace ouvert seulement (règle de Thomas : un seul aplat violet par écran ; l'en-tête collant porte le plein
  // d'offre) : « Passer à l'étape 2 » en contour, même libellé, même lien, même gabarit. Fermé : plein. s26 tour 2 (P3) :
  // contour NEUTRE (ce bouton n'est pas l'objet Premium : plus de bord violet dans le corps des étapes).
  const plein = cn(
    buttonVariants({ variant: "primary", size: "lg" }),
    "mt-3 h-auto min-h-12 w-full whitespace-normal py-2 text-center leading-snug sm:w-auto",
    // s26 parcours connecté, tour 2 : ouvert, 16/600 de l'échelle `typo.ts` sous 400 px aussi (plus de 15 px).
    // s26 CI : libellé de 239 px (local) à 245 px (Chromium de la CI) pour 243 px utiles entre les marges de 24 px :
    // sous 400 px, la marge interne du fermé (`CORPS_APPEL_MOBILE`, 6 px) ; libellé centré, 34 px de jeu.
    ESPACE_CLIENT_PUBLIE ? cn(CONTOUR_NEUTRE, "max-[399px]:px-1.5") : CORPS_APPEL_MOBILE,
  );
  if (murCourt) {
    return (
      <div ref={murRef} className="mt-2 border-t border-border pt-4 text-center">
        <p className="text-sm text-text-secondary">{frTypo(VALIDATION_ETAPE.texte)}</p>
        {/* Revue v3 m6 : même destination que le plein principal (visiteur : /register, src=parcours-etape). */}
        <Link href={finEtape1Href ?? href} className={plein}>
          {VALIDATION_ETAPE.bouton}
        </Link>
        {finEtape1Href && <LigneCompte />}
        <Reassurance />
      </div>
    );
  }
  return (
    <div ref={murRef} className="mt-2 space-y-4 border-t border-border pt-4" data-fin-etape-1>
      <p className="text-center font-display text-xl font-bold text-text-primary">{frTypo(FIN_ETAPE_1.titre)}</p>
      {etapeSuivante && (
        <CarteEtapeSuivante
          parcours={slug}
          numero={etapeSuivante.order}
          titre={frTypoParcours(etapeSuivante.moduleTitle ?? etapeSuivante.tip.title)}
          apercu={etapeSuivante.moduleDetail || etapeSuivante.why ? frTypoParcours(phrasesEntieres(etapeSuivante.moduleDetail || etapeSuivante.why)) : null}
        />
      )}
      <div className="text-center">
        <p className="text-sm text-text-secondary">{frTypo(FIN_ETAPE_1.phrase)}</p>
        <Link href={finEtape1Href ?? href} data-fin-etape-1-cta="premium" className={plein}>
          {FIN_ETAPE_1.bouton}
        </Link>
        {finEtape1Href && <LigneCompte />}
        <Reassurance />
      </div>
      {/* Finition du tour 3 : la lettre gratuite est rendue sous la liste des étapes (parcours-detail.tsx). */}
    </div>
  );
}

export function VideoCard({ video, seule = false, titreIncruste = false }: { video: VideoRef; seule?: boolean; titreIncruste?: boolean }) {
  return (
    // s18 (M-2 @design) : vidéo seule de l'étape, en largeur pleine et disposition horizontale dès sm.
    <div className={`overflow-hidden rounded-lg border border-border${seule ? " sm:col-span-2 sm:grid sm:grid-cols-2 sm:gap-4" : ""}`}>
      {/* Lecteur intégré : on ne quitte plus le parcours au milieu d'une étape (T31) */}
      <div className="relative aspect-video self-start bg-background-elevated">
        <YouTubePlayer youtubeId={video.youtubeId} title={`${video.title} de ${video.artist}`} titreIncruste={titreIncruste} />
      </div>
      <div className="p-3">
        <p className="text-sm font-medium text-text-primary">{video.artist}</p>
        <p className="text-xs text-text-secondary">{frTypoParcours(video.title)}</p>
        {/* s17 tour 1 (DES-1-13) : description lisible, lien en cible de 44 px. */}
        <p className="mt-1 text-sm text-text-secondary">{frTypoParcours(stripEmDashes(video.why))}</p>
        {video.href && (
          <Link href={video.href} className="inline-flex min-h-[44px] items-center text-sm text-accent-link underline underline-offset-2">
            {LIENS_FICHES.video}
          </Link>
        )}
      </div>
    </div>
  );
}

/** s26 tour 2 (P3, ouvert seulement) : « Vannes à pratiquer » en bloc neutre (plus de teinte ni de bord violets). */
const BLOC_VANNES = ESPACE_CLIENT_PUBLIE ? "rounded-xl bg-background-elevated p-4" : "rounded-lg border border-accent-primary/20 bg-accent-primary/5 p-4";

/**
 * Vannes de l'étape (D4). Abonné : les vannes actives servies par l'API, avec
 * lien vers leur fiche. Non-abonné (étape 1) : leur nombre, sans contenu.
 */
export function StepJokes({ step, isPremium }: { step: Step; isPremium: boolean }) {
  const jokes = step.jokes ?? [];
  if (isPremium && jokes.length > 0) {
    return (
      <div className={BLOC_VANNES}>
        <h4 className="mb-1 font-display text-base font-bold text-text-primary">{VANNES_ETAPE.titre}</h4>
        {/* s17 tour 1 (DES-1-15) : amorce en retrait, chute en avant, vannes séparées d'un filet. */}
        <ul className="divide-y divide-border">
          {jokes.map((j) => (
            <li key={j.id} className="py-3 text-sm last:pb-0">
              {/* s18 (D4 @ux) : répliques entre apostrophes droites rendues en « … » (ponctuation seulement). */}
              <p className="text-text-secondary">{frTypoParcours(frenchQuizQuotes(stripEmDashes(j.content)))}</p>
              <p className="mt-1 font-semibold text-text-primary">{frTypoParcours(frenchQuizQuotes(stripEmDashes(j.punchline)))}</p>
              <Link href={j.href} className="inline-flex min-h-[44px] items-center text-sm text-accent-link underline underline-offset-2">
                {VANNES_ETAPE.voirFiche}
                <span className="sr-only"> : {j.technique ?? j.content}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  const count = step.jokeCount ?? step.jokeIds?.length ?? 0;
  if (isPremium || count === 0) return null;
  return (
    <div className={BLOC_VANNES}>
      <h4 className="mb-2 font-display text-base font-bold text-text-primary">{VANNES_ETAPE.titre}</h4>
      <p className="text-sm text-text-secondary">{VANNES_ETAPE.apercuVisiteur(count)}</p>
    </div>
  );
}

export type Resultat = (typeof RETOUR_EXERCICE.options)[number]["resultat"];

/**
 * Retour sur l'exercice (PM-06) : 3 valeurs fermées, facultatif, jamais exigé
 * pour valider, aucun champ libre ni stockage (avis @legal s17). Événement
 * `etape-retour {parcours, etape, resultat}` (data-analyst §5.1) pour le
 * visiteur SEULEMENT : pour un abonné, la donnée part en base via la route du
 * lot A (onSelect) et n'est pas recopiée dans Umami (avis @legal §2, réserve N2 s17).
 */
export function ExerciseFeedback({
  slug,
  etape,
  initial = null,
  isPremium = false,
  onSelect,
}: {
  slug: string;
  etape: number;
  /** Abonné Premium : aucun événement Umami (la base compte déjà). */
  isPremium?: boolean;
  /** Choix déjà enregistré (abonné). */
  initial?: string | null;
  /** Abonné : enregistrement serveur (`POST /api/parcours/[id]/retour`, lot A). */
  onSelect?: (resultat: Resultat) => void;
}) {
  const [choix, setChoix] = useState<Resultat | null>(null);
  const actif = choix ?? (RETOUR_EXERCICE.options.find((o) => o.resultat === initial)?.resultat ?? null);
  return (
    <div className="rounded-lg border border-border p-3">
      <p className="text-sm font-medium text-text-primary" id={`retour-${etape}`}>
        {RETOUR_EXERCICE.question}
      </p>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row" role="group" aria-labelledby={`retour-${etape}`}>
        {RETOUR_EXERCICE.options.map((o) => (
          <Button
            key={o.resultat}
            type="button"
            size="sm"
            // s17 tour 1 (DES-1-13) : cible de 44 px à toutes les largeurs.
            className="min-h-[44px]"
            variant={actif === o.resultat ? "primary" : "outline"}
            aria-pressed={actif === o.resultat}
            onClick={() => {
              if (actif === o.resultat) return;
              setChoix(o.resultat);
              if (!isPremium) trackUmami("etape-retour", { parcours: slug, etape, resultat: o.resultat });
              onSelect?.(o.resultat);
            }}
          >
            {o.label}
          </Button>
        ))}
      </div>
      <p role="status" className="mt-2 text-xs text-text-muted">
        {choix ? RETOUR_EXERCICE.options.find((o) => o.resultat === choix)?.reponse : ""}
      </p>
    </div>
  );
}
