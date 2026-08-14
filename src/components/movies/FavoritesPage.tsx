'use client';

import { motion } from 'framer-motion';
import { Heart, Trash2 } from 'lucide-react';
import { MediaGrid } from '@/components/movies/MediaGrid';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useFavoritesStore } from '@/lib/store';

export function FavoritesPage() {
  const { favorites, clearFavorites } = useFavoritesStore();
  const items = Object.values(favorites).sort(
    (a, b) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
  );

  return (
    <div className="container-main py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 flex items-center justify-between flex-wrap gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="marvel" size="lg" dot>
              <Heart className="w-4 h-4" /> Your Collection
            </Badge>
          </div>
          <h1 className="section-title mb-2">Favorites</h1>
          <p className="text-dark-400">
            {items.length > 0
              ? `${items.length} title${items.length === 1 ? '' : 's'} saved — stored on this device.`
              : 'Click the bookmark icon on any movie or series to save it here.'}
          </p>
        </div>
        {items.length > 0 && (
          <Button variant="danger" size="sm" onClick={clearFavorites}>
            <Trash2 className="w-4 h-4" /> Clear All
          </Button>
        )}
      </motion.div>

      <MediaGrid items={items} emptyMessage="No favorites yet. Browse movies & series and tap the bookmark icon." />
    </div>
  );
}