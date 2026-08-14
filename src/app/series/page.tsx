import { MediaListPage } from '@/components/movies/MediaListPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Series',
  description: 'Explore the complete Marvel and DC series universes.',
};

export default function SeriesPage() {
  return <MediaListPage mediaType="tv" title="Series" subtitle="Every Marvel and DC series, sorted chronologically." />;
}