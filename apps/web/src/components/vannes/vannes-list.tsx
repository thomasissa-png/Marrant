"use client";

import { ESPACE_CLIENT_PUBLIE } from "@/config/espace-client";
import { CATEGORIES_VANNES } from "@/config/vannes-categories";
import { contenuAffiche } from "@/lib/tip-prose";
import { useEffect, useRef, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, FILET_MASQUE } from "@/components/ui/card";
import { CADRE_CARTE_NEUTRE } from "@/components/espace/carte/styles";
import { PASTILLE } from "@/components/espace/aujourdhui/tableau";
import { META, META_FORT, TEXTE_FORT } from "@/components/espace/typo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { chipClass, RANGEE_CHIPS_UNE_LIGNE } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { FavoriteButton } from "@/components/ui/favorite-button";
import { ShareButton } from "@/components/ui/share-button";
import { ReactionButtons } from "@/components/ui/reaction-buttons";
import { ErrorState } from "@/components/ui/error-state";
import { EmptyState } from "@/components/ui/empty-state";
import { PremiumModalDiffere as PremiumModal } from "@/components/premium/premium-modal-differe";
import { ListPagination } from "@/components/ui/list-pagination";
import { ListResults } from "@/components/ui/list-results";
import Link from "next/link";
import { FLECHE_CARTE_LIEN, FLECHE_CARTE_PASTILLE } from "@/components/ui/liens";
import { buildJokeSlug } from "@/lib/catalogue-slug";
import { useListPage } from "@/hooks/use-list-page";
import { MurListe } from "@/components/premium/mur-liste";
import { RangeeDefilante } from "@/components/vannes/rangee-defilante";
import { CarteFloutee } from "@/components/premium/carte-floutee";
import { useMurVu } from "@/components/premium/use-mur-vu";
import type { CataloguePage } from "@/lib/list-pagination";
import { frTypo } from "@/lib/fr-typo";

