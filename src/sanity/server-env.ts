import 'server-only';

/**
 * Server-only Sanity configuration.
 *
 * Future read/write tokens are intentionally not wired up in Phase 1. If they
 * are added later, read them here from server-only environment variables and
 * never import this module from a client component or `sanity.config.ts`.
 */
export const sanityApiVersion = process.env.SANITY_API_VERSION?.trim() || '2025-01-01';

export const sanityReadToken = process.env.SANITY_API_READ_TOKEN;
export const sanityWriteToken = process.env.SANITY_API_WRITE_TOKEN;
