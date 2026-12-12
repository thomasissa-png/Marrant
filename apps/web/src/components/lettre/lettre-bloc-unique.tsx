"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { BLOC_APPEL } from "@/components/layout/gabarit";
import { LettreSucces } from "@/components/lettre/lettre-succes";
import {
  LETTRE_BLOC_UNIQUE_VARIANTE,
  LETTRE_CONFIDENTIALITE_HREF,
  LETTRE_INSCRIPTIONS_OUVERTES,
} from "@/config/lettre";
import { LETTRE_BLOC_UNIQUE, LETTRE_LIGNE_SOUS_BOUTON } from "@/config/textes/conversion-chantiers-1-2";
import { TEXTES_LETTRE } from "@/config/textes/lettre-s21";
import { useLettreFocus, useLettreInscription, useLettreVu } from "@/hooks/use-lettre-inscription";
import type { ExtraitLettre } from "@/lib/lettre/extrait";
import { NBSP, frPonctuation } from "@/lib/fr-typo";
import { isPremiumPlan } from "@/lib/parcours-access";
import { cn } from "@/lib/utils";

const T = TEXTES_LETTRE.formulaire;
const E = TEXTES_LETTRE.erreurs;
const ID = "lettre-article-unique";
const POSITION = "milieu";

/**
 * Chantier 2 du plan conversion (12/12, spec §4.4 corrigée par la critique @design §4) : bloc lettre unique
 * des articles CATALOGUE, vers 55 % du texte. Ordre du DOM = ordre visuel = ordre clavier : titre, accroche,
 * extrait du dernier numéro (absent : bloc replié sur titre et formulaire), libellé, champ, bouton en contour,
 * ligne sous le bouton et lien Confidentialité. Plus de case (décision de Thomas du 12/12) : la soumission part
 * en formule `ligne`. Deux colonnes dès 768 px de fenêtre (pas de container queries dans le projet).
 * Mesure : `lettre-vu`, `blog-lettre-vu`, `lettre-envoi`, `blog-lettre-envoi` avec `position: "milieu"` et
 * `variante: "extrait-v2"` ; `lettre-focus` inchangé. `data-masque-abonne` : jamais visible chez un abonné,
 * même avant la lecture de la session (cookie d'indice `dm_lecteur`).
 */
