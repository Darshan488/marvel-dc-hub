import { MediaListPage } from '@/components/movies/MediaListPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Movies',
  description: 'Explore the complete Marvel and DC movie universes.',
};

export default function MoviesPage() {
  return <MediaListPage mediaType="movie" title="Movies" subtitle="Every Marvel and DC film, sorted chronologically." />;
}