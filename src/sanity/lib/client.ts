import 'server-only';

import { createClient } from '@sanity/client';
import { sanityDataset, sanityProjectId } from '../env';
import { sanityApiVersion } from '../server-env';

/**
 * Token-free client for reading published content from Sanity's CDN.
 *
 * This is groundwork for the public site migration in a later phase; the
 * public site still renders from `src/data/cms.json` in Phase 1.
 */
export const sanityClient = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  useCdn: true,
  perspective: 'published',
  token: undefined,
});