export function LettreBlocUnique({ slug, extrait }: { slug: string; extrait: ExtraitLettre | null }) {
  const { data: session, status } = useSession();
  const user = session?.user as { email?: string | null; plan?: string } | undefined;
  const isPremium = status === "authenticated" && isPremiumPlan(user?.plan);
  const mesure = useMemo(
    () => ({ emplacement: "article", slug, position: POSITION, variante: LETTRE_BLOC_UNIQUE_VARIANTE }),
    [slug],
  );
  const mesureBlog = useMemo(() => ({ slug, position: POSITION, variante: LETTRE_BLOC_UNIQUE_VARIANTE }), [slug]);
  const sectionRef = useRef<HTMLElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const piegeRef = useRef<HTMLInputElement>(null);
  const { etat, setEtat, erreur, setErreur, lente, attente, envoyer } = useLettreInscription(
    "article",
    slug,
    mesure,
    false,
    mesureBlog,
    "ligne",
  );
  const [email, setEmail] = useState("");
  const [modifie, setModifie] = useState(false);
  const [hauteur, setHauteur] = useState<number | undefined>(undefined);

  useLettreVu(sectionRef, LETTRE_INSCRIPTIONS_OUVERTES && !isPremium, mesure, mesureBlog);
  const signalerFocus = useLettreFocus("article", slug, POSITION);

  // E-mail du compte pré-rempli (modifiable) tant que la personne n'a rien tapé.
  useEffect(() => {
    if (!modifie && user?.email) setEmail(user.email);
  }, [user?.email, modifie]);

  useEffect(() => {
    if (erreur === "email") emailRef.current?.focus();
  }, [erreur]);

  if (!LETTRE_INSCRIPTIONS_OUVERTES || isPremium) return null;

  const occupe = etat === "envoi";
  const soumettre = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHauteur(sectionRef.current?.getBoundingClientRect().height);
    void envoyer(email, true, piegeRef.current?.value ?? "");
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby={`${ID}-titre`}
      data-lettre="article"
      data-blog-zone="lettre"
      data-blog-lettre-position={POSITION}
      data-lettre-variante={LETTRE_BLOC_UNIQUE_VARIANTE}
      data-masque-abonne=""
      // Notes @design v2 (S1) : en succès, hauteur de l'état initial gardée (aucun saut, spec §4.5) et message
      // centré verticalement, sans vide en bas.
      className={cn("relative my-10", BLOC_APPEL, etat === "succes" && "flex flex-col justify-center")}
      style={etat === "succes" && hauteur ? { minHeight: hauteur } : undefined}
    >
      {/* Recette du 12/12 (P2-1) : « Regarde ta boîte mail » remplace tout le contenu du bloc, en une colonne et
          en version compacte, pour ne pas dépasser la hauteur de l'état initial (`minHeight` figé). */}
      {etat === "succes" ? (
        <LettreSucces
          id={ID}
          compact
          attente={attente}
          erreur={erreur}
          onRenvoyer={() => void envoyer(email, true, piegeRef.current?.value ?? "", true)}
          onChanger={() => {
            setErreur(null);
            setEtat("formulaire");
          }}
        />
      ) : (
        <div className="md:grid md:grid-cols-2 md:items-start md:gap-6">
          <div>
            <p id={`${ID}-titre`} className="text-base font-semibold text-text-primary">
              {frPonctuation(LETTRE_BLOC_UNIQUE.titre)}
            </p>
            <p className="mt-1 text-sm text-text-secondary">{frPonctuation(LETTRE_BLOC_UNIQUE.accroche)}</p>
            {extrait && (
              <figure className="mt-3 border-l-2 border-border-hover pl-4">
                <figcaption className="text-xs leading-4 text-text-secondary">{frPonctuation(extrait.introduction)}</figcaption>
                <blockquote className="mt-1 text-sm leading-5 text-text-secondary">
                  <p>{frPonctuation(`« ${extrait.replique} »`)}</p>
                </blockquote>
              </figure>
            )}
          </div>

          <div className="mt-4 md:mt-0">
            {etat === "drapeau" ? (
              <p className="text-sm text-text-secondary">
                {TEXTES_LETTRE.drapeau.texte}{" "}
                <button type="button" onClick={() => setEtat("formulaire")} className="min-h-11 text-accent-link underline">
                  {TEXTES_LETTRE.drapeau.renvoyer}
                </button>
              </p>
            ) : (
              <form id={`${ID}-formulaire`} noValidate method="post" action="/api/newsletter" onSubmit={soumettre}>
                <input type="hidden" name="emplacement" value="article" />
                <input type="hidden" name="slug" value={slug} />
                <input type="hidden" name="consent" value="true" />
                <input type="hidden" name="formule" value="ligne" />
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Site web
                    <input ref={piegeRef} type="text" name="site-web" tabIndex={-1} autoComplete="off" defaultValue="" />
                  </label>
                </div>

                <label htmlFor={`${ID}-email`} className="text-sm font-medium text-text-primary">
                  {T.label}
                </label>
                <div className="mt-1 grid gap-3">
                  <div>
                    <input
                      ref={emailRef}
                      id={`${ID}-email`}
                      type="email"
                      name="email"
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="send"
                      required
                      readOnly={occupe}
                      placeholder={T.placeholder}
                      value={email}
                      onFocus={signalerFocus}
                      onChange={(e) => {
                        setModifie(true);
                        setEmail(e.target.value);
                        if (erreur === "email") setErreur(null);
                      }}
                      aria-invalid={erreur === "email" || undefined}
                      aria-describedby={erreur === "email" ? `${ID}-erreur-email` : undefined}
                      className="h-12 w-full rounded-lg border border-border-input bg-background-light px-3 text-base text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary"
                    />
                    {erreur === "email" && (
                      <p id={`${ID}-erreur-email`} role="alert" className="mt-1 text-sm text-error-text">
                        <span aria-hidden="true">! </span>
                        {E.email}
                      </p>
                    )}
                  </div>

                  {(erreur === "reseau" || erreur === "limite") && (
                    <p role="alert" className="text-sm text-error-text">
                      {erreur === "limite" ? E.limite : E.reseau}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="outline-accent"
                    size="lg"
                    aria-busy={occupe || undefined}
                    className="h-12 w-full md:w-auto md:min-w-[200px] md:justify-self-start"
                  >
                    {occupe ? T.boutonEnvoi : T.bouton}
                  </Button>
                </div>
                {lente && (
                  <p role="status" className="mt-2 text-sm text-text-secondary">
                    {T.attenteLongue}
                  </p>
                )}
                <p className="mt-2 text-xs leading-4 text-text-muted">
                  {frPonctuation(LETTRE_LIGNE_SOUS_BOUTON)}
                  {NBSP}
                  <Link
                    href={LETTRE_CONFIDENTIALITE_HREF}
                    className="relative rounded-sm underline after:absolute after:-inset-x-1 after:-inset-y-3 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-text-primary"
                  >
                    {T.lienConfidentialite}
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
