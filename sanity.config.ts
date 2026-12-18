'use client';

import { defineConfig, defineSingleton } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';

import { sanityDataset, sanityProjectId } from './src/sanity/env';
import { schemaTypes } from './src/sanity/schemaTypes';
import { structure } from './src/sanity/structure';

const profileSingleton = defineSingleton({
  id: 'profile',
  title: 'Profile',
  schemaType: 'profile',
  documentId: 'profile',
});

const siteSettingsSingleton = defineSingleton({
  id: 'siteSettings',
  title: 'Site Settings',
  schemaType: 'siteSettings',
  documentId: 'siteSettings',
});

export default defineConfig({
  name: 'portfolio',
  title: 'PVK Portfolio',
  basePath: '/admin/studio',
  projectId: sanityProjectId || 'missing-project-id',
  dataset: sanityDataset || 'missing-dataset',
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
  },
  document: {
    singletons: [profileSingleton, siteSettingsSingleton],
  },
});
