import { NextResponse } from 'next/server';
import axios from 'axios';
import { MARVEL_MOVIES, DC_MOVIES, ALL_MOVIES } from '@/lib/data/library';
import type { TMDBMovie } from '@/types';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

const PAGE_SIZE = 20;

function paginate<T>(items: T[], page: number): { items: T[]; total_pages: number } {
  const total_pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  return { items: items.slice(start, start + PAGE_SIZE), total_pages };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const universe = searchParams.get('universe') || 'marvel';
  const sortBy = searchParams.get('sort') || 'release_date.asc';

  // Local database mode — works with no API key (instant, offline-capable)
  if (!API_KEY) {
    const source =
      universe === 'dc' ? DC_MOVIES : universe === 'marvel' ? MARVEL_MOVIES : ALL_MOVIES;
    const sorted = [...source].sort((a, b) => {
      if (sortBy === 'vote_average.desc') return b.vote_average - a.vote_average;
      if (sortBy === 'popularity.desc') return b.popularity - a.popularity;
      return new Date(a.release_date).getTime() - new Date(b.release_date).getTime();
    });
    const { items, total_pages } = paginate(sorted, page);
    return NextResponse.json({
      page,
      results: items,
      total_pages,
      total_results: sorted.length,
      source: 'local',
    });
  }

  const keywordMap: Record<string, string> = {
    marvel: 'marvel|mcu|avengers|iron man|captain america|thor|hulk|black widow|spider-man|guardians of the galaxy|doctor strange|ant-man|captain marvel|black panther|shang-chi|eternals|fantastic four|x-men|deadpool',
    dc: 'dc|dceu|batman|superman|wonder woman|flash|aquaman|cyborg|green lantern|shazam|suicide squad|justice league|harley quinn|joker|peacemaker|black adam',
  };

  const keywords = keywordMap[universe] || keywordMap.marvel;

  try {
    const { data } = await axios.get<TMDBResponse>(`${TMDB_BASE_URL}/discover/movie`, {
      params: {
        api_key: API_KEY,
        with_keywords: keywords,
        sort_by: sortBy,
        page,
        'vote_count.gte': 50,
        language: 'en-US',
      },
      timeout: 10000,
    });
    return NextResponse.json({ ...data, source: 'tmdb' });
  } catch (err) {
    console.error('TMDB movies error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch movies' },
      { status: 500 }
    );
  }
}

interface TMDBResponse {
  page: number;
  results: TMDBMovie[];
  total_pages: number;
  total_results: number;
}