import { fetchTVDetails } from '@/lib/api/tmdb';
import { getLibrarySeries } from '@/lib/data/library';
import type { Metadata } from 'next';
import { SeriesDetailClient } from './SeriesDetailClient';
import { notFound } from 'next/navigation';

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const id = Number(params.id);
    const series = await fetchTVDetails(id);
    return {
      title: series.name,
      description: series.overview?.slice(0, 160),
      openGraph: {
        title: series.name,
        description: series.overview?.slice(0, 160),
        images: series.backdrop_path
          ? [{ url: `https://image.tmdb.org/t/p/w780${series.backdrop_path}` }]
          : undefined,
      },
    };
  } catch {
    const lib = getLibrarySeries(Number(params.id));
    if (!lib) return { title: 'Series' };
    return {
      title: lib.name,
      description: lib.overview?.slice(0, 160),
    };
  }
}

export default async function SeriesDetailPage({ params }: PageProps) {
  const id = Number(params.id);

  if (!process.env.TMDB_API_KEY) {
    const lib = getLibrarySeries(id);
    if (!lib) notFound();
    return <SeriesDetailClient series={libraryToDetails(lib)} />;
  }

  const series = await fetchTVDetails(id);
  return <SeriesDetailClient series={series} />;
}

import type { TVDetails, TMDBTVShow } from '@/types';

function libraryToDetails(s: TMDBTVShow): TVDetails {
  return {
    ...s,
    name: s.name,
    episode_run_time: [],
    number_of_episodes: 0,
    number_of_seasons: 0,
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
    seasons: [],
    created_by: [],
    last_air_date: '',
    next_episode_to_air: null,
    last_episode_to_air: null,
  };
}