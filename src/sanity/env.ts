/**
 * Client-safe Sanity configuration.
 *
 * Only `NEXT_PUBLIC_*` variables belong in this module. Server-only secrets
 * (API read/write tokens) must never be imported into the Studio config or
 * any module reachable from a client component.
 */
export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() ?? '';
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() ?? '';

/**
 * True only when both required public values are present and are not the
 * placeholders from `.env.example`.
 */
export const hasSanityConfig =
  sanityProjectId.length > 0 &&
  sanityDataset.length > 0 &&
  !sanityProjectId.startsWith('your-') &&
  !sanityDataset.startsWith('your-');
