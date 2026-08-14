'use client';

import { useInfiniteScroll } from '@/lib/hooks/useInfiniteScroll';
import { MediaGrid } from '@/components/movies/MediaGrid';
import { Badge } from '@/components/ui/Badge';
import { useThemeStore } from '@/lib/store';
import { motion } from 'framer-motion';

export function MediaListPage({
  mediaType,
  title,
  subtitle,
}: {
  mediaType: 'movie' | 'tv';
  title: string;
  subtitle: string;
}) {
  const { universe } = useThemeStore();
  const isMarvel = universe === 'marvel';

  const { items, loading, hasMore, error, ref } = useInfiniteScroll({
    universe,
    type: mediaType,
  });

  return (
    <div className="container-main py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <Badge variant={isMarvel ? 'marvel' : 'dc'} size="lg" className="mb-4">
          {isMarvel ? 'Marvel' : 'DC'} Universe
        </Badge>
        <h1 className="section-title mb-2">{title}</h1>
        <p className="text-dark-400">{subtitle}</p>
      </motion.div>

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
    </div>
  );
}