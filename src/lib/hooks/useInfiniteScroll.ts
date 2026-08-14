'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import type { MediaItem, TMDBResponse, TMDBMovie, TMDBTVShow } from '@/types';
import { transformToMediaItem } from '@/lib/api/tmdb';

const EMPTY_INITIAL: MediaItem[] = [];

interface UseInfiniteScrollOptions {
  universe: 'marvel' | 'dc' | 'all';
  type: 'movie' | 'tv' | 'all';
  initialData?: MediaItem[];
}

async function fetchFromApi(
  endpoint: 'movies' | 'series',
  universe: 'marvel' | 'dc' | 'all',
  page: number
): Promise<TMDBResponse<TMDBMovie | TMDBTVShow>> {
  const res = await fetch(`/api/${endpoint}?universe=${universe}&page=${page}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to fetch ${endpoint} (${res.status})`);
  }
  return res.json();
}

export function useInfiniteScroll({ universe, type, initialData = EMPTY_INITIAL }: UseInfiniteScrollOptions) {
  const [items, setItems] = useState<MediaItem[]>(initialData);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { ref, inView } = useInView({ threshold: 0.1, rootMargin: '300px' });

  const fetchData = useCallback(
    async (pageNum: number) => {
      setLoading(true);
      setError(null);
      try {
        const requests: Promise<TMDBResponse<TMDBMovie | TMDBTVShow>>[] = [];
        if (type === 'movie' || type === 'all') requests.push(fetchFromApi('movies', universe, pageNum));
        if (type === 'tv' || type === 'all') requests.push(fetchFromApi('series', universe, pageNum));

        const responses = await Promise.all(requests);
        const allResults: MediaItem[] = responses.flatMap((resp) =>
          resp.results
            .map((item) => {
              const isMovie = 'title' in item;
              return transformToMediaItem(item, isMovie ? 'movie' : 'tv');
            })
        );

        allResults.sort((a, b) => {
          const dateA = new Date(a.release_date).getTime();
          const dateB = new Date(b.release_date).getTime();
          return (isNaN(dateA) ? 0 : dateA) - (isNaN(dateB) ? 0 : dateB);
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
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    },
    [universe, type]
  );

  useEffect(() => {
    if (inView && hasMore && !loading && items.length > 0) {
      fetchData(page + 1);
    }
  }, [inView, hasMore, loading, page, items.length, fetchData]);

  const fetchedFor = useRef<string>(`${universe}-${type}`);

  useEffect(() => {
    const key = `${universe}-${type}`;
    if (fetchedFor.current === key && items.length > 0) return;
    fetchedFor.current = key;
    setItems(initialData);
    setPage(0);
    setHasMore(true);
    setError(null);
    fetchData(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [universe, type, fetchData]);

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