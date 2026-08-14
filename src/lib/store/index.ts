import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Universe, MediaType, FilterState, MediaItem } from '@/types';

interface ThemeStore {
  universe: Universe;
  setUniverse: (universe: Universe) => void;
  toggleUniverse: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      universe: 'marvel',
      setUniverse: (universe) => set({ universe }),
      toggleUniverse: () => set((state) => ({ universe: state.universe === 'marvel' ? 'dc' : 'marvel' })),
    }),
    {
      name: 'marvel-dc-theme',
    }
  )
);

interface FilterStore extends FilterState {
  setUniverse: (universe: FilterState['universe']) => void;
  setType: (type: FilterState['type']) => void;
  setSortBy: (sortBy: FilterState['sortBy']) => void;
  setYear: (year: string) => void;
  setGenre: (genre: string) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

const defaultFilters: FilterState = {
  universe: 'all',
  type: 'all',
  sortBy: 'release_date.asc',
  year: '',
  genre: '',
  searchQuery: '',
};

export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      ...defaultFilters,
      setUniverse: (universe) => set({ universe }),
      setType: (type) => set({ type }),
      setSortBy: (sortBy) => set({ sortBy }),
      setYear: (year) => set({ year }),
      setGenre: (genre) => set({ genre }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      resetFilters: () => set(defaultFilters),
    }),
    {
      name: 'marvel-dc-filters',
    }
  )
);

interface UIStore {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  toggleSearch: () => void;
  setSearchOpen: (open: boolean) => void;
  isDetailOpen: boolean;
  toggleDetail: () => void;
  setDetailOpen: (open: boolean) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isSidebarOpen) => set({ isSidebarOpen }),
  isSearchOpen: false,
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),
  isDetailOpen: false,
  toggleDetail: () => set((state) => ({ isDetailOpen: !state.isDetailOpen })),
  setDetailOpen: (isDetailOpen) => set({ isDetailOpen }),
}));

interface FavoritesStore {
  favorites: Record<string, MediaItem>;
  isFavorite: (id: number, type: string) => boolean;
  toggleFavorite: (item: MediaItem) => void;
  removeFavorite: (id: number, type: string) => void;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: {},
      isFavorite: (id, type) => !!get().favorites[`${type}-${id}`],
      toggleFavorite: (item) =>
        set((state) => {
          const key = `${item.type}-${item.id}`;
          const next = { ...state.favorites };
          if (next[key]) {
            delete next[key];
          } else {
            next[key] = item;
          }
          return { favorites: next };
        }),
      removeFavorite: (id, type) =>
        set((state) => {
          const next = { ...state.favorites };
          delete next[`${type}-${id}`];
          return { favorites: next };
        }),
      clearFavorites: () => set({ favorites: {} }),
    }),
    {
      name: 'marvel-dc-favorites',
    }
  )
);