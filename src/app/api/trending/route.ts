import { NextResponse } from 'next/server';
import axios from 'axios';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mediaType = searchParams.get('type') || 'all';
  const timeWindow = searchParams.get('time') || 'week';

  if (!API_KEY) {
    return NextResponse.json({ error: 'TMDB_API_KEY is not configured' }, { status: 500 });
  }

  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/trending/${mediaType}/${timeWindow}`, {
      params: {
        api_key: API_KEY,
        language: 'en-US',
      },
      timeout: 10000,
    });
    return NextResponse.json(data);
  } catch (err) {
    console.error('TMDB trending error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch trending' },
      { status: 500 }
    );
  }
}