'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Clock, Calendar, Play, ArrowLeft, Film, Tv } from 'lucide-react';
import { cn, formatDate, formatRuntime, getRatingColor, getRatingBg } from '@/lib/utils/helpers';
import { getImageUrl, getTrailerVideos, getYouTubeUrl } from '@/lib/api/tmdb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useThemeStore } from '@/lib/store';
import type { MovieDetails, TVDetails } from '@/types';

interface DetailClientProps {
  title: string;
  overview: string;
  backdrop_path: string | null;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  runtime: number | null;
  genres: Array<{ id: number; name: string }>;
  status: string;
  tagline: string;
  type: 'movie' | 'tv';
  videos: MovieDetails['videos'];
  credits: MovieDetails['credits'];
  homepage: string;
}

export function DetailHero({ media, onBack }: { media: DetailClientProps; onBack: () => void }) {
  const { universe } = useThemeStore();
  const isMarvel = universe === 'marvel';
  const isMovie = media.type === 'movie';
  const trailer = getTrailerVideos(media.videos?.results || [])[0];
  const year = formatDate(media.release_date).split(', ')[1] || '';

  return (
    <section className="relative min-h-[60vh] overflow-hidden">
      {media.backdrop_path ? (
        <Image
          src={getImageUrl(media.backdrop_path, 'original')}
          alt={`${media.title} backdrop`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
      ) : (
        <div className={cn('absolute inset-0', isMarvel ? 'bg-marvel-950' : 'bg-dc-950')} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/70 to-transparent" />

      <div className="container-main relative pt-10">
        <Button variant="ghost" size="sm" onClick={onBack} className="mb-8">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row gap-8"
        >
          <div className="relative shrink-0 w-48 sm:w-56 md:w-64 mx-auto md:mx-0">
            {media.poster_path ? (
              <Image
                src={getImageUrl(media.poster_path, 'w500')}
                alt={`${media.title} poster`}
                width={256}
                height={384}
                priority
                className="rounded-2xl shadow-2xl shadow-black/60 w-full h-auto"
              />
            ) : (
              <div className="aspect-[2/3] w-full rounded-2xl bg-dark-800 flex items-center justify-center">
                {isMovie ? <Film className="w-16 h-16 text-dark-600" /> : <Tv className="w-16 h-16 text-dark-600" />}
              </div>
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <Badge variant={isMarvel ? 'marvel' : 'dc'} dot>
                {isMarvel ? 'Marvel' : 'DC'}
              </Badge>
              <Badge variant="outline">{isMovie ? 'Movie' : 'Series'}</Badge>
              {media.status && <Badge variant="success">{media.status}</Badge>}
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-3">{media.title}</h1>

            {media.tagline && <p className="text-marvel-400 italic mb-4">{media.tagline}</p>}

            <div className="flex flex-wrap items-center gap-4 mb-5 text-dark-300">
              <span className={cn('flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-bold', getRatingBg(media.vote_average))}>
                <Star className={cn('w-4 h-4', getRatingColor(media.vote_average))} />
                {media.vote_average.toFixed(1)} / 10
                <span className="font-normal text-dark-400">({media.vote_count.toLocaleString()})</span>
              </span>
              {year && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {year}
                </span>
              )}
              {media.runtime ? (
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {formatRuntime(media.runtime)}
                </span>
              ) : null}
            </div>

            {media.genres?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {media.genres.map((g) => (
                  <Badge key={g.id} variant="outline" size="sm">{g.name}</Badge>
                ))}
              </div>
            )}

            {media.overview && (
              <p className="text-dark-200 text-lg leading-relaxed max-w-3xl mb-8">{media.overview}</p>
            )}

            <div className="flex flex-wrap gap-3">
              {trailer && (
                <a href={getYouTubeUrl(trailer.key)} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" className={cn(!isMarvel && 'bg-dc-600 hover:bg-dc-700 focus:ring-dc-500')}>
                    <Play className="w-4 h-4" /> Watch Trailer
                  </Button>
                </a>
              )}
              {media.homepage && (
                <a href={media.homepage} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline">Official Site</Button>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function CastSection({ cast }: { cast: MovieDetails['credits']['cast'] }) {
  const topCast = (cast || []).slice(0, 10);
  if (topCast.length === 0) return null;

  return (
    <section className="container-main py-10">
      <h2 className="section-title mb-6">Cast</h2>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {topCast.map((member) => (
          <div key={member.id} className="flex flex-col items-center shrink-0 w-28">
            {member.profile_path ? (
              <Image
                src={getImageUrl(member.profile_path, 'w185')}
                alt={member.name}
                width={96}
                height={96}
                className="rounded-full object-cover w-24 h-24 mb-2 ring-2 ring-dark-700"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-dark-800 flex items-center justify-center mb-2">
                <span className="text-2xl">{member.name.charAt(0)}</span>
              </div>
            )}
            <p className="text-sm font-medium text-center text-white leading-tight">{member.name}</p>
            <p className="text-xs text-dark-400 text-center">{member.character}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DetailNav({ type }: { type: 'movie' | 'tv' }) {
  return (
    <div className="container-main py-4 flex gap-4">
      <Link href={`/${type === 'movie' ? 'movies' : 'series'}`} className="text-marvel-400 hover:underline text-sm">
        ← All {type === 'movie' ? 'Movies' : 'Series'}
      </Link>
    </div>
  );
}