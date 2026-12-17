/**
 * Tipos compartidos entre la vista clasica del perfil (`/perfil`) y la
 * vista dashboard opt-in (`/perfil/dashboard`).
 *
 * Mantiene la shape que devuelve `GET /api/user/profile` para que ambos
 * clientes consumieran el mismo endpoint sin duplicar el contrato.
 */

import type { AchievementUnlocks } from '@/lib/achievements';

export interface ProfileSeriesMini {
  id: number;
  title: string;
  origin: string;
  catalogScope: string;
  imageUrl: string | null;
  imageThumbUrl: string | null;
  year: number | null;
  country: { name: string } | null;
}

export interface ProfileReview {
  id: number;
  title: string;
  body: string;
  verdict: 'RECOMMENDED' | 'MIXED' | 'SKIP' | null;
  language: string;
  status: 'DRAFT' | 'PUBLISHED' | 'HIDDEN';
  isFeatured: boolean;
  helpfulCount: number;
  unhelpfulCount: number;
  hasSpoilers: boolean;
  publishedAt: string | null;
  updatedAt: string;
  series: {
    id: number;
    title: string;
    origin: string;
    catalogScope: string;
    imageUrl: string | null;
    imageThumbUrl: string | null;
    year: number | null;
  } | null;
}

/** Handles del usuario en sitios de seguimiento (Letterboxd, MAL, MDL). Solo se persisten en User.socials
 *  (Json field) los keys que el usuario completo — el resto undefined o
 *  null significa "no configurado". Renderizado por SocialsWidget. */
export interface UserSocials {
  letterboxd?: string | null;
  mal?: string | null;
  mdl?: string | null;
}

export interface ProfileData {
  user: {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
    role: string;
    createdAt: string;
    socials?: UserSocials | null;
  };
  stats: {
    activityYear: number;
    completedThisYear: number;
    watched: number;
    watching: number;
    abandoned: number;
    toRewatch: number;
    favorites: number;
    ratings: number;
    comments: number;
    reviews: number;
    hoursWatched: number;
    unknownDurationVideos: number;
    activeDaysThisWeek: number;
    topGenres: Array<{ name: string; count: number }>;
    topCountries: Array<{ name: string; code: string | null; count: number }>;
    topActors: Array<{ name: string; count: number }>;
    topProductionCompanies: Array<{ name: string; count: number }>;
    completedByYear: Array<{ year: number | null; count: number }>;
    avgRating: number | null;
    topRatedSeries: Array<{
      seriesId: number;
      origin: string;
      catalogScope: string;
      title: string;
      rating: number;
      imageUrl: string | null;
      imageThumbUrl: string | null;
    }>;
    byType: Array<{ type: string; count: number }>;
    totalEpisodes: number;
    longestStreak: number;
    heatmap: string[];
    approvedGlossaryTerms: number;
    glossaryQuizBestScore: number | null;
    glossaryQuizRounds: number;
    glossaryQuizPerfectRounds: number;
    countriesWatched: number;
    genresWatched: number;
    activeDays: number;
    longestStreakEver: number;
    publishedReviews: number;
    helpfulVotesReceived: number;
    featuredReviews: number;
    communityTopics: number;
    communityReplies: number;
    publicLists: number;
    sharedSeries: number;
    approvedSuggestions: number;
    seriesFactSeries: number;
    builtIdeas: number;
    completedByPlatform: Array<{ platform: string; count: number }>;
    /** Logros guardados: key → fecha ISO en que se obtuvo. */
    achievementUnlocks: AchievementUnlocks;
  };
  recentlyCompleted: Array<{
    seriesId: number;
    series: ProfileSeriesMini | null;
  }>;
  currentlyWatching: Array<{
    seriesId: number;
    series: ProfileSeriesMini | null;
    progress: { totalEpisodes: number; watchedEpisodes: number };
    nextEpisode: { seasonNumber: number; episodeNumber: number } | null;
  }>;
  favorites: Array<{ seriesId: number; series: ProfileSeriesMini | null }>;
  recentReviews: ProfileReview[];
}
