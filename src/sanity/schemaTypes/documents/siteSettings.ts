import { defineArrayMember, defineField, defineType } from 'sanity';
import { httpUrl, legacyIdField } from '../shared';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'siteUrl',
      title: 'Site URL',
      type: 'url',
      description: 'Canonical public origin used for metadata, sitemap and structured data.',
      validation: (rule) => httpUrl(rule).required(),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      description: 'Search and social sharing defaults.',
    }),
    defineField({
      name: 'contact',
      title: 'Contact information',
      type: 'contact',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      of: [defineArrayMember({ type: 'socialLink' })],
      description: 'Profiles shown on the contact section and reused in structured data.',
    }),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'siteUrl' },
  },
});