interface Joke {
  id: string;
  content: string;
  punchline: string;
  category: string;
  type: string;
  maturityLevel: number;
  // Décryptage pédagogique (Phase 1b) — nullable tant que la vanne n'est pas back-fillée
  comedyTechnique: string | null;
  techniqueExplanation: string | null;
  howToApply: string | null;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Filtres regroupés par contexte d'usage (où tu sors la vanne) : `config/vannes-categories.ts` depuis s25 (mêmes
// valeurs), partagés avec la sélection des vannes gratuites de l'API.
const CATEGORIES = CATEGORIES_VANNES;

// Labels pour les badges individuels sur chaque carte (DB enum → label lisible)
const CATEGORY_LABELS: Record<string, string> = {
  AUTODERISION: "Autodérision",
  SITUATION: "Vie quotidienne",
  ABSURDE: "Absurde",
  OBSERVATIONNEL: "Vie quotidienne",
  JEUX_DE_MOTS: "Jeux de mots",
  CULTUREL: "Vie quotidienne",
  COUPLE: "Couple & Dating",
  BOULOT: "Boulot & Collègues",
  ECOLE: "École & Études",
  GAMING: "Digital & Gaming",
  RESEAUX_SOCIAUX: "Digital & Gaming",
  DATING: "Couple & Dating",
  SOIREES: "Soirées & Apéro",
  PARENTS: "Famille",
};

const PUNCHLINE_TEASERS = [
  "Clique pour la chute",
  "Parie sur la chute, puis vérifie",
  "Celle-là, tu vas la ressortir",
  "Attention, chute en approche",
  "Tu la sens venir ?",
  "La chute est juste derrière",
  "À toi de jouer",
  "Devine d’abord, clique ensuite",
];


/**
 * s26 (`docs/design/parcours-vannes-s26.md` §3.1 et §3.2, interrupteur ouvert seulement) : classes de la liste ouverte.
 * Classes seules (page publique : mêmes éléments, mêmes textes, même ordre). Filet violet retiré (décision du 18/11,
 * masqué par classe), cadre neutre de 24 px, catégorie en pastille grise, chute en blanc, décryptage sans violet ni
 * capitales, trois colonnes dès 1024 px ; pastille active de la rangée sans aplat violet (le seul aplat de l'écran
 * reste le bouton d'offre).
 */
// s26 tour 2 (P1) : plus de pied poussé en bas (au tour 1, une amorce courte voisine d'une amorce de 6 lignes laissait
// 97 à 130 px vides entre le texte et « Révéler la chute »). s26 tour 3 (point 1) : `items-stretch` sans `mt-auto`, les
// cartes d'une rangée ont la même hauteur, le contenu reste en haut et le vide passe en FIN de carte (bas alignés).
const GRILLE_OUVERTE = "grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3";
const PASTILLE_ACTIVE_OUVERTE = cn("border-text-primary bg-background-elevated", META_FORT);
const PASTILLE_INACTIVE_OUVERTE = cn("border-border-input bg-transparent hover:border-border-hover hover:bg-background-elevated", META);
const LIEN_NEUTRE_OUVERT = "text-text-primary underline underline-offset-2 hover:text-text-secondary";
/**
 * Une dernière vanne seule sur sa rangée la prend entière de 768 à 1023 px (2 colonnes). s26 tour 3 (point 5) : dès
 * 1024 px, elle garde 1/3 (plus de `lg:col-span-3` : amorce d'une ligne sur 1 218 px, 70 % de tuile vide au tour 2).
 */
function derniereSeule(nombre: number, index: number): string {
  if (index !== nombre - 1) return "";
  return cn(nombre % 2 === 1 && "md:max-lg:col-span-2");
}

/** Liste « Toutes » du lecteur connecté, lue par le serveur selon sa session (même réponse que /api/jokes). */
export interface ListeLecteurVannes {
  jokes: Joke[];
  pagination: Pagination;
  limited: boolean;
  totalReal: number;
}

interface VannesListProps {
  /** Page rendue par le serveur (HTML crawlable, lot S1 s14). Null : chargement client seul. */
  initialData?: CataloguePage<Joke> | null;
  initialPage?: number;
  /** s27 (30/11) : lecteur connecté, sa liste déjà lue par le serveur. Null : visiteur (liste rechargée au montage). */
  listeLecteur?: ListeLecteurVannes | null;
}

export function VannesList({ initialData = null, initialPage = 1, listeLecteur = null }: VannesListProps = {}) {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";
  const { page, goToPage, resetPage, listRef, announce } = useListPage(initialPage);
  const [jokes, setJokes] = useState<Joke[]>(listeLecteur?.jokes ?? initialData?.items ?? []);
  const [pagination, setPagination] = useState<Pagination | null>(
    listeLecteur?.pagination ?? (initialData ? toPagination(initialData) : null),
  );
  const [category, setCategory] = useState("");
  const [isLoading, setIsLoading] = useState(!initialData && !listeLecteur);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [error, setError] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [limited, setLimited] = useState(listeLecteur?.limited ?? false);
  const [premiumOpen, setPremiumOpen] = useState(false);
  const [totalReal, setTotalReal] = useState(listeLecteur?.totalReal ?? 0);
  /**
   * s27 (30/11) : page déjà lue pour la session par le serveur. Tant que la page, la catégorie et la recherche sont
   * celles du serveur, on ne recharge pas : les cartes affichées ne bougent plus (avant, `/api/jokes` au montage
   * remplaçait la liste, et un toucher rapide pouvait viser une autre vanne). Dès qu'un de ces trois paramètres
   * change, la liste se recharge comme avant, y compris si on revient ensuite à la page du serveur.
   */
  const pageServie = useRef<number | null>(listeLecteur ? listeLecteur.pagination.page : null);
  // Mur Premium visible (cartes verrouillées + offre) : mesuré une fois (audit s16).
  useMurVu(limited && (jokes.length > 0 || page > 1), "vannes");

  // Éviter le flash du skeleton si le fetch est rapide
  useEffect(() => {
    if (isLoading && jokes.length === 0) {
      const timer = setTimeout(() => setShowSkeleton(true), 300);
      return () => clearTimeout(timer);
    }
    setShowSkeleton(false);
  }, [isLoading, jokes.length]);

  const fetchJokes = useCallback(async () => {
    setIsLoading(true);
    setError(false);
    const params = new URLSearchParams({ page: String(page), limit: "12" });
    if (category) params.set("category", category);
    if (searchQuery) params.set("q", searchQuery);

    // Échec du rechargement de la vue rendue par le serveur (ex. robot sans accès
    // à /api/) : on garde la liste du serveur plutôt qu'un message d'erreur.
    const fallBackToServer = () => {
      if (initialData && page === initialData.page && !category && !searchQuery) {
        setJokes(initialData.items);
        setPagination(toPagination(initialData));
      } else {
        setError(true);
      }
    };

    try {
      const res = await fetch(`/api/jokes?${params}`);
      if (res.ok) {
        const data = await res.json();
        setJokes(data.jokes);
        setPagination(data.pagination);
        setLimited(data.limited ?? false);
        setTotalReal(data.totalReal ?? 0);
      } else {
        fallBackToServer();
      }
    } catch {
      fallBackToServer();
    } finally {
      setIsLoading(false);
    }
  }, [category, page, searchQuery, initialData]);

  useEffect(() => {
    if (pageServie.current !== null && page === pageServie.current && !category && !searchQuery) return;
    pageServie.current = null;
    fetchJokes();
  }, [fetchJokes, page, category, searchQuery]);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    resetPage();
    setRevealedIds(new Set());
  };

