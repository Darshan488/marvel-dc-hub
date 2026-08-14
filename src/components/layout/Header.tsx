'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, Sun, Moon, Film, Tv, Grid, Heart, User, LogOut, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useThemeStore } from '@/lib/store';
import { useUIStore } from '@/lib/store';

const navItems = [
  { href: '/', label: 'Home', icon: Grid },
  { href: '/movies', label: 'Movies', icon: Film },
  { href: '/series', label: 'Series', icon: Tv },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/favorites', label: 'Favorites', icon: Heart },
];

export function Header() {
  const pathname = usePathname();
  const { universe, setUniverse, toggleUniverse } = useThemeStore();
  const { isSidebarOpen, toggleSidebar } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isMarvel = universe === 'marvel';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled ? 'bg-dark-950/95 backdrop-blur-xl border-b border-dark-800 shadow-2xl' : 'bg-transparent'
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2" aria-label="Marvel DC Hub Home">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 15, stiffness: 150 }}
                className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl',
                  isMarvel ? 'bg-marvel-gradient' : 'bg-dc-gradient'
                )}
              >
                {isMarvel ? 'M' : 'D'}
              </motion.div>
              <span className="font-display text-2xl font-bold bg-gradient-to-r from-white to-dark-300 bg-clip-text text-transparent">
                {isMarvel ? 'Marvel' : 'DC'} Hub
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1 bg-dark-800/50 rounded-xl p-1 border border-dark-700">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                      isActive
                        ? (isMarvel ? 'bg-marvel-600 text-white shadow-lg shadow-marvel-600/30' : 'bg-dc-600 text-white shadow-lg shadow-dc-600/30')
                        : 'text-dark-300 hover:text-white hover:bg-dark-700'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.href = '/search'}
              className="hidden sm:flex"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Button>

            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleUniverse}
                className="hidden sm:flex items-center gap-2"
                aria-label={`Switch to ${isMarvel ? 'DC' : 'Marvel'} universe`}
              >
                <motion.div
                  key={universe}
                  initial={{ rotate: -90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', damping: 15, stiffness: 150 }}
                  className={cn(
                    'w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm',
                    isMarvel ? 'bg-marvel-gradient' : 'bg-dc-gradient'
                  )}
                >
                  {isMarvel ? 'M' : 'D'}
                </motion.div>
                <span className="font-medium">{isMarvel ? 'MARVEL' : 'DC'}</span>
                <ChevronDown className="w-4 h-4" />
              </Button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-dark-800/95 backdrop-blur-xl border border-dark-700 rounded-xl shadow-2xl py-2"
                    role="menu"
                  >
                    <div className="px-4 py-2 border-b border-dark-700">
                      <p className="text-sm font-medium text-white">Account</p>
                      <p className="text-xs text-dark-400">user@example.com</p>
                    </div>
                    <button role="menuitem" className="w-full px-4 py-2 text-left text-sm text-dark-300 hover:text-white hover:bg-dark-700 flex items-center gap-2">
                      <User className="w-4 h-4" /> Profile
                    </button>
                    <button role="menuitem" className="w-full px-4 py-2 text-left text-sm text-dark-300 hover:text-white hover:bg-dark-700 flex items-center gap-2">
                      <Heart className="w-4 h-4" /> Favorites
                    </button>
                    <button role="menuitem" className="w-full px-4 py-2 text-left text-sm text-dark-300 hover:text-white hover:bg-dark-700 flex items-center gap-2">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-dark-800 bg-dark-950/95 backdrop-blur-xl"
            >
              <div className="p-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all',
                        isActive
                          ? (isMarvel ? 'bg-marvel-600/20 text-marvel-300' : 'bg-dc-600/20 text-dc-300')
                          : 'text-dark-300 hover:text-white hover:bg-dark-800'
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-4 border-t border-dark-800 flex items-center gap-3">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={toggleUniverse}
                    className="flex-1 justify-center"
                  >
                    <span className={cn('font-bold', isMarvel ? 'text-marvel-400' : 'text-dc-400')}>
                      Switch to {isMarvel ? 'DC' : 'Marvel'}
                    </span>
                  </Button>
                  <Button variant="ghost" fullWidth onClick={() => { window.location.href = '/search'; }}>
                    <Search className="w-5 h-5 mr-2" /> Search
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}