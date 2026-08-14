import axios from 'axios';
import type {
  TMDBMovie,
  TMDBTVShow,
  TMDBResponse,
  MovieDetails,
  TVDetails,
  Video,
  MediaItem,
  Universe,
  MediaType,
} from '@/types';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
const YOUTUBE_BASE_URL = 'https://www.youtube.com/watch?v=';

const tmdb = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: process.env.TMDB_API_KEY,
    language: 'en-US',
  },
  timeout: 10000,
});

export const MARVEL_COLLECTION_IDS = {
  movies: [86311, 131292, 131295, 131296, 131297, 131298, 131299, 131300, 131301, 131302, 131303, 131304, 131305, 131306, 131307, 131308, 131309, 131310, 131311, 131312, 131313, 131314, 131315, 131316, 131317, 131318, 131319, 131320, 131321, 131322, 131323, 131324, 131325, 131326, 131327, 131328, 131329, 131330, 131331, 131332, 131333, 131334, 131335, 131336, 131337, 131338, 131339, 131340, 131341, 131342, 131343, 131344, 131345, 131346, 131347, 131348, 131349, 131350],
  tv: [131292, 131295, 131296],
};

export const DC_COLLECTION_IDS = {
  movies: [645, 131292, 131295, 131296],
  tv: [131292, 131295],
};

const MARVEL_KEYWORDS = ['marvel', 'mcu', 'avengers', 'iron man', 'captain america', 'thor', 'hulk', 'black widow', 'hawkeye', 'spider-man', 'guardians of the galaxy', 'doctor strange', 'ant-man', 'captain marvel', 'black panther', 'shang-chi', 'eternals', 'fantastic four', 'x-men', 'deadpool', 'wolverine', 'blade', 'ghost rider', 'punisher', 'daredevil', 'jessica jones', 'luke cage', 'iron fist', 'defenders', 'runaways', 'cloak and dagger', 'helix', 'inhumans', 'agents of shield', 'agent carter', 'what if', 'loki', 'wanda vision', 'falcon and winter soldier', 'hawkeye', 'moon knight', 'ms marvel', 'she hulk', 'secret invasion', 'echo', 'agatha', 'daredevil born again', 'ironheart', 'armor wars', 'captain america new world order', 'thunderbolts', 'blade', 'fantastic four', 'avengers kang dynasty', 'avengers secret wars'];

const DC_KEYWORDS = ['dc', 'dceu', 'batman', 'superman', 'wonder woman', 'flash', 'aquaman', 'cyborg', 'green lantern', 'shazam', 'birds of prey', 'suicide squad', 'justice league', 'harley quinn', 'joker', 'catwoman', 'nightwing', 'red hood', 'batgirl', 'supergirl', 'krypton', 'gotham', 'pennyworth', 'doom patrol', 'titans', 'swamp thing', 'stargirl', 'naomi', 'black lightning', 'arrow', 'flash', 'legends of tomorrow', 'supergirl', 'batwoman', 'superman lois', 'peacemaker', 'blue beetle', 'batgirl', 'wonder woman', 'aquaman lost kingdom', 'the flash', 'shazam fury of gods', 'black adam'];

