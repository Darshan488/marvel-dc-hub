'use client';

import { useRouter } from 'next/navigation';
import { DetailHero, CastSection } from '@/components/movies/DetailHero';
import type { MovieDetails } from '@/types';

export function MovieDetailClient({ movie }: { movie: MovieDetails }) {
  const router = useRouter();

  return (
    <div>
      <DetailHero
        media={{
          title: movie.title,
          overview: movie.overview,
          backdrop_path: movie.backdrop_path,
          poster_path: movie.poster_path,
          release_date: movie.release_date,
          vote_average: movie.vote_average,
          vote_count: movie.vote_count,
          runtime: movie.runtime,
          genres: movie.genres,
          status: movie.status,
          tagline: movie.tagline,
          type: 'movie',
          videos: movie.videos,
          credits: movie.credits,
          homepage: movie.homepage,
        }}
        onBack={() => router.back()}
      />
      <CastSection cast={movie.credits?.cast || []} />
    </div>
  );
}