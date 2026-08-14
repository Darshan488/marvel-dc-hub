import { FavoritesPage } from '@/components/movies/FavoritesPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Favorites',
  description: 'Your saved Marvel and DC titles.',
};

export default function FavoritesRoute() {
  return <FavoritesPage />;
}