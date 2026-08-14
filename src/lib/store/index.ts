import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Universe, MediaType, FilterState } from '@/types';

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