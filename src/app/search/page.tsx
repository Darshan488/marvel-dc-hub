import { SearchPage } from '@/components/movies/SearchPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search Marvel and DC movies and series.',
};

export default function SearchRoute() {
  return <SearchPage />;
}