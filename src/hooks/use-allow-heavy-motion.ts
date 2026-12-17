'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  // The static background is always the first paint; the scene upgrades
  // after hydration once we know the viewport and motion preference.
  return false;
}

/**
 * Returns true only when the visitor tolerates motion and has a viewport
 * large enough to justify the WebGL scenes.
 */
export function useAllowHeavyMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
