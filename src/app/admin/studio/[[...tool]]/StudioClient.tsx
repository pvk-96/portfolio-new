'use client';

import { NextStudio } from 'next-sanity/studio';
import config from '../../../../../sanity.config';
import { hasSanityConfig } from '@/sanity/env';

export default function StudioClient() {
  if (!hasSanityConfig) {
    return (
      <main className="min-h-screen bg-[#0e0c0a] text-[#f1efe8] flex items-center justify-center p-8">
        <div className="max-w-xl border border-white/20 rounded p-8 font-mono text-sm leading-relaxed">
          <h1 className="text-lg mb-4">Sanity Studio is not configured</h1>
          <p className="mb-3">
            Copy <code>.env.example</code> to <code>.env.local</code> and set real values for:
          </p>
          <pre className="bg-black/40 border border-white/10 rounded p-4 overflow-x-auto">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=...
NEXT_PUBLIC_SANITY_DATASET=...
SANITY_API_VERSION=YYYY-MM-DD`}
          </pre>
          <p className="mt-4 text-white/70">
            Create a Sanity project and dataset first if you do not have them yet, then restart
            the dev server.
          </p>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
