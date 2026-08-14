export type Universe = 'marvel' | 'dc';
export type MediaType = 'movie' | 'tv';

export interface TMDBSearchResult extends TMDBMovie, TMDBTVShow {
  media_type: 'movie' | 'tv' | 'person';
}

export interface TMDBMovie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  adult: boolean;
  original_language: string;
  popularity: number;
  video: boolean;
}

export interface TMDBTVShow {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  origin_country: string[];
  original_language: string;
  popularity: number;
}

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails extends TMDBMovie {
  runtime: number | null;
  budget: number;
  revenue: number;
  genres: Genre[];
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
  status: string;
  tagline: string;
  homepage: string;
  imdb_id: string | null;
  credits: Credits;
  videos: VideosResponse;
  images: ImagesResponse;
  recommendations: TMDBResponse<TMDBMovie>;
  similar: TMDBResponse<TMDBMovie>;
  external_ids: ExternalIds;
}

export interface TVDetails extends TMDBTVShow {
  episode_run_time: number[];
  number_of_episodes: number;
  number_of_seasons: number;
  genres: Genre[];
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
  status: string;
  tagline: string;
  homepage: string;
  imdb_id: string | null;
  credits: Credits;
  videos: VideosResponse;
  images: ImagesResponse;
  recommendations: TMDBResponse<TMDBTVShow>;
  similar: TMDBResponse<TMDBTVShow>;
  external_ids: ExternalIds;
  seasons: Season[];
  created_by: Creator[];
  last_air_date: string;
  next_episode_to_air: Episode | null;
  last_episode_to_air: Episode | null;
}

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface Credits {
  cast: CastMember[];
  crew: CrewMember[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
  known_for_department: string;
}

export interface CrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface VideosResponse {
  results: Video[];
}

export interface Video {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  name: string;
  key: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
}

export interface ImagesResponse {
  backdrops: Image[];
  logos: Image[];
  posters: Image[];
}

export interface Image {
  aspect_ratio: number;
  height: number;
  iso_639_1: string | null;
  file_path: string;
  vote_average: number;
  vote_count: number;
  width: number;
}

export interface ExternalIds {
  imdb_id: string | null;
  facebook_id: string | null;
  instagram_id: string | null;
  twitter_id: string | null;
  wikidata_id: string | null;
}

export interface Season {
  air_date: string;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
}

export interface Creator {
  id: number;
  credit_id: string;
  name: string;
  gender: number;
  profile_path: string | null;
}

export interface Episode {
  id: number;
  name: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  air_date: string;
  episode_number: number;
  episode_type: string;
  production_code: string;
  runtime: number | null;
  season_number: number;
  show_id: number;
  still_path: string | null;
}

export interface MediaItem {
  id: number;
  title: string;
  type: MediaType;
  universe: Universe;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  overview: string;
  genre_ids: number[];
  popularity: number;
}

export interface FilterState {
  universe: Universe | 'all';
  type: MediaType | 'all';
  sortBy: 'release_date.desc' | 'release_date.asc' | 'vote_average.desc' | 'vote_average.asc' | 'popularity.desc';
  year: string;
  genre: string;
  searchQuery: string;
}

export interface ThemeContextType {
  universe: Universe;
  setUniverse: (universe: Universe) => void;
  toggleUniverse: () => void;
}