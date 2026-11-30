import { prisma } from "@/lib/prisma";
import { FREE_VIDEO_LIMIT } from "@/config/premium";
import { OFFRE_NOM } from "@/config/textes/offre";
import { sansExerciceVideo } from "@/lib/champs-premium";

/**
 * Liste des vidéos selon la session (règles freemium et vidéo du jour), partagée par `GET /api/videos` et par la page
 * `/videos` (s27, 30/11, recos suivies par Thomas). Déplacée telle quelle depuis la route : mêmes filtres, même ordre,
 * même limite gratuite, même vidéo du jour en tête de la page 1, même réponse.
 *
 * La page `/videos` s'en sert pour un lecteur connecté (HTML = la liste que l'API lui aurait renvoyée, plus de
 * remplacement au montage), et met la vidéo du jour en tête du HTML public avec `placerVideoDuJour`.
 */
export interface FiltresVideos {
  category?: string;
  difficulty?: string;
  q?: string;
  page: number;
  limit: number;
}

/** Jour UTC à minuit : clé de `DailyContent` (même calcul que l'API depuis toujours). */
export function jourUtc(maintenant: Date = new Date()): Date {
  const jour = new Date(maintenant);
  jour.setUTCHours(0, 0, 0, 0);
  return jour;
}

/** Identifiant de la vidéo du jour (UTC), ou null s'il n'y en a pas. */
export async function videoDuJourId(): Promise<string | null> {
  const dailyContent = await prisma.dailyContent.findUnique({
    where: { date: jourUtc() },
    select: { videoId: true },
  });
  return dailyContent?.videoId ?? null;
}

/**
 * Vidéo du jour en tête d'une page 1. Déjà dans la page : remontée. Absente : `chercher` la lit (mêmes filtres) et
 * elle prend la tête ; `garderTaille` retire alors la dernière (règle de l'API). Sans vidéo du jour : page inchangée.
 */
export async function placerVideoDuJour<T extends { id: string }>(
  videos: T[],
  dailyVideoId: string | null,
  chercher: (id: string) => Promise<T | null>,
  garderTaille = true,
): Promise<T[]> {
  if (!dailyVideoId) return videos;
  const rang = videos.findIndex((v) => v.id === dailyVideoId);
  if (rang === 0) return videos;
  if (rang > 0) return [videos[rang], ...videos.slice(0, rang), ...videos.slice(rang + 1)];
  const daily = await chercher(dailyVideoId);
  if (!daily) return videos;
  const avecDaily = [daily, ...videos];
  return garderTaille ? avecDaily.slice(0, videos.length) : avecDaily;
}

export async function listerVideos(query: FiltresVideos, isPremium: boolean) {
  const where = {
    isActive: true,
    ...(query.category && { category: query.category as never }),
    ...(query.difficulty && { difficulty: query.difficulty as never }),
    ...(query.q && {
      OR: [
        { title: { contains: query.q, mode: "insensitive" as const } },
        { channelName: { contains: query.q, mode: "insensitive" as const } },
        { description: { contains: query.q, mode: "insensitive" as const } },
      ],
    }),
  };

  const total = await prisma.video.count({ where });

  // FREE : limiter le total accessible
  const accessibleTotal = isPremium ? total : Math.min(total, FREE_VIDEO_LIMIT);
  const effectiveLimit = Math.min(query.limit, accessibleTotal - (query.page - 1) * query.limit);

  if (effectiveLimit <= 0 && !isPremium) {
    return {
      videos: [],
      pagination: {
        page: query.page,
        limit: query.limit,
        total: accessibleTotal,
        totalPages: Math.ceil(accessibleTotal / query.limit),
      },
      limited: true,
      totalReal: total,
      upgradeMessage: "Abonne-toi pour accéder à toutes les vidéos",
    };
  }

  // Récupérer la vidéo du jour pour la placer en premier (comme vannes et conseils)
  const dailyVideoId = await videoDuJourId();

  const lues = await prisma.video.findMany({
    where,
    skip: (query.page - 1) * query.limit,
    take: isPremium ? query.limit : Math.max(0, effectiveLimit),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
  });

  // Placer la vidéo du jour en premier sur la page 1 (absente de la page : lue avec les mêmes filtres, la dernière
  // sort pour garder la même taille de page).
  const videos = query.page === 1
    ? await placerVideoDuJour(lues, dailyVideoId, (id) => prisma.video.findFirst({ where: { ...where, id } }))
    : lues;

  return {
    // Points clés et exercice réservés à Premium : vidés pour tout autre compte.
    videos: isPremium ? videos : videos.map(sansExerciceVideo),
    pagination: {
      page: query.page,
      limit: query.limit,
      total: accessibleTotal,
      totalPages: Math.ceil(accessibleTotal / query.limit),
    },
    limited: !isPremium,
    totalReal: total,
    ...((!isPremium && total > FREE_VIDEO_LIMIT) ? { upgradeMessage: `${total - FREE_VIDEO_LIMIT} vidéos supplémentaires avec ${OFFRE_NOM}` } : {}),
  };
}
