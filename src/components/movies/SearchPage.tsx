'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { MediaGrid } from '@/components/movies/MediaGrid';
import { Badge } from '@/components/ui/Badge';
import { useDebounce } from '@/lib/hooks/useInfiniteScroll';
import { useThemeStore } from '@/lib/store';
import { transformToMediaItem } from '@/lib/api/tmdb';
import type { MediaItem, TMDBSearchResult } from '@/types';

const MARVEL_KEYWORDS = ['marvel', 'mcu', 'avengers', 'iron man', 'captain america', 'thor', 'hulk', 'spider-man', 'guardians', 'doctor strange', 'ant-man', 'black panther', 'shang-chi', 'eternals', 'fantastic four', 'x-men', 'deadpool', 'loki', 'wanda', 'hawkeye', 'moon knight', 'daredevil', 'punisher', 'agents of shield', 'black widow', 'captain marvel', 'what if', 'she-hulk', 'ms. marvel', 'echo', 'agatha', 'secret invasion', 'thunderbolts', 'blade', 'wolverine'];
const DC_KEYWORDS = ['dc', 'dceu', 'batman', 'superman', 'wonder woman', 'flash', 'aquaman', 'cyborg', 'green lantern', 'shazam', 'suicide squad', 'justice league', 'harley quinn', 'joker', 'catwoman', 'nightwing', 'supergirl', 'gotham', 'pennyworth', 'doom patrol', 'titans', 'swamp thing', 'stargirl', 'black lightning', 'arrow', 'legends of tomorrow', 'batwoman', 'peacemaker', 'blue beetle', 'black adam'];

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);
  const { universe } = useThemeStore();
  const isMarvel = universe === 'marvel';
  const debounced = useDebounce(query, 500);

  const isRelevant = (item: TMDBSearchResult) => {
    const text = `${item.title || item.name} ${item.overview}`.toLowerCase();
    const keywords = isMarvel ? MARVEL_KEYWORDS : DC_KEYWORDS;
    return keywords.some((k) => text.includes(k));
  };

  const runSearch = async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q.trim())}&universe=${isMarvel ? 'marvel' : 'dc'}`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Search failed');
      }
      const data = await res.json();
      const filtered = (data.results || [])
        .filter((item: TMDBSearchResult) => item.media_type !== 'person' && isRelevant(item))
        .map((item: TMDBSearchResult) =>
          transformToMediaItem(item, item.media_type === 'tv' ? 'tv' : 'movie')
        );
      setResults(filtered);
      setSearched(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-main py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Badge variant={isMarvel ? 'marvel' : 'dc'} size="lg" className="mb-4">
          Search
        </Badge>
        <h1 className="section-title mb-6">Find your hero</h1>

        <div className="max-w-2xl relative mb-8">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${isMarvel ? 'Marvel' : 'DC'} movies & series...`}
            leftIcon={<Search className="w-5 h-5" />}
            rightIcon={
              query ? (
                <button onClick={() => setQuery('')} className="text-dark-500 hover:text-white transition-colors" aria-label="Clear search">
                  <X className="w-5 h-5" />
                </button>
              ) : undefined
            }
            autoFocus
          />
        </div>

        {loading && <p className="text-dark-400 mb-4">Searching...</p>}
        {error && <div className="bg-red-600/10 border border-red-600/30 rounded-2xl p-4 mb-8 text-red-300">{error}</div>}
        {searched && !loading && (
          <p className="text-dark-400 mb-4">
            {results.length > 0 ? `${results.length} result${results.length === 1 ? '' : 's'} found in the ${isMarvel ? 'Marvel' : 'DC'} universe.` : 'No results in this universe.'}
          </p>
        )}

        <MediaGrid items={results} loading={loading} emptyMessage="Type something to search." />
      </motion.div>
    </div>
  );
}