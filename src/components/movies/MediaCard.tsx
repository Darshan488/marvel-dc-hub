'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Bookmark, Clock } from 'lucide-react';
import { cn } from '@/lib/utils/helpers';
import { getImageUrl } from '@/lib/api/tmdb';
import { formatYear, getRatingColor, getRatingBg } from '@/lib/utils/helpers';
import { Badge } from '@/components/ui/Badge';
import type { MediaItem } from '@/types';
import { useThemeStore, useFavoritesStore } from '@/lib/store';

interface MediaCardProps {
  item: MediaItem;
  index?: number;
  priority?: boolean;
  compact?: boolean;
}

export function MediaCard({ item, index = 0, priority = false, compact = false }: MediaCardProps) {
  const { universe } = useThemeStore();
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const isMarvel = universe === 'marvel';
  const isMovie = item.type === 'movie';
  const year = formatYear(item.release_date);
  const rating = item.vote_average?.toFixed(1) || '—';
  const faved = isFavorite(item.id, item.type);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(item);
  };

  return (
    <motion.article
      key={item.id}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: 'easeOut' }}
      className="group relative"
    >
      <Link
        href={`/${item.type}s/${item.id}`}
        className="block focus:outline-none focus:ring-2 focus:ring-marvel-500 focus:ring-offset-2 focus:ring-offset-dark-900 rounded-2xl overflow-hidden"
        aria-label={`${item.title} (${year}) - ${rating}/10`}
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-dark-800">
          {item.poster_path ? (
            <Image
              src={getImageUrl(item.poster_path, 'w342')}
              alt={`${item.title} poster`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className={cn(
                'transition-all duration-500',
                'group-hover:scale-105 group-hover:rotate-1'
              )}
              loading={priority ? 'eager' : 'lazy'}
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-dark-800 to-dark-900">
              <span className="text-6xl font-bold text-dark-600">
                {isMovie ? '🎬' : '📺'}
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="absolute top-3 left-3 right-3 flex justify-between">
            <Badge variant={isMarvel ? 'marvel' : 'dc'} size="sm" dot>
              {isMovie ? 'Movie' : 'Series'}
            </Badge>
            <div className="flex gap-2 justify-end">
              <button
                onClick={handleFavorite}
                className={cn(
                  'p-2 rounded-xl backdrop-blur-sm transition-all',
                  faved
                    ? 'bg-marvel-600 text-white shadow-lg shadow-marvel-600/40'
                    : 'bg-black/50 text-dark-300 hover:text-white hover:bg-white/10'
                )}
                aria-label={faved ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Bookmark className={cn('w-5 h-5', faved && 'fill-current')} />
              </button>
            </div>
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <div className="flex items-center gap-2">
              <span className={cn('px-2 py-1 rounded-lg text-xs font-bold', getRatingBg(item.vote_average))}>
                <Star className={cn('w-3 h-3 mr-0.5', getRatingColor(item.vote_average))} />
                {rating}
              </span>
              {item.vote_count && (
                <span className="px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-xs text-dark-400">
                  {item.vote_count.toLocaleString()} votes
                </span>
              )}
            </div>
            <Badge variant="outline" size="sm">{year}</Badge>
          </div>
        </div>

        <div className="p-3 pt-4">
          <h3 className={cn(
            'font-semibold text-white truncate',
            compact ? 'text-sm' : 'text-base'
          )}>
            {item.title}
          </h3>
          <div className="flex items-center gap-3 mt-2 text-xs text-dark-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {year}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

interface MediaCardSkeletonProps {
  compact?: boolean;
}

export function MediaCardSkeleton({ compact = false }: MediaCardSkeletonProps) {
  return (
    <article className="group relative">
      <div className="relative aspect-[2/3] overflow-hidden bg-dark-800 rounded-2xl">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-dark-700 via-dark-600 to-dark-700 bg-[length:200%_100%]" />
      </div>
      <div className="p-3 pt-4 space-y-2">
        <div className="h-4 w-3/4 bg-dark-700 rounded animate-pulse" />
        <div className="h-3 w-1/2 bg-dark-700 rounded animate-pulse" />
        <div className="h-3 w-1/3 bg-dark-700 rounded animate-pulse" />
      </div>
    </article>
  );
}