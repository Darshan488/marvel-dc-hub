import { NextResponse } from 'next/server';
import axios from 'axios';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || '';
  const page = searchParams.get('page') || '1';

  if (!API_KEY) {
    return NextResponse.json({ error: 'TMDB_API_KEY is not configured' }, { status: 500 });
  }
  if (!query.trim()) {
    return NextResponse.json({ page: 1, results: [], total_pages: 0, total_results: 0 });
  }

  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/search/multi`, {
      params: {
        api_key: API_KEY,
        query,
        page,
        include_adult: false,
        language: 'en-US',
      },
      timeout: 10000,
    });
    return NextResponse.json(data);
  } catch (err) {
    console.error('TMDB search error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Search failed' },
      { status: 500 }
    );
  }
}