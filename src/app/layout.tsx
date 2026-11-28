import type { Metadata, Viewport } from 'next';
import { PWARegister } from '@/components/pwa-register';
import './globals.css';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Cadence — Daily Habit Tracker & Consistency Studio',
  description:
    'A local-first daily habit tracker featuring curated accent themes, XP leveling, mood journaling, a 12-week consistency heatmap, and deep analytics.',
  keywords: [
    'daily habit tracker',
    'local-first habit tracker',
    'PWA habit tracker',
    'streak tracker',
    '2-minute rule timer',
  ],
  authors: [{ name: 'Vetri Suriya', url: 'https://vetrisuriya.in/' }],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Cadence',
  },
  openGraph: {
    title: 'Cadence — Daily Habit Tracker',
    description:
      'Build lasting routines with 100% local-first privacy, 12-week heatmaps, and consistency analytics.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body className="antialiased">
        <PWARegister />
        {children}
      </body>
    </html>
  );
}
