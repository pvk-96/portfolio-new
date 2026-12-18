import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import StudioClient from './StudioClient';

// Studio is a client-side app; do not statically pre-render it at build time.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sanity Studio',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function StudioPage() {
  // Production access stays disabled until the authentication phase.
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  return <StudioClient />;
}