  const togglePunchline = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Pages de la pagination (aussi annoncées après changement de page, ListResults).
  const totalPages = Math.max(
    pagination?.totalPages ?? 0,
    // Catalogue public complet (pages rendues par le serveur), hors filtre et recherche.
    !category && !searchQuery ? initialData?.totalPages ?? 0 : 0,
  );

  const pastilles = CATEGORIES.map((cat) => (
    <button
      key={cat.value}
      type="button"
      role="tab"
      aria-selected={category === cat.value}
      onClick={() => handleCategoryChange(cat.value)}
      className={chipClass(
        category === cat.value ? "active" : "idle",
        ESPACE_CLIENT_PUBLIE ? (category === cat.value ? PASTILLE_ACTIVE_OUVERTE : PASTILLE_INACTIVE_OUVERTE) : undefined,
      )}
    >
      {cat.label}
    </button>
  ));

  return (
    <>
      {/* Filtres catégories avec ARIA — PREMIUM uniquement */}
      {/* s21 B7 : plus de bandeau en haut ; la limite et les filtres Premium s'annoncent sous la liste (MurListeLimite). */}
      {/* Décision de Thomas du 14/11, interrupteur de l'espace ouvert : une seule rangée pour tous (visiteur, compte
          gratuit, abonné), « Toutes » active par défaut ; fermé, réservée à l'abonné comme avant. */}
      {limited && !ESPACE_CLIENT_PUBLIE ? null : ESPACE_CLIENT_PUBLIE ? (
        // v6 tour 1, point 8 : chevrons de 44 px dès 1 024 px quand la rangée déborde, fondu du côté qui continue.
        <RangeeDefilante label="Catégories de vannes">{pastilles}</RangeeDefilante>
      ) : (
        <div className={cn("mb-6", RANGEE_CHIPS_UNE_LIGNE)} role="tablist" aria-label="Catégories de vannes">
          {pastilles}
        </div>
      )}

      <ListResults ref={listRef} isLoading={isLoading || pagination?.page !== page} pending={isLoading && jokes.length > 0 && pagination?.page !== page} page={page} totalPages={totalPages} announce={announce}>
      {error ? (
        <ErrorState
          message="Les vannes se sont perdues en chemin."
          onRetry={fetchJokes}
        />
      ) : showSkeleton ? (
        <div className={ESPACE_CLIENT_PUBLIE ? GRILLE_OUVERTE : "grid gap-4 md:grid-cols-2"}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className={ESPACE_CLIENT_PUBLIE ? cn(CADRE_CARTE_NEUTRE, FILET_MASQUE, "animate-pulse") : "animate-pulse"} filet={ESPACE_CLIENT_PUBLIE}>
              <CardContent className="py-6">
                <div className="h-4 w-1/4 rounded bg-background-elevated" />
                <div className="mt-3 h-4 w-3/4 rounded bg-background-elevated" />
                <div className="mt-2 h-4 w-1/2 rounded bg-background-elevated" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : jokes.length === 0 ? (
        // Page au-delà de l'aperçu gratuit : cartes verrouillées + offre (plus bas).
        limited && page > 1 ? null : <EmptyState
          emoji="😅"
          emojiLabel="pas de vannes"
          title="Rien dans cette catégorie pour l’instant, même pas un jeu de mots"
          description="Essaie une autre catégorie, on a forcément un truc pour toi."
          ctaLabel="Voir toutes les vannes"
          ctaHref="/vannes"
        />
      ) : (
        <div className={ESPACE_CLIENT_PUBLIE ? GRILLE_OUVERTE : "grid gap-4 md:grid-cols-2"} role="tabpanel">
          {jokes.map((joke, index) => (
            <Card
              key={joke.id}
              // v6 tour 1, arbitrage 1 : interrupteur ouvert, la carte à filet de l'accueil.
              filet={ESPACE_CLIENT_PUBLIE}
              // Revue visuelle s21 (T2-02) : carte en colonne, rangée d'action en pied à la même place d'une carte à l'autre.
              // Règle commune aux trois murs : une dernière carte seule prend la rangée (vanne : texte court).
              className={ESPACE_CLIENT_PUBLIE
                ? cn(CADRE_CARTE_NEUTRE, FILET_MASQUE, "flex cursor-pointer flex-col p-6 transition-colors hover:border-border-hover animate-stagger-in", derniereSeule(jokes.length, index))
                : `flex h-full cursor-pointer flex-col transition-colors hover:bg-background-light animate-stagger-in${
                jokes.length % 2 === 1 && index === jokes.length - 1 ? " md:col-span-2" : ""
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => togglePunchline(joke.id)}
            >
              <CardContent className="flex flex-1 flex-col pt-0">
                {/* QA s21 tour 2 n2 : les pastilles passent à la ligne, les boutons ne rétrécissent pas ; plus de débordement à 320 px. */}
                <div className={ESPACE_CLIENT_PUBLIE ? "flex items-center justify-between gap-2" : "mb-3 flex items-center justify-between gap-2"}>
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <Badge variant="primary" className={ESPACE_CLIENT_PUBLIE ? cn(PASTILLE, "font-normal") : undefined}>
                      {CATEGORY_LABELS[joke.category] ?? joke.category}
                    </Badge>
                  </div>
                  <div className="flex shrink-0 items-center">
                    <FavoriteButton contentType="JOKE" contentId={joke.id} apercu={joke.content} />
                    <ShareButton title="Vanne - deviens-marrant.fr" text={`${joke.content}\n\n${joke.punchline}`} />
                  </div>
                </div>
                {/* Toucher l'amorce (ou la carte) révèle la chute : c'est le geste de la page. */}
                <p className={ESPACE_CLIENT_PUBLIE ? "mt-4 text-base text-text-primary" : "text-text-primary"}>{contenuAffiche(joke.content)}</p>
                {revealedIds.has(joke.id) && (
                  <p
                    id={`punchline-${joke.id}`}
                    tabIndex={-1}
                    className={ESPACE_CLIENT_PUBLIE
                      ? cn("mt-4 animate-fade-in focus:outline-none", TEXTE_FORT)
                      : "mt-3 font-semibold text-accent-link animate-fade-in focus:outline-none"}
                  >
                    {contenuAffiche(joke.punchline)}
                  </p>
                )}
                {revealedIds.has(joke.id) && (
                  <ReactionButtons jokeId={joke.id} className={ESPACE_CLIENT_PUBLIE ? "mt-4" : "mt-3"} />
                )}
                {revealedIds.has(joke.id) && joke.comedyTechnique && (
                  <div
                    className={ESPACE_CLIENT_PUBLIE
                      ? "mt-4 rounded-xl border border-border bg-background-elevated p-4 animate-fade-in"
                      : "mt-4 rounded-lg border border-accent-primary/20 bg-accent-primary/5 p-4 animate-fade-in"}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <p className={ESPACE_CLIENT_PUBLIE ? META_FORT : "text-xs font-semibold uppercase tracking-wider text-accent-link"}>
                      Pourquoi ça marche&nbsp;: {contenuAffiche(joke.comedyTechnique)}
                    </p>
                    {joke.techniqueExplanation && (
                      <p className={ESPACE_CLIENT_PUBLIE ? cn(META, "mt-2") : "mt-2 text-sm text-text-secondary"}>
                        {contenuAffiche(joke.techniqueExplanation)}
                      </p>
                    )}
                    {joke.howToApply && (
                      <div className={ESPACE_CLIENT_PUBLIE ? "mt-4 rounded-xl border border-border bg-background-card p-4" : "mt-3 rounded-md border border-border bg-background-card p-3"}>
                        <p className={ESPACE_CLIENT_PUBLIE ? META_FORT : "text-xs font-semibold text-text-primary"}>À toi de jouer</p>
                        <p className={ESPACE_CLIENT_PUBLIE ? cn(META, "mt-2") : "mt-1 text-sm text-text-secondary"}>{contenuAffiche(joke.howToApply)}</p>
                      </div>
                    )}
                    <p className={ESPACE_CLIENT_PUBLIE ? cn(META, "mt-4") : "mt-3 text-xs text-text-muted"}>
                      Tu veux voir comment une vanne se construit, pièce par pièce ?{" "}
                      <Link
                        href="/anatomie-vanne"
                        className={ESPACE_CLIENT_PUBLIE ? LIEN_NEUTRE_OUVERT : "font-medium text-accent-link underline underline-offset-2"}
                      >
                        L’anatomie d’une vanne
                      </Link>
                    </p>
                  </div>
                )}
                {/* s21 : pied de carte. Le seul lien vers la fiche (explorable, même URL) est une flèche
                    discrète au coin inférieur droit, pour ne pas voler le geste de révélation ; elle ne
                    révèle pas la chute. Présente avant comme après la révélation. */}
                {/* T2-02 : en pied (mt-auto) ; sous 1 280 px toujours sur 2 lignes, dès 1 280 px sur une ;
                    « Révéler la chute » aligné sur le texte de la carte (-ml-3 compense son padding). s26 (ouvert) : cartes sur
                    3 colonnes, pied toujours sur 2 lignes (le bouton ne se coupe plus en deux). */}
                <div className={ESPACE_CLIENT_PUBLIE ? "flex items-end gap-2 pt-4" : "mt-auto flex items-end gap-2 pt-4"}>
                  {!revealedIds.has(joke.id) && (
                    <div className={ESPACE_CLIENT_PUBLIE ? "flex min-w-0 flex-1 flex-col items-start gap-1" : "flex min-w-0 flex-1 flex-col items-start gap-1 xl:flex-row xl:items-center xl:gap-3"}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={ESPACE_CLIENT_PUBLIE ? cn("-ml-3 min-h-11", META_FORT) : "-ml-3 min-h-11"}
                        aria-expanded={false}
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePunchline(joke.id);
                          // Le bouton disparaît : le focus passe à la chute révélée.
                          requestAnimationFrame(() => document.getElementById(`punchline-${joke.id}`)?.focus());
                        }}
                      >
                        Révéler la chute
                      </Button>
                      <p className={ESPACE_CLIENT_PUBLIE ? META : "text-sm text-text-muted"}>
                        {frTypo(PUNCHLINE_TEASERS[index % PUNCHLINE_TEASERS.length])}
                      </p>
                    </div>
                  )}
                  <Link
                    href={`/vannes/${buildJokeSlug(joke)}`}
                    onClick={(e) => e.stopPropagation()}
                    className={`ml-auto shrink-0 self-end xl:self-center ${FLECHE_CARTE_LIEN}`}
                    aria-label="Voir la fiche de cette vanne"
                  >
                    <span aria-hidden="true" className={FLECHE_CARTE_PASTILLE}>
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      </ListResults>

      {/* s21 B7 : bloc de bas de liste (la limite en tête, revue visuelle s21), puis cartes floutées. */}
      {/* v6 tour 2, point 11 (interrupteur ouvert) : contenu du bloc d'offre centré, comme le bloc d'offre de l'accueil
          (titre, bouton, réassurance et lien gratuit ; la réassurance du bloc est forcée à gauche ouvert, d'où la
          seconde classe). Le bloc lui-même (`components/premium/mur-liste.tsx`) n'est pas touché. Fermé : inchangé. */}
      {limited && (jokes.length > 0 || page > 1) && (ESPACE_CLIENT_PUBLIE ? (
        // s26 (§3.3) : plus de centrage forcé, 48 px d’air au-dessus (24 ici + 24 du bloc) ; l'objet Premium (`MurListe`) n'est pas restylé,
        // sauf son bouton d'offre en contour (règle de Thomas : un seul aplat violet par écran, l'en-tête collant porte le plein).
        <div className="mt-6" data-mur-centre="">
          <MurListe liste="vannes" sansViolet />
        </div>
      ) : (
        <MurListe liste="vannes" />
      ))}

      {/* Carte floutée (une seule, concision v5) : même cadre sur les trois murs (revue visuelle s21, R10),
          sur toute la colonne de la liste, comme le mur au-dessus. v6 tour 2, point 11 : retirée interrupteur
          ouvert (elle se lisait comme un chargement resté bloqué, sous la seule offre de la page). Fermé : inchangée. */}
      {!ESPACE_CLIENT_PUBLIE && limited && (jokes.length > 0 || page > 1) && (
        <div className="mt-4 grid">
          {Array.from({ length: Math.min(1, Math.max(0, totalReal - jokes.length)) }).map((_, i) => (
            <CarteFloutee key={`locked-${i}`} onOuvrir={() => setPremiumOpen(true)} />
          ))}
        </div>
      )}

      {/* Premium Modal */}
      <PremiumModal isOpen={premiumOpen} onClose={() => setPremiumOpen(false)} reason="carte" contenu="vanne" />

      {/* Pagination : vrais liens ?page=N (crawlables, présents dans le HTML du serveur), navigation
          sans rechargement avec JS. QA v4 m-5 : visiteur ou compte sans abonnement (liste limitée),
          plus de pagination, les pages suivantes sont vides : le mur fait office de fin. L'abonné la garde. */}
      {!limited && (
        <ListPagination
          basePath="/vannes"
          page={page}
          totalPages={totalPages}
          onNavigate={goToPage}
          cibles44={ESPACE_CLIENT_PUBLIE}
        />
      )}
    </>
  );
}

function toPagination(data: CataloguePage<unknown>): Pagination {
  return { page: data.page, limit: data.limit, total: data.total, totalPages: data.totalPages };
}
