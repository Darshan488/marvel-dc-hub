'use client';

import Link from 'next/link';
import { Globe, MessageCircle, Share2, Mail, Heart, Film, Tv, Star, Shield, Zap } from 'lucide-react';
import { cn } from '@/lib/utils/helpers';
import { useThemeStore } from '@/lib/store';

const footerLinks = {
  explore: [
    { label: 'All Movies', href: '/movies' },
    { label: 'All Series', href: '/series' },
    { label: 'Marvel Universe', href: '/movies?universe=marvel' },
    { label: 'DC Universe', href: '/movies?universe=dc' },
    { label: 'Upcoming', href: '/movies?sort=upcoming' },
    { label: 'Top Rated', href: '/movies?sort=rating' },
  ],
  discover: [
    { label: 'By Year', href: '/movies?filter=year' },
    { label: 'By Genre', href: '/movies?filter=genre' },
    { label: 'By Phase', href: '/movies?filter=phase' },
    { label: 'Chronological Order', href: '/movies?sort=chronological' },
    { label: 'Release Order', href: '/movies?sort=release' },
    { label: 'Random Pick', href: '/random' },
  ],
  community: [
    { label: 'Discussions', href: '/community' },
    { label: 'Fan Theories', href: '/theories' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Watch Parties', href: '/watch-parties' },
    { label: 'News', href: '/news' },
    { label: 'Events', href: '/events' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'DMCA', href: '/dmca' },
    { label: 'Accessibility', href: '/accessibility' },
    { label: 'Contact', href: '/contact' },
  ],
};

const socialLinks = [
  { icon: Globe, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Share2, href: 'https://github.com', label: 'GitHub' },
  { icon: MessageCircle, href: 'https://discord.com', label: 'Discord' },
  { icon: Mail, href: 'mailto:hello@marveldchub.com', label: 'Email' },
];

export function Footer() {
  const { universe } = useThemeStore();
  const isMarvel = universe === 'marvel';
  const currentYear = new Date().getFullYear();

  return (
    <footer className={cn('border-t border-dark-800', isMarvel ? 'bg-gradient-to-b from-marvel-950/50 to-dark-950' : 'bg-gradient-to-b from-dc-950/50 to-dark-950')}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Marvel DC Hub Home">
              <div className={cn(
                'w-12 h-12 rounded-xl flex items-center justify-center font-bold text-2xl',
                isMarvel ? 'bg-marvel-gradient' : 'bg-dc-gradient'
              )}>
                {isMarvel ? 'M' : 'D'}
              </div>
              <span className="font-display text-2xl font-bold bg-gradient-to-r from-white to-dark-300 bg-clip-text text-transparent">
                {isMarvel ? 'Marvel' : 'DC'} Hub
              </span>
            </Link>
            <p className="text-dark-400 text-sm mb-6 leading-relaxed">
              Your ultimate destination for exploring the complete Marvel & DC cinematic universes.
              Discover movies, series, cast, ratings, and more.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-dark-800/50 text-dark-400 hover:text-white hover:bg-dark-700 transition-all duration-200"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Explore">
            <h3 className="font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Discover">
            <h3 className="font-semibold text-white mb-4">Discover</h3>
            <ul className="space-y-3">
              {footerLinks.discover.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Community">
            <h3 className="font-semibold text-white mb-4">Community</h3>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold text-white mb-4">Features</h3>
            <ul className="space-y-3">
              {[
                { icon: Film, label: 'Movie Database' },
                { icon: Tv, label: 'Series Guide' },
                { icon: Star, label: 'Ratings & Reviews' },
                { icon: Shield, label: 'Verified Data' },
                { icon: Zap, label: 'Lightning Fast' },
                { icon: Heart, label: 'Favorites Sync' },
              ].map((feature) => (
                <li key={feature.label} className="flex items-center gap-3 text-sm text-dark-400">
                  <feature.icon className="w-5 h-5 text-marvel-500" />
                  {feature.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-dark-500">
              © {currentYear} Marvel DC Hub. All rights reserved.
              <br />
              <span className="text-xs">
                Not affiliated with Marvel Entertainment, LLC or DC Comics.
                Data provided by{' '}
                <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="text-marvel-400 hover:underline">
                  TMDB
                </a>
              </span>
            </p>
            <div className="flex items-center gap-6 text-sm text-dark-500">
              {footerLinks.legal.map((link) => (
                <Link key={link.label} href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}