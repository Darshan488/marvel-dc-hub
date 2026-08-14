import { fetchMovieDetails } from '@/lib/api/tmdb';
import type { Metadata } from 'next';
import { MovieDetailClient } from './MovieDetailClient';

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
    return { title: 'Movie' };
  }
}

export default async function MovieDetailPage({ params }: PageProps) {
  const id = Number(params.id);
  const movie = await fetchMovieDetails(id);
  return <MovieDetailClient movie={movie} />;
}