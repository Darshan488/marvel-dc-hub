'use client';

import { useState, useEffect, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import type { MediaItem } from '@/types';
import { transformToMediaItem } from '@/lib/api/tmdb';
import {
  fetchMarvelMovies,
  fetchDCMovies,
  fetchMarvelTVShows,
  fetchDCTVShows,
  fetchAllMovies,
  fetchAllTVShows,
} from '@/lib/api/tmdb';

interface UseInfiniteScrollOptions {
  universe: 'marvel' | 'dc' | 'all';
  type: 'movie' | 'tv' | 'all';
  initialData?: MediaItem[];
}

export function useInfiniteScroll({ universe, type, initialData = [] }: UseInfiniteScrollOptions) {
  const [items, setItems] = useState<MediaItem[]>(initialData);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { ref, inView } = useInView({ threshold: 0.1, rootMargin: '200px' });

  const fetchData = useCallback(async (pageNum: number) => {
    setLoading(true);
    setError(null);
    try {
      let movieResults: MediaItem[] = [];
      let tvResults: MediaItem[] = [];

      if (type === 'movie' || type === 'all') {
        let movieResponse;
        if (universe === 'marvel') {
          movieResponse = await fetchMarvelMovies(pageNum);
        } else if (universe === 'dc') {
          movieResponse = await fetchDCMovies(pageNum);
        } else {
          movieResponse = await fetchAllMovies(pageNum);
        }
        movieResults = movieResponse.results.map((m) => transformToMediaItem(m, 'movie'));
      }

      if (type === 'tv' || type === 'all') {
        let tvResponse;
        if (universe === 'marvel') {
          tvResponse = await fetchMarvelTVShows(pageNum);
        } else if (universe === 'dc') {
          tvResponse = await fetchDCTVShows(pageNum);
        } else {
          tvResponse = await fetchAllTVShows(pageNum);
        }
        tvResults = tvResponse.results.map((t) => transformToMediaItem(t, 'tv'));
      }

      const allResults = [...movieResults, ...tvResults].sort((a, b) => {
        const dateA = new Date(a.release_date).getTime();
        const dateB = new Date(b.release_date).getTime();
        return dateA - dateB;
      });

      if (pageNum === 1) {
        setItems(allResults);
      } else {
        setItems((prev) => [...prev, ...allResults]);
      }

      setHasMore(allResults.length > 0);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, [universe, type]);

  useEffect(() => {
    if (inView && hasMore && !loading) {
      fetchData(page + 1);
    }
  }, [inView, hasMore, loading, page, fetchData]);

  useEffect(() => {
    setItems(initialData);
    setPage(1);
    setHasMore(true);
    fetchData(1);
  }, [universe, type, initialData, fetchData]);

  return { items, loading, hasMore, error, ref, refresh: () => fetchData(1) };
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}