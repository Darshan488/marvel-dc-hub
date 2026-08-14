import { fetchMovieDetails } from '@/lib/api/tmdb';
import { getLibraryMovie } from '@/lib/data/library';
import type { Metadata } from 'next';
import { MovieDetailClient } from './MovieDetailClient';
import { notFound } from 'next/navigation';

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const id = Number(params.id);
    const movie = await fetchMovieDetails(id);
    return {
      title: movie.title,
      description: movie.overview?.slice(0, 160),
      openGraph: {
        title: movie.title,
        description: movie.overview?.slice(0, 160),
        images: movie.backdrop_path
          ? [{ url: `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` }]
          : undefined,
      },
    };
  } catch {
    const lib = getLibraryMovie(Number(params.id));
    if (!lib) return { title: 'Movie' };
    return {
      title: lib.title,
      description: lib.overview?.slice(0, 160),
    };
  }
}

export default async function MovieDetailPage({ params }: PageProps) {
  const id = Number(params.id);

  if (!process.env.TMDB_API_KEY) {
    const lib = getLibraryMovie(id);
    if (!lib) notFound();
    return <MovieDetailClient movie={libraryToDetails(lib)} />;
  }

  const movie = await fetchMovieDetails(id);
  return <MovieDetailClient movie={movie} />;
}

import type { MovieDetails } from '@/types';
import type { TMDBMovie } from '@/types';

function libraryToDetails(m: TMDBMovie): MovieDetails {
  return {
    ...m,
    title: m.title,
    runtime: null,
    budget: 0,
    revenue: 0,
    genres: [],
    production_companies: [],
    production_countries: [],
    spoken_languages: [],
    status: '',
    tagline: '',
    homepage: '',
    imdb_id: null,
    credits: { cast: [], crew: [] },
    videos: { results: [] },
    images: { backdrops: [], logos: [], posters: [] },
    recommendations: { page: 1, results: [], total_pages: 0, total_results: 0 },
    similar: { page: 1, results: [], total_pages: 0, total_results: 0 },
    external_ids: { imdb_id: null, facebook_id: null, instagram_id: null, twitter_id: null, wikidata_id: null },
  };
}