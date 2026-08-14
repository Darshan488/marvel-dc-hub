'use client';

import { useState, useEffect } from 'react';
import { useThemeStore } from '@/lib/store';
import { useInfiniteScroll } from '@/lib/hooks/useInfiniteScroll';
import { MediaGrid } from '@/components/movies/MediaGrid';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { motion } from 'framer-motion';
import { Film, Tv, Sparkles, ChevronDown } from 'lucide-react';

export default function HomePage() {
  const { universe } = useThemeStore();
  const [type, setType] = useState<'all' | 'movie' | 'tv'>('all');
  const isMarvel = universe === 'marvel';

  const { items, loading, hasMore, error, ref } = useInfiniteScroll({
    universe,
    type,
  });

  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          className={`absolute inset-0 opacity-20 ${
            isMarvel
              ? 'bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.4),transparent_60%)]'
              : 'bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.4),transparent_60%)]'
          }`}
        />
        <div className="container-main py-20 sm:py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant={isMarvel ? 'marvel' : 'dc'} size="lg" dot className="mb-6">
              <Sparkles className="w-4 h-4" /> Complete Universe Guide
            </Badge>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className={isMarvel ? 'text-gradient-marvel' : 'text-gradient-dc'}>
                {isMarvel ? 'Marvel' : 'DC'}
              </span>{' '}
              Cinematic Universe
            </h1>
            <p className="text-dark-300 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
              Explore every movie and series in the {isMarvel ? 'Marvel' : 'DC'} universe. Sorted
              chronologically, packed with ratings, trailers, and cast details.
            </p>

            <div className="inline-flex items-center gap-2 bg-dark-800/50 border border-dark-700 rounded-2xl p-2">
              {(
                [
                  { key: 'all', label: 'All', icon: Sparkles },
                  { key: 'movie', label: 'Movies', icon: Film },
                  { key: 'tv', label: 'Series', icon: Tv },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = type === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setType(tab.key)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? isMarvel
                          ? 'bg-marvel-600 text-white shadow-lg shadow-marvel-600/30'
                          : 'bg-dc-600 text-white shadow-lg shadow-dc-600/30'
                        : 'text-dark-300 hover:text-white hover:bg-dark-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" /> {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-main pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-title">
            {type === 'movie' ? 'Movies' : type === 'tv' ? 'Series' : 'Everything'}
          </h2>
          <Badge variant={isMarvel ? 'marvel' : 'dc'}>
            {isMarvel ? 'Marvel' : 'DC'} Universe
          </Badge>
        </div>

        {error && (
          <div className="bg-red-600/10 border border-red-600/30 rounded-2xl p-4 mb-8 text-red-300">
            {error}
          </div>
        )}

        <MediaGrid items={items} loading={loading} hasMore={hasMore} sentinelRef={ref} />

        {!loading && !hasMore && items.length > 0 && (
          <div className="flex justify-center mt-8">
            <Badge variant="outline">You have reached the end</Badge>
          </div>
        )}
      </section>
    </div>
  );
}