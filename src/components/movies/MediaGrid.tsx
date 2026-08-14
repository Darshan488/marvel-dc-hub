'use client';

import { MediaCard, MediaCardSkeleton } from '@/components/movies/MediaCard';
import type { MediaItem } from '@/types';

interface MediaGridProps {
  items: MediaItem[];
  loading?: boolean;
  hasMore?: boolean;
  sentinelRef?: React.Ref<HTMLDivElement>;
  skeletonCount?: number;
  emptyMessage?: string;
}

export function MediaGrid({
  items,
  loading = false,
  hasMore = false,
  sentinelRef,
  skeletonCount = 12,
  emptyMessage = 'No media found. Try adjusting your filters.',
}: MediaGridProps) {
  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
        {items.map((item, index) => (
          <MediaCard key={`${item.type}-${item.id}`} item={item} index={index} />
        ))}
        {(loading || hasMore) &&
          Array.from({ length: skeletonCount }).map((_, i) => <MediaCardSkeleton key={`skeleton-${i}`} />)}
      </div>

      {!loading && items.length === 0 && (
        <div className="text-center py-20">
          <p className="text-dark-400 text-lg">{emptyMessage}</p>
        </div>
      )}

      <div ref={sentinelRef} className="h-10" />
    </div>
  );
}