import { NextResponse } from 'next/server';
import axios from 'axios';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || '1';
  const universe = searchParams.get('universe') || 'marvel';
  const sortBy = searchParams.get('sort') || 'release_date.asc';

  if (!API_KEY) {
    return NextResponse.json({ error: 'TMDB_API_KEY is not configured' }, { status: 500 });
  }

  const keywordMap: Record<string, string> = {
    marvel: 'marvel|mcu|avengers|iron man|captain america|thor|hulk|black widow|spider-man|guardians of the galaxy|doctor strange|ant-man|captain marvel|black panther|shang-chi|eternals|fantastic four|x-men|deadpool',
    dc: 'dc|dceu|batman|superman|wonder woman|flash|aquaman|cyborg|green lantern|shazam|suicide squad|justice league|harley quinn|joker|peacemaker|black adam',
  };

  const keywords = keywordMap[universe] || keywordMap.marvel;

  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/discover/movie`, {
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
    return NextResponse.json(data);
  } catch (err) {
    console.error('TMDB movies error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch movies' },
      { status: 500 }
    );
  }
}