import { fetchTVDetails } from '@/lib/api/tmdb';
import type { Metadata } from 'next';
import { SeriesDetailClient } from './SeriesDetailClient';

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
    return { title: 'Series' };
  }
}

export default async function SeriesDetailPage({ params }: PageProps) {
  const id = Number(params.id);
  const series = await fetchTVDetails(id);
  return <SeriesDetailClient series={series} />;
}