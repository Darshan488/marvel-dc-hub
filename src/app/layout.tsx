import type { Metadata, Viewport } from 'next';
import { Inter, Bangers, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ThemeProvider } from './providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const bangles = Bangers({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: '400',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://marveldchub.com'),
  title: {
    default: 'Marvel DC Hub - Your Ultimate Superhero Universe Guide',
    template: '%s | Marvel DC Hub',
  },
  description: 'Explore the complete Marvel & DC cinematic universes. Discover movies, series, cast, ratings, trailers, and more. Your ultimate destination for superhero content.',
  keywords: ['Marvel', 'DC', 'MCU', 'DCEU', 'movies', 'series', 'superheroes', 'comics', 'streaming'],
  authors: [{ name: 'Marvel DC Hub' }],
  creator: 'Marvel DC Hub',
  publisher: 'Marvel DC Hub',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://marveldchub.com',
    siteName: 'Marvel DC Hub',
    title: 'Marvel DC Hub - Your Ultimate Superhero Universe Guide',
    description: 'Explore the complete Marvel & DC cinematic universes. Discover movies, series, cast, ratings, trailers, and more.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Marvel DC Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marvel DC Hub',
    description: 'Explore the complete Marvel & DC cinematic universes.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${bangles.variable} ${jetbrainsMono.variable} dark`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://image.tmdb.org" />
        <link rel="dns-prefetch" href="https://api.themoviedb.org" />
      </head>
      <body className="min-h-screen bg-dark-950 text-white antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-marvel-600 text-white rounded-lg"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="pt-16 min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}