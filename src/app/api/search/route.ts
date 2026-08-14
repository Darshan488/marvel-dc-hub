import { NextResponse } from 'next/server';
import axios from 'axios';
import { MARVEL_MOVIES, ALL_MOVIES, MARVEL_SERIES, ALL_SERIES } from '@/lib/data/library';
import type { TMDBMovie, TMDBTVShow } from '@/types';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get('q') || '').trim();
  const universe = searchParams.get('universe') || 'all';
  const page = searchParams.get('page') || '1';

  if (!query) {
    return NextResponse.json({ page: 1, results: [], total_pages: 0, total_results: 0 });
  }

  if (!API_KEY) {
    const q = query.toLowerCase();
    const match = (text: string) => text.toLowerCase().includes(q);

    const movies = ALL_MOVIES.filter(
      (m) =>
        (universe === 'all' || universe === 'marvel' || universe === 'dc') &&
        (match(m.title) || match(m.overview))
    ).filter((m) => {
      if (universe === 'marvel') return ALL_MOVIES.indexOf(m) < MARVEL_MOVIES.length;
      if (universe === 'dc') return ALL_MOVIES.indexOf(m) >= MARVEL_MOVIES.length;
      return true;
    });

    const series = ALL_SERIES.filter(
      (s) =>
        (universe === 'all' || universe === 'marvel' || universe === 'dc') &&
        (match(s.name) || match(s.overview))
    ).filter((s) => {
      if (universe === 'marvel') return ALL_SERIES.indexOf(s) < MARVEL_SERIES.length;
      if (universe === 'dc') return ALL_SERIES.indexOf(s) >= MARVEL_SERIES.length;
      return true;
    });

    const results = [...movies, ...series];
    return NextResponse.json({
      page: 1,
      results,
      total_pages: 1,
      total_results: results.length,
      source: 'local',
    });
  }

  try {
    const { data } = await axios.get<SearchResponse>(`${TMDB_BASE_URL}/search/multi`, {
      params: {
        api_key: API_KEY,
        query,
        page,
        include_adult: false,
        language: 'en-US',
      },
      timeout: 10000,
    });
    return NextResponse.json({ ...data, source: 'tmdb' });
  } catch (err) {
    console.error('TMDB search error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Search failed' },
      { status: 500 }
    );
  }
}

interface SearchResponse {
  page: number;
  results: Array<TMDBMovie & TMDBTVShow & { media_type: string }>;
  total_pages: number;
  total_results: number;
}