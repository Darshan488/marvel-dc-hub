'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { Universe } from '@/types';

interface ThemeContextType {
  universe: Universe;
  setUniverse: (universe: Universe) => void;
  toggleUniverse: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [universe, setUniverseState] = useState<Universe>('marvel');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('marvel-dc-theme');
    if (stored === 'marvel' || stored === 'dc') {
      setUniverseState(stored);
    }
    setMounted(true);
  }, []);

  const setUniverse = (newUniverse: Universe) => {
    setUniverseState(newUniverse);
    localStorage.setItem('marvel-dc-theme', newUniverse);
    document.documentElement.classList.remove('marvel', 'dc');
    document.documentElement.classList.add(newUniverse);
  };

  const toggleUniverse = () => {
    const newUniverse = universe === 'marvel' ? 'dc' : 'marvel';
    setUniverse(newUniverse);
  };

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.add(universe);
    }
  }, [universe, mounted]);

  return (
    <ThemeContext.Provider value={{ universe, setUniverse, toggleUniverse, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}