'use client';

import { useRouter } from 'next/navigation';
import { DetailHero, CastSection } from '@/components/movies/DetailHero';
import type { TVDetails } from '@/types';

export function SeriesDetailClient({ series }: { series: TVDetails }) {
  const router = useRouter();

  return (
    <div>
      <DetailHero
        media={{
          title: series.name,
          overview: series.overview,
          backdrop_path: series.backdrop_path,
          poster_path: series.poster_path,
          release_date: series.first_air_date,
          vote_average: series.vote_average,
          vote_count: series.vote_count,
          runtime: series.episode_run_time?.[0] ?? null,
          genres: series.genres,
          status: series.status,
          tagline: series.tagline,
          type: 'tv',
          videos: series.videos,
          credits: series.credits,
          homepage: series.homepage,
        }}
        onBack={() => router.back()}
      />
      <CastSection cast={series.credits?.cast || []} />
    </div>
  );
}