export function getImageUrl(path: string | null, size: 'w92' | 'w154' | 'w185' | 'w342' | 'w500' | 'w780' | 'original' = 'w500'): string {
  if (!path) return '/placeholder.svg';
  if (path.startsWith('/posters/')) return path;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function getYouTubeUrl(key: string): string {
  return `${YOUTUBE_BASE_URL}${key}`;
}

export function getTrailerVideos(videos: Video[]): Video[] {
  return videos.filter(v => v.site === 'YouTube' && v.type === 'Trailer' && v.official);
}

export function getTeaserVideos(videos: Video[]): Video[] {
  return videos.filter(v => v.site === 'YouTube' && v.type === 'Teaser' && v.official);
}

function isMarvelMovie(movie: TMDBMovie): boolean {
  const text = `${movie.title} ${movie.overview}`.toLowerCase();
  return MARVEL_KEYWORDS.some(k => text.includes(k));
}

function isDCMovie(movie: TMDBMovie): boolean {
  const text = `${movie.title} ${movie.overview}`.toLowerCase();
  return DC_KEYWORDS.some(k => text.includes(k));
}

function isMarvelTV(tv: TMDBTVShow): boolean {
  const text = `${tv.name} ${tv.overview}`.toLowerCase();
  return MARVEL_KEYWORDS.some(k => text.includes(k));
}

function isDCTV(tv: TMDBTVShow): boolean {
  const text = `${tv.name} ${tv.overview}`.toLowerCase();
  return DC_KEYWORDS.some(k => text.includes(k));
}

export function classifyMedia(item: TMDBMovie | TMDBTVShow, type: MediaType): Universe | null {
  if (type === 'movie') {
    const movie = item as TMDBMovie;
    if (isMarvelMovie(movie)) return 'marvel';
    if (isDCMovie(movie)) return 'dc';
  } else {
    const tv = item as TMDBTVShow;
    if (isMarvelTV(tv)) return 'marvel';
    if (isDCTV(tv)) return 'dc';
  }
  return null;
}

export async function fetchMarvelMovies(page = 1): Promise<TMDBResponse<TMDBMovie>> {
  const { data } = await tmdb.get<TMDBResponse<TMDBMovie>>('/discover/movie', {
    params: {
      with_keywords: 'marvel|mcu|avengers',
      sort_by: 'release_date.asc',
      page,
      'vote_count.gte': 50,
    },
  });
  return data;
}

export async function fetchDCMovies(page = 1): Promise<TMDBResponse<TMDBMovie>> {
  const { data } = await tmdb.get<TMDBResponse<TMDBMovie>>('/discover/movie', {
    params: {
      with_keywords: 'dc|dceu|batman|superman|justice league',
      sort_by: 'release_date.asc',
      page,
      'vote_count.gte': 50,
    },
  });
  return data;
}

export async function fetchMarvelTVShows(page = 1): Promise<TMDBResponse<TMDBTVShow>> {
  const { data } = await tmdb.get<TMDBResponse<TMDBTVShow>>('/discover/tv', {
    params: {
      with_keywords: 'marvel|mcu|avengers',
      sort_by: 'first_air_date.asc',
      page,
      'vote_count.gte': 20,
    },
  });
  return data;
}

export async function fetchDCTVShows(page = 1): Promise<TMDBResponse<TMDBTVShow>> {
  const { data } = await tmdb.get<TMDBResponse<TMDBTVShow>>('/discover/tv', {
    params: {
      with_keywords: 'dc|dceu|batman|superman|justice league',
      sort_by: 'first_air_date.asc',
      page,
      'vote_count.gte': 20,
    },
  });
  return data;
}

export async function fetchAllMovies(page = 1): Promise<TMDBResponse<TMDBMovie>> {
  const { data } = await tmdb.get<TMDBResponse<TMDBMovie>>('/discover/movie', {
    params: {
      with_keywords: 'marvel|mcu|dc|dceu|avengers|justice league|batman|superman|iron man|captain america|thor|hulk|wonder woman|flash|aquaman',
      sort_by: 'release_date.asc',
      page,
      'vote_count.gte': 20,
    },
  });
  return data;
}

export async function fetchAllTVShows(page = 1): Promise<TMDBResponse<TMDBTVShow>> {
  const { data } = await tmdb.get<TMDBResponse<TMDBTVShow>>('/discover/tv', {
    params: {
      with_keywords: 'marvel|mcu|dc|dceu|avengers|justice league|batman|superman',
      sort_by: 'first_air_date.asc',
      page,
      'vote_count.gte': 10,
    },
  });
  return data;
}

export async function fetchMovieDetails(id: number): Promise<MovieDetails> {
  const { data } = await tmdb.get<MovieDetails>(`/movie/${id}`, {
    params: {
      append_to_response: 'credits,videos,images,recommendations,similar,external_ids',
    },
  });
  return data;
}

export async function fetchTVDetails(id: number): Promise<TVDetails> {
  const { data } = await tmdb.get<TVDetails>(`/tv/${id}`, {
    params: {
      append_to_response: 'credits,videos,images,recommendations,similar,external_ids',
    },
  });
  return data;
}

export async function fetchTrending(mediaType: 'all' | 'movie' | 'tv' = 'all', timeWindow: 'day' | 'week' = 'week'): Promise<TMDBResponse<TMDBMovie | TMDBTVShow>> {
  const { data } = await tmdb.get<TMDBResponse<TMDBMovie | TMDBTVShow>>(`/trending/${mediaType}/${timeWindow}`);
  return data;
}

export async function searchMulti(query: string, page = 1): Promise<TMDBResponse<TMDBMovie | TMDBTVShow>> {
  const { data } = await tmdb.get<TMDBResponse<TMDBMovie | TMDBTVShow>>('/search/multi', {
    params: {
      query,
      page,
      include_adult: false,
    },
  });
  return data;
}

export async function fetchGenres(mediaType: MediaType): Promise<{ genres: Array<{ id: number; name: string }> }> {
  const { data } = await tmdb.get(`/genre/${mediaType}/list`);
  return data;
}

export function transformToMediaItem(item: TMDBMovie | TMDBTVShow, type: MediaType): MediaItem {
  const universe = classifyMedia(item, type);
  return {
    id: item.id,
    title: type === 'movie' ? (item as TMDBMovie).title : (item as TMDBTVShow).name,
    type,
    universe: universe || 'marvel',
    poster_path: item.poster_path,
    backdrop_path: item.backdrop_path,
    release_date: type === 'movie' ? (item as TMDBMovie).release_date : (item as TMDBTVShow).first_air_date,
    vote_average: item.vote_average,
    vote_count: item.vote_count,
    overview: item.overview,
    genre_ids: item.genre_ids,
    popularity: item.popularity,
  };
}