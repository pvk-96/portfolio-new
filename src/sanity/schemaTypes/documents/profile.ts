import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageWithAlt, legacyIdField } from '../shared';

export const profile = defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'greeting',
      title: 'Greeting / status',
      type: 'string',
      description: 'Hero status line, for example "Open to Work // Full-time & Internships".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'resumeUpdated',
      title: 'Resume updated label',
      type: 'string',
      description: 'Display label for when the resume was last updated, for example "December 2026".',
    }),
    defineField({
      name: 'summary',
      title: 'Summary (optional)',
      type: 'text',
      rows: 3,
      description: 'Optional summary preserved from the existing content model; not currently rendered.',
    }),
    imageWithAlt('profileImage', 'Profile image', 'Portrait used in the hero, navigation and about section.'),
    defineField({
      name: 'aboutBio',
      title: 'About bio',
      type: 'text',
      rows: 8,
      description: 'About section copy. Line breaks are preserved as separate paragraphs.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'resumeFile',
      title: 'Resume (PDF)',
      type: 'file',
      options: { accept: '.pdf' },
      description: 'PDF asset served by the resume download link.',
    }),
    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [defineArrayMember({ type: 'stat' })],
    }),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'name', subtitle: 'tagline' },
  },
});
